import app from "vinext/server/fetch-handler";

type Env = { ASSETS: { fetch(url: URL): Promise<Response> } };
type Fetch = (request: Request, env: unknown, ctx: unknown) => Promise<Response>;

const worker = {
  async fetch(request: Request, env: Env, ctx: unknown) {
    // Next serves this force-static route as a file and refuses OPTIONS.
    if (request.method === "OPTIONS" && new URL(request.url).pathname === "/api/infrastructure/manifest") {
      // The refusal carries the same site headers as the file itself, from next.config.ts.
      const file = await (app as { fetch: Fetch }).fetch(new Request(request.url, { headers: request.headers }), env, ctx);
      await file.body?.cancel();
      const headers = new Headers(file.headers);
      for (const name of ["Content-Type", "Content-Length", "ETag", "Cache-Control", "Last-Modified"]) headers.delete(name);
      headers.set("Allow", "GET, HEAD");
      headers.set("Strict-Transport-Security", "max-age=63072000");
      return new Response(null, { status: 405, headers });
    }
    const response = await (app as { fetch: Fetch }).fetch(request, env, ctx);
    let body = response.body;
    // vinext has validated the request and set the headers; only the bytes are swapped.
    const url = new URL(request.url);
    let resized: Response | undefined;
    if (url.pathname === "/_next/image" && response.ok && request.headers.get("accept")?.includes("image/webp")) {
      const file = `/_resized${url.searchParams.get("url")}.${url.searchParams.get("w")}.webp`;
      const asset = await env.ASSETS.fetch(new URL(file, url));
      if (asset.ok) resized = asset;
    }
    if (resized) {
      await body?.cancel();
      body = resized.body;
    }
    const out = new Response(body, response);
    if (resized) {
      out.headers.set("Content-Type", "image/webp");
      out.headers.set("Vary", "Accept");
      out.headers.delete("Content-Length");
      out.headers.delete("ETag");
    }
    // Vercel adds this by itself; Cloudflare does not.
    out.headers.set("Strict-Transport-Security", "max-age=63072000");
    return out;
  },
};

export default worker;

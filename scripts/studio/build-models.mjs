// glTF uses metres and Y-up. Loft bevelled chassis envelopes from the reviewed
// dimensions, with their bases at Y=0 so a placement host can ground them.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const dims = JSON.parse(readFileSync("src/lib/studio/catalog.json", "utf8"));
mkdirSync("public/studio/models", { recursive: true });
for (const [slug, { widthMm, depthMm, heightMm }] of Object.entries(dims)) {
  const x = widthMm / 2000,
    z = depthMm / 2000,
    h = heightMm / 1000;
  const positions = [],
    indices = [];
  const rings = [
    [0, 0.002],
    [0.002, 0],
    [h - 0.002, 0],
    [h, 0.002],
  ];
  for (const [y, inset] of rings) {
    const radius = 0.009 - inset;
    for (let corner = 0; corner < 4; corner++) {
      const a = (corner * Math.PI) / 2;
      const cx = (corner === 0 || corner === 3 ? 1 : -1) * (x - 0.009);
      const cz = (corner < 2 ? 1 : -1) * (z - 0.009);
      for (let j = 0; j <= 6; j++)
        positions.push(
          cx + radius * Math.cos(a + (j * Math.PI) / 12),
          y,
          cz + radius * Math.sin(a + (j * Math.PI) / 12),
        );
    }
  }
  const n = 28;
  for (let layer = 0; layer < 3; layer++)
    for (let k = 0; k < n; k++) {
      const a = layer * n + k,
        b = layer * n + ((k + 1) % n);
      indices.push(a, a + n, b, b, a + n, b + n);
    }
  for (let k = 1; k < n - 1; k++)
    indices.push(0, k, k + 1, 3 * n, 3 * n + k + 1, 3 * n + k);
  const verts = Buffer.from(new Float32Array(positions).buffer),
    faces = Buffer.from(new Uint16Array(indices).buffer);
  const bin = Buffer.concat([verts, faces]);
  const gltf = {
    asset: { version: "2.0", generator: "Starlight dimension envelopes" },
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes: [{ mesh: 0 }],
    meshes: [
      {
        primitives: [{ attributes: { POSITION: 0 }, indices: 1, material: 0 }],
      },
    ],
    materials: [
      {
        pbrMetallicRoughness: {
          baseColorFactor: slug.startsWith("apple")
            ? [0.64, 0.67, 0.7, 1]
            : [0.57, 0.42, 0.22, 1],
          metallicFactor: 0.55,
          roughnessFactor: 0.38,
        },
      },
    ],
    buffers: [{ byteLength: bin.length }],
    bufferViews: [
      { buffer: 0, byteLength: verts.length, target: 34962 },
      {
        buffer: 0,
        byteOffset: verts.length,
        byteLength: faces.length,
        target: 34963,
      },
    ],
    accessors: [
      {
        bufferView: 0,
        componentType: 5126,
        count: positions.length / 3,
        type: "VEC3",
        min: [-x, 0, -z].map(Math.fround),
        max: [x, h, z].map(Math.fround),
      },
      {
        bufferView: 1,
        componentType: 5123,
        count: indices.length,
        type: "SCALAR",
      },
    ],
  };
  const json = Buffer.from(JSON.stringify(gltf));
  const chunk = (data, tag, pad) => {
    const out = Buffer.alloc(8 + Math.ceil(data.length / 4) * 4, pad);
    out.writeUInt32LE(out.length - 8);
    out.write(tag, 4, "ascii");
    data.copy(out, 8);
    return out;
  };
  const chunks = [chunk(json, "JSON", 32), chunk(bin, "BIN\0", 0)];
  const header = Buffer.alloc(12);
  header.write("glTF");
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(12 + chunks[0].length + chunks[1].length, 8);
  writeFileSync(
    `public/studio/models/${slug}.glb`,
    Buffer.concat([header, ...chunks]),
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { track } from "@vercel/analytics";
import { HardwareDiagram } from "@/components/hardware-diagram";
import {
  filterGalaxyCatalog,
  galaxyCatalog,
  galaxyCollections,
  type GalaxyCollectionId,
  type getGalaxyOfferReadiness,
} from "@/lib/galaxy-catalog";
import { createGalaxyTools } from "@/lib/galaxy-webmcp";
import { registerWebTools, type ModelContext } from "@/lib/webmcp.mjs";
import type { ShopProduct } from "@/lib/shop";
import type { ShopOffer } from "@/lib/shop-offers";
import type { ShopPhoto } from "@/lib/shop-photos";
import styles from "./galaxy.module.css";

type CatalogEntry = {
  slug: string;
  offer: ShopOffer;
  readiness: ReturnType<typeof getGalaxyOfferReadiness>;
  photo?: ShopPhoto;
};

const shortlistKey = "starlight:galaxy:shortlist:v1";
const shortlistChanged = "starlight:galaxy:shortlist-changed";
const shortlistLimit = 3;
let temporaryShortlist: string | null = null;

function readShortlist(): string {
  if (temporaryShortlist !== null) return temporaryShortlist;
  try {
    return window.localStorage.getItem(shortlistKey) ?? "";
  } catch {
    return "";
  }
}

function subscribeToShortlist(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === shortlistKey || event.key === null) onChange();
  }

  window.addEventListener("storage", onStorage);
  window.addEventListener(shortlistChanged, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(shortlistChanged, onChange);
  };
}

function saveShortlist(slugs: string[]) {
  const value = slugs.join(",");
  try {
    window.localStorage.setItem(shortlistKey, value);
    temporaryShortlist = null;
  } catch {
    temporaryShortlist = value;
  }
  window.dispatchEvent(new Event(shortlistChanged));
}

const readServerShortlist = () => "";

function trackGalaxyEvent(
  name: "galaxy_shortlist_add" | "galaxy_compare_open" | "galaxy_source_click",
  data: Record<string, string | number>,
) {
  if (process.env.NEXT_PUBLIC_STARLIGHT_GALAXY_ANALYTICS === "1") track(name, data);
}

const comparisonFields = [
  ["Role", "role"],
  ["Choose when", "fit"],
  ["Avoid when", "avoid"],
  ["Runtime", "runtime"],
  ["Budget for", "systemCost"],
] as const satisfies readonly (readonly [string, keyof ShopProduct])[];

export function GalaxyExplorer({ entries }: { entries: CatalogEntry[] }) {
  const [collection, setCollection] = useState<GalaxyCollectionId>();
  const [query, setQuery] = useState("");
  const rawSelection = useSyncExternalStore(subscribeToShortlist, readShortlist, readServerShortlist);
  const selected = [...new Set(rawSelection.split(","))]
    .filter((slug) => entries.some((entry) => entry.slug === slug))
    .slice(0, shortlistLimit);
  const entryBySlug = new Map(entries.map((entry) => [entry.slug, entry]));
  const compared = selected.flatMap((slug) => galaxyCatalog.find(({ product }) => product.slug === slug)?.product ?? []);
  const visible = filterGalaxyCatalog(query, collection);
  const currentCollection = galaxyCollections.find(({ id }) => id === collection);

  useEffect(() => {
    const context = (document as Document & { modelContext?: ModelContext }).modelContext;
    return registerWebTools(context, createGalaxyTools()).stop;
  }, []);

  function toggle(slug: string) {
    if (selected.includes(slug)) {
      saveShortlist(selected.filter((id) => id !== slug));
    } else if (selected.length < shortlistLimit) {
      saveShortlist([...selected, slug]);
      trackGalaxyEvent("galaxy_shortlist_add", { product: slug, size: selected.length + 1 });
    }
  }

  function reset() {
    setCollection(undefined);
    setQuery("");
  }

  return (
    <section className={styles.catalog} id="galaxy-kit" aria-labelledby="galaxy-catalog-heading">
      <div className="shell">
        <div className={styles.catalogHeading}>
          <div>
            <p className={styles.kicker}>The hardware library</p>
            <h2 id="galaxy-catalog-heading">Find your next component.</h2>
          </div>
          <Link
            className={styles.shortlistLink}
            href="#galaxy-shortlist"
            onClick={() => {
              if (selected.length > 1) trackGalaxyEvent("galaxy_compare_open", { size: selected.length });
            }}
          >Shortlist ({selected.length})</Link>
        </div>
        <div className={styles.toolbar}>
          <div className={styles.filters} role="group" aria-label="Filter by collection">
            <button type="button" aria-pressed={!collection} onClick={() => setCollection(undefined)}>All hardware</button>
            {galaxyCollections.map(({ id, name }) => (
              <button type="button" key={id} aria-pressed={collection === id} onClick={() => setCollection(id)}>{name}</button>
            ))}
          </div>
          <label className={styles.search}>
            <span>Search hardware</span>
            <input type="search" value={query} maxLength={120} onChange={(event) => setQuery(event.target.value)} placeholder="Brand, model or workload" />
          </label>
        </div>
        <div className={styles.resultLine}>
          <p>{currentCollection?.description ?? "Filter by the job you need the hardware to do."}</p>
          <p role="status">{visible.length} {visible.length === 1 ? "product" : "products"}</p>
        </div>
        {visible.length === 0 && (
          <div className={styles.empty}>
            <h3>{query.trim() ? "No hardware matches this search." : "This collection is awaiting product evidence."}</h3>
            <button className={styles.secondary} type="button" onClick={reset}>Show all hardware</button>
          </div>
        )}
        <div className={styles.products}>
          {visible.map(({ product }) => {
            const entry = entryBySlug.get(product.slug);
            if (!entry) return null;
            return (
              <ProductRow
                key={product.slug}
                product={product}
                entry={entry}
                isSelected={selected.includes(product.slug)}
                isFull={selected.length === shortlistLimit}
                onToggle={() => toggle(product.slug)}
              />
            );
          })}
        </div>

        <section className={styles.shortlist} id="galaxy-shortlist" aria-labelledby="galaxy-shortlist-heading">
          <div className={styles.catalogHeading}>
            <div>
              <p className={styles.kicker}>Your shortlist · {selected.length} of {shortlistLimit}</p>
              <h2 id="galaxy-shortlist-heading">Compare the trade-offs.</h2>
            </div>
            {compared.length > 0 && <button className={styles.secondary} type="button" onClick={() => saveShortlist([])}>Clear shortlist</button>}
          </div>
          <p className={styles.help}>Saved in this browser. Check the fit and costs of each component before planning a system.</p>
          {compared.length === 0 ? <p className={styles.help}>Add up to three products from the catalog to compare them here.</p> : (
            <div className={styles.compare} tabIndex={0} role="region" aria-label="Hardware comparison table">
              <table>
                <caption className="sr-only">Shortlisted hardware and system requirements</caption>
                <thead>
                  <tr>
                    <th scope="col">Consideration</th>
                    {compared.map((product) => (
                      <th key={product.slug} scope="col">
                        <Link href={`/shop/${product.slug}`}>{product.brand} {product.name}</Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonFields.map(([label, key]) => (
                    <tr key={key}>
                      <th scope="row">{label}</th>
                      {compared.map((product) => <td key={product.slug}>{product[key]}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <Link className={styles.secondary} href="/builds">Open system builds</Link>
        </section>
      </div>
    </section>
  );
}

function ProductRow({
  product, entry, isSelected, isFull, onToggle,
}: {
  product: ShopProduct;
  entry: CatalogEntry;
  isSelected: boolean;
  isFull: boolean;
  onToggle: () => void;
}) {
  const { offer, readiness, photo } = entry;
  const affiliate = readiness.status === "affiliate";
  const href = affiliate ? offer.href : product.sourceUrl;

  return (
    <article className={styles.product}>
      <figure className={styles.productMedia}>
        {photo ? (
          <Image
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt={photo.alt}
            sizes="(max-width: 600px) 110px, 185px"
          />
        ) : (
          <HardwareDiagram shape={product.shape} />
        )}
        <figcaption>
          {photo ? (
            <><a href={photo.sourceUrl} title={photo.title}>{photo.author}</a> · <a href={photo.licenseUrl} rel="license">{photo.license}</a> · resized</>
          ) : "Category schematic"}
        </figcaption>
      </figure>
      <div className={styles.productCopy}>
        <p className={styles.kicker}>{product.brand} / {product.category}</p>
        <h3><Link href={`/shop/${product.slug}`}>{product.name}</Link></h3>
        <p>{product.fit}</p>
      </div>
      <div className={styles.productActions}>
        <button
          type="button"
          className={styles.secondary}
          aria-pressed={isSelected}
          aria-label={`${isSelected ? "Shortlisted" : "Add to shortlist"}: ${product.name}`}
          disabled={isFull && !isSelected}
          onClick={onToggle}
        >
          {isSelected ? "Shortlisted" : "Add to shortlist"}
        </button>
        <a
          href={href}
          target="_blank"
          rel={affiliate ? "sponsored noopener" : "noopener"}
          onClick={() => trackGalaxyEvent("galaxy_source_click", { product: product.slug, relationship: affiliate ? "affiliate" : "official" })}
        >
          {affiliate ? `Visit ${offer.merchant}` : "Manufacturer site"}
        </a>
        <small>
          {readiness.label} · {affiliate ? offer.region : product.region}
          {affiliate && " · we may earn a commission"}
          {" · "}<time dateTime={affiliate ? offer.verifiedAt : product.verifiedOn}>{(affiliate ? offer.verifiedAt : product.verifiedOn).slice(0, 10)}</time>
        </small>
      </div>
    </article>
  );
}

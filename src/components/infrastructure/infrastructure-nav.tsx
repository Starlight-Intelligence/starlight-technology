import { checkoutHref, getProduct, offerPresentation } from "@/lib/products";
import Link from "next/link";
import styles from "./infrastructure.module.css";

const links = [
  ["Thesis", "/infrastructure"],
  ["Compose", "/infrastructure/compose"],
  ["System", "/infrastructure/system"],
  ["Contracts", "/infrastructure/contracts"],
  ["Operator", "/infrastructure/operator"],
  ["Control room", "/infrastructure/workspace"]
] as const;

export function InfrastructureNav() {
  const blueprint = getProduct("infrastructure-blueprint");
  return (
    <nav className={styles.localNav} aria-label="Infrastructure Partnership OS">
      <Link className={styles.localBrand} href="/infrastructure">
        <span>STARLIGHT</span>
        <b>INFRASTRUCTURE</b>
      </Link>
      <div className={styles.localLinks}>
        {links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
      </div>
      {blueprint && <a className={styles.localCta} href={checkoutHref(blueprint)}>{offerPresentation(blueprint).cta}</a>}
    </nav>
  );
}

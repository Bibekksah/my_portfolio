import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { siteUrl } from "@/lib/site-url";

export type Breadcrumb = { label: string; path: string };

export function Breadcrumbs({ items }: { items: readonly Breadcrumb[] }) {
  const trail = [{ label: "Home", path: "/" }, ...items];

  return (
    <>
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <ol>
          {trail.map(({ label, path }, index) => (
            <li key={path}>
              {index === trail.length - 1
                ? <span aria-current="page">{label}</span>
                : <Link href={path} prefetch={false}>{label}</Link>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: trail.map(({ label, path }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: label,
          item: siteUrl(path),
        })),
      }} />
    </>
  );
}

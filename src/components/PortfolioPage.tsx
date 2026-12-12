import type { ReactNode } from "react";
import { Breadcrumbs, type Breadcrumb } from "@/components/Breadcrumbs";
import type { PageInfo } from "@/lib/seo";

type PortfolioPageProps = {
  page: PageInfo;
  heading: string;
  parents?: readonly Breadcrumb[];
  subtitle?: string;
  scene?: string;
  headerContent?: ReactNode;
  children: ReactNode;
};

export function PortfolioPage({ page, heading, parents = [], subtitle, scene = "quiet", headerContent, children }: PortfolioPageProps) {
  return (
    <main id="main" className="case-study page-shell" data-particle-scene={scene}>
      <Breadcrumbs items={[...parents, { label: heading, path: page.path }]} />
      <header className="case-hero">
        <h1>{heading}</h1>
        <p className="case-lede">{subtitle ?? page.description}</p>
        {headerContent}
      </header>
      {children}
    </main>
  );
}

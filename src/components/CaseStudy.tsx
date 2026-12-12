import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { PortfolioPage } from "@/components/PortfolioPage";
import { articleSchema, pages, type PageInfo } from "@/lib/seo";

type CaseStudyProps = {
  page: PageInfo;
  type: string;
  summary: string;
  stack: readonly string[];
  details?: readonly { label: string; value: string }[];
  repository?: string;
  demo?: string;
  resources?: readonly { label: string; url: string }[];
  children: ReactNode;
};

export function CaseStudy({ page, type, summary, stack, details = [], repository, demo, resources = [], children }: CaseStudyProps) {
  const links = [
    ...(repository ? [{ label: "View project repository", url: repository }] : []),
    ...(demo ? [{ label: "Open live demo", url: demo }] : []),
    ...resources,
  ];

  return (
    <PortfolioPage
      page={page}
      heading={page.title}
      parents={[{ label: "Projects", path: pages.projects.path }]}
      scene="projects"
      subtitle={summary}
      headerContent={<ul className="case-tags plain-list" aria-label="Technologies">{stack.map((item) => <li key={item}><span>{item}</span></li>)}</ul>}
    >
      <JsonLd data={articleSchema(page)} />
      <div className="case-layout">
        <aside className="case-sidebar" aria-label="Project details">
          <div><span>TYPE</span><strong>{type}</strong></div>
          {details.map(({ label, value }) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
          {links.map(({ label, url }) => <a key={url} href={url}>{label} <ArrowUpRight size={15} aria-hidden="true" /></a>)}
        </aside>
        <article className="case-content">
          {children}
          <Link className="case-return" href={pages.contact.path}>Discuss this project <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </article>
      </div>
    </PortfolioPage>
  );
}

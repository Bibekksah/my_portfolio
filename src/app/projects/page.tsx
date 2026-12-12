import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PortfolioPage } from "@/components/PortfolioPage";
import { ProjectFeature } from "@/components/ProjectFeature";
import { projectCases, projectPage } from "@/data/projects";
import { pageMetadata, pages } from "@/lib/seo";

export const metadata = pageMetadata(pages.projects);

export default function ProjectsPage() {
  return (
    <PortfolioPage page={pages.projects} heading="Projects and case studies" scene="projects"
      subtitle="Applied machine learning, desktop software and experiments from my engineering coursework and independent practice.">
      <section aria-labelledby="featured-heading" className="page-section">
        <h2 id="featured-heading">Featured research project</h2>
        <ProjectFeature />
      </section>
      <section aria-labelledby="case-studies-heading" className="page-section">
        <h2 id="case-studies-heading">More case studies</h2>
        <div className="experiments-grid listing-grid">
          {projectCases.map((project) => (
            <article key={project.slug} className="experiment-card" data-reveal>
              <p className="eyebrow">{project.type}</p>
              <h3><Link href={projectPage(project).path} prefetch={false}>{project.title}</Link></h3>
              <p className="experiment-description">{project.summary}</p>
              <Link className="inline-link" href={projectPage(project).path} prefetch={false}>Read case study <ArrowRight size={15} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </section>
    </PortfolioPage>
  );
}

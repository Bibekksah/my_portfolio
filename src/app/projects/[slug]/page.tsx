import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/CaseStudy";
import { projectCases, projectPage } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectCases.map(({ slug }) => ({ slug }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  const project = projectCases.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props) {
  return pageMetadata(projectPage(await getProject(params)), {});
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);

  return (
    <CaseStudy page={projectPage(project)} {...project}>
      {project.sections.map(({ heading, text }) => (
        <section key={heading} data-reveal>
          <h2>{heading}</h2>
          <p>{text}</p>
        </section>
      ))}
    </CaseStudy>
  );
}

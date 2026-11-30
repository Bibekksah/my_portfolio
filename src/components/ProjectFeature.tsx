import Link from "next/link";
<<<<<<< HEAD
<<<<<<< HEAD
import { ArrowRight, CircleDot, Github } from "lucide-react";
=======
import { ArrowRight, ArrowUpRight, CircleDot } from "lucide-react";
>>>>>>> 24b6454d (this is for testing portfolio)
=======
import { ArrowRight, CircleDot, Github } from "lucide-react";
>>>>>>> 7fd6dc2b (This is my portfolio)
import { profile } from "@/data/profile";

export function ProjectFeature() {
  const project = profile.project;

  return (
    <article className="project-feature" data-reveal>
      <div className="project-feature-top">
<<<<<<< HEAD
<<<<<<< HEAD
        <div className="project-index">FIELD STUDY</div>
=======
        <div className="project-index">01 <span>/ FIELD STUDY</span></div>
>>>>>>> 24b6454d (this is for testing portfolio)
=======
        <div className="project-index">FIELD STUDY</div>
>>>>>>> 7fd6dc2b (This is my portfolio)
        <span className="status"><CircleDot size={12} aria-hidden="true" /> In progress</span>
      </div>

      <div className="project-feature-body">
        <div className="project-copy">
          <p className="eyebrow">{project.eyebrow}</p>
          <h3>{project.title}</h3>
          <p className="project-summary">{project.summary}</p>
          <div className="project-tags" aria-label="Project technologies">
            {project.stack.map((item) => <span key={item}>{item}</span>)}
          </div>
          <Link className="text-link" href={`/projects/${project.slug}`}>
            Read the case study <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div className="workflow-visual" aria-label="Illustration of the project workflow" role="img">
<<<<<<< HEAD
<<<<<<< HEAD
          <div className="workflow-caption"><span>EXPERIMENTAL PIPELINE</span><span>OCR + REVIEW</span></div>
          <div className="workflow-line" aria-hidden="true" />
          {project.workflow.map((step) => (
            <div className="workflow-step" key={step.label}>
              <span className="workflow-node" aria-hidden="true" />
=======
          <div className="workflow-caption"><span>EXPERIMENTAL PIPELINE</span><span>01—04</span></div>
          <div className="workflow-line" aria-hidden="true" />
          {project.workflow.map((step) => (
            <div className="workflow-step" key={step.number}>
              <span className="workflow-node">{step.number}</span>
>>>>>>> 24b6454d (this is for testing portfolio)
=======
          <div className="workflow-caption"><span>EXPERIMENTAL PIPELINE</span><span>OCR + REVIEW</span></div>
          <div className="workflow-line" aria-hidden="true" />
          {project.workflow.map((step) => (
            <div className="workflow-step" key={step.label}>
              <span className="workflow-node" aria-hidden="true" />
>>>>>>> 7fd6dc2b (This is my portfolio)
              <div><strong>{step.label}</strong><small>{step.detail}</small></div>
            </div>
          ))}
          <div className="workflow-footnote">Research prototype · validation ongoing</div>
        </div>
      </div>

      <div className="project-feature-bottom">
        <span>Applied AI / Computer vision / OCR</span>
        <a href={project.repository} target="_blank" rel="noreferrer">
<<<<<<< HEAD
<<<<<<< HEAD
          View project repository <Github size={15} aria-hidden="true" />
=======
          View project repository <ArrowUpRight size={15} aria-hidden="true" />
>>>>>>> 24b6454d (this is for testing portfolio)
=======
          View project repository <Github size={15} aria-hidden="true" />
>>>>>>> 7fd6dc2b (This is my portfolio)
        </a>
      </div>
    </article>
  );
}

import { CaseStudy } from "@/components/CaseStudy";
import { profile } from "@/data/profile";
import { featuredProjectPage } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(featuredProjectPage, {});

export default function PrescriptionProjectPage() {
  const project = profile.project;

  return (
    <CaseStudy
      page={featuredProjectPage}
      type="Academic project"
      summary={project.summary}
      stack={project.stack}
      details={[
        { label: "Status", value: "In progress" },
        { label: "Focus", value: "Recognition and verification workflow" },
      ]}
      repository={project.repository}
      resources={[
        { label: "Read experiment log", url: project.experimentLog },
        { label: "Read the evaluation note", url: "/blog/word-classification-and-prescription-ocr" },
      ]}
    >
      <section data-reveal>
        <p className="eyebrow">PROBLEM</p>
        <h2>How might software help make difficult handwriting easier to review?</h2>
        <p>Handwritten prescriptions can be hard to interpret, and a recognition error can matter. This project explores an assistive workflow for turning prescription images into medicine-name candidates and supporting information that a person can review.</p>
        <div className="caution-note"><strong>Research prototype</strong><span>This academic prototype is for research. Clinical decisions require qualified review and validated tools.</span></div>
      </section>

      <section data-reveal>
        <p className="eyebrow">OBJECTIVE</p>
        <h2>Connect the steps, make uncertainty visible.</h2>
        <p>{project.objective}</p>
      </section>

      <section data-reveal>
        <p className="eyebrow">MODEL EVALUATION</p>
        <h2>Measure the classifier on the held-out data.</h2>
        <p>The project’s experiment log reports these results for {project.evaluation.model} using the dataset’s held-out test split.</p>
        <div className="metric-grid">
          <div><strong>{project.evaluation.accuracy}</strong><span>Test accuracy</span></div>
          <div><strong>{project.evaluation.weightedF1}</strong><span>Weighted F1</span></div>
          <div><strong>{project.evaluation.samples}</strong><span>Test set</span></div>
          <div><strong>{project.evaluation.classes}</strong><span>Classification scope</span></div>
        </div>
        <p className="case-limit">{project.evaluation.caveat} Further testing on broader, independently sourced data is needed before drawing real-world conclusions.</p>
        <p className="case-limit">Earlier custom CNN results: {project.evaluation.previousBaselines} These are experiment-log results on the documented split.</p>
      </section>

      <section data-reveal>
        <p className="eyebrow">ARCHITECTURE</p>
        <h2>From input image to candidate review</h2>
        <div className="case-workflow">
          {project.workflow.map((step) => (
            <article key={step.label}><span aria-hidden="true" /><h3>{step.label}</h3><p>{step.detail}</p></article>
          ))}
        </div>
      </section>

      <section data-reveal>
        <p className="eyebrow">IMPLEMENTATION</p>
        <h2>Working across data, models, and APIs.</h2>
        <p>{project.contribution}</p>
        <ul className="contribution-list">
          <li>Prepare and analyze handwritten prescription datasets.</li>
          <li>Explore image preprocessing, data loading, and model evaluation.</li>
          <li>Integrate OCR and medicine-name candidate prediction.</li>
          <li>Develop backend endpoints for prediction and information verification.</li>
        </ul>
      </section>

<<<<<<< HEAD
          <section data-reveal>
            <p className="eyebrow">WORKFLOW UNDER EXPLORATION</p>
            <div className="case-workflow">
              {project.workflow.map((step) => (
<<<<<<< HEAD
<<<<<<< HEAD
                <article key={step.label}><span aria-hidden="true" /><h3>{step.label}</h3><p>{step.detail}</p></article>
=======
                <article key={step.number}><span>{step.number}</span><h3>{step.label}</h3><p>{step.detail}</p></article>
>>>>>>> 24b6454d (this is for testing portfolio)
=======
                <article key={step.label}><span aria-hidden="true" /><h3>{step.label}</h3><p>{step.detail}</p></article>
>>>>>>> 7fd6dc2b (This is my portfolio)
              ))}
            </div>
          </section>
=======
      <section data-reveal>
        <p className="eyebrow">LIMITATIONS</p>
        <h2>The inputs are the hard part.</h2>
        <div className="challenge-grid">
          {project.challenges.map((challenge) => <p key={challenge}>{challenge}</p>)}
        </div>
      </section>
>>>>>>> a4238c80 (updating SEO performance)

      <section data-reveal>
        <p className="eyebrow">END-TO-END INTEGRATION</p>
        <h2>Connect OCR, prediction, and a review gate.</h2>
        <p>The experiment log records an integration run across {project.integration.regions} OCR regions from a full prescription image: {project.integration.review} were routed to review, {project.integration.nonMedicine} to non-medicine, and {project.integration.medicine} to medicine.</p>
        <p className="case-limit">{project.integration.note} The conservative review path reflects a key limitation: a closed-set classifier always returns a class, even when an OCR region may not contain a medicine name.</p>
      </section>

<<<<<<< HEAD
          <section data-reveal>
            <p className="eyebrow">ENGINEERING CHALLENGES</p>
            <h2>The inputs are the hard part.</h2>
            <div className="challenge-grid">
<<<<<<< HEAD
<<<<<<< HEAD
              {project.challenges.map((challenge) => <p key={challenge}>{challenge}</p>)}
=======
              {project.challenges.map((challenge, index) => <p key={challenge}><span>0{index + 1}</span>{challenge}</p>)}
>>>>>>> 24b6454d (this is for testing portfolio)
=======
              {project.challenges.map((challenge) => <p key={challenge}>{challenge}</p>)}
>>>>>>> 7fd6dc2b (This is my portfolio)
            </div>
          </section>
=======
      <section data-reveal>
        <p className="eyebrow">DATA &amp; VALIDATION</p>
        <h2>Keep the test set in context.</h2>
        <p>The repository documents {project.datasetSources[0]} as the main classifier dataset; the supplied project notes also reference a {project.datasetSources[1]}. The project needs independent testing on a wider range of handwriting and prescription formats.</p>
        <div className="dataset-strip">
          <div><strong>{project.dataset.images}</strong><span>Dataset size</span></div>
          <div><strong>{project.dataset.training}</strong><span>Training</span></div>
          <div><strong>{project.dataset.validation}</strong><span>Validation</span></div>
          <div><strong>{project.dataset.testing}</strong><span>Held-out test</span></div>
        </div>
      </section>
>>>>>>> a4238c80 (updating SEO performance)

      <section data-reveal>
        <p className="eyebrow">TOOLS EXPLORED</p>
        <h2>A practical, evolving stack.</h2>
        <div className="case-tags case-tags-large">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        <p className="case-limit">The model and end-to-end workflow both require further validation before use with real prescriptions.</p>
      </section>
    </CaseStudy>
  );
}

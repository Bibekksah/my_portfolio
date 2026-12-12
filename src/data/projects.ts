import { profile } from "@/data/profile";
import type { PageInfo } from "@/lib/seo";

export type CaseSection = { heading: string; text: string };

export type ProjectCase = {
  slug: string;
  title: string;
  summary: string;
  type: string;
  stack: readonly string[];
  repository?: string;
  demo?: string;
  sections: readonly CaseSection[];
};

const [scada, citation, spam, regression] = profile.experiments;

export const projectCases: readonly ProjectCase[] = [
  {
    slug: scada.slug,
    title: scada.title,
    summary: scada.description,
    type: scada.type,
    stack: scada.stack,
    repository: scada.url,
    sections: [
      { heading: "Problem", text: "Operators need a single view of machine readings and a way to recognize and acknowledge alarms as conditions change." },
      { heading: "Objective", text: "Build a SCADA-style desktop dashboard for monitoring five simulated factory machines." },
      { heading: "Architecture", text: "A Qt6 desktop interface displays readings and live trends. Qt Charts draws the series, and SQLite stores user accounts and access settings." },
      { heading: "Implementation", text: "I integrated simulated readings, laptop hardware metrics, Android input through USB and ADB, historical SQL data and a Bluetooth-connected mobile device. The interface includes machine controls, alarms, and operator and administrator roles." },
      { heading: "Results", text: "The dashboard tracks temperature, pressure, power and machine status. It includes visual and audible alarms and a shutdown rule for simulated critical temperature conditions." },
      { heading: "Limitations", text: "The dashboard uses simulated factory machines. Industrial commissioning, hardware interlocks and field reliability are beyond the documented scope." },
    ],
  },
  {
    slug: citation.slug,
    title: citation.title,
    summary: citation.description,
    type: citation.type,
    stack: citation.stack,
    sections: [
      { heading: "Problem", text: "AI-generated answers can contain claims with missing, broken or weakly related sources. A working URL only establishes that a resource is reachable." },
      { heading: "Objective", text: "Build a prototype that extracts claims and citations and returns evidence signals for human review." },
      { heading: "Architecture", text: "The Python pipeline separates claim extraction, citation analysis, URL validation, factual verification and source-reliability scoring. The design exposes the workflow through a FastAPI POST /verify endpoint." },
      { heading: "Implementation", text: "I developed the NLP engine, designed the verification workflow for API integration, and created demonstration and testing workflows. I collaborated on integration through Git and GitHub." },
      { heading: "Results", text: "The MVP surfaces evidence signals alongside claims so a reviewer can inspect the text and its citations." },
      { heading: "Limitations", text: "Source availability and trust scores are review signals. The project record includes no benchmark for verification accuracy." },
    ],
  },
  {
    slug: spam.slug,
    title: spam.title,
    summary: spam.description,
    type: spam.type,
    stack: spam.stack,
    repository: spam.url,
    sections: [
      { heading: "Problem", text: "Email text needs a consistent numeric representation before a traditional classifier can learn patterns associated with spam." },
      { heading: "Objective", text: "Practice text preprocessing and compare four scikit-learn classifiers on the same spam-classification task." },
      { heading: "Architecture", text: "A preprocessing pipeline normalizes messages before TF-IDF vectorization. The resulting features feed the classifiers and the command-line prediction flow." },
      { heading: "Implementation", text: "The project tokenizes message text, removes stop words and stems terms before building TF-IDF features." },
      { heading: "Results", text: "The repository demonstrates classifier comparison and prediction for a new message from the command line." },
      { heading: "Limitations", text: "Performance on a learning dataset does not establish how the classifier handles changing spam patterns or a production mail stream." },
    ],
  },
  {
    slug: regression.slug,
    title: regression.title,
    summary: regression.description,
    type: regression.type,
    stack: regression.stack,
    repository: regression.url,
    sections: [
      { heading: "Problem", text: "A regression exercise needs a clear separation between fitting a model and inspecting its errors on unseen examples." },
      { heading: "Objective", text: "Practice the complete linear-regression workflow using generated house-price data." },
      { heading: "Architecture", text: "The workflow moves from data preparation and scaling through model fitting, held-out evaluation and visualization." },
      { heading: "Implementation", text: "The project uses Pandas to organize data, scikit-learn for the regression workflow, and Matplotlib to visualize predictions and errors." },
      { heading: "Results", text: "The exercise produces train and test evaluations and figures for inspecting predictions and their errors." },
      { heading: "Limitations", text: "The examples are synthetic. A model fit to this data has no established accuracy for real housing markets." },
    ],
  },
];

export const featuredProjectPage: PageInfo = {
  path: `/projects/${profile.project.slug}`,
  title: profile.project.title,
  description: "Bibek Kumar Sah’s academic case study on handwriting OCR, medicine-name classification, and review gates for handwritten prescription images.",
};

export function projectPage(project: ProjectCase): PageInfo {
  return {
    path: `/projects/${project.slug}`,
    title: project.title,
    description: project.summary,
  };
}

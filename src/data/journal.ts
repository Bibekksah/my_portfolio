import type { ComponentType } from "react";
import PrescriptionEvaluation from "@/content/journal/word-classification-and-prescription-ocr.mdx";
import ScadaSignals from "@/content/journal/scada-dashboard-signals-and-alarms.mdx";
import type { PageInfo } from "@/lib/seo";

type JournalEntry = {
  slug: string;
  title: string;
  description: string;
  published: string;
  modified?: string;
  component: ComponentType;
};

export const journal: readonly JournalEntry[] = [
  {
    slug: "word-classification-and-prescription-ocr",
    title: "Evaluating Word Classification and Prescription OCR",
    description: "What a held-out word-image test measures and how to evaluate OCR regions, medicine-name candidates and review decisions separately.",
    published: "2026-12-10",
    component: PrescriptionEvaluation,
  },
  {
    slug: "scada-dashboard-signals-and-alarms",
    title: "Signals and Alarms in a SCADA Dashboard",
    description: "A technical note on data sources, live charts and testing alarm transitions in a simulated factory monitoring dashboard.",
    published: "2026-12-10",
    component: ScadaSignals,
  },
].sort((a, b) => b.published.localeCompare(a.published));

export function journalPage({ slug, title, description }: JournalEntry): PageInfo {
  return { path: `/blog/${slug}`, title, description };
}

export function formatJournalDate(date: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}

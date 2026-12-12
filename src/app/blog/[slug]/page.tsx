import Link from "next/link";
import { notFound } from "next/navigation";
import { PortfolioPage } from "@/components/PortfolioPage";
import { JsonLd } from "@/components/JsonLd";
import { formatJournalDate, journal, journalPage } from "@/data/journal";
import { profile } from "@/data/profile";
import { articleSchema, pageMetadata, pages } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return journal.map(({ slug }) => ({ slug }));
}

async function getEntry(params: Props["params"]) {
  const { slug } = await params;
  const entry = journal.find((item) => item.slug === slug);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata({ params }: Props) {
  const entry = await getEntry(params);
  return pageMetadata(journalPage(entry), entry);
}

export default async function ArticlePage({ params }: Props) {
  const entry = await getEntry(params);
  const page = journalPage(entry);
  const Content = entry.component;

  return (
    <PortfolioPage
      page={page}
      heading={entry.title}
      parents={[{ label: "Research journal", path: pages.blog.path }]}
      headerContent={
        <p className="journal-byline">
          By <Link href={pages.about.path}>{profile.name}</Link>
          {" · "}<time dateTime={entry.published}>{formatJournalDate(entry.published)}</time>
          {entry.modified && <> · Updated <time dateTime={entry.modified}>{formatJournalDate(entry.modified)}</time></>}
        </p>
      }
    >
      <JsonLd data={articleSchema(page, entry)} />
      <article className="case-content journal-content">
        <Content />
        <Link className="case-return" href={pages.blog.path}>All journal entries</Link>
      </article>
    </PortfolioPage>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PortfolioPage } from "@/components/PortfolioPage";
import { formatJournalDate, journal, journalPage } from "@/data/journal";
import { profile } from "@/data/profile";
import { pageMetadata, pages } from "@/lib/seo";

export const metadata = pageMetadata(pages.blog);

export default function BlogPage() {
  return (
    <PortfolioPage page={pages.blog} heading="Technical blog and research journal"
      subtitle="Engineering notes on evaluating models and building software around their inputs and outputs.">
      <div className="case-content">
        {journal.map((entry) => (
          <section key={entry.slug} data-reveal>
            <p className="eyebrow"><time dateTime={entry.published}>{formatJournalDate(entry.published)}</time> · {profile.name}</p>
            <h2><Link href={journalPage(entry).path} prefetch={false}>{entry.title}</Link></h2>
            <p>{entry.description}</p>
            <Link className="case-return" href={journalPage(entry).path} prefetch={false}>Read article <ArrowRight size={16} aria-hidden="true" /></Link>
          </section>
        ))}
      </div>
    </PortfolioPage>
  );
}

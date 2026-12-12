import Link from "next/link";
import { PortfolioPage } from "@/components/PortfolioPage";
import { pageMetadata, pages } from "@/lib/seo";

export const metadata = pageMetadata(pages.achievements);

export default function AchievementsPage() {
  return (
    <PortfolioPage page={pages.achievements} heading="Achievements and certifications"
      subtitle="Course completion, workshop participation and hackathon participation documented in my résumé.">
      <div className="case-content">
        <section data-reveal>
          <h2>Python course certificate</h2>
          <p>PrepInsta Technologies Pvt. Ltd. awarded a Certificate of Graduation for its Python course in <time dateTime="2026-01">January 2026</time>.</p>
        </section>
        <section data-reveal>
          <h2>Build Smarter, Scalable AI Agents with UiPath</h2>
          <p>Workshop organized by GeeksforGeeks in collaboration with UiPath.</p>
        </section>
        <section data-reveal>
          <h2>Byte Quest AI Vibe Coding Challenge</h2>
          <p>Participant in Ramdeobaba University’s 24-hour AI coding hackathon in <time dateTime="2026">2026</time>.</p>
        </section>
        <Link className="case-return" href={pages.experience.path}>Explore education and project experience</Link>
      </div>
    </PortfolioPage>
  );
}

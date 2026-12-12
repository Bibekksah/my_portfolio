import Link from "next/link";
import { PortfolioPage } from "@/components/PortfolioPage";
import { profile } from "@/data/profile";
import { featuredProjectPage } from "@/data/projects";
import { pageMetadata, pages } from "@/lib/seo";

export const metadata = pageMetadata(pages.experience);

export default function ExperiencePage() {
  return (
    <PortfolioPage page={pages.experience} heading="Education and project experience"
      subtitle="My engineering experience comes from B.Tech coursework, hands-on projects and team hackathons.">
      <div className="case-content">
        <section data-reveal>
          <h2>B.Tech in Computer Science and Engineering</h2>
          <p>{profile.college}. My specialization is Artificial Intelligence and Machine Learning, with graduation expected in {profile.expectedGraduation}.</p>
          <p>Relevant coursework includes machine learning, data analytics, statistics and linear algebra.</p>
        </section>
        <section data-reveal>
          <h2>Academic and independent project work</h2>
          <p>My <Link className="inline-link" href={featuredProjectPage.path}>prescription recognition project</Link> covers data preparation, preprocessing, model evaluation, OCR integration and backend APIs. I also worked on the NLP engine for a citation verification prototype and built a C++/Qt6 factory monitoring dashboard.</p>
          <Link className="case-return" href={pages.projects.path}>Browse project case studies</Link>
        </section>
        <section data-reveal>
          <h2>Hackathon participation</h2>
          <p>I participated in Byte Quest, a 24-hour AI coding challenge organized by Ramdeobaba University in 2026. My résumé also records team-based AI, NLP and automation hackathons that involved Git collaboration and presenting technical solutions.</p>
          <Link className="case-return" href={pages.achievements.path}>See certifications and participation</Link>
        </section>
        <a className="case-return" href="/Bibek_Kumar_Sah.pdf" download>Download résumé (PDF)</a>
      </div>
    </PortfolioPage>
  );
}

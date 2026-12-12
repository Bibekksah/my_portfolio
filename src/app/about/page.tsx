import Link from "next/link";
import { PortfolioPage } from "@/components/PortfolioPage";
import { profile } from "@/data/profile";
import { pageMetadata, pages, portrait } from "@/lib/seo";

export const metadata = pageMetadata(pages.about);

export default function AboutPage() {
  return (
    <PortfolioPage page={pages.about} heading="About Bibek Kumar Sah" scene="about"
      subtitle="I study computer science and engineering and build projects in applied AI, OCR and backend software.">
      <div className="case-layout">
        <aside className="bio-sidebar" aria-label="Education and profiles">
          {/* This responsive WebP is served directly by Workers Static Assets. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/bibek-kumar-sah-480.webp" width={480} height={640} alt={portrait.alt} loading="lazy" decoding="async" />
          <p>{profile.college}<br />Expected graduation in {profile.expectedGraduation}</p>
          <a className="inline-link" href={profile.links.github}>GitHub</a>
          <a className="inline-link" href={profile.links.linkedin}>LinkedIn</a>
        </aside>
        <div className="case-content">
          <section data-reveal>
            <h2>Biography</h2>
            <p>{profile.about}</p>
            <p>{profile.philosophy}</p>
          </section>
          <section data-reveal>
            <h2>Areas of focus</h2>
            <p>I’m interested in how a model’s output becomes something a person can inspect and act on. My project work brings together data preparation, model evaluation, and the software that connects those steps.</p>
            <ul className="contribution-list">{profile.skills[1].items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </section>
          <Link className="case-return" href={pages.experience.path}>Education and project experience</Link>
        </div>
      </div>
    </PortfolioPage>
  );
}

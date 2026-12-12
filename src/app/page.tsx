import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Download, Github, Linkedin, MoveUpRight } from "lucide-react";
import { ProjectFeature } from "@/components/ProjectFeature";
import { ContactComposer } from "@/components/ContactComposer";
import { AsciiPortrait } from "@/components/AsciiPortrait";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";
import { JsonLd } from "@/components/JsonLd";
import { homepageSchema, pageMetadata, pages, portrait } from "@/lib/seo";

export const metadata = pageMetadata(pages.home);

const approach = [
  { title: "Understand", text: "Start with the problem, the people affected, and what a useful result would mean." },
  { title: "Explore", text: "Inspect the data, research approaches, and make assumptions visible before building." },
  { title: "Build", text: "Connect the model and software into a small, testable working flow." },
  { title: "Evaluate", text: "Look for failure cases, check limitations, and improve the parts that need it." },
];

export default function HomePage() {
  return (
    <main id="main">
      <JsonLd data={homepageSchema()} />
      <section className="hero page-shell" id="home" aria-labelledby="hero-title" data-particle-scene="hero">
        <div className="hero-copy" data-reveal>
          <div className="hero-prelude">
            <span className="hero-monogram" aria-hidden="true">b.</span>
            <span className="hero-rule" aria-hidden="true" />
            <span className="hero-kicker"><span className="signal-dot" /> AI/ML ENGINEERING · CSE ’27</span>
          </div>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-tagline">
            <span>Building intelligent systems<span className="accent-mark">.</span></span>
            <em>Learning by building.</em>
          </p>
          <p className="hero-intro">{profile.introduction}</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="#work">Explore my work <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link className="button button-quiet" href="#contact">Start a conversation <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <Link className="button button-quiet" href="/Bibek_Kumar_Sah.pdf" download="Bibek_Kumar_Sah.pdf">
              Download resume <Download size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <a href={profile.links.github} target="_blank" rel="noreferrer"><Github size={16} aria-hidden="true" /> GitHub</a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} aria-hidden="true" /> LinkedIn</a>
            <a href={profile.links.x} target="_blank" rel="noreferrer">X <MoveUpRight size={13} aria-hidden="true" /></a>
            <a href={`mailto:${profile.links.email}`}>Email <MoveUpRight size={13} aria-hidden="true" /></a>
          </div>
        </div>

        <div className="hero-portrait-wrap" data-reveal>
          <div className="portrait-frame">
            <AsciiPortrait alt={portrait.alt} />
            <div className="portrait-shine" />
            <div className="portrait-caption">
              <span className="portrait-caption-label">CURRENTLY EXPLORING</span>
              <strong>OCR + machine learning</strong>
              <span className="caption-rule" />
              <small>From handwritten input to reviewable predictions</small>
            </div>
          </div>
        </div>

        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={20} aria-hidden="true" /></a>
      </section>

      <section className="section about-section page-shell" id="about" aria-labelledby="about-title" data-particle-scene="about">
        <SectionHeading id="about-title" eyebrow="A little about me" title="Curiosity, made practical." description="I learn best by making an idea work, then finding out where it breaks." />
        <div className="about-grid">
          <div className="about-main" data-reveal>
            <h3>I’m building my foundations in intelligent software.</h3>
            <p>{profile.about}</p>
            <p>{profile.philosophy}</p>
            <Link className="case-return" href={pages.about.path}>Read my biography <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <aside className="education-card" data-reveal aria-label="Education">
            <div className="card-overline"><span>EDUCATION</span></div>
            <div className="education-glyph" aria-hidden="true">B.Tech</div>
            <h3>Computer Science &amp; Engineering</h3>
            <p>Specialization in Artificial Intelligence and Machine Learning</p>
            <div className="education-meta"><span>Expected graduation</span><strong>{profile.expectedGraduation}</strong></div>
          </aside>
        </div>
      </section>

      <section className="section work-section page-shell" id="work" aria-labelledby="work-title" data-particle-scene="projects">
        <SectionHeading
          id="work-title"
          eyebrow="Selected work"
          title="A problem worth working through."
          description="I’m prioritizing depth over a long list. This ongoing academic project is where I’m learning to connect data, models, and software into one workflow."
        />
        <ProjectFeature />
        <div className="experiments-grid" aria-label="More projects and experiments">
          {profile.experiments.map((experiment) => (
            <article className="experiment-card" key={experiment.title} data-reveal>
              <div className="experiment-top">
                <span>PROJECT NOTE</span>
                {experiment.url !== profile.links.github && (
                  <a href={experiment.url} target="_blank" rel="noreferrer" aria-label={`View ${experiment.title} on GitHub`}>
                    <Github size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
              <p className="eyebrow">{experiment.type}</p>
              <h3><Link href={`/projects/${experiment.slug}`} prefetch={false}>{experiment.title}</Link></h3>
              <p className="experiment-description">{experiment.description}</p>
              <div className="project-tags">{experiment.stack.map((item) => <span key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
        <div className="more-work-note" data-reveal>
          <span>MORE CODE &amp; EXPERIMENTS</span>
          <p>Read more about how the projects work and what each one can demonstrate.</p>
          <Link href={pages.projects.path}>Browse all projects <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="section approach-section" id="approach" aria-labelledby="approach-title" data-particle-scene="quiet">
        <div className="page-shell">
          <SectionHeading id="approach-title" eyebrow="How I approach a problem" title="From a question to something testable." description="A practical loop shaped by the work I’m doing now." />
          <div className="approach-grid">
            {approach.map((step) => (
              <article className="approach-step" key={step.title} data-reveal>
                <div className="approach-marker" aria-hidden="true"><span /></div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <p className="approach-footnote"><span>*</span> This is a working approach, not a claim of production deployment experience.</p>
        </div>
      </section>

      <section className="section skills-section page-shell" id="skills" aria-labelledby="skills-title" data-particle-scene="skills">
        <SectionHeading id="skills-title" eyebrow="Tools & learning" title="What I use. What I’m exploring." description="A snapshot of hands-on project tools alongside the areas I want to understand more deeply." />
        <div className="skills-grid">
          {profile.skills.map((group) => (
            <article className="skill-group" key={group.title} data-reveal>
              <h3>{group.title}</h3>
              <p>{group.note}</p>
              <ul className="skill-tags">
                {group.items.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section journey-section page-shell" id="journey" aria-labelledby="journey-title" data-particle-scene="quiet">
        <SectionHeading id="journey-title" eyebrow="The path so far" title="Learning through real constraints." description="My current journey is academic and project-based, with room to keep growing." />
        <div className="journey-list">
          <article className="journey-item" data-reveal>
            <div className="journey-date">NOW <span>— {profile.expectedGraduation}</span></div>
            <div className="journey-marker" aria-hidden="true" />
            <div className="journey-content">
              <p className="eyebrow">EDUCATION</p>
              <h3>B.Tech · Computer Science &amp; Engineering</h3>
              <p>Specializing in Artificial Intelligence and Machine Learning. Expected graduation in {profile.expectedGraduation}.</p>
            </div>
            <span className="journey-kind">ACADEMIC</span>
          </article>
          <article className="journey-item" data-reveal>
            <div className="journey-date">IN PROGRESS</div>
            <div className="journey-marker" aria-hidden="true" />
            <div className="journey-content">
              <p className="eyebrow">ENGINEERING PROJECT</p>
              <h3>{profile.project.title}</h3>
              <p>Exploring data preparation, OCR integration, model evaluation, and backend APIs. Further validation remains necessary.</p>
              <Link className="inline-link" href={`/projects/${profile.project.slug}`}>Project details <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
            <span className="journey-kind">ONGOING</span>
          </article>
        </div>
        <Link className="case-return" href={pages.experience.path}>Education and experience <ArrowRight size={15} aria-hidden="true" /></Link>
      </section>

      <section className="section focus-section" id="focus" aria-labelledby="focus-title" data-particle-scene="quiet">
        <div className="page-shell focus-layout">
          <div>
            <SectionHeading id="focus-title" eyebrow="What’s next" title="Keep exploring. Build with care." description="Topics I want to explore through future projects." />
          </div>
          <div className="focus-list">
            {profile.focus.map((item) => (
              <div className="focus-item" key={item} data-reveal><p>{item}</p><ArrowUpRight size={15} aria-hidden="true" /></div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section page-shell" id="contact" aria-labelledby="contact-title" data-particle-scene="contact">
        <div className="contact-panel" data-reveal>
          <div className="contact-topline"><span>CONNECTIONS</span><span className="contact-pulse"><i /> OPEN TO A CONVERSATION</span></div>
          <div className="contact-content">
            <div>
              <p className="eyebrow">Let’s connect</p>
              <h2 id="contact-title">Good ideas grow<br /><em>when they’re shared.</em></h2>
            </div>
            <div className="contact-copy">
              <p>Whether you’re building something interesting, exploring AI, looking for a collaborator, or simply want to exchange ideas, I’d be glad to connect.</p>
              <div className="contact-actions">
                <a className="button button-primary" href={profile.links.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
                <a className="button button-quiet" href={`mailto:${profile.links.email}`}>Email me <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
          <ContactComposer />
          <div className="contact-bottom"><span>RECRUITERS · BUILDERS · RESEARCHERS · CURIOUS PEOPLE</span><span>OPEN TO MEANINGFUL CONNECTIONS</span></div>
        </div>
      </section>
    </main>
  );
}

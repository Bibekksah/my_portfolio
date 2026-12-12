import { ContactComposer } from "@/components/ContactComposer";
import { PortfolioPage } from "@/components/PortfolioPage";
import { profile } from "@/data/profile";
import { pageMetadata, pages } from "@/lib/seo";

export const metadata = pageMetadata(pages.contact);

export default function ContactPage() {
  return (
    <PortfolioPage page={pages.contact} heading="Contact Bibek Kumar Sah" scene="contact"
      subtitle="Get in touch about entry-level AI and machine learning roles, research discussions or project collaboration.">
      <section className="contact-panel" aria-labelledby="contact-options-heading">
        <h2 id="contact-options-heading">Send a message</h2>
        <p>Email <a className="inline-link" href={`mailto:${profile.links.email}`}>{profile.links.email}</a> or connect on <a className="inline-link" href={profile.links.linkedin}>LinkedIn</a>.</p>
        <ContactComposer />
      </section>
    </PortfolioPage>
  );
}

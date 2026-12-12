import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" className="case-study page-shell">
      <header className="case-hero">
        <h1>Page not found</h1>
        <p className="case-lede">Check the address or browse the portfolio from the homepage.</p>
        <Link className="button button-quiet" href="/">Return to the homepage</Link>
      </header>
    </main>
  );
}

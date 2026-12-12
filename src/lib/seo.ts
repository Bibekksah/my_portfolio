import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { productionOrigin, siteUrl } from "@/lib/site-url";

export const portrait = {
  path: "/images/bibek-kumar-sah.webp",
  alt: "Bibek Kumar Sah wearing glasses and a black sweater over a white collared shirt",
} as const;

export const socialImage = {
  url: "/images/bibek-kumar-sah-social.png",
  width: 1200,
  height: 630,
  alt: "Bibek Kumar Sah, AI and machine learning portfolio",
} as const;

export const pages = {
  home: {
    path: "/",
    title: "Bibek Kumar Sah | AI & Machine Learning Portfolio",
    description: "Bibek Kumar Sah is a Computer Science and Engineering student working on machine learning, computer vision and OCR. Explore his projects, case studies and technical journal.",
  },
  about: {
    path: "/about",
    title: "About Bibek Kumar Sah",
    description: "Meet Bibek Kumar Sah, a Computer Science and Engineering student at SVCET, Chittoor, exploring applied AI, OCR, computer vision and backend engineering.",
  },
  projects: {
    path: "/projects",
    title: "Projects and Case Studies",
    description: "Explore Bibek Kumar Sah’s projects in handwritten prescription recognition, SCADA monitoring, citation verification and machine learning.",
  },
  experience: {
    path: "/experience",
    title: "Education and Project Experience",
    description: "Read about Bibek Kumar Sah’s AI and machine learning studies, academic research, and team-based hackathon participation.",
  },
  achievements: {
    path: "/achievements",
    title: "Achievements and Certifications",
    description: "Explore Bibek Kumar Sah’s PrepInsta Python course certificate, UiPath workshop and Byte Quest 2026 hackathon participation.",
  },
  blog: {
    path: "/blog",
    title: "Technical Blog and Research Journal",
    description: "Engineering notes by Bibek Kumar Sah on OCR, model evaluation, and desktop monitoring systems.",
  },
  contact: {
    path: "/contact",
    title: "Contact Bibek Kumar Sah",
    description: "Contact Bibek Kumar Sah about entry-level AI and machine learning roles, research discussions or software project collaboration.",
  },
} as const;

export type PageInfo = {
  path: string;
  title: string;
  description: string;
};

type ArticleDates = { published: string; modified?: string };

export function pageMetadata(page: PageInfo, article?: Partial<ArticleDates>): Metadata {
  const isHome = page.path === "/";
  const url = siteUrl(page.path);
  const socialTitle = isHome || page.title.includes(profile.name) ? page.title : `${page.title} | ${profile.name}`;
  const openGraph = {
    title: socialTitle,
    description: page.description,
    url,
    siteName: profile.name,
    locale: "en_US",
    images: [{ ...socialImage, url: siteUrl(socialImage.url) }],
  };

  return {
    title: isHome || page.title.includes(profile.name) ? { absolute: page.title } : page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: article
      ? { ...openGraph, type: "article", authors: [siteUrl(pages.about.path)], publishedTime: article.published, modifiedTime: article.modified }
      : { ...openGraph, type: isHome ? "profile" : "website" },
    twitter: {
      card: "summary_large_image",
      creator: profile.xHandle,
      title: socialTitle,
      description: page.description,
      images: openGraph.images,
    },
  };
}

const personId = `${productionOrigin}/#person`;
const websiteId = `${productionOrigin}/#website`;

export function homepageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl("/"),
        name: profile.name,
        description: pages.home.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": siteUrl("/#profile"),
        url: siteUrl("/"),
        name: profile.name,
        description: pages.home.description,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        url: siteUrl(pages.about.path),
        name: profile.name,
        image: siteUrl(portrait.path),
        description: profile.introduction,
        jobTitle: "Computer Science and Engineering student",
        affiliation: { "@type": "CollegeOrUniversity", name: profile.college },
        knowsAbout: ["Artificial intelligence", "Machine learning", "Computer vision", "Optical character recognition", "Python"],
        sameAs: [profile.links.github, profile.links.linkedin, profile.links.x],
      },
    ],
  };
}

export function articleSchema(page: PageInfo, dates?: ArticleDates) {
  const url = siteUrl(page.path);
  return {
    "@context": "https://schema.org",
    "@type": dates ? "BlogPosting" : "Article",
    "@id": `${url}#article`,
    url,
    headline: page.title,
    description: page.description,
    image: siteUrl(socialImage.url),
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@type": "Person", "@id": personId, name: profile.name, url: siteUrl(pages.about.path) },
    ...(dates && { datePublished: dates.published, dateModified: dates.modified ?? dates.published }),
  };
}

import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import '../styles/main.scss';
import LenisScroll from '@/components/common/LenisScroll';
import BackgroundCanvas from '@/components/common/BackgroundCanvas';
import CustomCursor from '@/components/common/CustomCursor';
import { portfolioData } from '@/data/portfolioData';

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700']
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600']
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600']
});

export const metadata: Metadata = {
  title: 'Bibek Kumar Sah — Artificial Intelligence & Machine Learning Engineer',
  description:
    'Engineering portfolio of Bibek Kumar Sah. AI/ML Engineer specializing in Deep Learning, Computer Vision, Handwritten Prescription OCR, NLP Verification, and C++/Qt6 Systems.',
  keywords: [
    'Bibek Kumar Sah',
    'AI/ML Engineer',
    'Machine Learning Engineer',
    'Computer Vision',
    'Deep Learning',
    'PaddleOCR',
    'FastAPI',
    'C++ Qt6',
    'Python Developer',
    'Chittoor',
    'SVCET'
  ],
  authors: [{ name: 'Bibek Kumar Sah', url: 'https://github.com/Bibekksah' }],
  creator: 'Bibek Kumar Sah',
  metadataBase: new URL('https://bibekksah.com'),
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title: 'Bibek Kumar Sah — Artificial Intelligence & Machine Learning Engineer',
    description:
      'Transforming complex ideas into resilient intelligent systems. Computer Vision, OCR Document Intelligence, NLP Verification, and C++/Qt6 SCADA systems.',
    url: 'https://bibekksah.com',
    siteName: 'Bibek Kumar Sah Portfolio',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/profile-noir.jpg',
        width: 1200,
        height: 630,
        alt: 'Bibek Kumar Sah — AI/ML Engineer'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bibek Kumar Sah — Artificial Intelligence & Machine Learning Engineer',
    description:
      'AI/ML Engineer specializing in Deep Learning, Computer Vision, Handwritten Prescription OCR, and C++/Qt6 systems.',
    creator: '@Bibek_Kumar_Sah',
    images: ['/images/profile-noir.jpg']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  }
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: portfolioData.personal.fullName,
  jobTitle: portfolioData.personal.designation,
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Sri Venkateswara College of Engineering and Technology (Autonomous), Chittoor'
  },
  url: 'https://bibekksah.com',
  sameAs: [
    portfolioData.personal.githubUrl,
    portfolioData.personal.linkedinUrl,
    portfolioData.personal.xUrl
  ],
  email: portfolioData.personal.contactEmail,
  telephone: portfolioData.personal.contactPhone,
  image: 'https://bibekksah.com/images/profile-noir.jpg',
  description: portfolioData.personal.bioOverview,
  knowsAbout: [
    'Artificial Intelligence',
    'Machine Learning',
    'Deep Learning',
    'Computer Vision',
    'PaddleOCR',
    'Natural Language Processing',
    'FastAPI',
    'C++',
    'Qt6',
    'SCADA Systems',
    'Python'
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <div className="film-grain" aria-hidden="true" />
        <div className="cinematic-vignette" aria-hidden="true" />
        <BackgroundCanvas />
        <CustomCursor />
        <LenisScroll>{children}</LenisScroll>
      </body>
    </html>
  );
}

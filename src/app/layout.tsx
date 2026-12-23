import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { FAQS, PROJECTS } from "@/data/portfolio";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://portfolio-dishant-singh.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  category: "Technology",
  title: "Dishant Singh — Co-Founder of ORIGIN AI, InsightX Research & Origin Agency",
  description:
    "Official portfolio of Dishant Singh (@DishantSingh-Inventor), Indian tech entrepreneur, AI & robotics hardware inventor, and Co-Founder of ORIGIN AI, InsightX Research, Origin Agency, and Orionova in New Delhi, India.",
  keywords: [
    "Dishant Singh",
    "Dishant Singh portfolio",
    "DishantSingh-Inventor",
    "Dishant Singh New Delhi",
    "Dishant Singh ORIGIN AI",
    "Dishant Singh InsightX Research",
    "Dishant Singh Origin Agency",
    "Dishant Singh Orionova",
    "Bhardwaj Prasad Sutara",
    "Vikas Singh",
    "AI Inventor India",
    "EdgeAI Robotics",
  ],
  authors: [{ name: "Dishant Singh", url: SITE_URL }],
  creator: "Dishant Singh",
  publisher: "Dishant Singh",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Dishant Singh — Entrepreneur, AI & Robotics Inventor | Co-Founder of ORIGIN AI",
    description:
      "Official portfolio of Dishant Singh (New Delhi, India). Co-Founder of ORIGIN AI, InsightX Research & Origin Agency alongside Bhardwaj Prasad Sutara.",
    url: SITE_URL,
    siteName: "Dishant Singh",
    locale: "en_IN",
    type: "profile",
    firstName: "Dishant",
    lastName: "Singh",
    username: "DishantSingh-Inventor",
    images: [
      {
        url: "/dishant-singh.jpg",
        width: 800,
        height: 800,
        alt: "Dishant Singh — Co-Founder of ORIGIN AI, InsightX Research & Origin Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dishant Singh — Co-Founder of ORIGIN AI, InsightX Research & Origin Agency",
    description:
      "AI & EdgeAI hardware inventor, tech entrepreneur, and co-founder in New Delhi, India.",
    images: ["/dishant-singh.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  verification: {
    google: "zp1XLpa8xqvnhU_-h9KA6MC7qXZpQnwv8DgsJUoqkqc",
  },
};

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PROFILE_PAGE_ID = `${SITE_URL}/#profilepage`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: "Dishant Singh — Official Portfolio",
      alternateName: "DishantSingh-Inventor",
      description:
        "Official website and entity profile of Dishant Singh (@DishantSingh-Inventor), New Delhi-based tech entrepreneur, AI & robotics hardware inventor, and Co-Founder of ORIGIN AI, InsightX Research, Origin Agency, and Orionova.",
      inLanguage: "en-IN",
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "ProfilePage",
      "@id": PROFILE_PAGE_ID,
      url: `${SITE_URL}/`,
      name: "Dishant Singh — Co-Founder of ORIGIN AI, InsightX Research & Origin Agency",
      description:
        "Official profile page of Dishant Singh (@DishantSingh-Inventor), covering co-founded ventures, AI and robotics hardware builds, open-source software, and verified profiles.",
      inLanguage: "en-IN",
      dateModified: "2026-12-23",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": PERSON_ID },
      mainEntity: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Dishant Singh",
      givenName: "Dishant",
      familyName: "Singh",
      identifier: "DishantSingh-Inventor",
      alternateName: [
        "DishantSingh-Inventor",
        "Dishant Singh Origin AI",
        "Dishant Singh New Delhi",
      ],
      description:
        "Dishant Singh is an Indian tech entrepreneur, AI and robotics hardware inventor, and Co-Founder of ORIGIN AI, InsightX Research, Origin Agency, and Orionova based in New Delhi, India.",
      disambiguatingDescription:
        "New Delhi-based entrepreneur and @DishantSingh-Inventor on GitHub; co-founder of ORIGIN AI, InsightX Research, and Origin Agency with Bhardwaj Prasad Sutara and Vikas Singh.",
      image: {
        "@type": "ImageObject",
        url: `${SITE_URL}/dishant-singh.jpg`,
        width: 800,
        height: 800,
        caption: "Dishant Singh — Co-Founder of ORIGIN AI, InsightX Research & Origin Agency",
      },
      url: `${SITE_URL}/`,
      mainEntityOfPage: { "@id": PROFILE_PAGE_ID },
      jobTitle: "Co-Founder — ORIGIN AI, InsightX Research & Origin Agency",
      hasOccupation: [
        { "@type": "Occupation", name: "Tech Entrepreneur" },
        { "@type": "Occupation", name: "AI & Robotics Hardware Inventor" },
        { "@type": "Occupation", name: "Full-Stack Web & SaaS Developer" },
      ],
      email: "mailto:dishantsingh11223@gmail.com",
      telephone: "+91-8588883189",
      homeLocation: {
        "@type": "Place",
        name: "New Delhi, India",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "New Delhi",
        addressCountry: "IN",
      },
      nationality: {
        "@type": "Country",
        name: "India",
      },
      affiliation: [
        { "@type": "Organization", name: "ORIGIN AI", url: "https://origin.dino.icu" },
        {
          "@type": "Organization",
          name: "InsightX Research",
          url: "https://origin.dino.icu",
        },
        {
          "@type": "Organization",
          name: "Origin Agency",
          url: "https://theorigin-agency.vercel.app/",
        },
        {
          "@type": "Organization",
          name: "Orionova",
          url: `${SITE_URL}/`,
        },
      ],
      colleague: [
        {
          "@type": "Person",
          name: "Bhardwaj Prasad Sutara",
          url: "https://origin.dino.icu",
        },
        { "@type": "Person", name: "Vikas Singh" },
      ],
      knowsAbout: [
        "Artificial Intelligence",
        "Agentic AI",
        "EdgeAI",
        "Robotics",
        "ESP32",
        "Raspberry Pi",
        "Next.js",
        "Python",
        "Website SEO",
        "Influencer Marketing",
      ],
      sameAs: [
        "https://www.linkedin.com/in/dishant-singh-2b8090397/",
        "https://github.com/DishantSingh-Inventor",
        "https://www.instagram.com/dishugamersssssssz/",
        "https://origin.dino.icu",
        "https://theorigin-agency.vercel.app/",
        "https://talk-to-shifu.vercel.app",
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#projects`,
      name: "Selected Hardware, Robotics & AI Projects by Dishant Singh",
      itemListElement: PROJECTS.map((proj, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": proj.schemaType || "CreativeWork",
          name: proj.name,
          description: proj.description,
          url: proj.url,
          author: { "@id": PERSON_ID },
          ...(proj.schemaType === "SoftwareSourceCode"
            ? { codeRepository: proj.url }
            : {}),
          ...(proj.schemaType === "WebApplication"
            ? { applicationCategory: "BusinessApplication" }
            : {}),
        },
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      about: { "@id": PERSON_ID },
      mainEntity: FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans bg-[#F4F5F7] text-[#09090B] antialiased selection:bg-[#00FF66] selection:text-[#09090B] min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}

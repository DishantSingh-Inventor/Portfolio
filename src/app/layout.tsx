import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { FAQS } from "@/data/portfolio";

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
    canonical: `${SITE_URL}/`,
  },
  title: "Dishant Singh — Co-Founder of ORIGIN AI, InsightX Research & Origin Agency",
  description:
    "Official portfolio of Dishant Singh (@DishantSingh-Inventor), Indian tech entrepreneur, AI & robotics hardware inventor, and Co-Founder of ORIGIN AI, InsightX Research, Origin Agency, and Orionova in New Delhi, India.",
  keywords: [
    "Dishant Singh",
    "DishantSingh-Inventor",
    "Dishant Singh ORIGIN AI",
    "Dishant Singh InsightX Research",
    "Dishant Singh Origin Agency",
    "Dishant Singh Orionova",
    "Bhardwaj Prasad Sutara",
    "Vikas Singh",
    "AI Inventor India",
    "EdgeAI Robotics",
    "New Delhi Entrepreneur",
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
    google: "p_ZYsygeOepIWr9zfl1Q6hpc8S6YQv4gIuAOTawQXWU",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Dishant Singh",
  alternateName: ["DishantSingh-Inventor", "Dishant Singh Origin AI"],
  description:
    "Dishant Singh is an Indian tech entrepreneur, AI and robotics hardware inventor, and Co-Founder of ORIGIN AI, InsightX Research, Origin Agency, and Orionova based in New Delhi, India.",
  image: {
    "@type": "ImageObject",
    url: `${SITE_URL}/dishant-singh.jpg`,
    caption: "Dishant Singh — Co-Founder of ORIGIN AI, InsightX Research & Origin Agency",
  },
  url: SITE_URL,
  jobTitle: "Co-Founder — ORIGIN AI, InsightX Research & Origin Agency",
  email: "mailto:dishantsingh11223@gmail.com",
  telephone: "+91-8588883189",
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
    { "@type": "Organization", name: "InsightX Research" },
    {
      "@type": "Organization",
      name: "Origin Agency",
      url: "https://github.com/DishantSingh-Inventor/OriginAgency",
    },
    { "@type": "Organization", name: "Orionova" },
  ],
  colleague: [
    { "@type": "Person", name: "Bhardwaj Prasad Sutara", url: "https://origin.dino.icu" },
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
    "Website SEO",
    "Influencer Marketing",
  ],
  sameAs: [
    "https://www.linkedin.com/in/dishant-singh-2b8090397/",
    "https://github.com/DishantSingh-Inventor",
    "https://www.instagram.com/dishugamersssssssz/",
    "https://origin.dino.icu",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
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

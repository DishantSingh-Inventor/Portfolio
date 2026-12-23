export interface Venture {
  name: string;
  role: string;
  tag: string;
  coFounders: string;
  description: string;
  url: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface Project {
  name: string;
  category: string;
  stack: string[];
  description: string;
  url: string;
  schemaType?: "SoftwareSourceCode" | "WebApplication" | "CreativeWork";
}

export interface OfficialProfile {
  label: string;
  platform: string;
  handle: string;
  url: string;
}

export const OFFICIAL_PROFILES: OfficialProfile[] = [
  {
    label: "Dishant Singh — Official Portfolio",
    platform: "Website",
    handle: "portfolio-dishant-singh.vercel.app",
    url: "https://portfolio-dishant-singh.vercel.app/",
  },
  {
    label: "Dishant Singh on LinkedIn",
    platform: "LinkedIn",
    handle: "dishant-singh-2b8090397",
    url: "https://www.linkedin.com/in/dishant-singh-2b8090397/",
  },
  {
    label: "Dishant Singh on GitHub (@DishantSingh-Inventor)",
    platform: "GitHub",
    handle: "@DishantSingh-Inventor",
    url: "https://github.com/DishantSingh-Inventor",
  },
  {
    label: "Dishant Singh on Instagram",
    platform: "Instagram",
    handle: "@dishugamersssssssz",
    url: "https://www.instagram.com/dishugamersssssssz/",
  },
  {
    label: "ORIGIN AI — Official Platform",
    platform: "Company",
    handle: "origin.dino.icu",
    url: "https://origin.dino.icu",
  },
  {
    label: "Origin Agency — Creator Marketplace",
    platform: "Company",
    handle: "theorigin-agency.vercel.app",
    url: "https://theorigin-agency.vercel.app/",
  },
];

export const VENTURES: Venture[] = [
  {
    name: "ORIGIN AI",
    role: "Co-Founder",
    tag: "Flagship AI Lab",
    coFounders: "Co-founded with Bhardwaj Prasad Sutara",
    description:
      "Building hybrid online-offline agentic AI systems and autonomous multi-agent workflows engineered to execute real coding, research, and automation tasks end-to-end.",
    url: "https://origin.dino.icu",
    featured: true,
  },
  {
    name: "InsightX Research",
    role: "Co-Founder",
    tag: "Research Publishing",
    coFounders: "Co-founded with Bhardwaj Prasad Sutara",
    description:
      "An open research publishing platform enabling students, developers, and independent researchers to upload and share technical papers after team verification.",
    url: "https://origin.dino.icu",
    featured: true,
  },
  {
    name: "Origin Agency",
    role: "Co-Founder & Partnerships Lead",
    tag: "Creator & Digital Agency",
    coFounders: "With Bhardwaj Prasad Sutara & Vikas Singh",
    description:
      "Creator marketplace & digital agency connecting verified YouTube & Instagram creators (2K to 2M+ reach) with brands alongside Next.js web, SaaS, video, and SEO services.",
    url: "https://theorigin-agency.vercel.app/",
    repoUrl: "https://github.com/DishantSingh-Inventor/OriginAgency",
    featured: true,
  },
  {
    name: "Orionova",
    role: "Founder",
    tag: "Parent Venture",
    coFounders: "Founded by Dishant Singh & Peers",
    description:
      "Youth-led futuristic tech innovation company serving as the umbrella organization across software engineering, AI systems, and research initiatives.",
    url: "https://github.com/DishantSingh-Inventor",
    featured: false,
  },
];

export const PROJECTS: Project[] = [
  {
    name: "International SEO Lead Scraper",
    category: "Open-Source Python",
    stack: ["Python", "SQLite", "SEO Audit", "Public APIs"],
    description:
      "Open-source discovery and on-page SEO audit tool targeting international writers, poets, artists, researchers, content creators, and entrepreneurs across Substack, Wattpad, WordPress, Medium, OpenAlex/ORCID, arXiv, and Product Hunt.",
    url: "https://github.com/DishantSingh-Inventor/international-seo-lead-scraper",
    schemaType: "SoftwareSourceCode",
  },
  {
    name: "Origin Agency Platform",
    category: "Live Web App",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Creator Marketplace"],
    description:
      "Production creator marketplace and digital agency web platform connecting brands with verified YouTube and Instagram creators ranging from 2K to 2M+ reach.",
    url: "https://theorigin-agency.vercel.app/",
    schemaType: "WebApplication",
  },
  {
    name: "Iron-Man-Helmet",
    category: "Hardware & Robotics",
    stack: ["ESP32", "Motorized Visor", "HUD Display", "Camera"],
    description:
      "An ESP32-powered wearable Iron Man helmet engineered with a motorized faceplate, integrated heads-up display (HUD), live camera feed, and programmable lighting.",
    url: "https://github.com/DishantSingh-Inventor/Iron-Man-Helmet",
    schemaType: "SoftwareSourceCode",
  },
  {
    name: "AI-Powered WALL-E",
    category: "AI Robotics",
    stack: ["3D Printing", "Embedded AI", "Robotics"],
    description:
      "A 3D-printed autonomous AI-powered WALL-E robot designed with interactive sensors and intelligent behavior.",
    url: "https://github.com/DishantSingh-Inventor/WALL-E",
    schemaType: "CreativeWork",
  },
  {
    name: "BeastDeck Cyberdeck",
    category: "Portable Computing",
    stack: ["Raspberry Pi", "Rotatable Multi-Display", "Touch Keyboard"],
    description:
      "Multi-function modular cyberdeck powered by a removable Raspberry Pi, dual/rotatable display setup, webcam, and custom touchscreen keyboard.",
    url: "https://github.com/DishantSingh-Inventor/BeastDeck",
    schemaType: "CreativeWork",
  },
  {
    name: "AIEdge DevBoard",
    category: "EdgeAI Hardware",
    stack: ["Custom PCB", "EdgeAI", "Embedded ML"],
    description:
      "A custom hardware development board designed specifically to run compact EdgeAI inference workloads.",
    url: "https://github.com/DishantSingh-Inventor/AIEdge",
    schemaType: "CreativeWork",
  },
  {
    name: "Talk-To-Shifu",
    category: "AI Web App",
    stack: ["Web App", "Vercel", "Conversational AI"],
    description:
      "Interactive web-based AI mentor application deployed live on Vercel for fast conversational guidance.",
    url: "https://talk-to-shifu.vercel.app",
    schemaType: "WebApplication",
  },
  {
    name: "Ben AI & Automation Tools",
    category: "Personal AI",
    stack: ["Python", "Workflows", "Prompt Engineering"],
    description:
      "Personal AI assistant and custom productivity automation scripts built to accelerate research, execution, and daily workflows.",
    url: "https://github.com/DishantSingh-Inventor",
    schemaType: "SoftwareSourceCode",
  },
  {
    name: "DIY Robotics Car Kit",
    category: "STEM Robotics",
    stack: ["Object Detection", "WiFi/BLE", "Robotic Arm"],
    description:
      "Student-friendly DIY robotics kit equipped with computer-vision object detection, WiFi/Bluetooth control, camera view, and a mounted robotic arm.",
    url: "https://github.com/DishantSingh-Inventor",
    schemaType: "CreativeWork",
  },
  {
    name: "Minecraft Tournament Servers",
    category: "Infrastructure",
    stack: ["High-RAM Servers", "Multiplayer", "Creator Events"],
    description:
      "High-memory dedicated game servers engineered for online tournaments and YouTube creator content.",
    url: "https://github.com/DishantSingh-Inventor",
    schemaType: "CreativeWork",
  },
];

export const SKILLS = [
  "Artificial Intelligence",
  "Agentic AI Workflows",
  "Next.js & TypeScript",
  "Python",
  "EdgeAI & ESP32",
  "Robotics Hardware",
  "Website SEO & Growth",
  "SaaS Engineering",
  "Creator Partnerships",
  "Research Publishing",
  "Server Infrastructure",
  "Startup Leadership",
];

export const FAQS = [
  {
    q: "Who is Dishant Singh?",
    a: "Dishant Singh (@DishantSingh-Inventor) is an Indian tech entrepreneur, AI and robotics hardware inventor, and Co-Founder of ORIGIN AI, InsightX Research, Origin Agency, and Orionova, based in New Delhi, India.",
  },
  {
    q: "What did Dishant Singh co-found with Bhardwaj Prasad Sutara?",
    a: "Alongside Bhardwaj Prasad Sutara, Dishant Singh co-founded ORIGIN AI (agentic AI systems at origin.dino.icu) and InsightX Research (team-verified research publishing), and runs Origin Agency (theorigin-agency.vercel.app) together with Bhardwaj and Vikas Singh.",
  },
  {
    q: "What hardware, software, and AI projects has Dishant Singh built?",
    a: "His engineering portfolio includes the ESP32-powered Iron-Man-Helmet, 3D-printed AI-powered WALL-E, BeastDeck Raspberry Pi cyberdeck, AIEdge custom DevBoard, International SEO Lead Scraper, Origin Agency Platform, DIY Object-Detection Robotics Kit, Ben AI, and Talk-To-Shifu.",
  },
  {
    q: "How is Dishant Singh (@DishantSingh-Inventor) identified online?",
    a: "This profile represents Dishant Singh based in New Delhi, India — identifiable by the GitHub handle @DishantSingh-Inventor, LinkedIn profile dishant-singh-2b8090397, Instagram @dishugamersssssssz, and his ventures ORIGIN AI, InsightX Research, Origin Agency, and Orionova.",
  },
  {
    q: "What services does Dishant Singh offer through Origin Agency?",
    a: "Through Origin Agency, Dishant Singh leads creator-brand partnerships (connecting verified YouTube and Instagram creators from 2K to 2M+ reach with brands), Next.js web development, SaaS product engineering, and website SEO.",
  },
  {
    q: "What is Dishant Singh's official website and contact?",
    a: "Dishant Singh's official portfolio is portfolio-dishant-singh.vercel.app. For collaborations, AI engineering, or brand deals, reach him at dishantsingh11223@gmail.com or +91 8588883189.",
  },
];

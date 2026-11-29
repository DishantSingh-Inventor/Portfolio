export interface Venture {
  name: string;
  role: string;
  tag: string;
  coFounders: string;
  description: string;
  url: string;
  featured?: boolean;
}

export interface Project {
  name: string;
  category: string;
  stack: string[];
  description: string;
  url: string;
}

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
    url: "https://github.com/DishantSingh-Inventor/OriginAgency",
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
    name: "Iron-Man-Helmet",
    category: "Hardware & Robotics",
    stack: ["ESP32", "Motorized Visor", "HUD Display", "Camera"],
    description:
      "An ESP32-powered wearable Iron Man helmet engineered with a motorized faceplate, integrated heads-up display (HUD), live camera feed, and programmable lighting.",
    url: "https://github.com/DishantSingh-Inventor/Iron-Man-Helmet",
  },
  {
    name: "AI-Powered WALL-E",
    category: "AI Robotics",
    stack: ["3D Printing", "Embedded AI", "Robotics"],
    description:
      "A 3D-printed autonomous AI-powered WALL-E robot designed with interactive sensors and intelligent behavior.",
    url: "https://github.com/DishantSingh-Inventor/WALL-E",
  },
  {
    name: "BeastDeck Cyberdeck",
    category: "Portable Computing",
    stack: ["Raspberry Pi", "Rotatable Multi-Display", "Touch Keyboard"],
    description:
      "Multi-function modular cyberdeck powered by a removable Raspberry Pi, dual/rotatable display setup, webcam, and custom touchscreen keyboard.",
    url: "https://github.com/DishantSingh-Inventor/BeastDeck",
  },
  {
    name: "AIEdge DevBoard",
    category: "EdgeAI Hardware",
    stack: ["Custom PCB", "EdgeAI", "Embedded ML"],
    description:
      "A custom hardware development board designed specifically to run compact EdgeAI inference workloads.",
    url: "https://github.com/DishantSingh-Inventor/AIEdge",
  },
  {
    name: "Talk-To-Shifu",
    category: "AI Web App",
    stack: ["Web App", "Vercel", "Conversational AI"],
    description:
      "Interactive web-based AI mentor application deployed live on Vercel for fast conversational guidance.",
    url: "https://talk-to-shifu.vercel.app",
  },
  {
    name: "Ben AI & Automation Tools",
    category: "Personal AI",
    stack: ["Python", "Workflows", "Prompt Engineering"],
    description:
      "Personal AI assistant and custom productivity automation scripts built to accelerate research, execution, and daily workflows.",
    url: "https://github.com/DishantSingh-Inventor",
  },
  {
    name: "DIY Robotics Car Kit",
    category: "STEM Robotics",
    stack: ["Object Detection", "WiFi/BLE", "Robotic Arm"],
    description:
      "Student-friendly DIY robotics kit equipped with computer-vision object detection, WiFi/Bluetooth control, camera view, and a mounted robotic arm.",
    url: "https://github.com/DishantSingh-Inventor",
  },
  {
    name: "Minecraft Tournament Servers",
    category: "Infrastructure",
    stack: ["High-RAM Servers", "Multiplayer", "Creator Events"],
    description:
      "High-memory dedicated game servers engineered for online tournaments and YouTube creator content.",
    url: "https://github.com/DishantSingh-Inventor",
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
    a: "Alongside Bhardwaj Prasad Sutara, Dishant Singh co-founded ORIGIN AI (agentic AI systems at origin.dino.icu) and InsightX Research (team-verified research publishing), and runs Origin Agency together with Bhardwaj and Vikas Singh.",
  },
  {
    q: "What hardware and AI projects has Dishant Singh built?",
    a: "His engineering portfolio includes the ESP32-powered Iron-Man-Helmet, 3D-printed AI-powered WALL-E, BeastDeck Raspberry Pi cyberdeck, AIEdge custom DevBoard, DIY Object-Detection Robotics Kit, Ben AI, and Talk-To-Shifu.",
  },
];

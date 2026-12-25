import React from "react";
import {
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Code2,
  Cpu,
  Globe2,
  Terminal,
  Rocket,
  Layers,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import {
  VENTURES,
  PROJECTS,
  SKILLS,
  FAQS,
  OFFICIAL_PROFILES,
} from "@/data/portfolio";

export default function PortfolioHome() {
  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#09090B]">
      {/* Dark Navigation Header with Neon Green Bottom Border */}
      <header className="sticky top-0 z-50 bg-[#09090B] text-white border-b-2 border-[#00FF66]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center bg-[#09090B] border-2 border-[#00FF66] font-black text-base tracking-tighter rounded-[2px]">
              <span className="text-white">D</span>
              <span className="text-[#00FF66]">S</span>
            </div>
            <div>
              <span className="text-base font-extrabold tracking-tight text-white block leading-none">
                DISHANT SINGH
              </span>
              <span className="text-[11px] font-mono text-[#00FF66]">
                @DishantSingh-Inventor
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-zinc-300">
            <a href="#about" className="hover:text-[#00FF66] transition">
              About
            </a>
            <a href="#companies" className="hover:text-[#00FF66] transition">
              Companies
            </a>
            <a href="#projects" className="hover:text-[#00FF66] transition">
              Projects
            </a>
            <a href="#skills" className="hover:text-[#00FF66] transition">
              Skills
            </a>
            <a href="#faq" className="hover:text-[#00FF66] transition">
              Quick Info
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="https://origin.dino.icu"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 border border-zinc-700 bg-zinc-900 hover:border-[#00FF66] px-3 py-1.5 text-xs font-bold text-white rounded-[2px] transition"
            >
              <span>ORIGIN AI</span>
              <ExternalLink className="h-3 w-3 text-[#00FF66]" />
            </a>
            <a
              href="#contact"
              className="bg-[#00FF66] hover:bg-[#00e05a] text-[#09090B] px-3.5 py-1.5 text-xs font-black uppercase tracking-wide rounded-[2px] transition"
            >
              Contact
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6">
        {/* HERO SECTION — White Box + Neon Bright Green Highlight + Dark Contrast Accent Box */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Main Left Profile Box */}
          <div className="lg:col-span-8 sharp-box-neon p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="shrink-0">
                <img
                  src="/dishant-singh.jpg"
                  alt="Dishant Singh — Co-Founder of ORIGIN AI, InsightX Research, and Origin Agency"
                  className="w-36 h-36 sm:w-44 sm:h-44 object-cover border-2 border-[#09090B] outline outline-2 outline-[#00FF66] rounded-[2px]"
                />
              </div>

              <div className="flex-1">
                <div className="inline-flex items-center gap-1.5 bg-[#09090B] text-[#00FF66] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider rounded-[2px] mb-2.5">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>ENTREPRENEUR &bull; AI &amp; ROBOTICS INVENTOR</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#09090B] leading-none">
                  Dishant Singh
                </h1>

                <p className="mt-2 text-sm sm:text-base font-extrabold text-[#15803D]">
                  Co-Founder — ORIGIN AI, InsightX Research, Origin Agency &amp; Orionova
                </p>

                <p className="mt-2.5 text-xs sm:text-sm text-zinc-700 leading-relaxed max-w-2xl">
                  Official portfolio of <strong>Dishant Singh</strong> — Indian tech
                  entrepreneur, AI &amp; EdgeAI robotics inventor, and full-stack builder
                  in New Delhi, India. Co-founder of ORIGIN AI and InsightX Research with
                  Bhardwaj Prasad Sutara, and Origin Agency with Vikas Singh.
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs font-semibold text-zinc-600">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#09090B]" />
                    New Delhi, India
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[#09090B] bg-[#ECFDF5] border border-[#00FF66] px-2 py-0.5 rounded-[2px]">
                    <Code2 className="h-3.5 w-3.5 text-[#15803D]" />
                    @DishantSingh-Inventor
                  </span>
                </div>

                {/* High-Visibility Action Links ON TOP */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a
                    href="https://www.linkedin.com/in/dishant-singh-2b8090397/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-neon px-4 py-2 text-xs inline-flex items-center gap-1.5"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href="https://github.com/DishantSingh-Inventor"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-black px-4 py-2 text-xs inline-flex items-center gap-1.5"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#00FF66]" />
                  </a>

                  <a
                    href="https://www.instagram.com/dishugamersssssssz/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-white px-4 py-2 text-xs inline-flex items-center gap-1.5"
                  >
                    <span>Instagram</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href="tel:+918588883189"
                    className="btn-white px-4 py-2 text-xs inline-flex items-center gap-1.5"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#15803D]" />
                    <span>+91 8588883189</span>
                  </a>

                  <a
                    href="mailto:dishantsingh11223@gmail.com"
                    className="btn-white px-4 py-2 text-xs inline-flex items-center gap-1.5"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#15803D]" />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Dark Terminal / Quick Snapshot Box */}
          <div
            data-nosnippet
            className="lg:col-span-4 dark-box-neon p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#00FF66]">
                  <Terminal className="h-4 w-4" />
                  FOUNDER_PROFILE.JSON
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#00FF66] animate-pulse" />
              </div>

              <div className="mt-4 space-y-2.5 font-mono text-xs text-zinc-300">
                <p>
                  <span className="text-[#00FF66]">ventures:</span> ORIGIN AI, InsightX Research, Origin Agency, Orionova
                </p>
                <p>
                  <span className="text-[#00FF66]">team:</span> With Bhardwaj Prasad Sutara &amp; Vikas Singh
                </p>
                <p>
                  <span className="text-[#00FF66]">focus:</span> Agentic AI, EdgeAI, Robotics, SaaS, SEO
                </p>
                <p>
                  <span className="text-[#00FF66]">base:</span> New Delhi, India
                </p>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-zinc-800 flex flex-wrap gap-2">
              <a
                href="https://origin.dino.icu"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center bg-[#00FF66] hover:bg-[#00e05a] text-[#09090B] py-2 px-3 text-xs font-black rounded-[2px] inline-flex items-center justify-center gap-1 transition"
              >
                <span>origin.dino.icu</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://theorigin-agency.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center border border-[#00FF66] text-[#00FF66] hover:bg-zinc-900 py-2 px-3 text-xs font-bold rounded-[2px] inline-flex items-center justify-center gap-1 transition"
              >
                <span>Origin Agency</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT ME BOX */}
        <section id="about" className="sharp-box p-6 sm:p-7">
          <div className="flex items-center gap-2 pb-3 border-b border-zinc-200 mb-4">
            <span className="h-4 w-1.5 bg-[#00FF66] border border-[#09090B]" />
            <h2 className="text-xl sm:text-2xl font-black text-[#09090B] uppercase tracking-tight">
              About Dishant Singh
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-zinc-700 leading-relaxed">
            <p>
              I am <strong>Dishant Singh</strong> (known online as{" "}
              <strong className="font-mono text-[#09090B]">@DishantSingh-Inventor</strong>), a
              young entrepreneur, AI &amp; EdgeAI hardware inventor, and full-stack builder
              based in <strong>New Delhi, India</strong>. I specialize in web development,
              agentic AI systems, custom embedded robotics, and high-growth digital ventures.
            </p>
            <p>
              Alongside my co-founder <strong>Bhardwaj Prasad Sutara</strong>, I co-founded{" "}
              <strong>ORIGIN AI</strong> and <strong>InsightX Research</strong>, and together
              with <strong>Vikas Singh</strong> we run <strong>Origin Agency</strong>—bridging
              autonomous AI workflows, real-world hardware engineering, and the creator economy.
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-zinc-200">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#15803D] mb-2.5">
              Verified Official Profiles &amp; Domains
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {OFFICIAL_PROFILES.map((profile) => (
                <a
                  key={profile.url}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 border border-zinc-200 bg-[#FAFAFA] hover:border-[#09090B] px-3 py-2 text-xs rounded-[2px] transition"
                >
                  <span className="truncate">
                    <span className="font-bold text-[#09090B]">{profile.label}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#15803D] shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* CO-FOUNDED COMPANIES SECTION */}
        <section id="companies" className="space-y-4">
          <div className="dark-box p-5 flex flex-wrap items-center justify-between gap-3 border-l-4 border-l-[#00FF66]">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#00FF66]">
                Ecosystem &amp; Ventures
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                Companies &amp; Organizations Founded
              </h2>
            </div>
            <span className="text-xs font-mono text-zinc-400">
              ORIGIN AI &bull; InsightX Research &bull; Origin Agency &bull; Orionova
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {VENTURES.map((venture, idx) => (
              <div
                key={idx}
                className={`p-6 flex flex-col justify-between ${
                  venture.featured ? "sharp-box-neon" : "sharp-box"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-zinc-200">
                    <span className="bg-[#09090B] text-[#00FF66] px-2.5 py-0.5 text-[11px] font-bold uppercase rounded-[2px]">
                      {venture.tag}
                    </span>
                    <span className="text-xs font-extrabold text-[#15803D]">
                      {venture.role}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-[#09090B] mt-3">
                    {venture.name}
                  </h3>
                  <p className="text-xs font-bold text-zinc-500 mt-0.5">
                    {venture.coFounders}
                  </p>
                  <p className="mt-3 text-xs sm:text-sm text-zinc-700 leading-relaxed">
                    {venture.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-zinc-200 flex flex-wrap gap-2">
                  <a
                    href={venture.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-black px-4 py-2 text-xs inline-flex items-center gap-1.5"
                  >
                    <span>Visit {venture.name}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#00FF66]" />
                  </a>
                  {venture.repoUrl && (
                    <a
                      href={venture.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-white px-3.5 py-2 text-xs inline-flex items-center gap-1.5"
                    >
                      <span>GitHub Repo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* HARDWARE, ROBOTICS & AI PROJECTS GRID */}
        <section id="projects" className="space-y-4">
          <div className="sharp-box p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#15803D]">
                <Cpu className="h-4 w-4" />
                <span>Hardware, EdgeAI &amp; Software Builds</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#09090B] mt-0.5">
                Engineering &amp; AI Projects
              </h2>
            </div>
            <a
              href="https://github.com/DishantSingh-Inventor?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neon px-4 py-2 text-xs inline-flex items-center gap-1.5"
            >
              <span>All GitHub Repos</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROJECTS.map((proj, idx) => (
              <div
                key={idx}
                className="sharp-box p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-zinc-200">
                    <span className="bg-[#ECFDF5] border border-[#00E65B] px-2 py-0.5 text-[10px] font-extrabold text-[#15803D] rounded-[2px]">
                      {proj.category}
                    </span>
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-[#09090B] hover:text-[#15803D] inline-flex items-center gap-0.5"
                      title={`Open ${proj.name}`}
                    >
                      <span>Repo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <h3 className="text-base font-black text-[#09090B] mt-3">
                    {proj.name}
                  </h3>
                  <p className="mt-2 text-xs text-zinc-600 leading-relaxed">
                    {proj.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-100 flex flex-wrap gap-1.5">
                  {proj.stack.map((tag, sIdx) => (
                    <span
                      key={sIdx}
                      className="bg-zinc-100 border border-zinc-200 px-2 py-0.5 text-[10px] font-bold text-zinc-800 rounded-[2px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS DARK BOX */}
        <section id="skills" className="dark-box-neon p-6 sm:p-7">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-zinc-800 mb-5">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#00FF66]">
                Technical Stack &amp; Expertise
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                Core Capabilities
              </h2>
            </div>
            <Layers className="h-5 w-5 text-[#00FF66]" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {SKILLS.map((skill, idx) => (
              <div
                key={idx}
                className="border border-zinc-700 bg-zinc-900 hover:border-[#00FF66] px-4 py-3 rounded-[2px] flex items-center gap-2 transition"
              >
                <span className="h-2 w-2 bg-[#00FF66] shrink-0" />
                <span className="text-xs font-bold text-white">{skill}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ENTITY FAQ FOR SEARCH & AI OVERVIEWS */}
        <section id="faq" className="sharp-box p-6 sm:p-7 space-y-4">
          <div className="pb-3 border-b border-zinc-200">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#15803D]">
              Verified Entity Summary
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#09090B] mt-0.5">
              Quick Facts About Dishant Singh
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FAQS.map((item, idx) => (
              <div
                key={idx}
                className="border border-zinc-200 bg-[#FAFAFA] p-4 rounded-[2px]"
              >
                <h3 className="text-sm font-black text-[#09090B]">{item.q}</h3>
                <p className="mt-2 text-xs text-zinc-700 leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT BOX */}
        <section id="contact" className="sharp-box-neon p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#15803D]">
                <Rocket className="h-4 w-4" />
                Direct Inquiries
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#09090B] mt-1">
                Connect with Dishant Singh
              </h2>
              <p className="mt-2 text-sm text-zinc-700 leading-relaxed">
                For AI engineering collaborations, ORIGIN AI / InsightX Research, brand
                partnerships via Origin Agency, or SaaS &amp; Next.js projects.
              </p>
            </div>

            <div className="md:col-span-5 flex flex-col gap-2.5">
              <a
                href="tel:+918588883189"
                className="btn-neon px-4 py-3 text-xs flex items-center justify-between"
              >
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>Call / WhatsApp: +91 8588883189</span>
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="mailto:dishantsingh11223@gmail.com"
                className="btn-black px-4 py-3 text-xs flex items-center justify-between"
              >
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#00FF66]" />
                  <span>dishantsingh11223@gmail.com</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#00FF66]" />
              </a>

              <a
                href="mailto:spoodermanxxreal@gmail.com"
                className="btn-white px-4 py-2.5 text-xs flex items-center justify-between"
              >
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>spoodermanxxreal@gmail.com</span>
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-8 bg-[#09090B] text-zinc-400 border-t-2 border-[#00FF66] py-8 text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="font-black text-white">DISHANT SINGH</span>
            <span className="text-[#00FF66]">&bull;</span>
            <span>New Delhi, India</span>
          </div>

          <div className="flex items-center gap-5 font-bold">
            <a
              href="https://www.linkedin.com/in/dishant-singh-2b8090397/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00FF66] transition"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/DishantSingh-Inventor"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00FF66] transition"
            >
              GitHub
            </a>
            <a
              href="https://www.instagram.com/dishugamersssssssz/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00FF66] transition"
            >
              Instagram
            </a>
            <a
              href="https://origin.dino.icu"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00FF66] transition"
            >
              ORIGIN AI
            </a>
          </div>

          <p className="text-zinc-500">
            &copy; 2026 Dishant Singh &bull; Updated{" "}
            <time dateTime="2026-12-23">Dec 23, 2026</time>
          </p>
        </div>
      </footer>
    </div>
  );
}

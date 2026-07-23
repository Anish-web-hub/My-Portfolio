import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Github, Linkedin, Mail, Phone, MapPin, Download, ArrowRight, ExternalLink,
  Award, GraduationCap, Briefcase, ShieldCheck, Terminal, Database, Code2,
  Menu, X, Sparkles, ChevronDown, CheckCircle2, Layers, Cpu, Lock,
} from "lucide-react";

/* ---------------------------------------------------------------------
   ANSHU KUMAR — IAM / Full-Stack Developer Portfolio
   Design language: "Access Ring" — concentric orbit motif standing in
   for identity nodes / provisioning rings, tying the signature visual
   directly to IAM subject matter. Deep violet-black glass surfaces,
   Space Grotesk display type, Inter body, JetBrains Mono for data chips.
--------------------------------------------------------------------- */

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');`;

/* ---------- data ---------- */

const NAV = ["About", "Experience", "Projects", "Skills", "Certificates", "Education", "Contact"];

const EXPERIENCE = [
  {
    role: "SailPoint IdentityIQ Developer",
    org: "VINY Consultant",
    place: "Delhi, India · Hybrid",
    time: "Mar 2026 — Present",
    current: true,
    tags: ["SailPoint IIQ", "BeanShell", "Java", "XML", "SQL"],
    points: [
      "Develop and customize SailPoint IdentityIQ workflows, rules and forms for enterprise identity lifecycle management.",
      "Build BeanShell rules that automate Joiner–Mover–Leaver provisioning and approval logic.",
      "Integrate enterprise applications for user provisioning and de-provisioning across systems.",
      "Troubleshoot identity governance issues and optimize application performance.",
      "Partner with cross-functional teams to ship secure IAM solutions for a Zurich enterprise client.",
    ],
  },
  {
    role: "Medical Accountant",
    org: "Puro Chemicals & Scientific Co.",
    place: "Delhi, India",
    time: "Jan 2026 — Mar 2026",
    tags: ["Reporting", "Finance Ops"],
    points: [
      "Managed accounting records, invoices and financial transactions.",
      "Generated financial reports and coordinated billing resolution with internal teams.",
    ],
  },
  {
    role: "Purchase Executive",
    org: "Alis Royal International",
    place: "New Delhi · On-site",
    time: "Feb 2025 — Dec 2025",
    tags: ["Procurement", "Vendor Management"],
    points: [
      "Managed procurement of medical and scientific instruments from domestic and international suppliers.",
      "Negotiated pricing, tracked deliveries and maintained vendor relationships.",
    ],
  },
  {
    role: "Category Coordinator",
    org: "Ikiraon Pvt. Ltd.",
    place: "New Delhi · On-site",
    time: "Jan 2024 — Jan 2025",
    tags: ["Data Ops", "E-commerce"],
    points: [
      "Managed product listings, catalogue updates and category data across e-commerce platforms.",
      "Prepared reports and analysed category performance to support business decisions.",
    ],
  },
];

const PROJECTS = [
  {
    tag: "Enterprise IAM",
    title: "Enterprise User Provisioning System",
    client: "Client: Zurich Insurance",
    role: "SailPoint IdentityIQ Developer",
    desc: "Designed and customized an enterprise Identity Lifecycle Management solution on SailPoint IdentityIQ. Implemented Joiner-Mover-Leaver processes, BeanShell rules, approval workflows and provisioning integration for enterprise-wide IAM automation.",
    stack: ["SailPoint IdentityIQ", "Java", "BeanShell", "XML", "SQL", "Provisioning", "Approval Workflow"],
    icon: ShieldCheck,
  },
  {
    tag: "Full-Stack Platform",
    title: "Enterprise Business Analytics & Database Management System",
    client: "E-BADMS",
    role: "Software Developer",
    desc: "Built a centralized business management platform covering customer management, inventory, sales, purchasing and reporting — with role-based access control, live dashboards and KPI analytics on top of an optimized relational schema.",
    stack: ["Java", "JDBC", "MySQL", "HTML5", "CSS3", "JavaScript", "Git"],
    icon: Database,
  },
  {
    tag: "In Progress",
    title: "AI Enterprise Assistant",
    client: "Personal R&D",
    role: "Building — currently in development",
    desc: "An AI-powered enterprise assistant for business automation — combining conversational AI, document analysis and smart reporting to accelerate operational decision-making.",
    stack: ["AI Chat", "Document Analysis", "Automation", "Smart Reports"],
    icon: Cpu,
  },
];

const SKILLS = [
  { group: "Identity & Access Management", icon: ShieldCheck, items: ["SailPoint IdentityIQ (IIQ)", "Identity Lifecycle", "Provisioning", "Workflows & Rules", "Forms & QuickLinks", "Identity Triggers"] },
  { group: "Languages", icon: Code2, items: ["Java", "Python", "C", "C++", "SQL"] },
  { group: "Web", icon: Layers, items: ["HTML5", "CSS3", "JavaScript", "JDBC", "Servlets", "BeanShell"] },
  { group: "Data & Tools", icon: Terminal, items: ["MySQL", "Eclipse IDE", "IntelliJ IDEA", "VS Code", "Git", "GitHub", "Linux"] },
];

const CERTS = [
  { title: "SQL (Advanced)", issuer: "HackerRank", date: "Verified Certification", verified: true },
  { title: "Networking Basics", issuer: "Cisco Networking Academy", date: "Issued Jul 15, 2026", verified: true },
  { title: "Ethical Hacker", issuer: "Cisco Networking Academy", date: "Completed Jul 16, 2026", verified: true },
  { title: "YUVA — AI For All", issuer: "TCS iON · IndiaAI", date: "Issued Jul 18, 2026", verified: true },
];

const EDUCATION = [
  { deg: "Bachelor of Computer Applications (BCA)", status: "" },
  { deg: "'A' Level Diploma in Information Technology", status: "Pursuing" },
  { deg: "Advanced Diploma in Computer Business Applications (ADCBA)", status: "Pursuing" },
  { deg: "Diploma in Computer Business Applications (DCBA)", status: "" },
  { deg: "'O' Level Certification in Information Technology", status: "" },
];

const ACHIEVEMENTS = [
  "Enterprise SailPoint Developer for a Zurich client engagement",
  "HackerRank SQL — Advanced certified",
  "Cisco-certified in Networking & Ethical Hacking",
  "TCS iON / IndiaAI-certified in Applied AI",
  "Currently building enterprise IAM systems at VINY Consultant",
];

/* ---------- shared bits ---------- */

function Reveal({ children, delay = 0, y = 24, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <span className="h-px w-8 bg-gradient-to-r from-fuchsia-400 to-violet-500" />
      <span
        className="text-[11px] tracking-[0.28em] uppercase text-violet-300/80"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        {children}
      </span>
    </div>
  );
}

/* Signature visual: rotating "Access Rings" — orbit nodes around a glowing core */
function AccessRings() {
  return (
    <div className="relative w-full h-full flex items-center justify-center select-none pointer-events-none">
      <motion.div
        className="absolute w-[420px] h-[420px] rounded-full"
        style={{ boxShadow: "0 0 140px 40px rgba(168,85,247,0.18)" }}
      />
      {/* core */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.9, 1, 0.9] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-16 h-16 rounded-full"
        style={{
          background: "radial-gradient(circle at 35% 30%, #E9D5FF, #A855F7 45%, #6D28D9 80%)",
          boxShadow: "0 0 60px 12px rgba(168,85,247,0.55)",
        }}
      />
      {[160, 230, 300].map((size, i) => (
        <motion.div
          key={size}
          animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
          transition={{ duration: 18 + i * 8, repeat: Infinity, ease: "linear" }}
          className="absolute rounded-full border"
          style={{
            width: size,
            height: size,
            borderColor: "rgba(196,165,255,0.18)",
            borderStyle: i === 1 ? "dashed" : "solid",
          }}
        >
          <span
            className="absolute rounded-full"
            style={{
              width: 10,
              height: 10,
              top: -5,
              left: "50%",
              marginLeft: -5,
              background: i === 0 ? "#E9D5FF" : i === 1 ? "#C084FC" : "#8B5CF6",
              boxShadow: "0 0 14px 3px rgba(196,165,255,0.8)",
            }}
          />
          {i === 2 && (
            <span
              className="absolute rounded-full"
              style={{
                width: 7,
                height: 7,
                bottom: -3.5,
                left: "20%",
                background: "#F0ABFC",
                boxShadow: "0 0 10px 2px rgba(240,171,252,0.8)",
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- Nav ---------- */

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const go = (id) => {
    setOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div
          className={`mx-auto max-w-6xl px-5 flex items-center justify-between rounded-2xl transition-all duration-500 ${
            scrolled ? "backdrop-blur-xl bg-white/[0.04] border border-white/10 py-2.5 px-6 shadow-[0_8px_40px_-12px_rgba(168,85,247,0.35)]" : ""
          }`}
        >
          <button onClick={() => go("hero")} className="flex items-center gap-2 group">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center text-sm font-bold text-white shadow-[0_0_20px_rgba(168,85,247,0.5)]">
              AK
            </span>
            <span
              className="text-white/90 text-sm tracking-wide hidden sm:block"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Anshu Kumar
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {NAV.map((n) => (
              <button
                key={n}
                onClick={() => go(n)}
                className="px-4 py-2 text-[13px] text-white/60 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {n}
              </button>
            ))}
          </nav>

          <div className="hidden md:block">
            <button
              onClick={() => go("contact")}
              className="text-[13px] px-4 py-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-medium hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] transition-shadow"
            >
              Let's talk
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-4 right-4 z-40 md:hidden rounded-2xl backdrop-blur-xl bg-[#12061f]/95 border border-white/10 p-4 shadow-2xl"
          >
            {NAV.map((n) => (
              <button
                key={n}
                onClick={() => go(n)}
                className="block w-full text-left px-4 py-3 text-white/80 hover:text-white text-sm rounded-lg hover:bg-white/5"
              >
                {n}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  const roles = ["SailPoint IdentityIQ Developer", "Java Developer", "Full-Stack Developer", "AI Enthusiast"];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % roles.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-fuchsia-600/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-violet-600/20 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-16 items-center w-full">
        <div>
          <Reveal>
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-violet-400/25 bg-violet-500/[0.06]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[12px] text-violet-200/80" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Open to opportunities · New Delhi, India
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <p className="text-white/50 text-lg mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
              Hello, I'm
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h1
              className="text-[3.1rem] leading-[1.02] sm:text-6xl font-semibold text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-violet-200 mb-5"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Anshu Kumar
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="h-8 mb-6 flex items-center">
              <span className="text-violet-300 text-lg sm:text-xl font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[idx]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="inline-block"
                  >
                    {roles[idx]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.22}>
            <p className="text-white/55 text-[15px] leading-relaxed max-w-md mb-9" style={{ fontFamily: "'Inter', sans-serif" }}>
              Building secure identity solutions, enterprise applications and AI-powered systems —
              from SailPoint provisioning pipelines to full-stack business platforms.
            </p>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white text-sm font-medium hover:shadow-[0_0_30px_rgba(168,85,247,0.55)] transition-all"
              >
                View Projects <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
              <button className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 bg-white/[0.03] text-white/85 text-sm font-medium hover:bg-white/[0.08] hover:border-white/25 transition-all backdrop-blur-sm">
                <Download size={15} /> Download Resume
              </button>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-white/70 text-sm font-medium hover:text-white transition-all"
              >
                Contact Me
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.34}>
            <div className="flex items-center gap-5 mt-10">
              {[
                { icon: Github, href: "https://github.com/Anish-web-hub" },
                { icon: Linkedin, href: "https://linkedin.com/in/anshu-kumar-714747359" },
                { icon: Mail, href: "mailto:anshu742850@email.com" },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-violet-400/50 hover:bg-violet-500/10 transition-all"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="relative h-[420px] hidden md:block">
          <AccessRings />
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30"
      >
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
}

/* ---------- About ---------- */

function About() {
  const stats = [
    { label: "Focus", value: "IAM & Java" },
    { label: "Current Client", value: "Zurich (via VINY)" },
    { label: "Certifications", value: "4+" },
    { label: "Based in", value: "New Delhi" },
  ];
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-5 gap-14 items-start">
        <div className="md:col-span-3">
          <Reveal>
            <Eyebrow>About</Eyebrow>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Identity, at enterprise scale.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-white/60 leading-relaxed text-[15px] mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
              I'm an Identity and Access Management developer specializing in SailPoint IdentityIQ,
              Java and enterprise application development. My work centers on making identity
              lifecycle management invisible to the people it protects — automated provisioning,
              clean approval flows and governance that just works.
            </p>
            <p className="text-white/60 leading-relaxed text-[15px]" style={{ fontFamily: "'Inter', sans-serif" }}>
              Outside of IAM, I build scalable enterprise software and AI-powered business
              applications — from full-stack analytics platforms to a growing AI assistant project.
              I care about writing secure, maintainable code and shipping systems that hold up
              under real operational load.
            </p>
          </Reveal>
        </div>

        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={0.1 + i * 0.05}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-5 hover:border-violet-400/30 transition-colors">
                <p className="text-white text-lg font-semibold mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {s.value}
                </p>
                <p className="text-white/40 text-[11px] tracking-wide uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Experience ---------- */

function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <Eyebrow>Career</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-14" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Experience
          </h2>
        </Reveal>

        <div className="relative pl-8 sm:pl-10">
          <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-violet-400/60 via-white/10 to-transparent" />
          <div className="space-y-10">
            {EXPERIENCE.map((job, i) => (
              <Reveal key={job.role + job.time} delay={i * 0.06}>
                <div className="relative">
                  <span
                    className={`absolute -left-8 sm:-left-10 top-1.5 w-3.5 h-3.5 rounded-full border-2 ${
                      job.current ? "bg-fuchsia-400 border-fuchsia-300 shadow-[0_0_14px_rgba(232,121,249,0.8)]" : "bg-[#0B0313] border-violet-400/60"
                    }`}
                  />
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-6 sm:p-7 hover:border-violet-400/30 hover:bg-white/[0.045] transition-all">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="text-white text-lg font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                          {job.role}
                        </h3>
                        <p className="text-violet-300/90 text-sm mt-0.5">{job.org} · <span className="text-white/40">{job.place}</span></p>
                      </div>
                      <span
                        className={`text-[11px] px-3 py-1 rounded-full border whitespace-nowrap ${
                          job.current
                            ? "border-fuchsia-400/40 text-fuchsia-200 bg-fuchsia-500/10"
                            : "border-white/10 text-white/50"
                        }`}
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {job.time}
                      </span>
                    </div>
                    <ul className="space-y-1.5 mb-4">
                      {job.points.map((p) => (
                        <li key={p} className="text-white/55 text-[13.5px] leading-relaxed flex gap-2">
                          <span className="text-violet-400 mt-1.5">·</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {job.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] px-2.5 py-1 rounded-md bg-violet-500/10 border border-violet-400/20 text-violet-200/90"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Projects ---------- */

function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <Eyebrow>Selected Work</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-14" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Projects
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="group relative h-full rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-6 overflow-hidden hover:border-violet-400/40 transition-colors"
                >
                  <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-violet-500/0 group-hover:bg-violet-500/15 blur-3xl transition-all duration-500" />
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 border border-violet-400/25 flex items-center justify-center">
                      <Icon size={18} className="text-violet-200" />
                    </div>
                    <span
                      className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/10 text-white/50"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {p.tag}
                    </span>
                  </div>

                  <h3 className="text-white font-semibold text-[17px] leading-snug mb-1.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {p.title}
                  </h3>
                  <p className="text-violet-300/70 text-[12.5px] mb-1">{p.client}</p>
                  <p className="text-white/35 text-[12px] mb-4">{p.role}</p>

                  <p className="text-white/55 text-[13.5px] leading-relaxed mb-5">{p.desc}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((t) => (
                      <span
                        key={t}
                        className="text-[10.5px] px-2 py-1 rounded-md bg-white/[0.04] border border-white/10 text-white/55"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Skills ---------- */

function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <Eyebrow>Toolbox</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-14" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Skills
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILLS.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.group} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-6 hover:border-violet-400/30 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-400/20 flex items-center justify-center mb-4">
                    <Icon size={16} className="text-violet-300" />
                  </div>
                  <h3 className="text-white text-sm font-semibold mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {s.group}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {s.items.map((it) => (
                      <span key={it} className="text-[11.5px] text-white/55 px-2 py-1 rounded-md bg-white/[0.04]">
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Certificates ---------- */

function Certificates() {
  return (
    <section id="certificates" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <Eyebrow>Verified</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-14" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Certificates
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CERTS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.07}>
              <motion.div
                whileHover={{ y: -5, rotateX: 2 }}
                className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] backdrop-blur-sm p-6 h-full overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-violet-500/10 blur-2xl rounded-full group-hover:bg-fuchsia-500/20 transition-colors" />
                <Award size={20} className="text-violet-300 mb-4" />
                <h3 className="text-white text-[14.5px] font-semibold leading-snug mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {c.title}
                </h3>
                <p className="text-white/45 text-[12px] mb-4">{c.issuer}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[10.5px] text-white/40" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {c.date}
                  </span>
                  {c.verified && (
                    <span className="flex items-center gap-1 text-[10.5px] text-emerald-300/90">
                      <CheckCircle2 size={12} /> Verified
                    </span>
                  )}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Education + Achievements ---------- */

function EducationSection() {
  return (
    <section id="education" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-14">
        <div>
          <Reveal>
            <Eyebrow>Academics</Eyebrow>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-10" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Education
            </h2>
          </Reveal>
          <div className="space-y-4">
            {EDUCATION.map((e, i) => (
              <Reveal key={e.deg} delay={i * 0.05}>
                <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 hover:border-violet-400/30 transition-colors">
                  <GraduationCap size={16} className="text-violet-300 mt-0.5 shrink-0" />
                  <div className="flex-1">
                    <p className="text-white/80 text-[13.5px]">{e.deg}</p>
                  </div>
                  {e.status && (
                    <span className="text-[10px] px-2 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-400/25 text-fuchsia-200 shrink-0">
                      {e.status}
                    </span>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <Reveal>
            <Eyebrow>Highlights</Eyebrow>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-10" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Achievements
            </h2>
          </Reveal>
          <div className="space-y-3">
            {ACHIEVEMENTS.map((a, i) => (
              <Reveal key={a} delay={i * 0.05}>
                <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 hover:border-violet-400/30 transition-colors">
                  <Sparkles size={15} className="text-fuchsia-300 mt-0.5 shrink-0" />
                  <p className="text-white/70 text-[13.5px]">{a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */

function Contact() {
  const items = [
    { icon: Mail, label: "Email", value: "anshu742850@email.com", href: "mailto:anshu742850@email.com" },
    { icon: Phone, label: "Phone", value: "+91 74285 03431", href: "tel:+917428503431" },
    { icon: Linkedin, label: "LinkedIn", value: "anshu-kumar-714747359", href: "https://linkedin.com/in/anshu-kumar-714747359" },
    { icon: Github, label: "GitHub", value: "Anish-web-hub", href: "https://github.com/Anish-web-hub" },
  ];
  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <Eyebrow>
            <span className="mx-auto">Get in touch</span>
          </Eyebrow>
          <h2 className="text-3xl sm:text-5xl font-semibold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Let's build something secure.
          </h2>
          <p className="text-white/55 max-w-lg mx-auto mb-14 text-[15px]">
            Open to IAM, Java and full-stack roles. Based in New Delhi — happy to work hybrid or remote.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-4">
          {items.map(({ icon: Icon, label, value, href }, i) => (
            <Reveal key={label} delay={i * 0.06}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-5 hover:border-violet-400/40 hover:bg-white/[0.06] transition-all text-left"
              >
                <span className="w-11 h-11 rounded-xl bg-violet-500/10 border border-violet-400/20 flex items-center justify-center shrink-0">
                  <Icon size={17} className="text-violet-300" />
                </span>
                <span>
                  <p className="text-white/40 text-[11px] uppercase tracking-wide mb-0.5" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {label}
                  </p>
                  <p className="text-white/85 text-[13.5px]">{value}</p>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  return (
    <footer className="relative py-10 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-white/35 text-[12.5px]" style={{ fontFamily: "'Inter', sans-serif" }}>
          Designed &amp; developed by <span className="text-white/60">Anshu Kumar</span>
        </p>
        <p className="text-white/25 text-[11.5px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          © {new Date().getFullYear()} · New Delhi, India
        </p>
      </div>
    </footer>
  );
}

/* ---------- App ---------- */

export default function Portfolio() {
  return (
    <div
      className="min-h-screen w-full text-white overflow-x-hidden relative"
      style={{
        background: "radial-gradient(ellipse 80% 60% at 50% -10%, #2A0F49 0%, #0B0313 55%), #0B0313",
      }}
    >
      <style>{`
        ${FONT_IMPORT}
        html { scroll-behavior: smooth; }
        ::selection { background: rgba(168,85,247,0.35); }
      `}</style>
      <Nav />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Certificates />
      <EducationSection />
      <Contact />
      <Footer />
    </div>
  );
}

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Github, Linkedin, Mail, ExternalLink, ArrowRight, FileText, Code2, ShieldCheck, Cpu, Phone, Sparkles } from "lucide-react";

// --- Helper: simple utility to join class names
function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

// --- Smooth anchor scroll (for older browsers)
const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

// --- Animated Section Wrapper
const Section = ({ id, className = "", children }) => (
  <section id={id} className={cn("py-24 md:py-28", className)}>
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="max-w-6xl mx-auto px-6"
    >
      {children}
    </motion.div>
  </section>
);

// --- Tag pill
const Tag = ({ children }) => (
  <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-white/10 text-white/90 ring-1 ring-white/15 backdrop-blur">
    {children}
  </span>
);

// --- Data (customize later)
const PROJECTS = [
  {
    title: "RepVault — Workout Tracker",
    desc:
      "Full‑stack fitness tracker with charts, PR history, and program templates. Built to be fast, offline‑friendly, and easy to use.",
    tech: ["React", "TypeScript", "Node", "PostgreSQL", "Recharts"],
    image:
      "/RepVault.png",
    link: "https://jacobball317.github.io/RepVault/",
    repo: "https://github.com/jacobball317/RepVault",
  },
  {
    title: "DeepFake Detector",
    desc:
      "Led a team of 4 to develop a lightweight deepfake detection pipeline: face detection, feature extraction, classifier, and temporal consistency module.",
    tech: ["Python", "TensorFlow", "OpenCV", "NumPy"],
    image:
      "/DeepFake.png",
    link: "https://jacobball317.github.io/DeepFakeDetector/",
    repo: "https://github.com/jacobball317/DeepFakeDetector",
  },
  {
    title: "Secure Remote Access & Monitoring (Docker)",
    desc:
      "WireGuard‑gated internal services with internal DNS, segmented Docker networks, and a Grafana/Prom stack.",
    tech: ["Docker", "WireGuard", "Bind9", "Grafana", "Prometheus"],
    image:
      "Docker.png",
    link: "#",
    repo: "#",
  },
];

const SKILLS = [
  "Java", "C++", "Python", "JavaScript", "TypeScript", "React", "Node.js", "SQL", "PowerShell", "SCCM", "Active Directory", "Docker", "Git", "TensorFlow", "OpenCV",
];

export default function Portfolio() {
  // progress bar on top
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 20, restDelta: 0.001 });

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="min-h-screen text-white bg-[#0a0b0f] [--ring:rgba(255,255,255,0.14)]">
      {/* Page progress indicator */}
      <motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-1 origin-left bg-gradient-to-r from-violet-400 via-sky-400 to-emerald-400 z-50" />

      {/* Aurora + dots background */}
      <BackgroundFX />

      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-black/30 border-b border-white/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-16">
          <button onClick={() => scrollToId("home")} className="group inline-flex items-center gap-2">
            <div className="size-8 rounded-xl grid place-items-center bg-white/10 ring-1 ring-white/20">
              <Sparkles className="size-4" />
            </div>
            <span className="font-semibold tracking-wide">jballdev</span>
          </button>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {[
              ["About", "about"],
              ["Projects", "projects"],
              ["Experience", "experience"],
              ["Skills", "skills"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <button key={id} onClick={() => scrollToId(id)} className="text-white/80 hover:text-white transition">
                {label}
              </button>
            ))}
            <a
              href="#resume"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("contact");
              }}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-white/10 hover:bg-white/15 ring-1 ring-white/15 transition"
            >
              <FileText className="size-4" /> Resume
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <Section id="home" className="relative overflow-hidden">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full pr-3 pl-1 py-1 bg-white/5 ring-1 ring-white/15 mb-6">
                <span className="inline-grid place-items-center size-6 rounded-full bg-gradient-to-br from-violet-400 to-sky-400 text-black font-bold">JB</span>
                <span className="text-xs tracking-wide text-white/80">2025 Purdue Computer Science • IT Engineer</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                Hi, I’m <span className="bg-gradient-to-r from-violet-300 via-sky-300 to-emerald-300 bg-clip-text text-transparent">Jacob Ball</span>.
              </h1>
              <p className="text-white/80 mt-4 md:text-lg">
                I’m a recent Purdue Computer Science graduate excited to build a lifelong career in tech. My experience ranges from IT engineering at Ardagh Group to developing full-stack applications and exploring cloud engineering. I’m driven by solving real problems and creating reliable, practical solutions.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="mailto:jacobball317@gmail.com"
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-white text-black hover:opacity-90 transition shadow-lg"
                >
                  <Mail className="size-4" /> Message me
                </a>
                <a
                  href="https://github.com/jacobball317"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-white/10 hover:bg-white/15 ring-1 ring-white/15"
                >
                  <Github className="size-4" /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/jacobball317/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-white/10 hover:bg-white/15 ring-1 ring-white/15"
                >
                  <Linkedin className="size-4" /> LinkedIn
                </a>
              </div>
              <div className="mt-8 flex gap-3">
                <Tag>Java</Tag>
                <Tag>Python</Tag>
                <Tag>React</Tag>
                <Tag>PowerShell</Tag>
                <Tag>Docker</Tag>
              </div>
            </div>

            {/* Hero image placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className=" rounded-2xl overflow-hidden ring-1 ring-white/15 bg-white/5">
                <img
                  src="/GermanySuit.png"
                  alt="Laptop and code"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-black/40 backdrop-blur rounded-xl px-4 py-3 ring-1 ring-white/20">
                <div className="flex items-center gap-2 text-sm">
                  <ShieldCheck className="size-4 text-emerald-300" />
                  <span className="text-white/80">Actively seeking full‑time roles</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </Section>

            {/* About / Education */}
      <Section id="about" className="">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: About */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">About</h2>
            <p className="text-white/80 leading-relaxed">
              I’m a recent Computer Science graduate from Purdue University who loves building useful things — from automation that makes IT smoother to full-stack apps and practical ML.
              I focus on reliability, clarity, and measurable results.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl p-5 ring-1 ring-white/15 bg-white/5">
                <p className="text-sm text-white/60">Core strengths</p>
                <ul className="mt-2 space-y-1 text-white/90 text-sm">
                  <li>• Systems thinking & troubleshooting</li>
                  <li>• Communicating clearly under pressure</li>
                  <li>• Shipping clean, maintainable code</li>
                </ul>
              </div>
              <div className="rounded-2xl p-5 ring-1 ring-white/15 bg-white/5">
                <p className="text-sm text-white/60">What I’m exploring</p>
                <ul className="mt-2 space-y-1 text-white/90 text-sm">
                  <li>• Cloud engineering & IaC foundations</li>
                  <li>• Observability & platform reliability</li>
                  <li>• Lightweight model deployment</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Education */}
          <div className="lg:pl-6">
            <h3 className="text-xl font-semibold mb-4">Education</h3>
            <div className="rounded-2xl p-5 ring-1 ring-white/15 bg-white/5 flex items-start gap-4">
              <img 
                src="/purdue-logo.png"
                alt="Purdue University logo"
                className="w-12 h-12 object-contain shrink-0"
              />
              <div>
                <p className="text-white font-medium">
                  Purdue University — B.S. Computer Science
                </p>
                <p className="text-white/70 text-sm mt-1">Aug 2020 – May 2025</p>
                <p className="text-white/70 text-sm mt-2">
                  Minor in Mathematics • Dean’s List 2023–2024
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" className="bg-gradient-to-b from-white/[0.02] to-transparent">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">Projects</h2>
          <a
            href="https://github.com/jacobball317"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white"
          >
            See all <ArrowRight className="size-4" />
          </a>
        </div>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <motion.a
              key={p.title}
              href={p.link === "#" ? undefined : p.link}
              target={p.link && p.link !== "#" ? "_blank" : undefined}
              rel={p.link && p.link !== "#" ? "noreferrer" : undefined}
              className="group rounded-2xl overflow-hidden ring-1 ring-white/15 bg-white/5 hover:ring-white/25 transition block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img src={p.image} alt="project preview" className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500" />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold text-lg">{p.title}</h3>
                  <ExternalLink className="size-4 shrink-0 opacity-70 group-hover:opacity-100" />
                </div>
                <p className="text-sm text-white/70 mt-2">{p.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-md px-2 py-1 text-[11px] bg-white/10 ring-1 ring-white/15 text-white/80">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-4 text-sm flex gap-4">
                  {p.repo !== "#" && (
                    <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-white/80 hover:text-white">
                      <Github className="size-4" /> Repo
                    </a>
                  )}
                  {p.link !== "#" && (
                    <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-white/80 hover:text-white">
                      <ExternalLink className="size-4" /> Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Experience</h2>
        <div className="space-y-4">
          <ExperienceCard
            role="IT Engineer (Intern)"
            company="Ardagh Group"
            timeframe="May 2025 – Aug 2025"
            bullets={[
              "Led Windows 11 24H2 rollout for 300+ devices; built scripts to remediate failures and enforce compliance.",
              "Automated health checks and update resets with PowerShell, SCCM, and Group Policy.",
              "Documented troubleshooting playbooks and partnered cross‑functionally via ServiceNow tickets.",
            ]}
          />
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" className="bg-gradient-to-t from-white/[0.02] to-transparent">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Skills</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {SKILLS.map((s) => (
            <div key={s} className="rounded-xl px-3 py-2 ring-1 ring-white/15 bg-white/5 text-sm flex items-center gap-2">
              <Code2 className="size-4 opacity-70" />
              <span>{s}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Let’s build something great</h2>
            <p className="text-white/80 mt-3">
              Want to talk about a role, project, or idea? Email me directly and I’ll get back to you.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="mailto:jacobball317@gmail.com" className="inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-white text-black hover:opacity-90 transition shadow-lg">
                <Mail className="size-4" /> Email Jacob
              </a>
              <a href="tel:+13178453022" className="inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-white/10 hover:bg-white/15 ring-1 ring-white/15">
                <Phone className="size-4" /> Call
              </a>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl ring-1 ring-white/15 bg-white/5 p-6"
          >
            <p className="text-sm text-white/70">
              Quick resume blurb:
            </p>
            <ul className="mt-2 space-y-1 text-sm text-white/90">
              <li>• B.S. Computer Science, Purdue University (2025)</li>
              <li>• Hands‑on: PowerShell, SCCM, AD, React, Python</li>
              <li>• Projects: RepVault, DeepFake Detector, Docker Lab</li>
            </ul>
            <a
              href="#"
              className="mt-4 inline-flex items-center gap-2 text-sm rounded-xl px-3 py-2 bg-white/10 hover:bg-white/15 ring-1 ring-white/15"
            >
              <FileText className="size-4" /> Download resume
            </a>
          </motion.div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-10 text-sm text-white/70 flex flex-col md:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Jacob Ball. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="https://github.com/jacobball317" target="_blank" rel="noreferrer" className="hover:text-white">
              <Github className="size-4" />
            </a>
            <a href="https://www.linkedin.com/in/jacobball317/" target="_blank" rel="noreferrer" className="hover:text-white">
              <Linkedin className="size-4" />
            </a>
            <a href="mailto:jacobball317@gmail.com" className="hover:text-white">
              <Mail className="size-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- Components ---
function ExperienceCard({ role, company, timeframe, bullets }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl p-6 ring-1 ring-white/15 bg-white/5"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-semibold text-lg">{role}</h3>
          <p className="text-white/70 text-sm">{company}</p>
        </div>
        <span className="text-white/60 text-xs whitespace-nowrap">{timeframe}</span>
      </div>
      <ul className="mt-3 space-y-2 text-sm text-white/90">
        {bullets.map((b, i) => (
          <li key={i}>• {b}</li>
        ))}
      </ul>
    </motion.div>
  );
}

function BackgroundFX() {
  // subtle, animated gradient blobs + dotted overlay
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 20% 10%, rgba(168,85,247,0.08), transparent 40%), radial-gradient(circle at 80% 30%, rgba(56,189,248,0.08), transparent 40%), radial-gradient(circle at 50% 90%, rgba(16,185,129,0.08), transparent 40%)" }} />
      <div className="absolute inset-0 bg-[radial-gradient(transparent,transparent_1px),radial-gradient(transparent,transparent_1px)] [background-size:32px_32px] [background-position:0_0,16px_16px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_65%)]" />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute -top-24 left-0 right-0 mx-auto h-64 w-[70%] bg-gradient-to-r from-violet-500/20 via-sky-400/20 to-emerald-400/20 blur-3xl rounded-full"
      />
    </div>
  );
}

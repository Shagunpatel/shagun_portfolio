"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Database,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Server,
  Sparkles,
  Workflow,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
const navigation = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const technologies = [
  "Python",
  "FastAPI",
  "PostgreSQL",
  "Redis",
  "Celery",
  "Qdrant",
  "Ollama",
  "RAG",
  "Next.js",
  "TypeScript",
];

const experience = [
  {
    role: "Research Assistant",
    company: "San Diego State University — RTEC Lab",
    period: "Jan 2025 — Present",
    description:
      "Developing autonomous vehicle and robotics systems using ROS 2, Gazebo, LiDAR, camera perception, and sensor-fusion workflows.",
    highlights: [
      "Integrated LiDAR and camera data for environment perception in GPS-denied conditions.",
      "Built robotics software components for navigation, decision-making, and real-time control.",
      "Evaluated autonomous-system behavior through simulation and hardware-focused research workflows.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Karmaleen Technology",
    period: "May 2023 — Jul 2024",
    description:
      "Built backend services, AI-powered workflows, and data-processing systems using Python, FastAPI, MySQL, and Linux.",
    highlights: [
      "Designed Python and FastAPI microservices that reduced API response latency by 35%.",
      "Integrated NLP-powered conversational workflows that improved client response times.",
      "Optimized database queries and automated internal processes, reducing execution time and repetitive work.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Karmaleen Technology",
    period: "Jan 2023 — Apr 2023",
    description:
      "Developed machine-learning prototypes, REST APIs, and database optimizations for backend applications.",
    highlights: [
      "Built machine-learning prototypes using TensorFlow and scikit-learn.",
      "Improved MySQL indexing and reduced data retrieval time.",
      "Developed backend APIs using FastAPI and Django.",
    ],
  },
];

const additionalProjects = [
  {
    title: "InsightLoop",
    label: "Agentic AI · Healthcare",
    description:
      "A hybrid agentic AI copilot that reviews healthcare claims, analyzes medical documentation, validates codes, and generates explainable payment-integrity recommendations.",
    technologies: [
      "Python",
      "Streamlit",
      "Ollama",
      "SQLite",
      "Agentic AI",
    ],
    github:
      "https://github.com/Shagunpatel/cotiviti-insightloop",
    demo:
      "https://drive.google.com/file/d/1etWYyykiWTHUs36uhgs1lYak0KGspcLK/view",
    image: "/projects/insightloop-dashboard.png",
  },
  {
    title: "Deepfake Detection",
    label: "Computer Vision",
    description:
      "A computer-vision system for classifying authentic and manipulated visual content using convolutional neural networks and image-processing workflows.",
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "OpenCV",
      "CNN",
    ],
    github: "https://github.com/Shagunpatel/DeepfakeDetection",
  },
  {
    title: "Medical Image Generation",
    label: "Generative AI",
    description:
      "A GAN-based medical-imaging project that generates synthetic chest X-ray images to improve dataset diversity across diagnostic categories.",
    technologies: [
      "Python",
      "TensorFlow",
      "GANs",
      "Medical Imaging",
    ],
    github:
      "https://github.com/Shagunpatel/GAN-Medical-Imaging",
  },
];

const skillGroups = [
  {
    title: "Backend Engineering",
    icon: <Server className="h-5 w-5" />,
    skills: [
      "Python",
      "FastAPI",
      "Django",
      "REST APIs",
      "Microservices",
      "Celery",
      "Redis",
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: <Brain className="h-5 w-5" />,
    skills: [
      "Retrieval-Augmented Generation",
      "Large Language Models",
      "Ollama",
      "Sentence Transformers",
      "TensorFlow",
      "Keras",
      "scikit-learn",
      "Computer Vision",
    ],
  },
  {
    title: "Data & Infrastructure",
    icon: <Database className="h-5 w-5" />,
    skills: [
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Qdrant",
      "Vector Search",
      "SQLAlchemy",
      "Alembic",
      "Linux",
    ],
  },
  {
    title: "Frontend & Tools",
    icon: <Code2 className="h-5 w-5" />,
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Streamlit",
      "Git",
      "GitHub",
      "Docker",
    ],
  },
];

function FadeIn({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-zinc-950 text-white">
      <Navigation />

      <section className="relative min-h-screen border-b border-white/10">
        <div className="grid-background absolute inset-0 opacity-50" />
        <div className="absolute left-[-180px] top-20 h-[420px] w-[420px] rounded-full bg-violet-600/15 blur-[130px]" />
        <div className="absolute right-[-120px] top-32 h-[360px] w-[360px] rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="relative mx-auto grid min-h-screen w-full max-w-7xl items-center gap-14 px-6 pb-20 pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
          <FadeIn>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-sm text-violet-200">
                <Sparkles className="h-4 w-4" />
                AI Engineer & Backend Developer
              </div>

              <h1 className="mt-7 text-5xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                Building intelligent
                <span className="text-gradient block">
                  software systems.
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-400">
                I&apos;m Shagun Patel, a Computer Science graduate student
                focused on AI-powered applications, scalable backend
                platforms, retrieval systems, and local large language models.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-zinc-500">
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-violet-300" />
                  San Diego, California
                </span>

                <span className="hidden h-1 w-1 rounded-full bg-zinc-700 sm:block" />

                <span className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-blue-300" />
                  M.S. Computer Science · May 2027
                </span>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex h-12 items-center rounded-xl bg-white px-5 text-sm font-medium text-black transition hover:bg-zinc-200"
                >
                  View Featured Work
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>

                <a
                  href="/resume.pdf"
                  download="Shagun-Patel-Resume.pdf"
                  className="inline-flex h-12 items-center rounded-xl border border-white/10 bg-white/5 px-5 text-sm font-medium text-zinc-200 transition hover:bg-white/10"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Resume
                </a>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <SocialLink
                  href="https://github.com/Shagunpatel"
                  label="GitHub"
                  icon={<FaGithub className="h-4 w-4" />}
                />

                <SocialLink
                  href="https://www.linkedin.com/in/shagun-patel-616093274"
                  label="LinkedIn"
                  icon={<FaLinkedinIn className="h-4 w-4" />}
                />

                <SocialLink
                  href="mailto:shagunpatel9903@gmail.com"
                  label="Email"
                  icon={<Mail className="h-4 w-4" />}
                />
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <HeroVisual />
          </FadeIn>
        </div>
      </section>

      <section
        id="projects"
        className="scroll-mt-20 border-b border-white/10 py-24"
      >
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Featured project"
            title="ResearchOS"
            description="A production-style AI research platform that transforms academic papers into searchable knowledge and multi-paper research intelligence."
          />

          <div className="mt-12 overflow-hidden rounded-[30px] border border-violet-400/20 bg-zinc-950 shadow-2xl shadow-violet-950/20">
            <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
              <div className="flex flex-col justify-between p-7 md:p-10">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-xs font-medium text-violet-200">
                    <Brain className="h-3.5 w-3.5" />
                    Full-stack RAG platform
                  </div>

                  <h3 className="mt-6 text-3xl font-semibold tracking-[-0.04em] text-white md:text-4xl">
                    From uploaded PDFs to grounded research insight.
                  </h3>

                  <p className="mt-5 text-base leading-8 text-zinc-400">
                    ResearchOS combines document processing, semantic search,
                    Retrieval-Augmented Generation, and local LLM inference to
                    help users understand individual papers and analyze
                    multiple papers together.
                  </p>

                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {[
                      "PDF extraction and chunking",
                      "Semantic search with Qdrant",
                      "AI summaries and profiles",
                      "Grounded paper chat",
                      "Multi-paper comparison",
                      "Related work and gap analysis",
                    ].map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 text-sm text-zinc-300"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mt-9 flex flex-wrap gap-2">
                    {technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs text-zinc-400"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href="https://drive.google.com/file/d/1Hg8GaY1zn21ZDt8BZvaG7_lV4yJ-xnbj/view"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 items-center rounded-xl bg-white px-4 text-sm font-medium text-black transition hover:bg-zinc-200"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Watch Demo
                    </a>

                    <a
                      href="https://github.com/Shagunpatel/ResearchOS"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 items-center rounded-xl border border-white/10 bg-white/5 px-4 text-sm font-medium text-zinc-200 transition hover:bg-white/10"
                    >
                      <FaGithub className="mr-2 h-4 w-4" />
                      Source Code
                    </a>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[460px] overflow-hidden border-t border-white/10 bg-black/30 p-5 lg:border-l lg:border-t-0 md:p-8">
                <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-violet-500/15 blur-[90px]" />

                <div className="relative h-full overflow-hidden rounded-[22px] border border-white/10 bg-zinc-900 shadow-2xl shadow-black/50">
                  <div className="flex h-11 items-center gap-2 border-b border-white/10 bg-zinc-950 px-4">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />

                    <span className="ml-3 text-xs text-zinc-600">
                      ResearchOS
                    </span>
                  </div>

                  <Image
                    src="/projects/researchos-dashboard.png"
                    alt="ResearchOS dashboard"
                    width={1600}
                    height={1000}
                    className="h-full min-h-[410px] w-full object-cover object-left-top"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14">
            <SectionHeading
              eyebrow="Selected work"
              title="Additional AI projects"
              description="Projects focused on agentic AI, computer vision, and generative machine learning."
              compact
            />

            <div className="mt-9 grid gap-5 lg:grid-cols-3">
              {additionalProjects.map((project, index) => (
                <FadeIn key={project.title} delay={index * 0.08}>
                  <ProjectCard project={project} />
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="experience"
        className="scroll-mt-20 border-b border-white/10 py-24"
      >
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Experience"
            title="Building across AI, backend, and autonomous systems."
            description="My experience combines production-oriented software engineering with graduate-level research in intelligent systems."
          />

          <div className="mt-12 space-y-5">
            {experience.map((item, index) => (
              <FadeIn key={`${item.role}-${item.company}`} delay={index * 0.08}>
                <ExperienceCard item={item} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section
        id="skills"
        className="scroll-mt-20 border-b border-white/10 py-24"
      >
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Technical skills"
            title="Tools for intelligent, reliable software."
            description="My strongest areas are Python backend development, AI application architecture, retrieval systems, and data infrastructure."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {skillGroups.map((group, index) => (
              <FadeIn key={group.title} delay={index * 0.07}>
                <SkillCard group={group} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section
        id="education"
        className="scroll-mt-20 border-b border-white/10 py-24"
      >
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Education"
            title="Graduate study in computer science."
            description="Advancing my foundation in intelligent systems, machine learning, software engineering, and applied research."
          />

          <FadeIn>
            <div className="mt-12 rounded-[26px] border border-white/10 bg-zinc-950/80 p-7 shadow-xl shadow-black/20 md:p-9">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl border border-violet-400/20 bg-violet-400/10 p-4 text-violet-300">
                    <GraduationCap className="h-6 w-6" />
                  </div>

                  <div>
                    <p className="text-sm font-medium text-violet-300">
                      Master of Science
                    </p>

                    <h3 className="mt-2 text-2xl font-semibold text-white">
                      Computer Science
                    </h3>

                    <p className="mt-2 text-zinc-400">
                      San Diego State University
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.035] px-4 py-2 text-sm text-zinc-400">
                  Expected May 2027
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section
        id="contact"
        className="relative scroll-mt-20 overflow-hidden py-24"
      >
        <div className="absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[140px]" />

        <div className="relative mx-auto w-full max-w-5xl px-6 text-center lg:px-10">
          <FadeIn>
            <div className="rounded-[30px] border border-violet-400/20 bg-zinc-950/85 px-6 py-14 shadow-2xl shadow-violet-950/20 md:px-12">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-400/10 text-violet-300">
                <Mail className="h-6 w-6" />
              </div>

              <p className="mt-6 text-sm font-medium uppercase tracking-[0.2em] text-violet-300">
                Let&apos;s connect
              </p>

              <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.045em] text-white md:text-5xl">
                Looking for AI and backend engineering opportunities.
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-zinc-400">
                I&apos;m open to internships, research collaborations, and
                software engineering opportunities involving AI systems,
                backend platforms, or intelligent applications.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href="mailto:shagunpatel9903@gmail.com"
                  className="inline-flex h-12 items-center rounded-xl bg-white px-5 text-sm font-medium text-black transition hover:bg-zinc-200"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Send an Email
                </a>

                <a
                  href="https://www.linkedin.com/in/shagun-patel-616093274"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center rounded-xl border border-white/10 bg-white/5 px-5 text-sm font-medium text-zinc-200 transition hover:bg-white/10"
                >
                  <FaLinkedinIn className="mr-2 h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-4 px-6 text-sm text-zinc-600 md:flex-row md:items-center lg:px-10">
          <p>© {new Date().getFullYear()} Shagun Patel.</p>

          <div className="flex items-center gap-5">
            <a
              href="https://github.com/Shagunpatel"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-zinc-300"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/shagun-patel-616093274"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-zinc-300"
            >
              LinkedIn
            </a>

            <a
              href="mailto:shagunpatel9903@gmail.com"
              className="transition hover:text-zinc-300"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function Navigation() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-zinc-950/75 backdrop-blur-xl">
      <nav className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-sm font-bold text-black">
            SP
          </div>

          <span className="font-medium text-white">Shagun Patel</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-zinc-500 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="mailto:shagunpatel9903@gmail.com"
          className="inline-flex h-10 items-center rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-zinc-200 transition hover:bg-white/10"
        >
          Contact
        </a>
      </nav>
    </header>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute inset-0 rounded-[32px] bg-violet-500/15 blur-[80px]" />

      <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-zinc-950/90 p-5 shadow-2xl shadow-black/50">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>

          <span className="font-mono text-xs text-zinc-600">
            shagun.systems
          </span>
        </div>

        <div className="mt-5 rounded-2xl border border-white/10 bg-black/30 p-5 font-mono text-sm leading-7">
          <p className="text-zinc-600">
            <span className="text-violet-300">const</span>{" "}
            <span className="text-blue-300">engineer</span> = {"{"}
          </p>

          <p className="pl-5 text-zinc-400">
            role:{" "}
            <span className="text-emerald-300">
              &quot;AI + Backend&quot;
            </span>
            ,
          </p>

          <p className="pl-5 text-zinc-400">
            location:{" "}
            <span className="text-emerald-300">
              &quot;San Diego&quot;
            </span>
            ,
          </p>

          <p className="pl-5 text-zinc-400">
            builds: [
          </p>

          <p className="pl-10 text-amber-200">
            &quot;RAG systems&quot;,
          </p>

          <p className="pl-10 text-amber-200">
            &quot;AI applications&quot;,
          </p>

          <p className="pl-10 text-amber-200">
            &quot;Backend platforms&quot;
          </p>

          <p className="pl-5 text-zinc-400">],</p>

          <p className="pl-5 text-zinc-400">
            status:{" "}
            <span className="text-emerald-300">
              &quot;open to opportunities&quot;
            </span>
          </p>

          <p className="text-zinc-600">{"};"}</p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <HeroMetric
            icon={<Brain className="h-4 w-4" />}
            label="Primary focus"
            value="Applied AI"
          />

          <HeroMetric
            icon={<Server className="h-4 w-4" />}
            label="Backend"
            value="Python · FastAPI"
          />

          <HeroMetric
            icon={<Workflow className="h-4 w-4" />}
            label="AI systems"
            value="RAG · Agents"
          />

          <HeroMetric
            icon={<Database className="h-4 w-4" />}
            label="Data"
            value="SQL · Vectors"
          />
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.07] p-4">
          <div className="h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(110,231,183,0.75)]" />

          <div>
            <p className="text-sm font-medium text-emerald-200">
              Open to AI and backend roles
            </p>

            <p className="mt-0.5 text-xs text-zinc-600">
              Internships · Research · Software Engineering
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroMetric({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
      <div className="text-violet-300">{icon}</div>

      <p className="mt-4 text-xs text-zinc-600">{label}</p>
      <p className="mt-1 text-sm font-medium text-zinc-200">{value}</p>
    </div>
  );
}

function SocialLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] text-zinc-400 transition hover:border-violet-400/30 hover:bg-violet-400/10 hover:text-violet-200"
    >
      {icon}
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  compact?: boolean;
}) {
  return (
    <FadeIn>
      <div className={compact ? "max-w-3xl" : "max-w-4xl"}>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet-300">
          {eyebrow}
        </p>

        <h2
          className={`mt-4 font-semibold tracking-[-0.045em] text-white ${
            compact
              ? "text-3xl md:text-4xl"
              : "text-4xl md:text-5xl"
          }`}
        >
          {title}
        </h2>

        <p className="mt-5 max-w-3xl text-base leading-8 text-zinc-500">
          {description}
        </p>
      </div>
    </FadeIn>
  );
}

function ProjectCard({
  project,
}: {
  project: {
    title: string;
    label: string;
    description: string;
    technologies: string[];
    github: string;
    demo?: string;
    image?: string;
  };
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-zinc-950/80 transition duration-300 hover:-translate-y-1 hover:border-violet-400/25 hover:shadow-2xl hover:shadow-black/30">
      {project.image ? (
        <div className="relative h-48 overflow-hidden border-b border-white/10 bg-zinc-900">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            className="object-cover object-top transition duration-500 group-hover:scale-[1.025]"
          />
        </div>
      ) : (
        <div className="grid-background relative flex h-48 items-center justify-center overflow-hidden border-b border-white/10 bg-zinc-950">
          <div className="absolute h-32 w-32 rounded-full bg-violet-500/10 blur-3xl" />
          <Brain className="relative h-12 w-12 text-violet-300/70" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-violet-300">
          {project.label}
        </p>

        <h3 className="mt-3 text-xl font-semibold text-white">
          {project.title}
        </h3>

        <p className="mt-4 flex-1 text-sm leading-7 text-zinc-500">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-zinc-500"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center text-sm font-medium text-zinc-300 transition hover:text-white"
          >
            <FaGithub className="mr-2 h-4 w-4" />
            GitHub
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center text-sm font-medium text-violet-300 transition hover:text-violet-200"
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function ExperienceCard({
  item,
}: {
  item: {
    role: string;
    company: string;
    period: string;
    description: string;
    highlights: string[];
  };
}) {
  return (
    <article className="rounded-[24px] border border-white/10 bg-zinc-950/80 p-6 shadow-xl shadow-black/10 transition hover:border-white/15 md:p-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
        <div className="flex items-start gap-4">
          <div className="rounded-2xl border border-violet-400/20 bg-violet-400/10 p-3 text-violet-300">
            <BriefcaseBusiness className="h-5 w-5" />
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white">
              {item.role}
            </h3>

            <p className="mt-2 text-sm text-zinc-400">
              {item.company}
            </p>
          </div>
        </div>

        <div className="w-fit rounded-xl border border-white/10 bg-white/[0.035] px-3 py-2 text-xs text-zinc-500">
          {item.period}
        </div>
      </div>

      <p className="mt-6 max-w-4xl text-sm leading-7 text-zinc-400">
        {item.description}
      </p>

      <div className="mt-6 grid gap-3 lg:grid-cols-3">
        {item.highlights.map((highlight) => (
          <div
            key={highlight}
            className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.025] p-4 text-sm leading-6 text-zinc-500"
          >
            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-300" />
            {highlight}
          </div>
        ))}
      </div>
    </article>
  );
}

function SkillCard({
  group,
}: {
  group: {
    title: string;
    icon: React.ReactNode;
    skills: string[];
  };
}) {
  return (
    <article className="h-full rounded-[24px] border border-white/10 bg-zinc-950/80 p-6 shadow-xl shadow-black/10 transition hover:border-violet-400/20">
      <div className="flex items-center gap-3">
        <div className="rounded-xl border border-violet-400/20 bg-violet-400/10 p-3 text-violet-300">
          {group.icon}
        </div>

        <h3 className="text-lg font-semibold text-white">
          {group.title}
        </h3>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-zinc-400 transition hover:border-violet-400/25 hover:bg-violet-400/[0.07] hover:text-violet-200"
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}
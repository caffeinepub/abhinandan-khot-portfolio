import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useMutation } from "@tanstack/react-query";
import {
  Award,
  BookOpen,
  Braces,
  ChevronRight,
  Cloud,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Facebook,
  Github,
  Globe,
  GraduationCap,
  Instagram,
  Layers,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  Star,
  Target,
  Terminal,
  Twitter,
  X,
} from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

// ──────────────── Types ────────────────
interface Skill {
  name: string;
  icon: React.ReactNode;
  color: string;
}

interface SkillCategory {
  label: string;
  icon: React.ReactNode;
  skills: Skill[];
}

// ──────────────── Data ────────────────
const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Education", href: "#education" },
  { label: "Achievements", href: "#achievements" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    label: "Programming",
    icon: <Code2 size={18} />,
    skills: [
      { name: "C", icon: "⚙️", color: "neon-blue" },
      { name: "Python", icon: "🐍", color: "neon-cyan" },
      { name: "Java", icon: "☕", color: "neon-purple" },
    ],
  },
  {
    label: "Web Development",
    icon: <Globe size={18} />,
    skills: [
      { name: "HTML", icon: "🌐", color: "neon-blue" },
      { name: "CSS", icon: "🎨", color: "neon-cyan" },
    ],
  },
  {
    label: "Database",
    icon: <Database size={18} />,
    skills: [{ name: "MySQL", icon: "🗄️", color: "neon-purple" }],
  },
  {
    label: "Technologies",
    icon: <Cpu size={18} />,
    skills: [
      { name: "Artificial Intelligence", icon: "🤖", color: "neon-blue" },
      { name: "Cloud Computing", icon: "☁️", color: "neon-cyan" },
    ],
  },
  {
    label: "Tools",
    icon: <Terminal size={18} />,
    skills: [
      { name: "GitHub", icon: "🐙", color: "neon-purple" },
      { name: "VS Code", icon: "💻", color: "neon-blue" },
    ],
  },
];

const PROJECTS = [
  {
    id: 1,
    name: "Startup Funding Prediction",
    tech: ["Machine Learning", "Python", "Scikit-learn"],
    description:
      "An AI/ML model built with Python to predict startup funding outcomes using data-driven insights. Leverages classification algorithms to analyze startup attributes and forecast investment success.",
    github: "https://github.com/skechearabhya1817-web/projects_done_in_2025",
    demo: null,
    accent: "blue",
  },
  {
    id: 2,
    name: "Car Resale Price Prediction",
    tech: ["Machine Learning", "Python", "Pandas"],
    description:
      "A machine learning model in Python that predicts car resale prices based on vehicle features and market data. Uses regression techniques for accurate price estimation.",
    github: "https://github.com/skechearabhya1817-web/Car_resale",
    demo: null,
    accent: "cyan",
  },
];

const CERTIFICATES = [
  {
    id: 1,
    issuer: "Google",
    name: "Google Cloud Fundamentals",
    color: "blue",
    logo: "G",
    logoColor: "#4285F4",
  },
  {
    id: 2,
    issuer: "IBM",
    name: "IBM Data Science Professional",
    color: "purple",
    logo: "IBM",
    logoColor: "#0062FF",
  },
  {
    id: 3,
    issuer: "AWS",
    name: "AWS Cloud Practitioner",
    color: "cyan",
    logo: "AWS",
    logoColor: "#FF9900",
  },
  {
    id: 4,
    issuer: "Microsoft",
    name: "Azure Fundamentals (AZ-900)",
    color: "blue",
    logo: "MS",
    logoColor: "#00A4EF",
  },
];

const ACHIEVEMENTS = [
  {
    icon: <Cpu size={20} />,
    title: "AI/ML Projects",
    desc: "Built 2+ real-world Machine Learning applications using Python",
    accent: "blue",
  },
  {
    icon: <Cloud size={20} />,
    title: "Cloud Certified",
    desc: "Certified in Cloud Technologies by Google, AWS, IBM & Microsoft",
    accent: "cyan",
  },
  {
    icon: <Code2 size={20} />,
    title: "Multi-Language Developer",
    desc: "Proficient in C, Python, Java, HTML & CSS",
    accent: "purple",
  },
  {
    icon: <Star size={20} />,
    title: "Data Science Excellence",
    desc: "Completed advanced data science coursework and projects",
    accent: "blue",
  },
];

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abhinandan-khot-1b9512351",
    icon: <Linkedin size={20} />,
    color: "#0A66C2",
  },
  {
    label: "GitHub",
    href: "https://github.com/skechearabhya1817-web",
    icon: <Github size={20} />,
    color: "#fff",
  },
  {
    label: "Email",
    href: "mailto:skechearabhya1817@gmail.com",
    icon: <Mail size={20} />,
    color: "#EA4335",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/itzz_abhiii.18x?igsh=MWFieWcyOG0xa21uaw==",
    icon: <Instagram size={20} />,
    color: "#E1306C",
  },
  {
    label: "Twitter",
    href: "https://x.com/X_Abhya18",
    icon: <Twitter size={20} />,
    color: "#1DA1F2",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/18D9SgA9mD/",
    icon: <Facebook size={20} />,
    color: "#1877F2",
  },
];

// ──────────────── Typing Effect Hook ────────────────
function useTypingEffect(texts: string[], speed = 80, pause = 2000) {
  const [displayed, setDisplayed] = useState("");
  const [textIdx, setTextIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setTextIdx((i) => (i + 1) % texts.length);
    }

    setDisplayed(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, textIdx, texts, speed, pause]);

  return displayed;
}

// ──────────────── Section Wrapper ────────────────
function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`section-padding relative overflow-hidden ${className}`}
    >
      {children}
    </section>
  );
}

function SectionTitle({
  title,
  subtitle,
  accent = "blue",
}: {
  title: string;
  subtitle?: string;
  accent?: "blue" | "cyan" | "purple";
}) {
  const colors: Record<string, string> = {
    blue: "neon-text-blue",
    cyan: "neon-text-cyan",
    purple: "neon-text-purple",
  };
  return (
    <div className="text-center mb-14">
      <div className="flex items-center justify-center gap-2 mb-3">
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-neon-blue opacity-60" />
        <span
          className={`font-mono-code text-sm tracking-widest uppercase ${colors[accent]} opacity-80`}
        >
          {subtitle ?? title}
        </span>
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-neon-blue opacity-60" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-foreground">
        {title}
      </h2>
    </div>
  );
}

// ──────────────── Navigation ────────────────
function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.09_0.015_260/0.95)] backdrop-blur-md shadow-lg shadow-[oklch(0.05_0.01_260/0.5)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            onClick={() =>
              document
                .querySelector("#hero")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="relative group"
          >
            <span className="font-mono-code text-xl font-bold gradient-text">
              {"<AK />"}
            </span>
          </button>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid="nav.link"
                onClick={(e) => handleNav(e, link.href)}
                className="px-3 py-2 text-sm text-muted-foreground hover:text-neon-cyan transition-colors duration-200 font-medium rounded-md hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden glass-card rounded-xl mb-4 p-4">
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid="nav.link"
                  onClick={(e) => handleNav(e, link.href)}
                  className="px-4 py-3 text-sm text-muted-foreground hover:text-neon-cyan hover:bg-white/5 rounded-lg transition-colors font-medium"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

// ──────────────── Hero Section ────────────────
function HeroSection() {
  const typed = useTypingEffect([
    "BCA Student",
    "Aspiring Developer",
    "ML Enthusiast",
    "Cloud Explorer",
  ]);

  const handleViewProjects = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg pt-16"
    >
      {/* Background blobs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] opacity-10 pointer-events-none"
        style={{ background: "oklch(0.68 0.22 250)" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-[100px] opacity-8 pointer-events-none"
        style={{ background: "oklch(0.60 0.22 295)" }}
      />
      <div
        className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full blur-[80px] opacity-6 pointer-events-none"
        style={{ background: "oklch(0.75 0.18 195)" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Profile Image */}
        <div className="flex justify-center mb-8">
          <div className="relative float-animation">
            <div
              className="absolute inset-0 rounded-full glow-pulse"
              style={{
                background:
                  "conic-gradient(from 0deg, oklch(0.68 0.22 250), oklch(0.75 0.18 195), oklch(0.60 0.22 295), oklch(0.68 0.22 250))",
              }}
            />
            <div
              className="relative w-40 h-40 md:w-48 md:h-48 rounded-full p-[3px]"
              style={{
                background:
                  "conic-gradient(from 0deg, oklch(0.68 0.22 250), oklch(0.75 0.18 195), oklch(0.60 0.22 295), oklch(0.68 0.22 250))",
              }}
            >
              <img
                src="/assets/generated/profile-avatar.dim_400x400.png"
                alt="Abhinandan Khot"
                className="w-full h-full rounded-full object-cover"
                style={{ background: "oklch(0.12 0.02 260)" }}
              />
            </div>
          </div>
        </div>

        {/* Name */}
        <div className="mb-3">
          <span className="font-mono-code text-neon-cyan text-sm tracking-widest uppercase opacity-80">
            {"// Hello World, I'm"}
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
          <span className="gradient-text">Abhinandan</span>
          <br />
          <span className="text-foreground">Khot</span>
        </h1>

        {/* Typed subtitle */}
        <div className="h-10 flex items-center justify-center mb-4">
          <span className="font-mono-code text-lg md:text-xl neon-text-blue typing-cursor">
            {typed}
          </span>
        </div>

        {/* Tagline */}
        <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Passionate about{" "}
          <span className="neon-text-blue font-medium">Programming</span>,{" "}
          <span className="neon-text-cyan font-medium">
            Artificial Intelligence
          </span>
          , and{" "}
          <span className="neon-text-purple font-medium">Cloud Computing</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            data-ocid="hero.primary_button"
            size="lg"
            className="gap-2 px-8 font-semibold text-base transition-all duration-300 hover:scale-105"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.68 0.22 250), oklch(0.60 0.22 295))",
              boxShadow: "0 0 20px oklch(0.68 0.22 250 / 0.4)",
              border: "none",
              color: "white",
            }}
            onClick={() => toast.info("Resume download coming soon!")}
          >
            <Download size={18} /> Download Resume
          </Button>
          <Button
            data-ocid="hero.secondary_button"
            variant="outline"
            size="lg"
            onClick={handleViewProjects}
            className="gap-2 px-8 font-semibold text-base border-2 transition-all duration-300 hover:scale-105"
            style={{
              borderColor: "oklch(0.75 0.18 195 / 0.5)",
              color: "oklch(0.75 0.18 195)",
              background: "transparent",
            }}
          >
            <Braces size={18} /> View Projects
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex justify-center animate-bounce opacity-40">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
            <div className="w-1 h-2 rounded-full bg-white/60" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ──────────────── About ────────────────
function AboutSection() {
  return (
    <Section id="about" className="gradient-bg-neon">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="About Me" subtitle="who_am_i" accent="cyan" />
        <div className="glass-card rounded-2xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-shrink-0">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl"
                style={{
                  background: "oklch(0.68 0.22 250 / 0.15)",
                  border: "1px solid oklch(0.68 0.22 250 / 0.3)",
                }}
              >
                👨‍💻
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold gradient-text">
                Abhinandan Khot
              </h3>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                I'm a BCA student at{" "}
                <span className="text-neon-cyan font-medium">
                  KLE Society's BCA College, Nipani
                </span>
                , with a deep passion for software development, artificial
                intelligence, and cloud computing. I thrive on learning
                cutting-edge technologies and applying them to build real-world
                projects that solve meaningful problems.
              </p>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                Currently focused on expanding my skills in{" "}
                <span className="neon-text-blue font-medium">Python</span>,{" "}
                <span className="neon-text-cyan font-medium">
                  Machine Learning
                </span>
                , and{" "}
                <span className="neon-text-purple font-medium">
                  modern web development
                </span>
                , I aspire to create innovative software solutions that make a
                difference.
              </p>

              {/* Quick stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                {[
                  { label: "Projects", value: "2+", icon: "🚀" },
                  { label: "Languages", value: "5+", icon: "💻" },
                  { label: "Certifications", value: "4+", icon: "🏆" },
                  { label: "Technologies", value: "10+", icon: "⚡" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="text-center p-3 rounded-xl"
                    style={{
                      background: "oklch(0.68 0.22 250 / 0.08)",
                      border: "1px solid oklch(0.68 0.22 250 / 0.15)",
                    }}
                  >
                    <div className="text-xl mb-1">{stat.icon}</div>
                    <div className="text-xl font-bold neon-text-blue">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ──────────────── Skills ────────────────
function SkillBadge({
  name,
  icon,
  color,
}: {
  name: string;
  icon: React.ReactNode;
  color: string;
}) {
  const colorMap: Record<
    string,
    { bg: string; border: string; text: string; shadow: string }
  > = {
    "neon-blue": {
      bg: "oklch(0.68 0.22 250 / 0.08)",
      border: "oklch(0.68 0.22 250 / 0.25)",
      text: "oklch(0.72 0.22 240)",
      shadow: "0 0 12px oklch(0.68 0.22 250 / 0.2)",
    },
    "neon-cyan": {
      bg: "oklch(0.75 0.18 195 / 0.08)",
      border: "oklch(0.75 0.18 195 / 0.25)",
      text: "oklch(0.75 0.18 195)",
      shadow: "0 0 12px oklch(0.75 0.18 195 / 0.2)",
    },
    "neon-purple": {
      bg: "oklch(0.60 0.22 295 / 0.08)",
      border: "oklch(0.60 0.22 295 / 0.25)",
      text: "oklch(0.60 0.22 295)",
      shadow: "0 0 12px oklch(0.60 0.22 295 / 0.2)",
    },
  };
  const c = colorMap[color] ?? colorMap["neon-blue"];
  return (
    <div
      className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 cursor-default hover:-translate-y-1"
      style={{
        background: c.bg,
        border: `1px solid ${c.border}`,
        color: c.text,
        boxShadow: c.shadow,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = c.shadow.replace(
          "0.2)",
          "0.5)",
        );
        (e.currentTarget as HTMLDivElement).style.borderColor =
          c.border.replace("0.25)", "0.5)");
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = c.shadow;
        (e.currentTarget as HTMLDivElement).style.borderColor = c.border;
      }}
    >
      <span className="text-base">{icon}</span>
      <span>{name}</span>
    </div>
  );
}

function SkillsSection() {
  return (
    <Section id="skills">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          title="Skills & Technologies"
          subtitle="tech_stack"
          accent="blue"
        />
        <div className="space-y-8">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.label}
              className="glass-card rounded-2xl p-6 md:p-8 transition-all duration-300 hover:border-opacity-50"
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center neon-text-blue"
                  style={{ background: "oklch(0.68 0.22 250 / 0.12)" }}
                >
                  {cat.icon}
                </div>
                <h3 className="font-semibold text-foreground text-base">
                  {cat.label}
                </h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {cat.skills.map((skill) => (
                  <SkillBadge
                    key={skill.name}
                    name={skill.name}
                    icon={skill.icon}
                    color={skill.color}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ──────────────── Projects ────────────────
function ProjectCard({
  project,
  ocid,
  ghOcid,
}: {
  project: (typeof PROJECTS)[0];
  ocid: string;
  ghOcid: string;
}) {
  const isCyan = project.accent === "cyan";
  const accentColor = isCyan ? "oklch(0.75 0.18 195)" : "oklch(0.68 0.22 250)";
  const accentBg = isCyan
    ? "oklch(0.75 0.18 195 / 0.08)"
    : "oklch(0.68 0.22 250 / 0.08)";
  const accentBorder = isCyan
    ? "oklch(0.75 0.18 195 / 0.2)"
    : "oklch(0.68 0.22 250 / 0.2)";

  return (
    <div
      data-ocid={ocid}
      className="glass-card rounded-2xl p-6 md:p-8 transition-all duration-300 group hover:-translate-y-2"
      style={
        {
          "--hover-shadow": `0 20px 40px oklch(0.05 0.01 260 / 0.8), 0 0 20px ${accentColor.replace(")", " / 0.2)")}`,
        } as React.CSSProperties
      }
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow = `0 20px 40px oklch(0.05 0.01 260 / 0.8), 0 0 20px ${accentColor.replace(")", " / 0.2)")}`;
        el.style.borderColor = accentColor.replace(")", " / 0.3)");
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow = "";
        el.style.borderColor = "";
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ background: accentBg, border: `1px solid ${accentBorder}` }}
        >
          <Layers size={22} style={{ color: accentColor }} />
        </div>
        <Badge
          className="text-xs font-mono-code"
          style={{
            background: accentBg,
            color: accentColor,
            border: `1px solid ${accentBorder}`,
          }}
        >
          ML / AI
        </Badge>
      </div>

      <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-white transition-colors">
        {project.name}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-5">
        {project.description}
      </p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-xs px-3 py-1 rounded-full font-mono-code"
            style={{
              background: accentBg,
              color: accentColor,
              border: `1px solid ${accentBorder}`,
            }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid={ghOcid}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:opacity-90"
          style={{
            background: accentBg,
            color: accentColor,
            border: `1px solid ${accentBorder}`,
          }}
        >
          <Github size={15} /> GitHub
        </a>
        <button
          type="button"
          disabled
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium opacity-40 cursor-not-allowed"
          style={{ border: "1px solid oklch(0.3 0.04 260)" }}
        >
          <ExternalLink size={15} /> Live Demo
        </button>
      </div>
    </div>
  );
}

function ProjectsSection() {
  return (
    <Section id="projects" className="gradient-bg-neon">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          title="Featured Projects"
          subtitle="my_projects"
          accent="cyan"
        />
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              ocid={`projects.item.${i + 1}`}
              ghOcid={`projects.github_link.${i + 1}`}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}

// ──────────────── Certificates ────────────────
function CertificatesSection() {
  const accentColors = ["blue", "purple", "cyan", "blue"];
  const colorMap: Record<string, { bg: string; border: string; text: string }> =
    {
      blue: {
        bg: "oklch(0.68 0.22 250 / 0.08)",
        border: "oklch(0.68 0.22 250 / 0.25)",
        text: "oklch(0.72 0.22 240)",
      },
      cyan: {
        bg: "oklch(0.75 0.18 195 / 0.08)",
        border: "oklch(0.75 0.18 195 / 0.25)",
        text: "oklch(0.75 0.18 195)",
      },
      purple: {
        bg: "oklch(0.60 0.22 295 / 0.08)",
        border: "oklch(0.60 0.22 295 / 0.25)",
        text: "oklch(0.60 0.22 295)",
      },
    };

  return (
    <Section id="certificates">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          title="Certifications"
          subtitle="credentials"
          accent="purple"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CERTIFICATES.map((cert, i) => {
            const c = colorMap[accentColors[i] ?? "blue"];
            return (
              <div
                key={cert.id}
                className="glass-card rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2"
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    `0 12px 30px oklch(0.05 0.01 260 / 0.6), 0 0 15px ${c.text.replace(")", " / 0.3)")}`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "";
                }}
              >
                {/* Logo */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold mx-auto mb-4"
                  style={{
                    background: c.bg,
                    border: `1px solid ${c.border}`,
                    color: cert.logoColor,
                  }}
                >
                  {cert.logo}
                </div>
                <h4 className="font-semibold text-foreground text-sm mb-2 leading-snug">
                  {cert.name}
                </h4>
                <p
                  className="text-xs font-mono-code mb-4"
                  style={{ color: c.text }}
                >
                  {cert.issuer}
                </p>
                <button
                  type="button"
                  className="w-full py-2 rounded-lg text-xs font-medium transition-all duration-200"
                  style={{
                    background: c.bg,
                    color: c.text,
                    border: `1px solid ${c.border}`,
                  }}
                >
                  <Award size={12} className="inline mr-1" /> View Certificate
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

// ──────────────── Education ────────────────
function EducationSection() {
  return (
    <Section id="education" className="gradient-bg-neon">
      <div className="max-w-3xl mx-auto">
        <SectionTitle
          title="Education"
          subtitle="academic_background"
          accent="blue"
        />
        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-px"
            style={{
              background:
                "linear-gradient(to bottom, oklch(0.68 0.22 250 / 0.6), oklch(0.60 0.22 295 / 0.3), transparent)",
            }}
          />
          <div className="pl-16 relative">
            {/* Dot */}
            <div
              className="absolute left-4 top-6 w-4 h-4 rounded-full"
              style={{
                background: "oklch(0.68 0.22 250)",
                boxShadow: "0 0 12px oklch(0.68 0.22 250 / 0.7)",
              }}
            />
            <div className="glass-card rounded-2xl p-8 transition-all duration-300 hover:shadow-neon-blue">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <GraduationCap className="neon-text-blue" size={22} />
                    <h3 className="font-bold text-xl text-foreground">
                      Bachelor of Computer Applications
                    </h3>
                  </div>
                  <p className="neon-text-cyan font-medium">
                    KLE Society's BCA College, Nipani
                  </p>
                  <p className="text-muted-foreground text-sm flex items-center gap-1 mt-1">
                    <MapPin size={13} /> Belgavi, Karnataka, India
                  </p>
                </div>
                <div
                  className="px-4 py-2 rounded-lg text-sm font-mono-code font-semibold flex-shrink-0 self-start"
                  style={{
                    background: "oklch(0.68 0.22 250 / 0.12)",
                    color: "oklch(0.72 0.22 240)",
                    border: "1px solid oklch(0.68 0.22 250 / 0.3)",
                  }}
                >
                  2023 — Present
                </div>
              </div>
              <div className="space-y-2">
                {[
                  "Computer Science fundamentals & programming paradigms",
                  "Data Structures, Algorithms & Database Management",
                  "Hands-on projects in Machine Learning & AI",
                  "Cloud computing technologies & deployment",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 text-muted-foreground text-sm"
                  >
                    <ChevronRight
                      size={14}
                      className="neon-text-blue mt-0.5 flex-shrink-0"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ──────────────── Achievements ────────────────
function AchievementsSection() {
  const colorMap: Record<string, { bg: string; border: string; text: string }> =
    {
      blue: {
        bg: "oklch(0.68 0.22 250 / 0.1)",
        border: "oklch(0.68 0.22 250 / 0.3)",
        text: "oklch(0.72 0.22 240)",
      },
      cyan: {
        bg: "oklch(0.75 0.18 195 / 0.1)",
        border: "oklch(0.75 0.18 195 / 0.3)",
        text: "oklch(0.75 0.18 195)",
      },
      purple: {
        bg: "oklch(0.60 0.22 295 / 0.1)",
        border: "oklch(0.60 0.22 295 / 0.3)",
        text: "oklch(0.60 0.22 295)",
      },
    };

  return (
    <Section id="achievements">
      <div className="max-w-4xl mx-auto">
        <SectionTitle
          title="Achievements"
          subtitle="highlights"
          accent="cyan"
        />
        <div className="grid sm:grid-cols-2 gap-5">
          {ACHIEVEMENTS.map((a) => {
            const c = colorMap[a.accent];
            return (
              <div
                key={a.title}
                className="glass-card rounded-2xl p-6 flex items-start gap-5 transition-all duration-300 hover:-translate-y-1"
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    `0 12px 25px oklch(0.05 0.01 260 / 0.7), 0 0 15px ${c.text.replace(")", " / 0.25)")}`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "";
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: c.bg,
                    border: `1px solid ${c.border}`,
                    color: c.text,
                  }}
                >
                  {a.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {a.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {a.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

// ──────────────── GitHub Section ────────────────
function GitHubSection() {
  return (
    <Section id="github" className="gradient-bg-neon">
      <div className="max-w-3xl mx-auto text-center">
        <SectionTitle
          title="Open Source"
          subtitle="github_profile"
          accent="purple"
        />
        <div className="glass-card rounded-2xl p-8 md:p-12">
          <div className="flex justify-center mb-6">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center"
              style={{
                background: "oklch(0.68 0.22 250 / 0.12)",
                border: "1px solid oklch(0.68 0.22 250 / 0.3)",
              }}
            >
              <Github size={36} className="neon-text-blue" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-foreground mb-3">
            @skechearabhya1817-web
          </h3>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Explore my repositories featuring Machine Learning models, Python
            projects, and experimental tech. Open to collaboration and
            contributions!
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              {
                label: "Repositories",
                value: "10+",
                icon: <Layers size={18} />,
              },
              {
                label: "Contributions",
                value: "50+",
                icon: <Sparkles size={18} />,
              },
              { label: "Projects", value: "5+", icon: <Star size={18} /> },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-4 rounded-xl text-center"
                style={{
                  background: "oklch(0.68 0.22 250 / 0.06)",
                  border: "1px solid oklch(0.68 0.22 250 / 0.15)",
                }}
              >
                <div className="neon-text-blue flex justify-center mb-2">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold neon-text-blue mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <a
            href="https://github.com/skechearabhya1817-web"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              data-ocid="github.button"
              size="lg"
              className="gap-2 font-semibold px-8"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.68 0.22 250), oklch(0.60 0.22 295))",
                border: "none",
                color: "white",
                boxShadow: "0 0 20px oklch(0.68 0.22 250 / 0.35)",
              }}
            >
              <Github size={18} /> Visit My GitHub
            </Button>
          </a>
        </div>
      </div>
    </Section>
  );
}

// ──────────────── Career Goal ────────────────
function CareerGoalSection() {
  return (
    <Section id="career" className="relative overflow-hidden">
      {/* bg decoration */}
      <div className="absolute inset-0 opacity-5 grid-bg pointer-events-none" />
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <div className="mb-6 flex justify-center">
          <Target size={40} className="neon-text-cyan" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
          Career <span className="gradient-text">Goal</span>
        </h2>
        <div className="glass-card rounded-2xl p-8 md:p-12">
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            My goal is to become a{" "}
            <span className="neon-text-blue font-semibold">
              skilled and innovative software developer
            </span>
            , specializing in{" "}
            <span className="neon-text-cyan font-semibold">
              Artificial Intelligence
            </span>{" "}
            and{" "}
            <span className="neon-text-purple font-semibold">
              Cloud Computing
            </span>
            . I aim to contribute to transformative technology projects,
            continuously grow as an engineer, and build solutions that create
            real-world impact.
          </p>
        </div>
      </div>
    </Section>
  );
}

// ──────────────── Resume CTA ────────────────
function ResumeCTASection() {
  return (
    <Section id="resume" className="relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.68 0.22 250 / 0.15), oklch(0.60 0.22 295 / 0.15), oklch(0.75 0.18 195 / 0.1))",
        }}
      />
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <div className="glass-card rounded-3xl p-10 md:p-16">
          <Sparkles size={36} className="neon-text-cyan mx-auto mb-5" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Interested in working{" "}
            <span className="gradient-text">together?</span>
          </h2>
          <p className="text-muted-foreground mb-8 text-base md:text-lg">
            Download my resume to learn more about my skills, projects, and
            experience.
          </p>
          <Button
            data-ocid="resume.button"
            size="lg"
            className="gap-2 px-10 text-lg font-bold hover:scale-105 transition-transform duration-200"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.68 0.22 250), oklch(0.75 0.18 195), oklch(0.60 0.22 295))",
              border: "none",
              color: "white",
              boxShadow:
                "0 0 30px oklch(0.68 0.22 250 / 0.5), 0 0 60px oklch(0.68 0.22 250 / 0.2)",
            }}
            onClick={() => toast.info("Resume download coming soon!")}
          >
            <Download size={20} /> Download Resume
          </Button>
        </div>
      </div>
    </Section>
  );
}

// ──────────────── Contact ────────────────
function ContactSection() {
  const { actor } = useActor();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const mutation = useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Service unavailable");
      await actor.submitContactForm(data.name, data.email, data.message);
    },
    onSuccess: () => {
      setSubmitStatus("success");
      setForm({ name: "", email: "", message: "" });
      toast.success("Message sent successfully! I'll get back to you soon.");
    },
    onError: () => {
      setSubmitStatus("error");
      toast.error("Failed to send message. Please try again.");
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubmitStatus("loading");
    mutation.mutate(form);
  };

  const isLoading = submitStatus === "loading";

  return (
    <Section id="contact" className="gradient-bg-neon">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          title="Get In Touch"
          subtitle="contact_me"
          accent="blue"
        />
        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-xl font-bold text-foreground mb-6">
                Let's Connect
              </h3>
              <div className="space-y-5">
                {[
                  {
                    icon: <Phone size={18} />,
                    label: "Phone",
                    value: "+91 6363346054",
                    href: "tel:+916363346054",
                    color: "blue",
                  },
                  {
                    icon: <Mail size={18} />,
                    label: "Email",
                    value: "skechearabhya1817@gmail.com",
                    href: "mailto:skechearabhya1817@gmail.com",
                    color: "cyan",
                  },
                  {
                    icon: <MapPin size={18} />,
                    label: "Location",
                    value: "Borgaonwadi, Nipani, Belgavi, Karnataka, India",
                    href: null,
                    color: "purple",
                  },
                ].map((info) => {
                  const colorMap: Record<string, string> = {
                    blue: "oklch(0.72 0.22 240)",
                    cyan: "oklch(0.75 0.18 195)",
                    purple: "oklch(0.60 0.22 295)",
                  };
                  const bgMap: Record<string, string> = {
                    blue: "oklch(0.68 0.22 250 / 0.1)",
                    cyan: "oklch(0.75 0.18 195 / 0.1)",
                    purple: "oklch(0.60 0.22 295 / 0.1)",
                  };
                  return (
                    <div key={info.label} className="flex items-start gap-4">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{
                          background: bgMap[info.color],
                          color: colorMap[info.color],
                        }}
                      >
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          {info.label}
                        </p>
                        {info.href ? (
                          <a
                            href={info.href}
                            className="text-sm font-medium text-foreground hover:text-neon-cyan transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-foreground">
                            {info.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Social links */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-xs text-muted-foreground mb-4 uppercase tracking-wider font-mono-code">
                  Find Me On
                </p>
                <div className="flex gap-3 flex-wrap">
                  {SOCIAL_LINKS.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={
                        s.href.startsWith("mailto") ? undefined : "_blank"
                      }
                      rel="noopener noreferrer"
                      title={s.label}
                      className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 hover:-translate-y-1"
                      style={{
                        background: "oklch(0.68 0.22 250 / 0.08)",
                        border: "1px solid oklch(0.68 0.22 250 / 0.2)",
                        color: "oklch(0.75 0.08 240)",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.color =
                          s.color;
                        (
                          e.currentTarget as HTMLAnchorElement
                        ).style.borderColor = s.color;
                        (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                          `0 0 12px ${s.color}60`;
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.color =
                          "oklch(0.75 0.08 240)";
                        (
                          e.currentTarget as HTMLAnchorElement
                        ).style.borderColor = "oklch(0.68 0.22 250 / 0.2)";
                        (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                          "";
                      }}
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-xl font-bold text-foreground mb-6">
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-muted-foreground mb-2"
                >
                  Name
                </label>
                <Input
                  id="contact-name"
                  data-ocid="contact.input"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  className="bg-[oklch(0.1_0.02_260)] border-[oklch(0.3_0.05_260)] focus:border-[oklch(0.68_0.22_250)] text-foreground placeholder:text-muted-foreground"
                  disabled={isLoading}
                  autoComplete="name"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-muted-foreground mb-2"
                >
                  Email
                </label>
                <Input
                  id="contact-email"
                  data-ocid="contact.input"
                  type="email"
                  placeholder="your.email@example.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, email: e.target.value }))
                  }
                  className="bg-[oklch(0.1_0.02_260)] border-[oklch(0.3_0.05_260)] focus:border-[oklch(0.68_0.22_250)] text-foreground placeholder:text-muted-foreground"
                  disabled={isLoading}
                  autoComplete="email"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-muted-foreground mb-2"
                >
                  Message
                </label>
                <Textarea
                  id="contact-message"
                  data-ocid="contact.textarea"
                  placeholder="Your message..."
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  className="bg-[oklch(0.1_0.02_260)] border-[oklch(0.3_0.05_260)] focus:border-[oklch(0.68_0.22_250)] text-foreground placeholder:text-muted-foreground resize-none"
                  disabled={isLoading}
                />
              </div>

              {submitStatus === "success" && (
                <div
                  data-ocid="contact.success_state"
                  className="rounded-lg p-4 text-sm"
                  style={{
                    background: "oklch(0.65 0.2 155 / 0.12)",
                    border: "1px solid oklch(0.65 0.2 155 / 0.3)",
                    color: "oklch(0.75 0.15 155)",
                  }}
                >
                  ✓ Message sent! I'll get back to you soon.
                </div>
              )}

              {submitStatus === "error" && (
                <div
                  data-ocid="contact.error_state"
                  className="rounded-lg p-4 text-sm"
                  style={{
                    background: "oklch(0.577 0.245 27.325 / 0.12)",
                    border: "1px solid oklch(0.577 0.245 27.325 / 0.3)",
                    color: "oklch(0.7 0.2 27)",
                  }}
                >
                  ✗ Failed to send message. Please try again.
                </div>
              )}

              <Button
                data-ocid="contact.submit_button"
                type="submit"
                disabled={isLoading}
                className="w-full gap-2 font-semibold py-6 text-base transition-all duration-200 hover:scale-[1.02]"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.68 0.22 250), oklch(0.60 0.22 295))",
                  border: "none",
                  color: "white",
                  boxShadow: "0 0 20px oklch(0.68 0.22 250 / 0.3)",
                }}
              >
                {isLoading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span data-ocid="contact.loading_state">Sending...</span>
                  </>
                ) : (
                  <>
                    <Mail size={18} /> Send Message
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ──────────────── Footer ────────────────
function Footer() {
  const year = new Date().getFullYear();
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="relative border-t"
      style={{ borderColor: "oklch(0.25 0.04 260)" }}
    >
      <div
        className="absolute inset-0"
        style={{ background: "oklch(0.08 0.015 260)" }}
      />
      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <span className="font-mono-code text-2xl font-bold gradient-text block mb-3">
              {"<AK />"}
            </span>
            <p className="text-muted-foreground text-sm leading-relaxed">
              BCA Student & Aspiring Software Developer passionate about AI and
              Cloud Computing.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider font-mono-code">
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  className="text-sm text-muted-foreground hover:text-neon-cyan transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider font-mono-code">
              Connect
            </h4>
            <div className="flex gap-3 flex-wrap">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  data-ocid="footer.link"
                  title={s.label}
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 hover:-translate-y-1"
                  style={{
                    background: "oklch(0.68 0.22 250 / 0.08)",
                    border: "1px solid oklch(0.68 0.22 250 / 0.2)",
                    color: "oklch(0.75 0.08 240)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      s.color;
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                      `0 0 12px ${s.color}60`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "oklch(0.75 0.08 240)";
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = "";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className="pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-muted-foreground"
          style={{ borderColor: "oklch(0.2 0.03 260)" }}
        >
          <p>© {year} Abhinandan Khot. All rights reserved.</p>
          <p>
            Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neon-cyan transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ──────────────── App ────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "oklch(0.13 0.025 260)",
            border: "1px solid oklch(0.68 0.22 250 / 0.3)",
            color: "oklch(0.95 0.02 240)",
          },
        }}
      />
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificatesSection />
        <EducationSection />
        <AchievementsSection />
        <GitHubSection />
        <CareerGoalSection />
        <ResumeCTASection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

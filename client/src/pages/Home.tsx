"use client";

import { useState } from "react";
import {
  Brain,
  Code2,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  Palette,
  Sparkles,
} from "lucide-react";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type Section = "home" | "about" | "projects" | "contact";

interface NavButtonProps {
  label: string;
  section: Section;
  active: boolean;
  onSelect: (section: Section) => void;
  className?: string;
}

function NavButton({
  label,
  section,
  active,
  onSelect,
  className = "",
}: NavButtonProps) {
  return (
    <button
      onClick={() => onSelect(section)}
      className={`px-1.5 sm:px-3 py-1.5 rounded-md text-[13px] sm:text-sm font-medium transition-colors ${className} ${
        active ? "text-primary" : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {label}
    </button>
  );
}

export default function Home() {
  const [currentSection, setCurrentSection] = useState<Section>("home");

  const renderSection = () => {
    switch (currentSection) {
      case "about":
        return <About />;
      case "projects":
        return <Projects />;
      case "contact":
        return <Contact />;
      default:
        return <HomeSection onNavigate={setCurrentSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/60">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => setCurrentSection("home")}
            className="font-bold text-base sm:text-lg tracking-tight"
          >
            <span className="gradient-text">Benjamin.dev</span>
          </button>

          <div className="flex items-center sm:gap-1">
            {/* The logo already goes home, so phones drop this button. */}
            <NavButton
              className="hidden sm:block"
              label="Home"
              section="home"
              active={currentSection === "home"}
              onSelect={setCurrentSection}
            />
            <NavButton
              label="About"
              section="about"
              active={currentSection === "about"}
              onSelect={setCurrentSection}
            />
            <NavButton
              label="Projects"
              section="projects"
              active={currentSection === "projects"}
              onSelect={setCurrentSection}
            />
            <NavButton
              label="Contact"
              section="contact"
              active={currentSection === "contact"}
              onSelect={setCurrentSection}
            />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 md:px-6 py-10 md:py-16">
        {renderSection()}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/60 mt-16">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 flex flex-col md:flex-row items-center md:items-start justify-between gap-6 text-sm text-muted-foreground">
          <div className="text-center md:text-left space-y-1">
            <p className="font-semibold text-foreground">Benjamin Narh</p>
            <p>Based in Accra, Ghana · v0.1.0</p>
            <p>© 2026 All rights reserved.</p>
          </div>
          <div className="text-center md:text-right space-y-3">
            <p>Built with React, Vite, Tailwind v4 &amp; shadcn/ui.</p>
            <div className="flex gap-3 justify-center md:justify-end">
              <a
                href="https://github.com/NarhAyiku"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="size-4" />
              </a>
              <a
                href="https://linkedin.com/in/benjamin-narh-064420356"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="size-4" />
              </a>
              <a
                href="mailto:ayikunarhbenjamin@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Email"
              >
                <Mail className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

interface HomeSectionProps {
  onNavigate: (section: Section) => void;
}

function HomeSection({ onNavigate }: HomeSectionProps) {
  return (
    <div className="space-y-20 md:space-y-28">
      {/* ─────────────── HERO ─────────────── */}
      <section className="relative mesh-gradient bg-square-pattern -mx-4 md:-mx-6 px-6 md:px-12 py-20 md:py-32 rounded-2xl overflow-hidden">
        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.05]">
            <span className="text-foreground">Hey, I&apos;m </span>
            <span className="gradient-text">Benjamin</span>
            <span className="text-foreground"> </span>
            <Sparkles className="inline-block size-8 md:size-12 text-primary mb-2" />
            <br />
            <span className="text-foreground">An </span>
            <span className="gradient-text">AI &amp; Software Engineer</span>
          </h1>

          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
            <span className="font-semibold text-foreground">
              A fullstack developer
            </span>{" "}
            with solid foundations in{" "}
            <span className="font-semibold text-foreground">AI</span>,
            passionate about crafting intelligent systems and elegant software
            that sits at the intersection of creativity and engineering.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button size="lg" onClick={() => onNavigate("contact")}>
              <MessageSquare className="size-4" />
              Contact Me
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => onNavigate("projects")}
            >
              <FolderGit2 className="size-4" />
              View Projects
            </Button>

            <div className="hidden sm:block w-px h-8 bg-border mx-1" />

            <div className="flex items-center gap-1">
              <a
                href="https://github.com/NarhAyiku"
                target="_blank"
                rel="noopener noreferrer"
                className="size-9 grid place-items-center rounded-md border border-border/60 text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                aria-label="GitHub"
              >
                <Github className="size-4" />
              </a>
              <a
                href="https://linkedin.com/in/benjamin-narh-064420356"
                target="_blank"
                rel="noopener noreferrer"
                className="size-9 grid place-items-center rounded-md border border-border/60 text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="size-4" />
              </a>
              <a
                href="mailto:ayikunarhbenjamin@gmail.com"
                className="size-9 grid place-items-center rounded-md border border-border/60 text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                aria-label="Email"
              >
                <Mail className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────── SKILLS / "BUILDING DIGITAL EXPERIENCES" ─────────────── */}
      <section className="space-y-10">
        <div className="space-y-3 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
            Building <span className="gradient-text">Digital Experiences</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            I specialize in creating intelligent systems and high-quality
            applications that stand out — from model training to shipping the
            UI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          <Card className="bg-gradient-primary border-border/60 rounded-xl p-6 space-y-4 hover:border-primary/40 transition-colors">
            <div className="size-11 rounded-lg bg-primary/10 border border-primary/30 grid place-items-center">
              <Brain className="size-5 text-primary" />
            </div>
            <h3 className="text-xl font-semibold tracking-tight">
              What I Can Do
            </h3>
            <p className="text-sm text-muted-foreground">
              I can help you develop solutions that will help you grow your
              impact:
            </p>
            <ul className="text-sm space-y-1.5 text-foreground/80">
              <li>• AI &amp; ML Systems</li>
              <li>• Full-stack Web Development</li>
              <li>• Intelligent Automation</li>
              <li>• Data Pipelines &amp; NLP</li>
              <li>• API Integration</li>
            </ul>
          </Card>

          <Card className="bg-gradient-primary border-border/60 rounded-xl p-6 space-y-4 hover:border-primary/40 transition-colors">
            <div className="size-11 rounded-lg bg-primary/10 border border-primary/30 grid place-items-center">
              <Code2 className="size-5 text-primary" />
            </div>
            <h3 className="text-xl font-semibold tracking-tight">
              Tools I Use
            </h3>
            <p className="text-sm text-muted-foreground">
              I live the latest tools and technologies to build functional and
              scalable products:
            </p>
            <ul className="text-sm space-y-1.5 text-foreground/80">
              <li>
                • <span className="text-primary">Frontend:</span> React,
                Next.js, Tailwind, TypeScript
              </li>
              <li>
                • <span className="text-primary">Backend:</span> Node.js,
                Python, Express, tRPC
              </li>
              <li>
                • <span className="text-primary">AI/ML:</span> PyTorch, HF
                Transformers, LangChain
              </li>
              <li>
                • <span className="text-primary">Data:</span> PostgreSQL, MySQL,
                Drizzle
              </li>
            </ul>
          </Card>

          <Card className="bg-gradient-primary border-border/60 rounded-xl p-6 space-y-4 hover:border-primary/40 transition-colors">
            <div className="size-11 rounded-lg bg-primary/10 border border-primary/30 grid place-items-center">
              <Palette className="size-5 text-primary" />
            </div>
            <h3 className="text-xl font-semibold tracking-tight">
              AI &amp; Design
            </h3>
            <p className="text-sm text-muted-foreground">
              I&apos;m an engineer first, designer second. I build interfaces
              that feel clean and modern:
            </p>
            <ul className="text-sm space-y-1.5 text-foreground/80">
              <li>• User-Centered Design</li>
              <li>• Modern &amp; Clean UI</li>
              <li>• Responsive Layouts</li>
              <li>• Prompt-Driven UX</li>
            </ul>
          </Card>
        </div>

        <div className="flex justify-end">
          <Button variant="outline" onClick={() => onNavigate("projects")}>
            <FolderGit2 className="size-4" />
            View My Projects
          </Button>
        </div>
      </section>
    </div>
  );
}

import {
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
} from "lucide-react";
import { Link } from "wouter";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "./owner";
import Portrait from "./Portrait";
import { scrollToSection } from "./scrollToSection";

interface HeroProps {
  projectTitles: readonly string[];
}

export default function Hero({ projectTitles }: HeroProps) {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-card mesh" aria-hidden="true" />
      <div className="hero-text">
        <h1>
          Hey, I&apos;m Benjamin.
          <br />
          <span>AI &amp; Software Engineer</span>
        </h1>
        <p>
          I build voice AI, full-stack web apps and automation tools from Accra,
          Ghana.
        </p>
        <div className="hero-actions">
          <Link
            href="/contact"
            className="button button-solid"
            onClick={() => scrollToSection("contact")}
          >
            <MessageSquare aria-hidden="true" />
            Contact Me
          </Link>
          <Link
            href="/work"
            className="button"
            onClick={() => scrollToSection("work")}
          >
            <FolderGit2 aria-hidden="true" />
            View Projects
          </Link>
          <div className="hero-social">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github aria-hidden="true" />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin aria-hidden="true" />
            </a>
            <a href={`mailto:${EMAIL}`} aria-label="Email">
              <Mail aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <Portrait words={projectTitles} />
    </section>
  );
}

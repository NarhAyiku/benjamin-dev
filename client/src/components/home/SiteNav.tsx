import { Link, useLocation } from "wouter";
import { scrollToSection } from "./scrollToSection";
import { SECTIONS, type Section } from "./sections";

const LABELS: Readonly<Record<Section, string>> = {
  work: "Projects",
  about: "About",
  contact: "Contact",
};

export default function SiteNav() {
  const [location] = useLocation();

  return (
    <header className="site-nav">
      <div>
        <Link href="/" className="site-name" onClick={() => scrollTo(0, 0)}>
          Benjamin.dev
        </Link>
        <nav aria-label="Main">
          {SECTIONS.map(section => (
            <Link
              key={section}
              href={`/${section}`}
              aria-current={location === `/${section}` ? "page" : undefined}
              onClick={() => scrollToSection(section)}
            >
              {LABELS[section]}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

import { useMemo, useState } from "react";
import About from "@/components/home/About";
import CommandLine from "@/components/home/CommandLine";
import Contact from "@/components/home/Contact";
import Portrait from "@/components/home/Portrait";
import WorkList from "@/components/home/WorkList";
import { withDetails } from "@/components/home/projectDetails";
import { scrollToSection } from "@/components/home/scrollToSection";
import { useSectionAddress } from "@/components/home/useSectionAddress";
import { trpc } from "@/lib/trpc";
import "@/components/home/home.css";

const FIRST_OPEN = "rinamas";
const FEED_STALE_MS = 5 * 60 * 1000;

export default function Home() {
  const [openTitle, setOpenTitle] = useState<string | null>(FIRST_OPEN);
  const { data, isLoading } = trpc.github.repos.useQuery(undefined, {
    staleTime: FEED_STALE_MS,
  });
  const projects = useMemo(() => (data ?? []).map(withDetails), [data]);
  const titles = projects.map(project => project.title);
  const liveCount = projects.filter(project => project.liveUrl).length;

  useSectionAddress(isLoading);

  const showProject = (title: string) => {
    setOpenTitle(title);
    scrollToSection("work");
  };

  return (
    <div className="home">
      <main>
        <section className="hero" aria-label="Introduction">
          <div className="hero-intro">
            <div>
              <h1>
                Benjamin
                <br />
                Narh
              </h1>
              <p>
                AI and software engineer in Accra, Ghana. I build voice AI,
                full-stack web apps and the tools that join them up.
              </p>
            </div>
            <CommandLine projects={titles} onShowProject={showProject} />
          </div>
          <Portrait words={titles} />
        </section>

        <section id="work" aria-labelledby="work-title">
          <header>
            <h2 id="work-title" tabIndex={-1}>
              work
            </h2>
            {projects.length > 0 && (
              <p>
                {projects.length} projects, {liveCount} live
              </p>
            )}
          </header>
          <WorkList
            projects={projects}
            isLoading={isLoading}
            openTitle={openTitle}
            onToggle={title =>
              setOpenTitle(current => (current === title ? null : title))
            }
          />
        </section>

        <div className="home-pair">
          <About />
          <Contact />
        </div>
      </main>
    </div>
  );
}

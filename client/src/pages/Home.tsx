import { useMemo } from "react";
import About from "@/components/home/About";
import Contact from "@/components/home/Contact";
import Hero from "@/components/home/Hero";
import SiteNav from "@/components/home/SiteNav";
import Work from "@/components/home/Work";
import { withDetails } from "@/components/home/projectDetails";
import { useSectionAddress } from "@/components/home/useSectionAddress";
import { trpc } from "@/lib/trpc";
import "@/components/home/home.css";

const FEED_STALE_MS = 5 * 60 * 1000;

export default function Home() {
  const { data, isLoading } = trpc.github.repos.useQuery(undefined, {
    staleTime: FEED_STALE_MS,
  });
  const projects = useMemo(() => (data ?? []).map(withDetails), [data]);

  useSectionAddress(isLoading);

  return (
    <div className="home">
      <SiteNav />
      <main>
        <Hero projectTitles={projects.map(project => project.title)} />
        <Work projects={projects} isLoading={isLoading} />
        <About />
        <Contact />
      </main>
      <footer>Benjamin Narh, Accra, Ghana</footer>
    </div>
  );
}

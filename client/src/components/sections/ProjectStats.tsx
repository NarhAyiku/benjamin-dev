import { Code2, FolderGit2, Globe } from "lucide-react";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";

/**
 * Counts taken from the same feed the Projects page renders, so every number
 * here can be checked by scrolling that page. Renders nothing until the feed
 * loads, and nothing if it fails.
 */
export default function ProjectStats() {
  const { data: projects } = trpc.github.repos.useQuery();
  if (!projects?.length) return null;

  const languages = new Set(projects.map(p => p.language).filter(Boolean));
  const stats = [
    {
      icon: Globe,
      value: projects.filter(p => p.liveUrl).length,
      label: "Live sites",
      sublabel: "you can open right now",
    },
    {
      icon: FolderGit2,
      value: projects.length,
      label: "Projects",
      sublabel: "on the Projects page",
    },
    {
      icon: Code2,
      value: languages.size,
      label: "Languages",
      sublabel: "across those projects",
    },
  ];

  return (
    <section className="space-y-6">
      <div className="space-y-1">
        <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
          By the <span className="gradient-text">numbers</span>
        </h3>
        <p className="text-muted-foreground text-sm md:text-base">
          Counted from the projects on this site.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
        {stats.map(stat => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.label}
              className="bg-gradient-primary border-border/60 rounded-xl p-5 space-y-3 hover:border-primary/40 transition-colors"
            >
              <div className="size-10 rounded-lg bg-primary/10 border border-primary/30 grid place-items-center">
                <Icon className="size-5 text-primary" />
              </div>
              <div className="space-y-0.5">
                <p className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground leading-none">
                  {stat.value}
                </p>
                <p className="text-sm font-semibold text-foreground">
                  {stat.label}
                </p>
                <p className="text-xs text-muted-foreground">{stat.sublabel}</p>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

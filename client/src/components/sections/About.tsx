import {
  Brain,
  Clock,
  Code2,
  FileCode,
  FolderGit2,
  GraduationCap,
  Heart,
  MapPin,
  Rocket,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface QuickFact {
  icon: typeof MapPin;
  label: string;
  value: string;
}

interface Stat {
  icon: typeof Clock;
  value: string;
  label: string;
  sublabel: string;
}

interface SkillGroup {
  icon: typeof Code2;
  title: string;
  items: ReadonlyArray<string>;
}

const QUICK_FACTS: ReadonlyArray<QuickFact> = [
  { icon: MapPin, label: "Location", value: "Accra, Ghana" },
  { icon: Sparkles, label: "Currently", value: "Building AI-native tools" },
  { icon: Wrench, label: "Stack", value: "React · Python · TypeScript" },
  {
    icon: GraduationCap,
    label: "Learning",
    value: "Model fine-tuning & agents",
  },
];

const PASSIONS: ReadonlyArray<string> = [
  "AI & Machine Learning — building systems that actually think",
  "Full-stack web development — end-to-end ownership of the whole pipeline",
  "Developer tooling & automation — making tedious things disappear",
  "Open source — shipping code other people can learn from",
];

const STATS: ReadonlyArray<Stat> = [
  {
    icon: Clock,
    value: "1+",
    label: "Years",
    sublabel: "of work experience",
  },
  {
    icon: FileCode,
    value: "10k+",
    label: "Lines",
    sublabel: "of code written",
  },
  {
    icon: FolderGit2,
    value: "15+",
    label: "Projects",
    sublabel: "shipped to production",
  },
  {
    icon: Zap,
    value: "20+",
    label: "Technologies",
    sublabel: "in my daily toolkit",
  },
];

const SKILL_GROUPS: ReadonlyArray<SkillGroup> = [
  {
    icon: Code2,
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
    ],
  },
  {
    icon: Rocket,
    title: "Backend",
    items: ["Node.js", "Express", "tRPC", "Python", "FastAPI", "REST APIs"],
  },
  {
    icon: Brain,
    title: "AI & ML",
    items: [
      "PyTorch",
      "HF Transformers",
      "LangChain",
      "OpenAI API",
      "Claude API",
      "RAG pipelines",
    ],
  },
  {
    icon: Wrench,
    title: "Data & Infra",
    items: ["PostgreSQL", "MySQL", "Drizzle", "Docker", "Vite", "Git"],
  },
];

export default function About() {
  return (
    <div className="space-y-14">
      <div className="space-y-3 max-w-3xl">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
          About <span className="gradient-text">Me</span>
        </h2>
        <p className="text-muted-foreground text-base md:text-lg">
          A quick look at who I am, what I build, and how I think.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-10 md:gap-14 items-start">
        {/* ─── Left: long bio ─── */}
        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p>
            I&apos;m{" "}
            <span className="text-foreground font-semibold">Benjamin Narh</span>
            , an AI Engineer and Software Developer based in Accra, Ghana. I
            specialize in building intelligent systems, developing full-stack
            web applications, and creating automation tools that solve
            real-world problems.
          </p>
          <p>
            With a passion for AI and emerging technologies, I focus on
            developing solutions that combine{" "}
            <span className="text-foreground font-semibold">
              technical excellence
            </span>{" "}
            with practical impact. My work spans machine learning, natural
            language processing, web development, and system automation.
          </p>

          {/* ─── What I'm passionate about ─── */}
          <div className="pt-4 space-y-4">
            <h3 className="text-xl font-semibold tracking-tight text-foreground flex items-center gap-2">
              <Heart className="size-5 text-primary" />
              What I&apos;m passionate about
            </h3>
            <ul className="space-y-2">
              {PASSIONS.map(passion => (
                <li key={passion} className="flex items-start gap-3">
                  <span className="mt-2 size-1.5 rounded-full bg-primary shrink-0" />
                  <span className="text-foreground/90">{passion}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ─── Right: quick facts card ─── */}
        <Card className="bg-gradient-primary border-border/60 rounded-xl p-6 space-y-5 sticky top-24">
          <h3 className="text-lg font-semibold tracking-tight">Quick facts</h3>
          <ul className="space-y-4">
            {QUICK_FACTS.map(fact => {
              const Icon = fact.icon;
              return (
                <li key={fact.label} className="flex items-start gap-3">
                  <span className="size-9 grid place-items-center rounded-md bg-primary/10 border border-primary/30 text-primary shrink-0">
                    <Icon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      {fact.label}
                    </p>
                    <p className="text-sm text-foreground">{fact.value}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      {/* ─────────── BY THE NUMBERS ─────────── */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
            By the <span className="gradient-text">numbers</span>
          </h3>
          <p className="text-muted-foreground text-sm md:text-base">
            A snapshot of what I&apos;ve built so far.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {STATS.map(stat => {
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
                  <p className="text-xs text-muted-foreground">
                    {stat.sublabel}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* ─────────── WHAT I'M GOOD AT ─────────── */}
      <section className="space-y-6">
        <div className="space-y-1 max-w-3xl">
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
            What I&apos;m <span className="gradient-text">good at</span>
          </h3>
          <p className="text-muted-foreground text-sm md:text-base">
            The stack I reach for when I&apos;m shipping real work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {SKILL_GROUPS.map(group => {
            const Icon = group.icon;
            return (
              <Card
                key={group.title}
                className="bg-gradient-gray border-border/60 rounded-xl p-5 space-y-4 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="size-9 rounded-lg bg-primary/10 border border-primary/30 grid place-items-center text-primary">
                    <Icon className="size-4" />
                  </span>
                  <h4 className="text-lg font-semibold tracking-tight">
                    {group.title}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map(item => (
                    <Badge
                      key={item}
                      variant="outline"
                      className="border-border/60 text-foreground/80 bg-background/40"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}

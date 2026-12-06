const SKILLS = [
  ["interface", "React, Next.js, TypeScript, Tailwind CSS"],
  ["server", "Node.js, Python, FastAPI, Express, tRPC"],
  ["ai", "PyTorch, Hugging Face, LangChain, RAG, Claude and OpenAI APIs"],
  ["data", "PostgreSQL, MySQL, Drizzle, Docker"],
  ["learning", "Model fine-tuning and agents"],
] as const;

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <h2 id="about-title" tabIndex={-1}>
        about
      </h2>
      <p>
        I&apos;m an AI engineer and software developer in Accra, Ghana. I work
        across the whole product: the interface, the server behind it, and the
        AI in between.
      </p>
      <dl>
        {SKILLS.map(([area, tools]) => (
          <div key={area}>
            <dt>{area}</dt>
            <dd>{tools}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const SKILLS = [
  ["Interface", "React, Next.js, TypeScript, Tailwind CSS"],
  ["Server", "Node.js, Python, FastAPI, Express, tRPC"],
  ["AI", "PyTorch, Hugging Face, LangChain, RAG, Claude and OpenAI APIs"],
  ["Data", "PostgreSQL, MySQL, Drizzle, Docker"],
  ["Learning", "Model fine-tuning and agents"],
] as const;

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <h2 id="about-title" tabIndex={-1}>
        I work across the whole product: the interface, the server behind it,
        and the AI in between.
      </h2>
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

export default function About() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-terminal-accent-bright">$ about</h2>

      <div className="space-y-4">
        <p className="text-terminal-text leading-relaxed">
          I'm Benjamin Narh, an AI Engineer and Software Developer based in Accra, Ghana. I specialize in building intelligent systems, developing full-stack web applications, and creating automation tools that solve real-world problems.
        </p>

        <p className="text-terminal-text leading-relaxed">
          With a passion for AI and emerging technologies, I focus on developing solutions that combine technical excellence with practical impact. My work spans machine learning, natural language processing, web development, and system automation.
        </p>

        <p className="text-terminal-text leading-relaxed">
          I'm particularly interested in:
        </p>

        <ul className="space-y-2 text-terminal-text-muted">
          <li className="flex gap-2">
            <span className="text-terminal-accent">→</span>
            <span>AI & Machine Learning applications</span>
          </li>
          <li className="flex gap-2">
            <span className="text-terminal-accent">→</span>
            <span>Full-stack web development</span>
          </li>
          <li className="flex gap-2">
            <span className="text-terminal-accent">→</span>
            <span>Automation and workflow optimization</span>
          </li>
          <li className="flex gap-2">
            <span className="text-terminal-accent">→</span>
            <span>Building tools that make a difference</span>
          </li>
        </ul>
      </div>

      <div className="border-t border-terminal-border pt-6">
        <h3 className="text-terminal-accent font-bold mb-4">$ education & certifications</h3>
        <div className="space-y-4">
          <div>
            <p className="text-terminal-accent-bright font-bold">AI Career Essentials</p>
            <p className="text-terminal-text-muted text-sm">ALX Group • September 2024</p>
            <p className="text-terminal-text text-sm">8-week program in AI Augmented Professional Development</p>
          </div>
        </div>
      </div>
    </div>
  );
}

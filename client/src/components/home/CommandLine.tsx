import { useState, type FormEvent } from "react";
import { Link, useLocation } from "wouter";
import { runCommand, type CommandAction } from "./commands";
import { copyText } from "./copyText";
import { GITHUB_URL, LINKEDIN_URL } from "./owner";
import { scrollToSection } from "./scrollToSection";
import { SECTIONS } from "./sections";

interface CommandLineProps {
  projects: readonly string[];
  onShowProject: (title: string) => void;
}

export default function CommandLine({
  projects,
  onShowProject,
}: CommandLineProps) {
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("");
  const [, navigate] = useLocation();

  const perform = (action: CommandAction) => {
    switch (action.type) {
      case "go":
        navigate(`/${action.section}`);
        scrollToSection(action.section);
        break;
      case "open":
        window.open(action.url, "_blank", "noopener,noreferrer");
        break;
      case "copy":
        void copyText(action.text);
        break;
      case "show":
        onShowProject(action.project);
        break;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = runCommand(input, projects);
    setMessage(result.message);
    setInput("");
    if (result.action) perform(result.action);
  };

  return (
    <div className="command">
      <form onSubmit={handleSubmit}>
        <label htmlFor="command">
          <b>benjamin@accra</b> type a command or press one
        </label>
        <div className="command-line">
          <span aria-hidden="true">&gt;</span>
          <input
            id="command"
            value={input}
            onChange={event => setInput(event.target.value)}
            placeholder="show rinamas"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="go"
          />
        </div>
      </form>
      <p className="command-output" role="status">
        {message}
      </p>
      <nav aria-label="Main">
        {SECTIONS.map(section => (
          <Link
            key={section}
            href={`/${section}`}
            onClick={() => scrollToSection(section)}
          >
            {section}
          </Link>
        ))}
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          github
        </a>
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
          linkedin
        </a>
      </nav>
    </div>
  );
}

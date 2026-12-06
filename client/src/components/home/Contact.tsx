import { Copy } from "lucide-react";
import { copyText } from "./copyText";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, PHONE } from "./owner";

export default function Contact() {
  return (
    <section id="contact" className="mesh" aria-labelledby="contact-title">
      <h2 id="contact-title" tabIndex={-1}>
        Have a project in mind?
      </h2>
      <a className="contact-email" href={`mailto:${EMAIL}`}>
        {EMAIL}
      </a>
      <div className="contact-actions">
        <button
          type="button"
          className="button button-solid"
          onClick={() => void copyText(EMAIL)}
        >
          <Copy aria-hidden="true" />
          Copy email
        </button>
        <a href={`tel:${PHONE.replace(/\s/g, "")}`}>{PHONE}</a>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </div>
    </section>
  );
}

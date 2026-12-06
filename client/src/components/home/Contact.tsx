import { copyText } from "./copyText";
import { EMAIL, PHONE } from "./owner";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" tabIndex={-1}>
        contact
      </h2>
      <p>Have a project in mind, or just want to talk? I read every message.</p>
      <a className="contact-email" href={`mailto:${EMAIL}`}>
        {EMAIL}
      </a>
      <div className="contact-actions">
        <button type="button" onClick={() => void copyText(EMAIL)}>
          Copy email
        </button>
        <a href={`tel:${PHONE.replace(/\s/g, "")}`}>{PHONE}</a>
      </div>
    </section>
  );
}

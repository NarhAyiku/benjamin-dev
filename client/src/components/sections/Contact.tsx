import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink } from 'lucide-react';

export default function Contact() {
  const contacts = [
    {
      icon: Mail,
      label: "Email",
      value: "ayikunarhbenjamin@gmail.com",
      href: "mailto:ayikunarhbenjamin@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+233 548 480 355",
      href: "tel:+233548480355",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Accra, Ghana",
      href: null,
    },
  ];

  const socials = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/NarhAyiku",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com/in/benjamin-narh-064420356",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-terminal-accent-bright mb-2">$ contact</h2>
        <p className="text-terminal-text-muted">
          Let's connect and build something amazing together
        </p>
      </div>

      {/* Contact Methods */}
      <div className="space-y-4">
        <h3 className="text-terminal-accent font-bold">$ reach out</h3>
        <div className="space-y-3">
          {contacts.map((contact) => {
            const Icon = contact.icon;
            return (
              <div key={contact.label} className="flex items-center gap-3">
                <Icon size={16} className="text-terminal-accent flex-shrink-0" />
                {contact.href ? (
                  <a
                    href={contact.href}
                    className="text-terminal-accent-bright hover:text-terminal-accent transition-colors"
                  >
                    {contact.value}
                  </a>
                ) : (
                  <span className="text-terminal-text">{contact.value}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Social Links */}
      <div className="space-y-4">
        <h3 className="text-terminal-accent font-bold">$ follow</h3>
        <div className="flex gap-4">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-terminal-accent hover:text-terminal-accent-bright transition-colors"
              >
                <Icon size={18} />
                <span>{social.label}</span>
              </a>
            );
          })}
        </div>
      </div>

      {/* Message */}
      <div className="border-t border-terminal-border pt-6">
        <p className="text-terminal-text-muted text-sm">
          Whether you have a project idea, want to collaborate, or just want to chat about tech and AI, feel free to reach out. I'm always excited to connect with like-minded developers and innovators.
        </p>
      </div>
    </div>
  );
}

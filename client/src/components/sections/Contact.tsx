"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ContactMethod {
  icon: typeof Mail;
  label: string;
  value: string;
  href: string | null;
}

interface SocialLink {
  icon: typeof Github;
  label: string;
  href: string;
}

const CONTACT_METHODS: ReadonlyArray<ContactMethod> = [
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
  { icon: MapPin, label: "Location", value: "Accra, Ghana", href: null },
];

const SOCIAL_LINKS: ReadonlyArray<SocialLink> = [
  { icon: Github, label: "GitHub", href: "https://github.com/NarhAyiku" },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/benjamin-narh-064420356",
  },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill out name, email, and message.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio contact — ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi Benjamin,\n\n${message.trim()}\n\n— ${name.trim()}\n${email.trim()}`
    );
    window.location.href = `mailto:ayikunarhbenjamin@gmail.com?subject=${subject}&body=${body}`;
    toast.success("Opening your mail client…");
  };

  return (
    <div className="space-y-10">
      <div className="space-y-3 max-w-3xl">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
          Let&apos;s <span className="gradient-text">work together</span>
        </h2>
        <p className="text-muted-foreground text-base md:text-lg">
          Have a project in mind or just want to chat? Drop me a line — I read
          every message.
        </p>
      </div>

      <Card className="bg-gradient-gray border-border/60 rounded-2xl p-6 md:p-10">
        <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-10 md:gap-14">
          {/* ── Left: Pitch + contact info ── */}
          <div className="space-y-8">
            <div className="space-y-3">
              <h3 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight">
                <span className="gradient-text">Bringing your ideas</span>
                <br />
                <span className="text-foreground">to life.</span>
              </h3>
              <p className="text-muted-foreground">
                Let&apos;s turn your vision into reality. Whether it&apos;s an
                AI prototype or a full product, I&apos;m up for it.
              </p>
            </div>

            <ul className="space-y-4">
              {CONTACT_METHODS.map(contact => {
                const Icon = contact.icon;
                return (
                  <li key={contact.label} className="flex items-center gap-3">
                    <span className="size-9 grid place-items-center rounded-md bg-primary/10 border border-primary/30 text-primary">
                      <Icon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">
                        {contact.label}
                      </p>
                      {contact.href ? (
                        <a
                          href={contact.href}
                          className="text-foreground hover:text-primary transition-colors break-words"
                        >
                          {contact.value}
                        </a>
                      ) : (
                        <span className="text-foreground">{contact.value}</span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map(social => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="size-9 grid place-items-center rounded-md border border-border/60 text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* ── Right: Form ── */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="contact-name">Name</Label>
              <Input
                id="contact-name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={event => setName(event.target.value)}
                autoComplete="name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-email">Email</Label>
              <Input
                id="contact-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={event => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-message">Message</Label>
              <Textarea
                id="contact-message"
                placeholder="Your message here…"
                rows={6}
                value={message}
                onChange={event => setMessage(event.target.value)}
                required
              />
            </div>

            <div className="flex justify-end">
              <Button type="submit">
                <Send className="size-4" />
                Send
              </Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  );
}

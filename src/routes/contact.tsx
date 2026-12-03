import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Fashion Boutique" },
      { name: "description", content: "Get in touch with Fashion Boutique for styling questions, collaborations, and general enquiries." },
      { property: "og:title", content: "Contact | Fashion Boutique" },
      { property: "og:description", content: "Get in touch with Fashion Boutique for styling questions, collaborations, and general enquiries." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };

  return (
    <main className="contact-page section-wrap">
      <section className="contact-intro">
        <p className="eyebrow">SAY HELLO</p>
        <h1>We’re listening.</h1>
        <p>
          For styling notes, collaborations, or anything you’d like to share, we’d love to hear from you.
        </p>
        <div className="contact-note">
          <span>01</span>
          <p>A thoughtful note is always welcome.</p>
          <ArrowUpRight aria-hidden="true" />
        </div>
      </section>

      <section className="contact-form-section" aria-labelledby="contact-form-title">
        <h2 id="contact-form-title">Write us a note.</h2>
        <p className="contact-form-intro">We’ll make room for a reply.</p>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Your name</label>
          <Input id="contact-name" name="name" autoComplete="name" placeholder="Name" required />

          <label htmlFor="contact-email">Email address</label>
          <Input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />

          <label htmlFor="contact-message">Your message</label>
          <Textarea id="contact-message" name="message" placeholder="Tell us what’s on your mind…" rows={5} required />

          <Button type="submit" className="contact-submit">Send a note <ArrowUpRight aria-hidden="true" /></Button>
          <p className="contact-status" role="status" aria-live="polite">
            {submitted ? "Thank you for your note. This preview does not send messages yet." : ""}
          </p>
        </form>
      </section>
    </main>
  );
}
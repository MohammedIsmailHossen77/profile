"use client";
import type { FormEvent } from "react";
import { useState } from "react";
const fields = [
  {
    name: "name",
    label: "Your name",
    type: "text",
    limit: 80,
    autoComplete: "name",
  },
  {
    name: "email",
    label: "Email address",
    type: "email",
    limit: 120,
    autoComplete: "email",
  },
  {
    name: "subject",
    label: "Subject",
    type: "text",
    limit: 120,
    autoComplete: "off",
  },
] as const;
export default function ContactForm() {
  const [prepared, setPrepared] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    if (!["name", "email", "subject", "message"].every((key) => value(key))) {
      setPrepared(false);
      return;
    }
    window.location.href = `mailto:mdiismail77@gmail.com?subject=${encodeURIComponent(value("subject"))}&body=${encodeURIComponent(`Name: ${value("name")}\nEmail: ${value("email")}\n\n${value("message")}`)}`;
    setPrepared(true);
  }
  return (
    <form className="contact-form" id="contactForm" onSubmit={submit}>
      {fields.map((field) => (
        <div className="field" key={field.name}>
          <label htmlFor={field.name}>{field.label}</label>
          <input
            id={field.name}
            name={field.name}
            type={field.type}
            required
            maxLength={field.limit}
            autoComplete={field.autoComplete}
            pattern={field.type === "text" ? ".*\\S.*" : undefined}
          />
        </div>
      ))}
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required maxLength={2000} />
      </div>
      <button className="button primary" type="submit">
        Prepare email ↗
      </button>
      <div className="form-note">
        This form opens your email application with the message filled in. It
        does not store or send messages through this website.
      </div>
      <div role="status" className="form-note">
        {prepared
          ? "Email handoff requested. Complete and send your message in your email application."
          : ""}
      </div>
    </form>
  );
}

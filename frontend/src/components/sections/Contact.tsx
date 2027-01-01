import { useState, type FormEvent } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { contacts } from "@/config/portfolio";

const hosted = import.meta.env.VITE_CONTACT_MODE === "netlify";

export default function Contact() {
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const entries = ["name", "email", "message"].map(key => [key, String(data.get(key) ?? "").trim()]);
    if (entries.some(([, value]) => !value)) {
      setFeedback("Please complete all three fields.");
      return;
    }
    const fields = Object.fromEntries(entries);
    setBusy(true);
    setFeedback("");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const res = await fetch(hosted ? "/" : "/api/contact", {
        method: "POST",
        headers: {"Content-Type": hosted ? "application/x-www-form-urlencoded" : "application/json"},
        body: hosted ? new URLSearchParams({ "form-name": "contact", ...fields }) : JSON.stringify(fields),
        signal: controller.signal,
      });
      const result = hosted ? { success: res.ok } : await res.json();
      if (!res.ok || !result.success) {
        setFeedback(result.message || "Delivery failed. Please try again or use the email link.");
        return;
      }
      form.reset();
      setFeedback(hosted ? "Thanks for reaching out. Your message was submitted." : "Message saved to the local inbox.");
    } catch {
      setFeedback("Couldn't confirm delivery. Please check your connection or use the email link.");
    } finally {
      window.clearTimeout(timeout);
      setBusy(false);
    }
  }

  return (
    <section id="contact" className="chapter">
      <div className="frame split">
        <div className="reveal">
          <h2>Let's talk<span>.</span></h2>
          <div className="channels">
            {contacts.map(({label, text, icon: Icon, href}) =>
              <a key={label} href={href} aria-label={label + " " + text}
                target={href.startsWith("https") ? "_blank" : undefined} rel="noopener noreferrer">
                <Icon size={20}/>{text}<ArrowUpRight size={18}/>
              </a>)}
          </div>
        </div>
        <form name="contact" method="post" onSubmit={submit} aria-label="Contact Sarukesh">
          <fieldset disabled={busy}>
            <label>Name<input name="name" autoComplete="name" maxLength={100} required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" maxLength={100} required /></label>
            <label>Message<textarea name="message" rows={4} maxLength={5000} required /></label>
            <button className="pill primary" type="submit">{busy ? "Submitting…" : hosted ? "Send message" : "Save locally"}<Send size={17}/></button>
          </fieldset>
          <div className="feedback" role="status">{feedback}</div>
        </form>
      </div>
    </section>
  );
}

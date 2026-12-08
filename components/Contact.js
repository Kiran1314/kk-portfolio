"use client";
import { useState } from "react";
import Section from "./Section";
import { profile } from "@/lib/data";

const types = ["Full-time role", "Contract / freelance", "Project build", "Other"];
const field = "w-full rounded-lg bg-card border border-line px-4 py-3 outline-none focus:border-brand";

export default function Contact() {
  const [v, setV] = useState({ name: "", email: "", type: types[0], message: "" });
  const [err, setErr] = useState({});
  const [done, setDone] = useState(false);
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (v.name.trim().length < 2) x.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(v.email)) x.email = "Enter a valid email address.";
    if (v.message.trim().length < 10) x.message = "Write at least 10 characters.";
    setErr(x);
    if (Object.keys(x).length) return;
    // No backend required: open the visitor's mail client with the message prefilled.
    const body = `${v.message}\n\nFrom: ${v.name} (${v.email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(v.type + " inquiry")}&body=${encodeURIComponent(body)}`;
    setDone(true);
  };

  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-8 md:grid-cols-2">
        <form onSubmit={submit} noValidate className="glass p-6 space-y-4">
          {[["name", "Name", "text"], ["email", "Email", "email"]].map(([k, l, t]) => (
            <label key={k} className="block text-sm">{l}
              <input type={t} value={v[k]} onChange={set(k)} className={`${field} mt-1`} aria-invalid={!!err[k]} />
              {err[k] && <span className="text-orange-400 text-xs">{err[k]}</span>}
            </label>
          ))}
          <label className="block text-sm">Project / role type
            <select value={v.type} onChange={set("type")} className={`${field} mt-1 contact-select`}>{types.map((t) => <option key={t}>{t}</option>)}</select>
          </label>
          <label className="block text-sm">Message
            <textarea rows="4" value={v.message} onChange={set("message")} className={`${field} mt-1`} aria-invalid={!!err.message} />
            {err.message && <span className="text-orange-400 text-xs">{err.message}</span>}
          </label>
          <button className="btn btn-primary w-full">Send message</button>
          {done && <p role="status" className="text-cyan text-sm">Your email app is opening with the message ready to send.</p>}
        </form>
        <div className="glass p-6 space-y-4 self-start">
          <p><span className="text-muted">Email</span><br /><a className="hover:text-brand" href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <p><span className="text-muted">Phone</span><br /><a className="hover:text-brand" href="tel:+917821848168">{profile.phone}</a></p>
          <p><span className="text-muted">Location</span><br />{profile.location}</p>
          <p><span className="text-muted">LinkedIn</span><br /><a className="hover:text-brand" href={profile.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/kiran-krishnan-282ab6241/</a></p>
        </div>
      </div>
    </Section>
  );
}

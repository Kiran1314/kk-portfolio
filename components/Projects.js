"use client";
import { useState, useEffect } from "react";
import Section from "./Section";
import { projects } from "@/lib/data";

const filters = [["all", "All"], ["mern", "MERN & React"], ["php", "Full-Stack PHP & Enterprise"]];

export default function Projects() {
  const [f, setF] = useState("all");
  const [sel, setSel] = useState(null);
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && setSel(null);
    window.addEventListener("keydown", esc); return () => window.removeEventListener("keydown", esc);
  }, []);
  const shown = projects.filter((p) => f === "all" || p.group === f);
  return (
    <Section id="projects" title="Featured Projects">
      <div className="flex flex-wrap gap-3 mb-8" role="tablist">
        {filters.map(([k, l]) => (
          <button key={k} onClick={() => setF(k)} aria-pressed={f === k}
            className={`pill ${f === k ? "!bg-brand !text-black !border-brand" : ""}`}>{l}</button>
        ))}
      </div>
      <div className="grid gap-5 md:auto-rows-fr md:grid-cols-2">
        {shown.map((p) => (
          <article key={p.title} className="glass h-full p-6 flex flex-col">
            <h3 className="min-h-[3.5rem] text-xl font-semibold">{p.title}</h3>
            <p className="text-muted mt-2 flex-1">{p.summary}</p>
            {p.links && (
              <div className="mt-4">
                <p className="mb-2 text-sm text-muted">Learning platforms</p>
                <div className="flex flex-wrap gap-2">
                  {p.links.map((link) => (
                    <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="pill text-xs">
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
            <div className="mt-auto">
              <div className="flex flex-wrap gap-2 my-4">{p.tags.map((t) => <span key={t} className="pill">{t}</span>)}</div>
              <div className="flex flex-wrap gap-3">
                {p.url && <a href={p.url} target="_blank" rel="noreferrer" className="btn btn-primary text-sm">Visit Website</a>}
                <button onClick={() => setSel(p)} className="btn btn-ghost self-start text-sm">Case Study</button>
              </div>
            </div>
          </article>
        ))}
      </div>
      {sel && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-5" onClick={() => setSel(null)}>
          <div role="dialog" aria-modal="true" className="glass !bg-bg p-8 max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-2xl font-bold">{sel.title}</h3>
            <p className="text-muted mt-3">{sel.summary}</p>
            <h4 className="mt-5 font-semibold text-cyan">Key features</h4>
            <ul className="list-disc pl-5 mt-2 text-muted space-y-1">{sel.features.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="mt-5 text-sm text-muted">
              {sel.url ? "Visit the live website using the link on this project card." : "Client work is under NDA. Walkthroughs and live demos are available on request."}
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#contact" onClick={() => setSel(null)} className="btn btn-primary text-sm">Request a demo</a>
              <button onClick={() => setSel(null)} className="btn btn-ghost text-sm">Close</button>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}

"use client";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { nav, profile } from "@/lib/data";

export default function Navbar() {
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("theme") === "light";
    setLight(saved); document.documentElement.classList.toggle("light", saved);
  }, []);
  const toggle = () => {
    const next = !light; setLight(next);
    document.documentElement.classList.toggle("light", next);
    localStorage.setItem("theme", next ? "light" : "dark");
  };
  return (
    <header className="fixed top-0 inset-x-0 z-40 glass !rounded-none border-x-0 border-t-0">
      <nav className="mx-auto max-w-6xl flex items-center justify-between px-5 h-16">
        <a href="#top" className="flex items-center gap-3 font-semibold"><Logo /> {profile.name}</a>
        <ul className="hidden lg:flex items-center gap-6 text-sm text-muted">
          {nav.map((n) => <li key={n}><a className="hover:text-brand transition" href={`#${n.toLowerCase()}`}>{n}</a></li>)}
        </ul>
        <div className="flex items-center gap-3">
          <button onClick={toggle} aria-label="Toggle theme" className="pill !px-3">{light ? "Dark" : "Light"}</button>
          <a href="/Kiran_Krishnan_CV.pdf" download className="btn btn-primary hidden sm:inline-block !py-2 text-sm">Download CV</a>
          <button className="lg:hidden pill !px-3" onClick={() => setOpen(!open)} aria-expanded={open}>Menu</button>
        </div>
      </nav>
      {open && (
        <ul className="lg:hidden px-5 pb-4 grid gap-3 text-muted">
          {nav.map((n) => <li key={n}><a onClick={() => setOpen(false)} href={`#${n.toLowerCase()}`}>{n}</a></li>)}
          <li><a href="/Kiran_Krishnan_CV.pdf" download className="text-brand">Download CV</a></li>
        </ul>
      )}
    </header>
  );
}

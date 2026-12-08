import Section from "./Section";
import { education, certs, wins } from "@/lib/data";
export default function Education() {
  return (
    <Section id="education" title="Education, Certifications & Accomplishments">
      <div className="grid gap-5 md:grid-cols-3">
        <div className="glass p-6 space-y-4">
          <h3 className="font-semibold text-cyan">Education</h3>
          {education.map((e) => (
            <div key={e.title}><p className="font-medium">{e.title}</p><p className="text-sm text-muted">{e.org} ({e.year})</p></div>
          ))}
        </div>
        <div className="glass p-6">
          <h3 className="font-semibold text-cyan mb-4">Certifications</h3>
          <div className="flex flex-wrap gap-2">{certs.map((c) => <span key={c} className="pill">{c}</span>)}</div>
        </div>
        <div className="glass p-6">
          <h3 className="font-semibold text-cyan mb-4">Accomplishments & Languages</h3>
          <ul className="list-disc pl-5 space-y-2 text-muted text-sm">{wins.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
      </div>
    </Section>
  );
}

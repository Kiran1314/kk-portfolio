import Section from "./Section";
import { metrics } from "@/lib/data";
export default function About() {
  return (
    <Section id="about" title="About">
      <p className="max-w-3xl text-muted text-lg leading-relaxed">
        I'm a full-stack engineer with 8 years of experience delivering enterprise web applications, SaaS platforms, learning management systems and e-commerce solutions. I own the whole stack: React and Next.js interfaces, Node/Express APIs, MongoDB and MySQL data layers, and AWS hosting. I also manage SEO and digital marketing for my current company and its clients, covering keyword research, competitor analysis, SE Ranking, and technical SEO.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {metrics.map((m) => (
          <div key={m.big} className="glass p-6">
            <div className="text-3xl font-bold text-brand">{m.big}</div>
            <p className="mt-2 text-muted">{m.label}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

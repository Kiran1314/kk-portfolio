import Section from "./Section";
import { skills } from "@/lib/data";
export default function Skills() {
  return (
    <Section id="skills" title="Technical Skills">
      <div className="grid gap-5 md:grid-cols-2">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="glass p-6">
            <h3 className="font-semibold text-cyan mb-4">{group}</h3>
            <div className="flex flex-wrap gap-2">{items.map((s) => <span key={s} className="pill">{s}</span>)}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

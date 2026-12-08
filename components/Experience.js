import Section from "./Section";
import { jobs } from "@/lib/data";
export default function Experience() {
  return (
    <Section id="experience" title="Work Experience">
      <ol className="relative border-l border-line ml-2 space-y-8">
        {jobs.map((j) => (
          <li key={j.role + j.date} className="pl-8 relative">
            <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-brand" />
            <div className="glass p-6">
              <div className="flex flex-wrap justify-between gap-2">
                <h3 className="text-xl font-semibold">{j.role}</h3>
                <code className="text-cyan text-sm">{j.date}</code>
              </div>
              <p className="italic text-muted mb-3">{j.org}</p>
              <ul className="list-disc pl-5 space-y-1 text-muted">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

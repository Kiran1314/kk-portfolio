import { profile } from "@/lib/data";
import Image from "next/image";
export default function Hero() {
  return (
    <section id="top" data-reveal className="relative pt-36 pb-24 px-5 overflow-hidden">
      <div aria-hidden className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
      <div aria-hidden className="absolute top-40 -left-24 h-72 w-72 rounded-full bg-cyan/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl rise">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(260px,0.72fr)] lg:gap-12">
          <div>
            <p className="pill inline-block mb-6">Panaji, Goa, India (Open to Remote & UAE/International Roles)</p>
            <h1 className="text-4xl sm:text-6xl font-bold leading-tight">
              Hi, I'm Kiran Krishnan — Senior Full-Stack MERN Developer
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted">
              8+ years of experience architecting scalable web applications, high-speed REST APIs, and full-stack platforms with MongoDB, Express.js, React.js, Node.js, and Next.js.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#projects" className="btn btn-primary">View Featured Projects</a>
              <a href="#contact" className="btn btn-ghost">Get In Touch</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="pill">LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="pill">GitHub</a>
            </div>
          </div>
          <figure className="mx-auto w-full max-w-sm md:max-w-none">
            <Image
              src="/me.png"
              alt="Illustration of Kiran Krishnan working at his computer"
              width={768}
              height={768}
              priority
              sizes="(max-width: 767px) 80vw, (max-width: 1023px) 36vw, 400px"
              className="h-auto w-full object-contain"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

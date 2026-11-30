import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/site";
import { Eyebrow, Reveal } from "./Reveal";

export function Services() {
  return (
    <section id="services" className="flex min-h-screen items-center bg-lavender py-24 lg:py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <Eyebrow className="text-primary">Services</Eyebrow>
          <h2 className="services-title max-w-3xl font-serif text-5xl leading-tight sm:text-6xl">
            What I can create for <em className="text-primary">your brand.</em>
          </h2>
        </Reveal>
        <div className="mt-10 grid border-l border-t border-foreground/15 md:grid-cols-2 lg:grid-cols-3">
          {services.map(([title, text], i) => (
            <Reveal key={title} delay={(i % 3) * 0.1} className="h-full">
              <article className="service-card group relative h-full overflow-hidden border-b border-r border-foreground/15 p-8 transition-colors duration-500 hover:bg-navy hover:text-navy-foreground lg:p-7 xl:p-9">
                <div className="flex items-start justify-between">
                  <span className="font-serif text-lg italic text-primary transition-colors group-hover:text-accent">{String(i + 1).padStart(2, "0")}.</span>
                  <ArrowUpRight className="h-5 w-5 opacity-0 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100" />
                </div>
                <h3 className="service-card-title mt-14 font-serif text-3xl leading-tight">{title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-navy-foreground/70">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion, useReducedMotion } from "framer-motion";
import { processSteps } from "@/content/site";
import { Reveal } from "./Reveal";

export function Showreel() {
  const reduce = useReducedMotion();
  return (
    <section id="process" className="showreel-section relative flex min-h-screen items-center overflow-hidden bg-navy py-24 text-navy-foreground lg:py-12">
      <motion.div
        aria-hidden
        animate={reduce ? {} : { x: ["-10%", "10%", "-10%"], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/4 top-0 h-[30rem] w-[30rem] rounded-full bg-primary blur-[140px]"
      />
      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-10">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">My creative process</p>
          <h2 className="showreel-title mx-auto mt-6 max-w-4xl font-serif text-5xl leading-tight sm:text-7xl">
            Behind every frame, there's <em className="text-accent">a story.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-navy-foreground/70">
            Step by step, this is how I create content for your brand.
          </p>
        </Reveal>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map(([title, text], i) => (
            <motion.li
              key={title}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative rounded-2xl border border-navy-foreground/15 bg-navy-foreground/5 p-6"
            >
              <span className="font-serif text-5xl italic text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-serif text-2xl leading-tight">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-foreground/70">{text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

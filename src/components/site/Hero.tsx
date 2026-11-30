import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Heart, Eye } from "lucide-react";
import { useRef } from "react";
import { photos, profile, reach } from "@/content/site";

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 120]);
  const rot = useTransform(scrollYProgress, [0, 1], reduce ? [-2, -2] : [-2, 2]);
  const pop = (d: number) => (reduce ? {} : { initial: { opacity: 0, scale: 0.6 }, animate: { opacity: 1, scale: 1 }, transition: { delay: d, type: "spring" as const, bounce: 0.5 } });

  return (
    <section ref={ref} id="home" className="relative overflow-hidden bg-background pt-28">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-lavender blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rotate-[-3deg] rounded-full bg-navy px-4 py-1.5 text-xs font-semibold text-navy-foreground">UGC Creator</span>
          <span className="rotate-[2deg] rounded-full border border-foreground/30 px-4 py-1.5 text-xs font-semibold">Audiovisual Producer</span>
          <span className="rotate-[-1deg] rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-accent-foreground">Storymaker</span>
          <span className="font-hand text-2xl text-primary">← hi, I'm Maria!</span>
        </div>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 font-serif text-[clamp(3.2rem,9vw,8.5rem)] font-medium leading-[0.88] tracking-tight"
        >
          I make brands <br className="hidden sm:block" />
          <em className="relative text-primary">
            unforgettable
            <svg aria-hidden viewBox="0 0 300 20" className="absolute -bottom-2 left-0 h-4 w-full text-accent" preserveAspectRatio="none">
              <path d="M2 14 C 80 2, 200 2, 298 12" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </em>
          <span className="font-hand text-[0.45em] text-foreground/70"> — one story at a time.</span>
        </motion.h1>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground lg:col-span-7">
            Strategic storytelling, creative direction and authentic content — made for the feed, built to stick.
          </p>
          <div className="flex flex-wrap gap-4 lg:col-span-5 lg:justify-end">
            <a href="#portfolio" className="group inline-flex items-center gap-3 rounded-full bg-navy px-7 py-4 text-sm font-semibold text-navy-foreground transition hover:bg-primary">
              See my work <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-3 rounded-full border border-foreground/30 px-7 py-4 text-sm font-semibold transition hover:border-primary hover:text-primary">
              Let's collaborate
            </a>
          </div>
        </div>

        <div className="relative mt-16 pb-28">
          <motion.figure style={{ y, rotate: rot }} className="relative mx-auto max-w-5xl bg-card p-3 pb-14 shadow-2xl sm:p-4 sm:pb-16">
            <span aria-hidden className="absolute -top-4 left-1/2 h-8 w-32 -translate-x-1/2 rotate-[-4deg] bg-lavender/90" />
            <img src={photos.featured} alt="Maria Soares crossing Times Square at night" fetchPriority="high" width={1600} height={1066} className="aspect-[3/2] w-full object-cover" />
            <figcaption className="absolute bottom-3 left-5 font-hand text-2xl text-foreground/80 sm:bottom-4 sm:text-3xl">NYC, chasing the next story ✦</figcaption>
          </motion.figure>

          <motion.a {...pop(0.6)} href={reach[0].href} target="_blank" rel="noreferrer" className="absolute -top-6 right-0 z-10 block rotate-[6deg] rounded-2xl bg-primary px-5 py-4 text-primary-foreground shadow-xl transition hover:rotate-0 sm:right-4 lg:-right-2">
            <span className="flex items-center gap-2 font-serif text-4xl italic sm:text-5xl"><Heart className="h-6 w-6 fill-current" />{reach[0].value}</span>
            <span className="block text-xs font-semibold uppercase tracking-[0.15em]">{reach[0].label}</span>
            <span className="block font-hand text-lg opacity-80">{profile.handle} · organic</span>
          </motion.a>
          <motion.a {...pop(0.8)} href={reach[1].href} target="_blank" rel="noreferrer" className="absolute bottom-10 left-0 z-10 block rotate-[-5deg] rounded-2xl bg-navy px-5 py-4 text-navy-foreground shadow-xl transition hover:rotate-0 lg:-left-2">
            <span className="flex items-center gap-2 font-serif text-4xl italic sm:text-5xl"><Eye className="h-6 w-6" />{reach[1].value}</span>
            <span className="block text-xs font-semibold uppercase tracking-[0.15em]">{reach[1].label}</span>
            <span className="block font-hand text-lg opacity-80">{reach[1].note}</span>
          </motion.a>
        </div>
      </div>

      <a href="#brands" className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 font-hand text-xl text-muted-foreground">
        scroll
        <ArrowDown className="h-4 w-4 animate-bounce motion-reduce:animate-none" />
      </a>
    </section>
  );
}

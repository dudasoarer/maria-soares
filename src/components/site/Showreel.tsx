import { motion, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";
import { profile } from "@/content/site";
import { Reveal } from "./Reveal";
import { VideoModal } from "./VideoModal";

export function Showreel() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  return (
    <section className="showreel-section relative flex min-h-screen items-center overflow-hidden bg-navy py-24 text-navy-foreground lg:py-12">
      <motion.div
        aria-hidden
        animate={reduce ? {} : { x: ["-10%", "10%", "-10%"], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/4 top-0 h-[30rem] w-[30rem] rounded-full bg-primary blur-[140px]"
      />
      <div className="relative mx-auto max-w-6xl px-6 text-center lg:px-10">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">Showreel</p>
          <h2 className="showreel-title mx-auto mt-6 max-w-4xl font-serif text-5xl leading-tight sm:text-7xl">
            Behind every frame, there's <em className="text-accent">a story.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-navy-foreground/70">
            A glimpse into my creative process, projects and the stories I've helped bring to life.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <button onClick={() => setOpen(true)} className="showreel-button group relative mx-auto mt-10 block aspect-video w-full max-w-5xl overflow-hidden ring-1 ring-navy-foreground/15 lg:aspect-auto lg:h-[42vh]" aria-label="Play showreel">
            <div className="absolute inset-0 bg-linear-to-br from-primary/40 via-navy to-navy transition-transform duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
              <span className="flex h-24 w-24 items-center justify-center rounded-full border border-navy-foreground/40 transition-all duration-500 group-hover:scale-110 group-hover:bg-navy-foreground group-hover:text-navy">
                <Play className="ml-1 h-8 w-8 fill-current" />
              </span>
              <span className="text-xs uppercase tracking-[0.3em] text-navy-foreground/60">Watch the showreel</span>
            </div>
          </button>
        </Reveal>
      </div>
      <VideoModal open={open} url={profile.showreelUrl} title="Showreel — Maria Soares" onClose={() => setOpen(false)} />
    </section>
  );
}

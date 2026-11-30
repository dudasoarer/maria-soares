import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { profile } from "@/content/site";

export function Hero() {
  const reduce = useReducedMotion();
  const float = (d: number) => (reduce ? {} : { y: [0, -18, 0], transition: { duration: 9 + d, repeat: Infinity, ease: "easeInOut" as const } });
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-background pt-28">
      <motion.div animate={float(0)} className="pointer-events-none absolute -right-32 top-20 h-[34rem] w-[34rem] rounded-full bg-lavender blur-3xl" aria-hidden />
      <motion.div animate={float(3)} className="pointer-events-none absolute left-[42%] top-[60%] h-40 w-40 rounded-full border border-primary/30" aria-hidden />
      <motion.span animate={float(5)} className="pointer-events-none absolute left-[8%] top-[18%] font-serif text-[9rem] italic leading-none text-primary/10" aria-hidden>“</motion.span>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-7">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8 inline-flex items-center gap-3 rounded-full border border-border bg-card/70 px-4 py-2 text-xs font-medium backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Available for brand collaborations
          </motion.div>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-6xl font-medium leading-[0.95] tracking-tight text-foreground sm:text-7xl xl:text-[6.5rem]"
          >
            Creating stories that make brands <em className="text-primary">unforgettable.</em>
          </motion.h1>
          <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 1 }}>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              UGC Creator & Audiovisual Producer | Creative Strategy, Storytelling & Digital Content.
            </p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              I turn ideas into engaging visual experiences through strategic storytelling, creative direction and authentic content.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#portfolio" className="group inline-flex items-center gap-3 bg-navy px-7 py-4 text-sm font-semibold text-navy-foreground transition hover:bg-primary">
                Explore My Work <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-3 border border-foreground/30 px-7 py-4 text-sm font-semibold transition hover:border-primary hover:text-primary">
                Let's Collaborate
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:col-span-5"
        >
          <div className="absolute -left-5 -top-5 h-full w-full border border-primary/40" aria-hidden />
          <div className="relative aspect-[4/5] overflow-hidden bg-navy">
            {profile.portraitUrl ? (
              <img src={profile.portraitUrl} alt="Portrait of Maria Soares" className="h-full w-full object-cover" fetchPriority="high" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 bg-linear-to-br from-navy to-primary p-8 text-center text-navy-foreground">
                <span className="font-serif text-8xl italic opacity-90">MS</span>
                <span className="text-xs uppercase tracking-[0.3em] opacity-60">Portrait coming soon</span>
              </div>
            )}
          </div>
          <div className="absolute -bottom-6 -right-4 bg-card px-5 py-4 shadow-xl">
            <p className="font-serif text-lg italic">Storymaker</p>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">UGC · Audiovisual · Strategy</p>
          </div>
        </motion.div>
      </div>

      <a href="#brands" className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        Scroll
        <ArrowDown className="h-4 w-4 animate-bounce motion-reduce:animate-none" />
      </a>
    </section>
  );
}

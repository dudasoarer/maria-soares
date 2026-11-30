import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Play, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects, thumbnailFor, type Media, type Project } from "@/content/site";
import { Eyebrow, Reveal } from "./Reveal";
import { VideoModal } from "./VideoModal";

/** The track is rendered twice so the auto-advance can loop without a visible jump. */
const LOOP = [...projects, ...projects];
const LEN = projects.length;
const GAP = 24;
const AUTO_MS = 5000;
const SETTLE_MS = 900;

function Cover({ media, name, index }: { media: Media | undefined; name: string; index: number }) {
  const [failed, setFailed] = useState(false);
  const src = media?.cover || thumbnailFor(media?.videoUrl ?? "");
  if (src && !failed) return <img src={src} onError={() => setFailed(true)} referrerPolicy="no-referrer" alt={`${name} cover`} loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />;
  const tone = index % 2 === 0 ? "from-navy via-navy to-primary" : "from-primary via-primary to-accent";
  return (
    <div className={`relative flex h-full w-full items-end bg-linear-to-br ${tone} p-8 transition-transform duration-1000 group-hover:scale-105`}>
      <span className="pointer-events-none absolute right-6 top-4 font-serif text-[7rem] italic leading-none text-navy-foreground/10">{String(index + 1).padStart(2, "0")}</span>
    </div>
  );
}

export function Work() {
  const [active, setActive] = useState<Project | null>(null);
  const [video, setVideo] = useState<Media | null>(null);
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(3);
  const [paused, setPaused] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const posRef = useRef(0);
  const reduce = useReducedMotion();
  const inView = useInView(section, { amount: 0.4 });

  useEffect(() => {
    const update = () => setVisible(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (!active || video) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [active, video]);

  const step = useCallback(() => {
    const el = viewport.current;
    if (!el) return 0;
    const slide = el.querySelector<HTMLElement>("[data-project-slide]");
    return (slide?.offsetWidth ?? el.clientWidth / visible) + GAP;
  }, [visible]);

  const paint = (index: number) => setCurrent(((index % LEN) + LEN) % LEN);

  /** Move to a track index, wrapping through the duplicated copies instead of stopping. */
  const scrollTo = useCallback((index: number, smooth = true) => {
    const el = viewport.current;
    if (!el) return;
    const s = (el.querySelector<HTMLElement>("[data-project-slide]")?.offsetWidth ?? el.clientWidth / visible) + GAP;
    let target = index;
    if (target < 0) {
      el.scrollLeft += s * LEN;
      target += LEN;
    } else if (target > 2 * LEN - 1) {
      el.scrollLeft -= s * LEN;
      target -= LEN;
    }
    posRef.current = target;
    paint(target);
    el.scrollTo({ left: s * target, behavior: smooth && !reduce ? "smooth" : "auto" });
  }, [visible, reduce]);

  /** Medium-slow auto-advance: one project every few seconds, looping forever. */
  useEffect(() => {
    if (reduce || paused || !inView || active || video) return;
    const id = window.setInterval(() => {
      scrollTo(posRef.current + 1);
      if (posRef.current >= LEN) {
        window.setTimeout(() => {
          const el = viewport.current;
          if (!el) return;
          el.scrollLeft = Math.max(0, el.scrollLeft - step() * LEN);
          posRef.current = ((posRef.current % LEN) + LEN) % LEN;
        }, SETTLE_MS);
      }
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [reduce, paused, inView, active, video, scrollTo, step]);

  return (
    <section ref={section} id="portfolio" className="flex min-h-screen items-center overflow-hidden py-24 lg:py-12">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow className="text-primary">Portfolio</Eyebrow>
            <h2 className="work-title font-serif text-6xl leading-none sm:text-7xl lg:text-8xl">
              Selected <em className="text-primary">work.</em>
            </h2>
            <p className="mt-5 max-w-md text-lg text-muted-foreground">A collection of stories, campaigns and creative projects.</p>
            <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Swipe or use the arrows <ArrowRight className="h-4 w-4 animate-pulse" /> {current + 1}/{LEN}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => scrollTo(posRef.current - 1)} aria-label="Previous projects" className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/25 transition hover:border-primary hover:bg-primary hover:text-primary-foreground">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button onClick={() => scrollTo(posRef.current + 1)} aria-label="Next projects" className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/25 transition hover:border-primary hover:bg-primary hover:text-primary-foreground">
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="work-carousel relative mt-10">
          <div aria-hidden className="pointer-events-none absolute right-0 top-0 z-10 h-[calc(100%-3rem)] w-24 bg-linear-to-l from-background to-transparent" />
          <div
            ref={viewport}
            onScroll={(e) => {
              const el = e.currentTarget;
              const s = step();
              if (s) paint(Math.round(el.scrollLeft / s));
            }}
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="Project carousel"
          >
            {LOOP.map((p, i) => (
              <motion.button
                key={`${p.id}-${i}`}
                data-project-slide
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                onClick={() => setActive(p)}
                className="group w-[82%] shrink-0 snap-start text-left sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/3.25)]"
                aria-label={`Open project ${p.name}`}
              >
                <div className="project-cover relative aspect-[4/5] overflow-hidden bg-navy lg:aspect-auto lg:h-[42vh] lg:min-h-[19rem]">
                  <Cover media={p.media[0]} name={p.name} index={i} />
                  <div className="absolute inset-0 flex items-center justify-center bg-navy/0 transition-colors duration-500 group-hover:bg-navy/25">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-background/95 text-muted-foreground shadow-lg ring-1 ring-foreground/5 transition-all duration-500 group-hover:scale-105 group-hover:text-primary">
                      <Play className="ml-1 h-6 w-6 fill-current" />
                    </span>
                  </div>
                  <span className="absolute left-5 top-5 bg-background/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground">
                    {p.media.length} {p.media.length === 1 ? "piece" : "pieces"}
                  </span>
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-border pb-4">
                  <h3 className="work-card-title font-serif text-2xl leading-tight transition-colors group-hover:text-primary">{p.name}</h3>
                  <span className="font-serif italic text-muted-foreground">{String(i % LEN + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-3 min-h-[2rem] text-xs font-semibold uppercase tracking-[0.18em] text-primary">{p.label}</p>
              </motion.button>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-center gap-2" aria-label="Choose carousel position">
            {projects.map((p, i) => (
              <button key={p.id} onClick={() => scrollTo(i)} aria-label={`Go to ${p.name}`} aria-current={current === i ? "true" : undefined} className={`h-1.5 rounded-full transition-all ${current === i ? "w-8 bg-primary" : "w-1.5 bg-foreground/25 hover:bg-primary/50"}`} />
            ))}
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.name}
            className="fixed inset-0 z-[90] overflow-y-auto bg-navy/95 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-6xl px-6 py-20 text-navy-foreground"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setActive(null)} aria-label="Close project" className="fixed right-6 top-6 rounded-full border border-navy-foreground/30 p-2 transition hover:bg-navy-foreground/10">
                <X className="h-5 w-5" />
              </button>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">{active.label}</p>
              <h3 className="mt-4 font-serif text-6xl sm:text-7xl">{active.name}</h3>
              <div className="mt-8 grid max-w-3xl gap-4 text-lg leading-relaxed text-navy-foreground/75">
                {active.description.map((d) => <p key={d}>{d}</p>)}
              </div>
              <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
                {active.media.map((md, i) => (
                  <button
                    key={md.title}
                    onClick={() => setVideo(md)}
                    className={`group relative overflow-hidden text-left ${md.ratio === "landscape" ? "col-span-2 aspect-video" : "aspect-[9/16]"}`}
                  >
                    <Cover media={md} name={md.title} index={i} />
                    <div className="absolute inset-0 flex flex-col justify-between bg-navy/10 p-4 transition-colors group-hover:bg-navy/40">
                      <Play className="h-5 w-5 fill-current" />
                      <span className="font-serif text-lg">{md.title}</span>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <VideoModal open={!!video} url={video?.videoUrl ?? ""} title={video?.title ?? ""} onClose={() => setVideo(null)} />
    </section>
  );
}

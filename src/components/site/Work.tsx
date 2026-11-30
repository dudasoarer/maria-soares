import { AnimatePresence, motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { useEffect, useState } from "react";
import { categories, projects, type Media, type Project } from "@/content/site";
import { Eyebrow, Reveal } from "./Reveal";
import { VideoModal } from "./VideoModal";

const span: Record<Project["layout"], string> = {
  wide: "md:col-span-7 aspect-[16/11]",
  tall: "md:col-span-5 aspect-[4/5]",
  square: "md:col-span-5 aspect-square",
};

function Cover({ media, name, index }: { media: Media | undefined; name: string; index: number }) {
  if (media?.cover) return <img src={media.cover} alt={`${name} cover`} loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />;
  const tone = index % 2 === 0 ? "from-navy via-navy to-primary" : "from-primary via-primary to-accent";
  return (
    <div className={`relative flex h-full w-full items-end bg-linear-to-br ${tone} p-8 transition-transform duration-1000 group-hover:scale-105`}>
      <span className="pointer-events-none absolute right-6 top-4 font-serif text-[7rem] italic leading-none text-navy-foreground/10">{String(index + 1).padStart(2, "0")}</span>
    </div>
  );
}

export function Work() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All Projects");
  const [active, setActive] = useState<Project | null>(null);
  const [video, setVideo] = useState<Media | null>(null);
  const list = filter === "All Projects" ? projects : projects.filter((p) => p.filters.includes(filter));

  useEffect(() => {
    if (!active || video) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [active, video]);

  return (
    <section id="portfolio" className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
      <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div>
          <Eyebrow className="text-primary">Portfolio</Eyebrow>
          <h2 className="font-serif text-6xl leading-none sm:text-8xl">
            Selected <em className="text-primary">work.</em>
          </h2>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">A collection of stories, campaigns and creative projects.</p>
        </div>
        <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              onClick={() => setFilter(c)}
              className={`relative rounded-full px-4 py-2 text-sm transition-colors ${filter === c ? "text-primary-foreground" : "text-foreground/70 hover:text-foreground"}`}
            >
              {filter === c && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div layout className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.button
              layout
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setActive(p)}
              className={`group text-left ${span[p.layout].split(" ")[0]} ${i % 4 === 1 ? "md:mt-24" : ""}`}
              aria-label={`Open project ${p.name}`}
            >
              <div className={`relative overflow-hidden ${span[p.layout].split(" ")[1]}`}>
                <Cover media={p.media[0]} name={p.name} index={projects.indexOf(p)} />
                <div className="absolute inset-0 flex items-center justify-center bg-navy/0 transition-colors duration-500 group-hover:bg-navy/30">
                  <span className="flex h-20 w-20 scale-75 items-center justify-center rounded-full bg-background/95 text-primary opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                    <Play className="ml-1 h-6 w-6 fill-current" />
                  </span>
                </div>
                <span className="absolute left-5 top-5 bg-background/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground">
                  {p.media.length} {p.media.length === 1 ? "piece" : "pieces"}
                </span>
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-border pb-4">
                <h3 className="font-serif text-3xl transition-colors group-hover:text-primary">{p.name}</h3>
                <span className="font-serif italic text-muted-foreground">{String(projects.indexOf(p) + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">{p.label}</p>
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.description[0]}</p>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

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

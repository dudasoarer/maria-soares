import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { photos } from "@/content/site";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Portfolio", "#portfolio"],
  ["Contact", "#contact"],
] as const;

export function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? "bg-background/90 shadow-sm backdrop-blur-md" : "bg-transparent"}`}>
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-0.5 origin-left bg-primary" aria-hidden />
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-10">
        <a href="#home" className="flex shrink-0 items-center gap-3 font-serif text-xl text-foreground sm:text-2xl">
          <img src={photos.portrait} alt="Portrait of Maria Soares" className="h-12 w-10 rotate-[-4deg] border-2 border-card object-cover shadow-sm sm:h-14 sm:w-12" />
          <span>MARIA <span className="italic text-primary">SOARES</span></span>
        </a>
        <ul className="hidden items-center gap-9 md:flex">
          {links.map(([l, h]) => (
            <li key={h}>
              <a href={h} className="group relative py-1 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
                {l}
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <ul className="border-t border-border bg-background px-6 pb-6 md:hidden">
          {links.map(([l, h]) => (
            <li key={h}>
              <a href={h} onClick={() => setOpen(false)} className="block border-b border-border py-4 font-serif text-2xl">
                {l}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

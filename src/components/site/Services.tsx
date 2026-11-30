import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { services } from "@/content/site";
import { Eyebrow, Reveal } from "./Reveal";

export function Services() {
  const reduce = useReducedMotion();
  return (
    <section id="services" className="flex min-h-screen items-center bg-lavender py-24 lg:py-12">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 lg:grid-cols-[2fr_3fr] lg:items-center lg:px-10">
        <Reveal>
          <Eyebrow className="text-primary">Services</Eyebrow>
          <h2 className="services-title max-w-3xl font-serif text-5xl leading-tight sm:text-6xl">
            What I can create for <em className="text-primary">your brand.</em>
          </h2>
        </Reveal>
        <ul className="flex flex-col">
          {services.map(([title, text], i) => (
            <motion.li
              key={title}
              initial={reduce ? false : { opacity: 0, y: -16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.45, delay: i * 0.15 }}
              className="service-card grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-b border-foreground/15 py-3.5"
            >
              <motion.span
                initial={reduce ? false : { scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ type: "spring", stiffness: 400, damping: 18, delay: i * 0.15 + 0.2 }}
                className="mt-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground"
              >
                <Check className="h-4 w-4" strokeWidth={3} />
              </motion.span>
              <div className="min-w-0">
                <h3 className="service-card-title font-serif text-2xl leading-tight">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

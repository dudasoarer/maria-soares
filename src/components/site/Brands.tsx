import { brands } from "@/content/site";

export function Brands() {
  const row = [...brands, ...brands];
  return (
    <section id="brands" className="border-y border-border bg-card py-16">
      <p className="mb-10 text-center text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Brands & Experiences I've Worked With</p>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <ul className="marquee-track flex w-max items-center gap-16">
          {row.map((b, i) => (
            <li key={i} aria-hidden={i >= brands.length} className="flex items-center gap-16 whitespace-nowrap font-serif text-3xl text-foreground/70 transition-colors hover:text-primary">
              {b}
              <span className="text-primary/40">✦</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

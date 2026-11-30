import { Eyebrow, Reveal } from "./Reveal";

const pillars = [
  ["Storytelling", "Creating narratives that capture attention and build connections."],
  ["Strategy", "Understanding the brand, audience and communication goals."],
  ["Execution", "From the first idea to the final edit."],
  ["Technology", "Combining creativity, UX/UI and digital innovation."],
];

export function Approach() {
  return (
    <section className="approach-section mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-24 lg:px-10 lg:py-20">
      <div className="grid gap-16 lg:grid-cols-12">
        <Reveal className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <Eyebrow className="text-primary">My creative approach</Eyebrow>
          <h2 className="font-serif text-5xl leading-tight sm:text-6xl">
            More than content. It's communication <em className="text-primary">with purpose.</em>
          </h2>
        </Reveal>
        <div className="lg:col-span-7">
          {pillars.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08}>
              <div className="approach-row group grid grid-cols-[auto_minmax(0,1fr)] gap-8 border-t border-border py-8 last:border-b lg:py-7">
                <span className="font-serif text-xl italic text-primary">0{i + 1}</span>
                <div>
                  <h3 className="font-serif text-4xl transition-transform duration-500 group-hover:translate-x-2">{t}</h3>
                  <p className="mt-3 text-lg text-muted-foreground">{d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

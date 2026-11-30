import { Eyebrow, Reveal } from "./Reveal";

const highlights = [
  ["3+", "Years of Audiovisual Experience"],
  ["9:16 · 16:9", "Multi-format Content Production"],
  ["Story", "Creative Strategy & Storytelling"],
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
      <div className="grid gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Eyebrow className="text-primary">About me</Eyebrow>
          <h2 className="font-serif text-5xl leading-tight sm:text-6xl">
            Creativity meets <em className="text-primary">strategy.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.15} className="space-y-6 text-lg leading-relaxed text-muted-foreground lg:col-span-7">
          <p className="font-serif text-2xl leading-snug text-foreground">
            I'm an Audiovisual Production Professional with 3 years of experience as a Storymaker, creating digital and corporate content for brands, events and organizations.
          </p>
          <p>My experience covers creative concept development, scriptwriting, video and audio capture, editing, and social media content production in multiple formats, including Reels, Shorts, vertical 9:16 and horizontal 16:9 videos.</p>
          <p>I've worked as a content producer at Rio Innovation Week and as an ambassador for Geração Genial, a project developed in partnership with Genial Investimentos, B3 and PUC-Rio.</p>
          <p>Currently pursuing a degree in Computer Science, I combine creativity, technology, UX/UI and visual communication to create content that connects brands with people.</p>
        </Reveal>
      </div>
      <div className="mt-20 grid border-t border-border sm:grid-cols-3">
        {highlights.map(([big, label], i) => (
          <Reveal key={label} delay={i * 0.12} className="border-b border-border py-10 sm:border-b-0 sm:border-r sm:px-8 sm:last:border-r-0 sm:first:pl-0">
            <p className="font-serif text-5xl italic text-primary">{big}</p>
            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.15em]">{label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

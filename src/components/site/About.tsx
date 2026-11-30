import { Code2, Gavel, GraduationCap, Trophy } from "lucide-react";
import { beyond, photos } from "@/content/site";
import { Eyebrow, Reveal } from "./Reveal";

const icons = [GraduationCap, Code2, Trophy, Gavel];
const tilts = ["rotate-[-2deg]", "rotate-[1.5deg]", "rotate-[-1deg]", "rotate-[2deg]"];

function Polaroid({ src, alt, caption, className }: { src: string; alt: string; caption: string; className: string }) {
  return (
    <figure className={`absolute bg-card p-2.5 pb-10 shadow-xl transition-transform duration-500 hover:z-20 hover:rotate-0 hover:scale-105 ${className}`}>
      <img src={src} alt={alt} loading="lazy" className="aspect-[3/4] w-full object-cover" />
      <figcaption className="absolute bottom-2 left-3 font-hand text-xl text-foreground/80">{caption}</figcaption>
    </figure>
  );
}

export function About() {
  return (
    <section id="about" className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-24 lg:px-10 lg:py-10">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <Reveal className="about-collage relative h-[30rem] sm:h-[34rem] lg:col-span-5 lg:h-[31rem]">
          <Polaroid src={photos.portrait} alt="Portrait of Maria Soares" caption="that's me :)" className="left-0 top-0 w-[50%] rotate-[-4deg]" />
          <Polaroid src={photos.park} alt="Maria walking in a park in Rio" caption="from Rio" className="right-0 top-[18%] z-20 w-[48%] rotate-[6deg]" />
          <Polaroid src={photos.cafe} alt="Maria taking a selfie at a café" caption="always filming" className="bottom-0 left-[26%] z-10 w-[42%] rotate-[3deg]" />
        </Reveal>
        <Reveal delay={0.15} className="lg:col-span-7">
          <Eyebrow className="text-primary">About me</Eyebrow>
          <h2 className="about-title font-serif text-5xl leading-tight sm:text-6xl">
            Creativity meets <em className="text-primary">strategy</em> <span className="mt-2 block font-hand text-4xl text-accent">(and a bit of code)</span>
          </h2>
          <div className="about-copy mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p className="font-serif text-2xl leading-snug text-foreground">
              I'm a Storymaker with 3 years of experience creating digital and corporate content for brands, events and organizations.
            </p>
            <p>From concept and script to capture, editing and social-first formats: Reels, Shorts, vertical 9:16 and horizontal 16:9.</p>
            <p>I've produced content for Rio Innovation Week and was an ambassador for Geração Genial, with Genial Investimentos, B3 and PUC-Rio.</p>
          </div>
        </Reveal>
      </div>

      <div className="about-beyond mt-12 lg:mt-8">
        <Reveal className="flex items-baseline gap-4">
          <h3 className="font-serif text-4xl italic sm:text-5xl">Beyond the camera</h3>
          <span className="font-hand text-2xl text-primary">plot twist ↓</span>
        </Reveal>
        <div className="about-beyond-grid mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {beyond.map(([title, line], i) => {
            const Icon = icons[i] ?? GraduationCap;
            return (
              <Reveal key={title} delay={i * 0.1}>
                <div className={`h-full rounded-2xl border border-border bg-card p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 ${tilts[i]} ${i % 2 ? "bg-lavender" : ""}`}>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground"><Icon className="h-5 w-5" /></span>
                  <p className="mt-5 font-serif text-2xl leading-tight">{title}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{line}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

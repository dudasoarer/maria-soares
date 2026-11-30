import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Brands } from "@/components/site/Brands";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Work } from "@/components/site/Work";
import { Showreel } from "@/components/site/Showreel";
import { Approach } from "@/components/site/Approach";
import { Contact } from "@/components/site/Contact";

const title = "Maria Soares — UGC Creator & Audiovisual Producer";
const description = "Creative strategy, storytelling and digital content for brands. UGC, social media, event coverage and brand films by Maria Soares.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Brands />
        <About />
        <Services />
        <Work />
        <Showreel />
        <Approach />
      </main>
      <Contact />
    </>
  );
}

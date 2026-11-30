/**
 * All editable site content lives here.
 * - Portrait: set `portraitUrl` to an image URL.
 * - Videos: set `videoUrl` to a YouTube/Vimeo link or a direct .mp4 URL.
 * - Thumbnails: set `cover` to an image URL; empty shows an editorial placeholder.
 */
import nightPhoto from "@/assets/maria_times_square_night.png.asset.json";
import dayPhoto from "@/assets/maria_times_square_day.png.asset.json";
import cafePhoto from "@/assets/maria_cafe_selfie.png.asset.json";
import parkPhoto from "@/assets/maria_park_walk.png.asset.json";
import portraitPhoto from "@/assets/maria_portrait.webp.asset.json";
import rioCover from "@/assets/cover_rio_innovation_week.png.asset.json";
import genialCover from "@/assets/cover_geracao_genial.png.asset.json";
import efincKidsCover from "@/assets/cover_efinc_kids.png.asset.json";

export const photos = {
  featured: nightPhoto.url,
  portrait: portraitPhoto.url,
  day: dayPhoto.url,
  cafe: cafePhoto.url,
  park: parkPhoto.url,
};

export const profile = {
  name: "Maria Soares",
  portraitUrl: portraitPhoto.url,
  handle: "@dudasoarer",
  email: "eduardaetiene@gmail.com",
  instagram: "https://www.instagram.com/dudasoarer/",
  tiktok: "https://www.tiktok.com/@dudasoarer",
  linkedin: "https://www.linkedin.com/in/mariaeduardasoares/",
  showreelUrl: "",
};

/** Real organic numbers provided by Maria. */
export const reach = [
  { value: "309K+", label: "likes on TikTok", note: "@dudasoarer · 100% organic", href: "https://www.tiktok.com/@dudasoarer" },
  { value: "17K+", label: "views on Instagram", note: "organic reach", href: "https://www.instagram.com/dudasoarer/" },
] as const;

export const beyond = [
  ["Computer Science student", "Where storytelling meets technology."],
  ["Software developer", "I build products and solutions, not just posts."],
  ["Hackathon winner", "Built a winning solution for public health."],
  ["Robotics competition judge", "Evaluating the next generation of makers."],
] as const;

export const brands = [
  "O Boticário",
  "B3 – Brazilian Stock Exchange",
  "Genial Investimentos",
  "PUC-Rio",
  "EfincKids",
  "EfincCompany",
  "Instituto Soaper",
  "Rio Innovation Week",
  "Galileu Robotics",
  "Espaço Zarifi",
];

export const services = [
  ["UGC Content Creation", "Authentic, engaging and relatable videos designed to connect with your target audience and increase brand awareness."],
  ["Social Media Content Production", "Creative content for Instagram Reels, TikTok, YouTube Shorts and other digital platforms."],
  ["Creative Direction & Scriptwriting", "From concept development to storytelling, scripts and creative execution."],
  ["Event & Brand Coverage", "Audiovisual production for corporate events, brand activations, conferences and experiences."],
  ["Product Videos & Brand Storytelling", "Visual content that showcases products, communicates value and creates emotional connections."],
  ["Podcast & Interview Production", "Video and audio capture, editing and content production for podcasts and interviews."],
  ["Storymaker", "Stories that turn everyday moments into narratives your audience follows day after day."],
] as const;

/** Maria's step-by-step creative process. */
export const processSteps = [
  ["Briefing & discovery", "I dive into your brand, audience and goals to find what makes you worth watching."],
  ["Concept & script", "Ideas, hooks and scripts built to stop the scroll and sound like your brand."],
  ["Capture", "Filming with a creator's eye: natural, authentic and made for each platform."],
  ["Edit & polish", "Pacing, captions, sound and color that keep people watching until the end."],
  ["Deliver & optimize", "Ready-to-post formats (9:16, 16:9) plus insights to keep improving."],
] as const;

/** Auto thumbnail from a Google Drive or YouTube link. */
export function thumbnailFor(url: string): string {
  const drive = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (drive) return `https://drive.google.com/thumbnail?id=${drive[1]}&sz=w800`;
  const yt = url.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
  if (yt) return `https://i.ytimg.com/vi/${yt[1]}/hqdefault.jpg`;
  return "";
}

export type Category = "UGC & Brand Content" | "Events & Experiences" | "Corporate & Educational" | "Social Media";
export const categories = ["All Projects", "UGC & Brand Content", "Events & Experiences", "Corporate & Educational", "Social Media"] as const;

export type Media = { title: string; cover: string; videoUrl: string; ratio: "portrait" | "landscape" };
export type Project = {
  id: string;
  name: string;
  label: string;
  filters: Category[];
  description: string[];
  layout: "wide" | "tall" | "square";
  media: Media[];
};

const m = (title: string, ratio: Media["ratio"] = "portrait", videoUrl = "", cover = ""): Media => ({ title, cover, videoUrl, ratio });

export const projects: Project[] = [
  {
    id: "geracao-genial",
    name: "Geração Genial",
    label: "Brand Content | Financial Education",
    filters: ["UGC & Brand Content", "Corporate & Educational"],
    layout: "wide",
    description: [
      "Selected as an ambassador for Geração Genial, an initiative developed in partnership with Genial Investimentos, B3 and PUC-Rio, focused on making financial education more accessible.",
      "I worked on creative concept development, scriptwriting, audiovisual direction and on-camera presentation, helping translate complex financial topics into engaging and accessible content.",
    ],
    media: [
      m("Ambassador video 01", "portrait", "https://drive.google.com/file/d/1pr3B2vMYRTJiF_vmpIdP2nj2SYyoQSgT/view?usp=drivesdk", genialCover.url),
      m("Ambassador video 02", "portrait", "https://drive.google.com/file/d/1u_rdibp1St0aOoL7aof-X2Tfdn24ILzJ/view?usp=drivesdk", genialCover.url),
      m("Ambassador video 03", "portrait", "https://drive.google.com/file/d/1uXml0Gve-LJR4s7Ra5dGLD9Qj1dU4XpO/view?usp=drivesdk", genialCover.url),
    ],
  },
  {
    id: "rio-innovation-week",
    name: "Rio Innovation Week",
    label: "Event Coverage | Storytelling",
    filters: ["Events & Experiences"],
    layout: "tall",
    description: [
      "Produced audiovisual content for Rio Innovation Week, focusing on showcasing the volunteer experience and inspiring more young people to participate in the event.",
      "Responsible for creative concept development, scriptwriting and video direction, building an engaging narrative highlighting the impact, connections and opportunities created by the event.",
    ],
    media: [m("Volunteer story film", "portrait", "https://www.instagram.com/p/DNoJICoABjz/", rioCover.url)],
  },
  {
    id: "o-boticario",
    name: "O Boticário",
    label: "UGC | Brand Advertising",
    filters: ["UGC & Brand Content"],
    layout: "square",
    description: [
      "Created advertising-oriented audiovisual content for O Boticário, focusing on visual storytelling, product presentation and brand communication.",
    ],
    media: [m("Campaign video", "portrait", "https://drive.google.com/file/d/1GXpg9ZgWjm9DbOB_nsiTNT3_vpGpTwo8/view?usp=drivesdk")],
  },
  {
    id: "espaco-zarifi",
    name: "Espaço Zarifi",
    label: "Social Media Content Production | Brand Content",
    filters: ["Social Media", "UGC & Brand Content"],
    layout: "tall",
    description: [
      "Produced a high-volume collection of short-form audiovisual content for Espaço Zarifi, creating multiple videos for the brand's social media channels.",
      "Focused on consistent visual communication, engaging formats and a versatile content library designed for ongoing digital publishing.",
    ],
    media: [m("Social media video", "portrait", "https://drive.google.com/file/d/1fYlGks56YrIqYIU2414i1opqAivfH-KI/view?usp=drivesdk")],
  },
  {
    id: "efinckids",
    name: "EfincKids",
    label: "Podcast Production | Educational Content",
    filters: ["Corporate & Educational"],
    layout: "square",
    description: [
      "Worked on podcast audiovisual production, contributing to the creation of educational and engaging content for EfincKids.",
    ],
    media: [m("Podcast episode", "landscape", "https://youtu.be/q_GFb0Z6ryI?si=dVxekjV4md32dEGK", efincKidsCover.url)],
  },
  {
    id: "grupo-mansao",
    name: "Grupo Mansão",
    label: "Brand Content | Social Media",
    filters: ["UGC & Brand Content", "Social Media"],
    layout: "tall",
    description: [
      "Audiovisual content created for Grupo Mansão, with a social-first approach to storytelling and brand communication.",
    ],
    media: [m("Brand video", "portrait", "https://drive.google.com/file/d/15gGjrIDSGTFxTcy88jgJZmfE3zmX7BXj/view?usp=drivesdk")],
  },
];

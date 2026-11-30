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
  ["Computer Science student", "Where storytelling meets code."],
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
] as const;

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

const m = (title: string, ratio: Media["ratio"] = "portrait", videoUrl = ""): Media => ({ title, cover: "", videoUrl, ratio });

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
      m("Ambassador reel 01", "portrait", "https://www.instagram.com/reel/DNEh9fcOEwa/"),
      m("Ambassador reel 02", "portrait", "https://www.instagram.com/reel/DLx_T5spXNT/"),
      m("Campaign post", "portrait", "https://www.instagram.com/p/DOWMn9QAPx-/"),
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
    media: [m("Volunteer story film", "portrait", "https://www.instagram.com/p/DNoJICoABjz/")],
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
    media: [m("Campaign video"), m("Campaign still 01"), m("Campaign still 02")],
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
    media: [m("Short 01"), m("Short 02"), m("Short 03"), m("Short 04"), m("Short 05"), m("Short 06")],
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
    media: [m("Podcast episode", "landscape"), m("Behind the scenes")],
  },
  {
    id: "efinc-company",
    name: "EfincCompany",
    label: "Brand Content | Social Media",
    filters: ["Social Media", "Corporate & Educational"],
    layout: "square",
    description: [
      "Audiovisual content produced for EfincCompany's social media, translating the brand's message into engaging short-form video.",
    ],
    media: [m("Brand video", "portrait", "https://www.instagram.com/p/DYCk-O9NJ_F/")],
  },
  {
    id: "instituto-soaper",
    name: "Instituto Soaper",
    label: "Event Coverage | Storymaker",
    filters: ["Events & Experiences", "Social Media"],
    layout: "wide",
    description: [
      "For over three years, I've worked as a Storymaker for Instituto Soaper, producing audiovisual content across different events and experiences.",
      "My work includes real-time content capture, storytelling, event coverage and social media production, transforming live experiences into engaging digital stories.",
    ],
    media: [m("Event recap", "landscape"), m("Story 01"), m("Story 02"), m("Event photo 01"), m("Event photo 02")],
  },
];

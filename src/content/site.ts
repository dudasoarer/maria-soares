/**
 * All editable site content lives here.
 * - Portrait: set `portraitUrl` to an image URL.
 * - Videos: set `videoUrl` to a YouTube/Vimeo link or a direct .mp4 URL.
 * - Thumbnails: set `cover` to an image URL; empty shows an editorial placeholder.
 */
export const profile = {
  name: "Maria Soares",
  portraitUrl: "",
  email: "hello@mariasoares.com",
  instagram: "https://instagram.com/",
  tiktok: "https://tiktok.com/",
  linkedin: "https://linkedin.com/",
  showreelUrl: "",
};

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

const m = (title: string, ratio: Media["ratio"] = "portrait"): Media => ({ title, cover: "", videoUrl: "", ratio });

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
    media: [m("Ambassador film", "landscape"), m("Reel 01"), m("Reel 02"), m("Behind the scenes")],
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
    media: [m("Volunteer story film")],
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

// Content for the Projects section: edit the text here, not in the components.
//
// ── Adding a screenshot ────────────────────────────────────────
//   1. Save a landscape screenshot (16:9, at least 1280px wide) in
//      src/assets/projects/, e.g.  src/assets/projects/khelslot.png
//   2. Set that project's image to the file name:  image: "khelslot.png",
//
// While image is "", the card is text-only. Once set, a 16:9 image shows at the top.
// Astro resizes the screenshot and converts it to WebP when the site is built.
import { socials } from "./site";

export interface Project {
  title: string;
  status: string; // small badge next to the title; "" hides it
  description: string;
  highlights: string[];
  tech: string[];
  github: string; // "" hides the link
  live: string; // "" hides the link
  image: string; // file name in src/assets/projects/; "" = text-only card
  imageAlt: string;
}

// Shown in this order
export const projects: Project[] = [
  {
    title: "Nepal Law RAG",
    status: "In progress",
    description:
      "Ask questions about Nepal's Labour Act and get plain-English answers with section citations, or an honest refusal.",
    highlights: [
      "Small-to-big retrieval: search sub-sections, send whole sections to the LLM",
      "Hand-verified eval set with answerable and unanswerable questions",
    ],
    tech: ["Python", "Gemini API", "Sentence-Transformers", "PyMuPDF"],
    github: "https://github.com/Ayushjha49/nepal-law-rag",
    live: "",
    image: "nepal-law-rag.png",
    imageAlt: "Nepal Law RAG answering a question with section citations",
  },
  {
    title: "SentiView",
    status: "Transformer upgrade in progress",
    description:
      "Live sentiment dashboard for YouTube comments in English, Romanized Nepali/Hindi and code-mixed text.",
    highlights: [
      "Trained on 125k comments with a custom cleaner for code-mixed and Devanagari text",
      "BiLSTM + attention (83% val. accuracy) blended with a TF-IDF ensemble",
    ],
    tech: ["Python", "TensorFlow/Keras", "scikit-learn", "FastAPI", "Next.js"],
    github: "https://github.com/Ayushjha49/youtube-comment-sentiment-analysis",
    live: "",
    image: "sentiview.jpg",
    imageAlt: "SentiView sentiment dashboard for a YouTube video's comments",
  },
  {
    title: "KhelSlot",
    status: "",
    description: "A live futsal booking platform for Kathmandu with player, owner and admin roles.",
    highlights: [
      "No double bookings: PostgreSQL exclusion constraint + row locks",
      "Real-time slots with Socket.io, Khalti payments, 287 tests in CI",
    ],
    tech: ["React", "TypeScript", "Express", "PostgreSQL", "Socket.io"],
    github: "https://github.com/Ayushjha49/khelslot",
    live: "https://khelslot.vercel.app",
    image: "khelslot.jpg",
    imageAlt: "KhelSlot futsal booking page showing available time slots",
  },
];

// The "More on GitHub" link under the projects (reuses the GitHub link from site.ts)
export const moreProjectsUrl = socials.find((social) => social.icon === "github")?.href ?? "";

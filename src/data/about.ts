// Content for the About section: edit the text here, not in About.astro.

export const about = {
  // ── Profile photo ────────────────────────────────────────────
  // Leave this as "" to show the amber "AJ" placeholder tile.
  //
  // To add your real photo:
  //   1. Save a square photo (at least 800×800px) as  src/assets/profile.jpg
  //   2. Change the line below to:  photo: "profile.jpg",
  //
  // Astro resizes it and converts it to WebP when the site is built.
  // (.png, .jpeg and .webp work too: just use the matching file name.)
  photo: "",
  photoAlt: "Portrait of Ayush Jha",

  // Each string is one paragraph
  bio: [
    "I'm a fourth-year Computer Engineering student at Pulchowk Campus (IOE), Kathmandu. I'm most interested in NLP and generative AI. Right now I'm building a retrieval-augmented QA system over Nepal's Labour Act and upgrading SentiView, my multilingual YouTube comment classifier, to a transformer model.",
    "I also build full-stack web apps, so I can take a model from a notebook to something people can actually use. I'm looking for AI/ML internships where I can learn from people building real systems.",
  ],

  // The "Currently building" card under the bio
  currentlyBuilding: [
    {
      label: "Nepal Law RAG",
      text: "finishing retrieval and evaluation for a cited QA system over Nepal's Labour Act",
    },
    { label: "SentiView v2", text: "moving from a BiLSTM to a transformer model" },
    { label: "Learning", text: "GenAI and AI agents, planning my first agent project" },
  ],
};

// Skill groups, shown in this order (AI/ML first).
// To add a skill, add a string to a list. To add a group, add a new { title, skills } object.
export const skillGroups = [
  { title: "AI / ML", skills: ["Python", "TensorFlow", "Keras", "scikit-learn", "NLP"] },
  {
    title: "LLMs & RAG",
    skills: ["Gemini API", "Sentence-Transformers", "Embeddings & Semantic Search", "RAG Evaluation"],
  },
  { title: "Web & APIs", skills: ["FastAPI", "React", "TypeScript", "Node.js", "Express", "Next.js"] },
  {
    title: "Data & Tools",
    skills: ["PostgreSQL", "MongoDB", "Docker", "Git", "GitHub Actions", "Jupyter / Colab"],
  },
];

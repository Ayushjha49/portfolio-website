// Content for the Education section: edit the text here, not in Experience.astro.

// ── Section name ─────────────────────────────────────────────
// Right now there's only education, so the section is called "Education".
// When you add an internship or job, rename it to "Experience":
//   1. Here: id: "experience", eyebrow: "Experience", title: "Experience & education"
//   2. In src/data/site.ts: change the navbar link to { label: "Experience", href: "/#experience" }
export const section = {
  id: "education", // must match the navbar link's "#..." in site.ts
  eyebrow: "Education",
  title: "Where I'm learning",
};

// One item on the timeline
export interface TimelineEntry {
  title: string; // degree or job title
  org: string; // school or company
  dates: string; // e.g. "2023 – 2027 (expected)" or "Jun 2026 – Aug 2026"
  points: string[]; // 1–3 short bullet points
}

// Timeline entries, newest first.
// To add an internship, copy the block below, put it at the TOP of the list and change the text.
export const entries: TimelineEntry[] = [
  {
    title: "B.E. in Computer Engineering",
    org: "Institute of Engineering, Pulchowk Campus, Kathmandu",
    dates: "2023 – 2027 (expected)",
    points: ["Relevant coursework: Machine Learning, Data Structures & Algorithms, Database Systems, OOP"],
  },
];

// The short line on the resume card
export const resumeNote = "A one-page PDF focused on my AI/ML work.";

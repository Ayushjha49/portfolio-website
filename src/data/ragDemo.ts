// The example chat shown in the hero card (large screens only).
//
// ⚠️ PLACEHOLDER: the question, answer and citation below are sample text.
// Replace them with a real question and answer from the Nepal Law RAG project.

export const ragDemo = {
  title: "nepal-law-rag", // shown in the window's title bar

  // PLACEHOLDER: replace with a real user question
  question: "How much home leave does a worker get under Nepal's Labour Act?",

  // PLACEHOLDER: replace with the real answer your system gave (keep it short, 1–2 sentences)
  answer:
    "A worker earns one day of paid home leave for every 20 days worked, and unused leave can be carried forward.",

  // PLACEHOLDER: replace with the real citation(s) from that answer
  citations: ["§ Section 40"],

  // Muted line at the bottom of the card
  footer: "Nepal Law RAG · in progress",

  // Optional result shown after the footer, e.g. "retrieval recall@10: 95.8%".
  // Leave it empty ("") to hide it. Add it once the evaluation is final.
  stat: "",
};

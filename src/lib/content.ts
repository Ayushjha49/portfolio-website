// Small helpers so components don't repeat the same lookups.
import { getCollection, getEntry } from "astro:content";

// The one settings file: src/content/settings/site.yaml
export async function getSettings() {
  const entry = await getEntry("settings", "site");
  if (!entry) {
    throw new Error("Missing src/content/settings/site.yaml (the site settings file).");
  }
  return entry.data;
}

// Projects with featured: true, smallest "order" first
export async function getProjects() {
  const projects = await getCollection("projects", (project) => project.data.featured);
  return projects.sort((a, b) => a.data.order - b.data.order);
}

// Education entries, smallest "order" first
export async function getEducation() {
  const entries = await getCollection("education");
  return entries.sort((a, b) => a.data.order - b.data.order);
}

// The GitHub link from the socials (used for "More on GitHub")
export function githubUrl(socials: { icon: string; href: string }[]) {
  return socials.find((social) => social.icon === "github")?.href ?? "";
}

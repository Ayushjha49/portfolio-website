// Content collections: the "shape" of every content file in src/content/.
// When the site builds, each file is checked against its schema below,
// so a missing field or a typo shows a clear error instead of a broken page.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// A link that can be left empty ("" hides it on the page)
const optionalUrl = z.union([z.url(), z.literal("")]).default("");

// One Markdown file per project: src/content/projects/<slug>.md
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  // image() checks the screenshot exists and lets Astro resize it
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      status: z.string().default(""), // small badge next to the title; "" hides it
      description: z.string(),
      highlights: z.array(z.string()).default([]),
      tech: z.array(z.string()).default([]),
      github: optionalUrl,
      live: optionalUrl,
      image: image().optional(), // path relative to the .md file; leave out for a text-only card
      imageAlt: z.string().default(""),
      imageFit: z.enum(["cover", "contain"]).default("cover"), // cover = fill the space (may trim the bottom), contain = show the whole picture
      imageBg: z.string().optional(), // with contain: the color of any empty space around the picture
      order: z.number(), // smaller numbers come first
      featured: z.boolean().default(true), // false hides the project
      teaser: z.boolean().default(false), // true = a "coming soon" card: gradient art and text, no links
    }),
});

// One YAML file per education entry: src/content/education/<slug>.yaml
const education = defineCollection({
  loader: glob({ pattern: "**/*.yaml", base: "./src/content/education" }),
  schema: z.object({
    title: z.string(), // degree or job title
    org: z.string(), // school or company
    dates: z.string(), // e.g. "2023 – 2027 (expected)"
    points: z.array(z.string()).default([]),
    order: z.number(), // smaller numbers come first (newest first)
    current: z.boolean().default(false), // true = still going on: its timeline dot pulses
  }),
});

// One orbit layout: ring sizes (% of the orbit box) and where each skill sits
const orbitLayout = z.object({
  rings: z.array(z.number().min(0).max(100)).min(1),
  pills: z.array(
    z.object({
      skill: z.string(),
      ring: z.number().int().min(1), // 1 = the first size in "rings", 2 = the second, ...
      angle: z.number(), // degrees: 0 = right, 90 = bottom, -90 = top
    }),
  ),
});

// Site-wide settings: a single file, src/content/settings/site.yaml
const settings = defineCollection({
  loader: glob({ pattern: "site.yaml", base: "./src/content/settings" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      status: z.string(), // the small badge in the hero
      phrases: z.array(z.string()).min(1), // the rotating "I build ___" words
      tagline: z.string(),
      bio: z.array(z.string()), // one string per paragraph
      photo: image().optional(), // leave out to show the "AJ" placeholder
      photoAlt: z.string(),
      email: z.email(),
      resume: z.string(), // file in public/, e.g. /resume.pdf
      socials: z.array(
        z.object({
          label: z.string(),
          href: z.string(),
          icon: z.enum(["github", "linkedin", "mail"]),
        }),
      ),
      currentlyBuilding: z.array(z.object({ label: z.string(), text: z.string() })),
      skillGroups: z.array(z.object({ title: z.string(), skills: z.array(z.string()) })),
      // The two scrolling rows of skills under the hero
      marquee: z.object({
        top: z.array(z.string()).min(1),
        bottom: z.array(z.string()).min(1),
      }),
      // The "in orbit" tile: one layout for wide tiles, a smaller one for phones
      orbit: z.object({
        wide: orbitLayout,
        narrow: orbitLayout,
      }),
      // The self-typing code tile in About
      code: z.object({
        file: z.string(), // shown as the tile's label, e.g. rag.py
        source: z.string(), // keep lines to 30 characters or fewer, so phones never scroll sideways
      }),
      counters: z.array(
        z.object({
          label: z.string(),
          value: z.number(),
          suffix: z.string().default(""),
          note: z.string(), // where the number comes from
        }),
      ),
      seo: z.object({
        title: z.string(),
        description: z.string(),
        ogImage: z.string(),
        school: z.string(),
      }),
      education: z.object({
        id: z.string(),
        eyebrow: z.string(),
        title: z.string(),
        titleAccent: z.string().optional(), // a word in the title shown in amber
        resumeNote: z.string(),
      }),
      contact: z.object({
        id: z.string(),
        eyebrow: z.string(),
        title: z.string(),
        titleAccent: z.string().optional(), // a word in the title shown in amber
        intro: z.string(),
        emailSubject: z.string(),
        success: z.string(),
        error: z.string(),
      }),
      footer: z.object({
        note: z.string(), // the small line under the copyright
      }),
    }),
});

export const collections = { projects, education, settings };

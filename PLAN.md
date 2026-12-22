# Portfolio Website: Plan

## 1. About me & goals
- **Who:** Computer Engineering student (Pulchowk Campus, graduating 2027). I know some JavaScript.
- **Focus:** AI/ML (NLP, RAG, GenAI). Projects can still mention the web tech they use.
- **Audience:** Recruiters and hiring managers for AI/ML internships.
- **Goal:** A modern, premium, polished portfolio that makes a strong first impression and is easy for me to update.

**Notes for later stages:**
- **Stage 5 (About + Skills):** list the AI/ML and LLM/RAG skills first. Add a small "Currently building" section.
- **Stage 6 (Projects):** three projects in this order: Nepal Law RAG, SentiView, KhelSlot.
- **Stage 7 (Resume):** the AI-focused resume is the default download.

## 2. Site sections
1. **Hero:** name, role, short tagline, call-to-action buttons (e.g. "View projects", "Contact me").
2. **About + Skills:** short bio, photo, skill list grouped by category.
3. **Projects:** cards with a screenshot, description, tech tags, GitHub and live links.
4. **Education + Resume:** timeline of education (and jobs/internships later, when it's renamed back to "Experience"), plus a downloadable resume PDF.
5. **Contact:** a working contact form, plus email and social links.
6. **Blog (optional, later):** not built now, but the site is structured so it's easy to add.

## 3. Design direction
Modern, premium and full of motion, with the motion kept calm. The look comes from the motion redesign (Stage 14), not a generic template.
- **Light theme by default** (warm off-white `#faf9f6`), with a dark theme on the toggle (`#09090b`). A theme saved with the toggle wins. The switch uncovers the new theme with a growing circle.
- **One accent color, amber:** `#b45309` in light mode, `#fbbf24` in dark mode, with `#f59e0b` / `#f97316` as a second gradient color. All colors are CSS variables in `src/styles/global.css`.
- **Big, confident headings:** the hero name rises letter by letter, and each section has a large title with one amber word ("Selected **work**", "Where I'm **learning**", "Let's **talk**."). Fonts: Space Grotesk (headings), Inter (body), and the system mono font for small labels and code.
- **Floating pill navbar** with a spinning amber "AJ" logo and links that roll on hover. On phones it becomes a menu button.
- **Hero:** a rotating "I build ___" line, magnetic liquid-fill buttons, and a dot globe drawn on a canvas.
- **Tech marquee:** two rows of the AI/ML stack sliding in opposite directions.
- **About as a bento grid:** rounded tiles (24px) with my bio, the toolkit in orbit, a live Kathmandu clock, real counters, a typing code tile, and "Currently building".
- **Projects:** on wide screens the section pins and the cards slide sideways as you scroll. Cards (28px radius) have a screenshot, neutral tech chips, a gentle tilt towards the mouse, and a whole-card link to GitHub.
- **Glowing borders:** an amber arc travels around a few key cards (About, resume, contact form). It's used sparingly.
- **Cursor bubble:** on desktop with a mouse, an amber bubble with a word ("View", "Copy", "Send") follows the pointer over interactive elements, flipping to stay on screen.
- **Background depth:** a soft amber glow and a faint grid, only at the top of the page.
- **Tags and chips are neutral** (grey), so the amber stays special.
- **Motion is always optional:** with reduced motion turned on, nothing moves, and everything shows in its final state. Canvases and animations pause when off-screen or when the tab is hidden.
- **Lighter on phones:** no tilt, magnetic buttons or cursor bubble, fewer globe points, a vertical project stack, and tap targets of at least 44px.
- **Fast and accessible:** Lighthouse 100 on mobile and desktop (medians), no layout shift, good contrast in both themes, everything works with the keyboard, and screen readers get real text for everything that moves.

## 4. Tech stack
| Tool | Why |
|------|-----|
| **Astro** | Builds fast static sites that ship almost no JavaScript, and has built-in Markdown support for a future blog. |
| **Tailwind CSS** | Utility classes keep spacing and colors consistent without writing lots of custom CSS. |
| **CSS variables (design tokens)** | All theme colors live in one place, which makes dark/light switching simple. |
| **Fontsource** (Space Grotesk + Inter) | Self-hosted fonts, so the site doesn't depend on Google Fonts and stays fast. |
| **Plain JS + IntersectionObserver** | Scroll animations and the theme toggle without a heavy animation library. |
| **Web3Forms** (or Formspree) | A working contact form without building a backend server. |
| **Astro content collections (`src/content/`)** | Projects, education and site settings are edited in content files (checked by zod schemas), not inside the HTML. *(Moved from `src/data/*.ts` in Stage 14a.)* |
| **Git + GitHub** | Saves version history and backs up the code online. |
| **Vercel** | Free hosting that redeploys the site on every push to GitHub. |

## 5. Stages
Each stage has one focused goal. A stage starts only when I say **"go stage N"**, after its short plan (section 7) is approved.

| # | Stage | Goal |
|---|-------|------|
| 0 | Planning docs | Goals, stack, stages and content checklist (done) |
| 1 | Project setup | Create the Astro project, start git, run the dev server |
| 2 | Design foundations | Tailwind, fonts, color tokens (dark/light), base layout, favicon, plus a **temporary style preview page** (colors, fonts, buttons, sample card) that I approve before any real sections get built |
| 3 | Navbar + footer | Sticky blurred navbar, footer, light/dark toggle, smooth scroll |
| 4 | Hero | Name, role, tagline, CTA buttons, big headings |
| 5 | About + Skills | Bio, photo, grouped skills (from a data file) |
| 6 | Projects | Project data file and cards with screenshot, tags and links (no hover lift) |
| 7 | Education + Resume | Timeline (education now, experience later) and a resume PDF download |
| 8 | Contact | Working contact form, email and social links |
| 9 | Motion & polish | Scroll-reveal animations, hover and focus states |
| 10 | Quality pass | Responsive check, accessibility, performance (Lighthouse) |
| 11 | SEO & sharing | Page title/description, Open Graph image, sitemap |
| 12 | Deploy | Push to GitHub, deploy on Vercel |
| 13 | Blog *(optional)* | Markdown blog using Astro content collections |
| 14 | Motion redesign | Full redesign from `design/motion-concept.html`, built in sub-stages 14a–14j, each planned and approved separately |
| 15 | Admin panel *(skipped for now)* | Skipped for now — content is edited in `src/content/` files |

## 6. Content checklist
Gather these in advance. Placeholders are used until the real content is ready.

| ✔ | Item | Details | Needed by |
|---|------|---------|-----------|
| ☑ | Accent color preference | Amber (chosen in Stage 2) | Stage 2 |
| ☑ | Social links | GitHub, LinkedIn, plus any others (X, LeetCode, etc.) | Stage 3 (navbar/footer), reused in Stage 8 |
| ☑ | Name, role & tagline | e.g. "Ayush Jha · AI/ML Engineer". Tagline: one short line on what you do or care about | Stage 4 |
| ☑ | Bio | 2–4 short sentences: who you are, what you're studying, what you're looking for | Stage 5 |
| ☐ | Profile photo | Square, well-lit, at least 800×800px, JPG or PNG | Stage 5 |
| ☑ | Skills | Grouped list, e.g. Languages / Frameworks / Tools | Stage 5 |
| ☑ | Projects (3–6) | For each: title, 1–2 sentence description, tech used, GitHub link, live link (if any) | Stage 6 |
| ☑ | Project screenshots | One per project, landscape (16:9 works well), at least 1280px wide | Stage 6 |
| ☑ | Experience & education | Education done. Experience (internships etc.) added later | Stage 7 |
| ☑ | Resume PDF | The AI-focused resume, saved as `public/resume.pdf` | Stage 7 |
| ☑ | Contact email | Messages go to the email the Web3Forms key was created with | Stage 8 |
| ☑ | Web3Forms access key | Saved in `.env` as `PUBLIC_WEB3FORMS_KEY` (also add it in Vercel in Stage 12) | Stage 8 |
| ☐ | Domain name (optional) | A custom domain, otherwise the free `*.vercel.app` address | Stage 12 |

## 7. Stage plans
_A short plan for each stage is added here before that stage is built._

### Stage 1: Project setup
**Goal:** an empty Astro site that runs locally at `http://localhost:4321`.
1. Create the official Astro **minimal** starter in a temporary folder (the Astro installer won't run in a folder that already has files), then copy its files in: `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/pages/index.astro`, `public/favicon.svg`, `.vscode/`.
2. Keep our own `.gitignore` and add `.astro/` to it (Astro's generated files).
3. Rename the project in `package.json` to `portfolio-website`.
4. Make `index.astro` a plain placeholder page (no styling yet, which comes in Stage 2).
5. Run `npm install` and `npm run build` to check that everything works.
6. Log the stage in LEARNING.md and save progress with git.

### Stage 2: Design foundations
**Goal:** the shared look of the site, plus a temporary preview page to approve before real sections are built.
1. Add Tailwind CSS (`npx astro add tailwind`) and the fonts Space Grotesk (headings) and Inter (body text) from Fontsource.
2. Put the theme colors in `src/styles/global.css` as CSS variables (design tokens): dark by default, plus light. The accent is violet and is set in one place. *(Note: after the preview, amber was chosen as the accent and light became the default theme, see section 3.)*
3. Create `src/layouts/BaseLayout.astro`, the shared page wrapper (head tags, fonts, favicon, theme).
4. Make a custom "AJ" favicon and remove the Astro one.
5. Make the home page use the layout.
6. Build a temporary `/style-preview` page: theme switch, **accent switcher** (violet, electric blue, emerald, amber; only changes this page), color swatches, fonts, buttons, tags and a sample project card. It gets deleted in Stage 10.
7. Check the build, log the stage in LEARNING.md and save progress with git.

### Stage 3: Navbar + footer
**Goal:** a navbar and footer on every page, a light/dark toggle that remembers the choice, and smooth scrolling to each section.
1. Create `src/data/site.ts` with the name, email, resume link, nav links and social links (GitHub, LinkedIn, Email).
2. Create `src/components/ThemeToggle.astro`: a sun/moon button that switches the theme and saves it to `localStorage`.
3. Create `src/components/Navbar.astro`: sticky, and fully transparent at the top of the page. After a little scrolling, a blurred background and a bottom border fade in. It has the "AJ" logo, the section links, the theme toggle and a small outlined **Resume** button (`/resume.pdf`, added in Stage 7), plus a menu button with a dropdown on phones.
4. Create `src/components/Footer.astro`: copyright, social icon links and "Back to top".
5. Add the navbar, the footer and a "Skip to content" link to `BaseLayout.astro`, so every page gets them.
6. Add `scroll-padding-top` in `global.css`, so section headings aren't hidden under the navbar after a jump.
7. Add temporary placeholder sections (About, Projects, Experience, Contact) to the home page, so the links have somewhere to scroll to.
8. Remove the preview page's own toolbar, because the real toggle replaces it.
9. Check the build, log the stage in LEARNING.md and save progress with git.

### Stage 4: Hero
**Goal:** the first screen visitors see: a status badge, my name, role, tagline and two call-to-action buttons.
- **Content:** role "AI/ML Engineer"; tagline "Computer Engineering student at Pulchowk Campus building NLP and RAG systems — and the web apps that put them in people's hands."; badge "Open to AI/ML internships · Graduating 2027"; buttons "View projects" and "Contact me".
1. Add `role`, `tagline` and `status` to `src/data/site.ts`, so all hero text is edited in one place.
2. Create `src/components/Hero.astro`. It fills the screen below the navbar and is left-aligned (`max-w-5xl`) to line up with the other sections.
   - A pill badge with a pulsing amber dot. The pulse stops for visitors who turn on reduced motion.
   - A big, confident name heading, then the role in amber and the tagline in muted text.
   - "View projects" (filled amber) → `#projects` and "Contact me" (outlined) → `#contact`, each with a small arrow that slides on hover. They stack full-width on phones.
   - Small GitHub and LinkedIn icon links on the same row as the buttons (below them on phones). They're muted, turn amber on hover and have aria-labels. The icons move into a shared `SocialIcon.astro`, which the footer also uses.
   - Uses only the existing tokens. No new JS.
   - **Large screens only (`lg` and up):** a terminal-style chat card on the right with an example from Nepal Law RAG: a question, a short answer, an amber citation tag and a muted "Nepal Law RAG · in progress" footer (an optional result stat can be added later). It uses the existing card styles and a monospace font. The text lives in `src/data/ragDemo.ts` (placeholder until replaced with a real example).
3. Swap the temporary hero block in `index.astro` for `<Hero />`, and keep the placeholder sections for Stages 5–8.
4. Check the build, log the stage in LEARNING.md and save progress with git.

### Stage 5: About + Skills
**Goal:** the real About section: bio, photo, a "Currently building" card and skills grouped by category, all edited in one data file.
- **Content:** my bio (2 paragraphs), 4 skill groups in this order: AI / ML, LLMs & RAG, Web & APIs, Data & Tools. "Currently building": Nepal Law RAG, SentiView v2, Learning (GenAI and AI agents). The photo is a placeholder for now.
1. Create `src/data/about.ts` with the bio, photo file name, "Currently building" items and skill groups.
   - The photo goes in `src/assets/` and is shown with Astro's `<Image>`, which resizes it and converts it to WebP when the site is built. While `photo` is `""`, an amber "AJ" tile shows instead. A comment in the file explains how to add the real photo (save it as `src/assets/profile.jpg`, then set `photo: "profile.jpg"`).
2. Create `src/components/SectionHeading.astro`: a small amber label above a big heading, reused in Stages 6–8.
3. Create `src/components/About.astro` (`id="about"`, `max-w-5xl` like the hero):
   - Photo on the left and bio on the right on wider screens, stacked on phones.
   - A "Currently building" card under the bio with a static amber dot (no pulse, so the hero badge stays the only animated element).
   - A "Skills" grid of 4 cards (2 columns from `sm`) with amber-tinted tags. There's no hover effect, because they aren't links.
   - Uses only the existing tokens. No new JS or packages.
4. Add `<About />` after `<Hero />` in `index.astro` and remove the About placeholder.
5. Check the build, log the stage in LEARNING.md and save progress with git.

### Stage 6: Projects
**Goal:** the real Projects section: three equal project cards, edited in one data file, in the order Nepal Law RAG, SentiView, KhelSlot.
- **Content:** my own text for each project (description, highlights, tech, GitHub link, live link). Status badges: Nepal Law RAG "In progress", SentiView "Transformer upgrade in progress". No screenshots yet.
1. Create `src/data/projects.ts` with the three projects in display order. Each has a title, status (`""` hides the badge), description, highlights, tech, GitHub and live links (`""` hides a link), and an image file name.
   - While `image` is `""`, the card is text-only (no placeholder tile). Once a screenshot is added to `src/assets/projects/` and named there, a 16:9 image appears at the top of that card, shown with Astro's `<Image>`. A comment in the file explains how.
2. Create `src/components/ProjectCard.astro`: one card, given a project as a prop.
   - The existing card styles (surface, border, soft shadow). Title, optional status pill (static amber dot), description, highlights as a short bullet list and neutral tech tags (same as the skill tags).
   - "GitHub →" and "Live site →" links in amber that open in a new tab. Each shows only if its URL is set. The links are pinned to the bottom of the card, so they line up across the row.
   - **The card itself isn't a link, so it doesn't lift or glow.** Hovering it only changes the border color slightly. Hover effects stay on the links. Nothing moves, so reduced motion needs no extra handling.
3. Create `src/components/Projects.astro` (`id="projects"`, `max-w-5xl`): a section heading, then all three cards as equals, **3 in a row from `lg`** and one column below that (no 2-column step, so no card is left alone on a row). All cards in the row are the same height. A "More on GitHub →" link goes at the end.
4. Add `<Projects />` after `<About />` in `index.astro` and remove the Projects placeholder.
5. Check the build, log the stage in LEARNING.md and save progress with git.

### Stage 7: Education + Resume
**Goal:** an Education timeline and a resume download. I only have education for now, so the section is called "Education". It's built so internships can be added later and the section renamed back to "Experience" easily.
- **Content:** B.E. in Computer Engineering · Institute of Engineering, Pulchowk Campus, Kathmandu · 2023 – 2027 (expected) · "Relevant coursework: Machine Learning, Data Structures & Algorithms, Database Systems, OOP". One resume: the AI-focused one.
1. Rename `public/resume_AI.pdf` to `public/resume.pdf`, so the navbar's existing Resume button works.
2. Create `src/data/experience.ts`: the section's id, label and title, the timeline entries (newest first) and a short line for the resume card. Comments explain how to add an internship and how to rename the section to "Experience".
3. Change the navbar link to "Education" (`/#education`) in `src/data/site.ts`.
4. Create `src/components/Experience.astro` (`max-w-5xl`, uses `SectionHeading`):
   - A timeline: a thin vertical line with a still amber dot for each entry. Each entry shows the title, the organization, the dates (on the right from `sm`, below on phones) and bullet points.
   - A resume card below it: a short line, a filled amber "Download resume" button (saves as `Ayush-Jha-Resume.pdf`) and a small "Open in new tab" link. They stack full-width on phones.
   - Uses only the existing tokens. No new JS or packages.
5. Add `<Experience />` after `<Projects />` in `index.astro` and remove the Experience placeholder.
6. Check the build, log the stage in LEARNING.md and save progress with git.

### Stage 8: Contact
**Goal:** the real Contact section: a working contact form (Web3Forms, no backend) plus my email and social links.
- **Content:** eyebrow "Contact", title "Get in touch", a short intro line about internships and collaboration. The form sends messages to the email my Web3Forms key was created with.
1. Put the Web3Forms access key in `.env` as `PUBLIC_WEB3FORMS_KEY` (`.env` is git-ignored). Commit a `.env.example` showing the name, and add `src/env.d.ts` so VS Code knows the variable.
2. Create `src/data/contact.ts`: the section's id, label and title, the intro line, and the success and error messages. Email and social links are reused from `site.ts`.
3. Create `src/components/Contact.astro` (`max-w-5xl`, uses `SectionHeading`):
   - The form card on the left: Name, Email and Message fields with visible labels, a filled amber "Send message →" button and a status line that screen readers announce. Hidden fields: the access key, an email subject, and a "botcheck" spam trap.
   - On the right: the intro line, my email and GitHub / LinkedIn links (`SocialIcon`). It stacks on phones.
   - If the key is missing, submitting shows a clear error with my email as a fallback, and the build prints a warning.
4. A small plain-JS script sends the form with `fetch` and shows "Sending…", then a success or error message. Without JS, the form still posts straight to Web3Forms.
5. Add `<Contact />` after `<Experience />` in `index.astro` and remove the last placeholder.
6. Check the build, log the stage in LEARNING.md and save progress with git. **Stage 12 to-do:** add `PUBLIC_WEB3FORMS_KEY` in Vercel's Environment Variables.

### Stage 9: Motion & polish
**Goal:** small, calm motion that makes the page feel finished: sections fade in as you scroll, the hero eases in on load, and hover and focus states match everywhere. Nothing flashy, and all of it turns off for visitors who choose reduced motion.
1. **Scroll reveal (CSS + a tiny script):**
   - Add a `.reveal` class to `global.css`. Elements with it start lower (about 40px) and invisible, then fade and slide up into place when they get the `is-visible` class.
   - Create `src/scripts/reveal.ts`, loaded once in `BaseLayout.astro`. It uses `IntersectionObserver` to add `is-visible` when an element scrolls into view. Each element animates only once.
   - Elements are hidden only when JavaScript is running (the existing inline script in `<head>` adds a `js` class to `<html>`), so the page is never blank without JS.
   - **Reduced motion:** `.reveal` elements show straight away, with no slide or fade.
   - A `--reveal-delay` value lets cards in a row appear one after another (about 120ms apart). The fade and slide take about 700ms with a soft ease-out.
2. **Where it's used:** each section heading, the About photo and bio, the skill cards (staggered), the project cards (staggered), the timeline and resume card, and the contact form and side links. The navbar and footer don't animate.
3. **Hero on load:** the badge, name, role, tagline and buttons fade up one after another when the page first opens (CSS only, under 1 second in total). Reduced motion turns it off.
4. **Hover polish (consistent, small):**
   - Filled amber buttons: a soft amber shadow on hover and a slight press-in on click (`active:scale-[0.98]`).
   - Project card links "GitHub →" / "Live site →": the arrow slides right on hover, like the hero buttons.
   - Project cards stay as they are (no lift), because the card itself isn't a link (decided in Stage 6).
5. **Phone menu:** also close it when the user taps or clicks anywhere outside the menu panel.
6. **Background depth:** attach the amber glow and faint grid to the top of the page (not the screen), so they scroll away with the hero.
7. **PLAN.md:** update section 3 to match the final design decisions, and tick "Accent color preference" and "Project screenshots" in the checklist.
8. **Focus polish:**
   - Fix: remove `border-radius: 4px` from the global `:focus-visible` rule. Right now it makes round buttons (theme toggle, social icons) turn square when they're focused. Without it, the ring follows each element's own shape.
   - Check with `Tab` that every link, button and form field shows the amber ring in both themes.
9. No new packages. One new token, `--button-glow` (the soft amber shadow under filled buttons), set in `global.css` next to the others.
10. Check the build, log the stage in LEARNING.md and save progress with git.

### Stage 10: Quality pass
**Goal:** check that the site works well on every screen size, for keyboard and screen-reader users, and loads fast, then fix what the checks find. No new features and no new design.
1. **Clean up:** delete the temporary `src/pages/style-preview.astro` page (planned since Stage 2).
2. **Lighthouse, before:** build the site, run `npm run preview` and run Lighthouse on the home page (mobile and desktop) with the Chrome already on this Mac (`npx lighthouse`, which isn't added to `package.json`). Note the four scores (Performance, Accessibility, Best Practices, SEO).
3. **Responsive check:** take screenshots at 320, 375, 768, 1024 and 1440px wide in both themes. Look for sideways scrolling, squashed or overflowing text (e.g. the long email address in Contact on small phones) and tap targets that are too small. Fix what turns up with Tailwind classes only.
4. **Accessibility:**
   - Check the contrast of every text color in both themes (WCAG AA: 4.5:1 for normal text). The faint form placeholder text (`text-muted/60`) is the likely one to fail and gets darkened if it does.
   - Links that open in a new tab (hero and footer icons, Contact links, Resume buttons) get a hidden "(opens in a new tab)" note for screen readers, like the project card links already have.
   - Check the heading order (h1 → h2 → h3 → h4), the labels on every icon button and field, and a full `Tab` run through the page, including the phone menu.
5. **Performance:**
   - Project screenshots: let Astro make a few sizes (`widths` + `sizes`), so phones and the 3-column layout download smaller images than the full 1280px one.
   - Fix anything else Lighthouse flags (e.g. preload the main font files if it reports render-blocking fonts). Nothing gets added that the scores don't call for.
6. **Lighthouse, after:** run it again and aim for **95+ in every category** on mobile. Both sets of scores go in LEARNING.md. (SEO details such as the page description, Open Graph image and sitemap stay in Stage 11.)
7. No new packages. Check the build, log the stage in LEARNING.md and save progress with git.

### Stage 11: SEO & sharing
**Goal:** make the site easy for Google to understand, and make a link to it look good when shared on LinkedIn, WhatsApp, Slack or X: a clear title, a short description and a preview image. No visual changes to the page itself.
1. **Site address in one place:** set `site` in `astro.config.mjs`. Sitemaps and share images need full addresses (with `https://...`), not just `/`. Until Stage 12 it's a placeholder, `https://ayushjha.vercel.app`. In Stage 12 it gets changed to the real Vercel address (or a custom domain). That's the only line to edit.
2. **Better title and description:**
   - Title: `Ayush Jha · AI/ML Engineer` (instead of `Ayush Jha · Portfolio`), so the role shows in Google results and browser tabs.
   - Description (about 150 characters, AI-focused), for example: "Ayush Jha, Computer Engineering student at Pulchowk Campus building NLP and RAG systems. Open to AI/ML internships." It's stored in `src/data/site.ts` with the other site text, so it's easy to edit.
3. **Share preview tags** in `BaseLayout.astro`:
   - Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `og:site_name`). LinkedIn, WhatsApp, Slack and Facebook use these.
   - Twitter/X card tags (`twitter:card = summary_large_image`).
   - A canonical link (`<link rel="canonical">`), which tells Google the one true address of the page.
   - `theme-color` (the warm off-white `#faf9f6`), which tints the browser bar on phones.
4. **Share image (`public/og-image.png`, 1200×630):** a simple card in the site's style: warm off-white background, the soft amber glow and faint grid, the AJ monogram, "Ayush Jha" in Space Grotesk, "AI/ML Engineer" and a short line (NLP · RAG · Full-stack). It's made once from a small HTML page and screenshotted with the Chrome already on this Mac. It's a plain PNG in the repo, so nothing extra runs when the site builds.
5. **Apple touch icon (`public/apple-touch-icon.png`, 180×180):** iPhones ignore SVG favicons when someone saves the site to their home screen, so this is the same AJ monogram as a PNG. Made the same way as the share image.
6. **Sitemap:** add the official `@astrojs/sitemap` integration (**the one new package**). It writes `sitemap-index.xml` automatically on every build, so future blog posts (Stage 13) get added without any extra work. A hand-written sitemap would need updating by hand.
7. **robots.txt:** a tiny `src/pages/robots.txt.ts` that allows all crawlers and points them to the sitemap. It builds the sitemap address from `site`, so the address isn't written twice.
8. **Structured data (JSON-LD):** a small `Person` block (name, job title, GitHub and LinkedIn links, and the school as `affiliation`, not `alumniOf`, because I'm still studying there) in the page's `<head>`. It helps Google connect the site to my profiles. It's built from `src/data/site.ts`, so there's no new text to keep in sync.
9. **Check it:** build, then check that `dist/` has `sitemap-index.xml`, `robots.txt` and the right tags in `index.html`. Run Lighthouse (SEO should stay at 100). Real link previews can only be tested once the site is online, so that check moves to Stage 12: LinkedIn Post Inspector and opengraph.xyz.
10. Log the stage in LEARNING.md and save progress with git. **Stage 12 to-do:** change `site` in `astro.config.mjs` to the real address.

### Stage 14: Motion redesign
**Goal:** a full redesign that matches the look, layout and motion of the reference `design/motion-concept.html`, rebuilt as proper Astro components with our Tailwind setup and design tokens. The reference is a static mock: the real site keeps all real content, SEO, accessibility and the working contact form. Positioning is **AI/ML only** (no "full-stack" wording anywhere; projects can still mention their web tech).

**Rules for every sub-stage:**
- Plan here first → wait for approval → build → `npm run build` → browser checks → log in LEARNING.md → git commands. The next sub-stage starts only when I say so.
- **Reduced motion:** everything respects `prefers-reduced-motion` (still versions, final numbers, no movement).
- **Phones get a lighter version:** no hover-only effects, no tilt or magnetic buttons, fewer canvas points.
- **Canvases pause** when off-screen (`IntersectionObserver`) and when the tab is hidden, and start only after the page has loaded.
- **No new packages** (the reference uses none). Asked first if one ever seems needed.
- `design/` is never committed (it's in my private exclude list).

**Theme decision (after 14d):** light is the default again. Dark stays available with the toggle, and a saved choice still wins. (14a made dark the default; that's been reversed.)

| Sub-stage | What it adds |
|-----------|--------------|
| 14a | **Foundation + editable content:** dark by default (reversed after 14d: light is the default), new tokens, content moved into Astro content collections, RAG demo card removed |
| 14b | **Navbar + theme switch:** floating pill navbar, spinning AJ logo, rolling links, circle-reveal theme toggle (View Transitions API) |
| 14c | **Hero:** letter-rise name, rotating "I build ___" slot, pinging status pill, magnetic liquid-fill buttons, canvas dot globe with orbit rings |
| 14d | **Tech marquee:** two rows of the AI/ML stack scrolling in opposite directions, pause on hover |
| 14e | **About bento grid:** photo + bio, skills in orbit, Kathmandu clock, real counters, self-typing code tile, Currently building, glowing borders |
| 14f | **Projects:** pinned sideways-scrolling rail on desktop, vertical stack on phones, screenshot or gradient art, tilt, whole-card link, optional teaser card |
| 14g | **Education + resume:** timeline and resume card restyled (same data, same download) |
| 14h | **Contact:** two columns, copy-email chip, glowing form card, floating labels, paper-plane send (same Web3Forms logic) |
| 14i | **Cursor bubble + footer:** amber word bubble on interactive elements (desktop only), restyled footer |
| 14j | **Speed, responsiveness, accessibility pass:** performance, motion safety, touch, 320–1440px, contrast, Lighthouse 90+ before/after, section 3 updated (the OG share image stays light: no dark version needed) |

#### 14a: Foundation + editable content
**Goal:** dark by default (reversed after 14d: light is the default), new tokens ready, and all content moved out of `src/data/*.ts` into Astro content collections, so text is edited in content files, not components. Apart from the default theme, the removed RAG card and the reworded bio line, the page looks exactly as it does today.
1. **Theme and tokens (`global.css`, `BaseLayout.astro`):**
   - `<html data-theme="dark">` is the default and `theme-color` becomes `#09090b`. A saved choice still wins; the toggle still works. *(Reversed after 14d: `data-theme="light"` and `#faf9f6` again.)*
   - Dark tokens move to the reference values: `--bg #09090b`, `--surface #131316`, `--border #26262b` (almost the same as now).
   - New tokens in both themes: `--on` (text on amber buttons: `#fff` light, `#111` dark), `--line` (RGB numbers for canvas colors: `180 83 9` light, `251 191 36` dark), `--accent-2` (second gradient color: `#f59e0b` light, `#f97316` dark). Tailwind names: `text-on`, `bg-accent-2`. Nothing uses them yet. Amber stays the accent.
2. **Content collections (`src/content.config.ts`, new)** with zod schemas (`astro/zod`, glob loader, `image()` helper):
   - **`projects`:** `src/content/projects/<slug>.md`, one per project: `title, status (default ""), description, highlights, tech, github, live, image (optional relative path), imageAlt, order, featured (default true)`. Sorted by `order`; only `featured` ones show. A wrong image path fails the build with a clear message. Adding/deleting a project = adding/deleting a file. (The `teaser` flag comes in 14f.)
   - **`settings`:** one file, `src/content/settings/site.yaml`: name, role, status, rotating phrases, tagline, bio, photo, email, socials, resume, Currently building, skill groups, counters, SEO values and the section texts from `contact.ts` / `experience.ts`.
   - **`education`:** `src/content/education/<slug>.yaml`, one per entry: `title, org, dates, points, order`.
   - Navigation links stay in code (`Navbar.astro`), because they must match section ids in the components.
3. **Helper `src/lib/content.ts` (new):** `getSettings()`, `getProjects()` (featured, sorted) and `getEducation()` (sorted).
4. **Content (real only):**
   - Projects, education, skills and Currently building copied as they are.
   - Phrases: RAG systems, NLP models, LLM-powered apps, ML pipelines, model APIs.
   - Counters: 287 automated tests ("KhelSlot, 95% coverage in CI"), 125k comments trained on ("SentiView"), 183 legal sections parsed ("Nepal Law RAG").
   - Bio paragraph 2 reworded without "full-stack": "I also build the APIs and web apps around my models, so I can take one from a notebook to something people can actually use…"
5. **Components read from the collections:** Hero, About, Projects, ProjectCard, Experience, Contact, Navbar, Footer, BaseLayout, index. Markup and look unchanged.
6. **Remove:** `RagDemoCard.astro`, `src/data/ragDemo.ts` (hero becomes one column until 14c), then all of `src/data/`.
7. **Check:** `npm run build` passes; the page matches today's (in the default theme); toggle, screenshots, contact form and resume download work; `dist/` still has the sitemap, robots.txt, og and JSON-LD tags. Log in LEARNING.md and give the git commands.
- No new packages (content collections and zod come with Astro).

#### 14b: Navbar + theme switch
**Goal:** the floating pill navbar from the reference and a theme switch that "paints" the new theme outwards in a circle from where you clicked. Nothing else on the page changes yet.
1. **Floating pill (`Navbar.astro`, rewritten):**
   - Fixed near the top (16px down) and centered. Rounded-full, with a thin border, a see-through surface background and a blur, so it floats over the page. It's always visible: the "fade in after scrolling" script goes away.
   - Order: **AJ logo** → **section links** (About, Projects, Education, Contact) → **Resume** (a small outlined pill, opens in a new tab) → **theme button**.
   - The hero no longer sits below a 4rem bar, so it gets `min-height: 100svh` (with `100vh` as a fallback for older browsers), so it doesn't jump on phones when the browser bar shows or hides, plus enough top padding to clear the pill. `scroll-padding-top` stays at 5rem, so jumps still land below the pill.
2. **AJ logo:** a round badge filled with a slowly spinning amber gradient (`conic-gradient` + an animated `@property --ang`, 6s per turn). It links to the top. The letters are hidden from screen readers, and the link is read as "Ayush Jha, back to top".
3. **Rolling links:** on hover or focus, the label slides up and an amber copy of it rolls in from below (the reference's text-shadow trick, so screen readers still hear the word once). A soft amber tint shows behind the hovered link.
4. **Theme switch (`ThemeToggle.astro`):** a round, bordered button that keeps the sun/moon icons.
   - Clicking saves the choice as now, then switches with the **View Transitions API**: the browser takes a picture of the old page and reveals the new theme in a growing circle (`clip-path: circle(...)`, about 0.8s) centered on the click point. Pressed with the keyboard, the circle starts from the button's center.
   - While the circle grows, a `theme-switching` class on `<html>` turns off all CSS color transitions, so nothing flickers inside the circle. It's removed when the transition finishes.
   - The button's `aria-label` updates after every switch ("Switch to light theme" / "Switch to dark theme").
   - **Instant fallback** when the browser doesn't support View Transitions or the visitor prefers reduced motion.
   - It also updates the `theme-color` meta tag (`#09090b` / `#faf9f6`), so the phone's browser bar follows the theme.
5. **Phones (below `md`):** the pill shows the logo, the theme button and a menu button. The menu opens as a rounded card under the pill, with the section links and Resume. It keeps today's behavior: it closes on a link tap, a tap outside or Escape (and focus returns to the button), with `aria-expanded` and labels as now.
6. **Kept:** the skip link (it lands on `#main`) and the amber focus rings on every link and button.
7. **Reduced motion:** the logo doesn't spin, the links change color without rolling, and the theme switches instantly.
8. **CSS:** the spin, roll and circle-reveal styles go in `global.css` (`@layer components`, reduced-motion safe), using the tokens only (`--accent-text`, `--accent-2`, `--on`).
- No new packages. Check: `npm run build`, then in the browser in both themes: hover the links, click the toggle in different places, Tab through the nav, the phone menu at 375px, and reduced motion in DevTools.

#### 14c: Hero
**Goal:** the reference's hero with real content: name letters rising in one by one, a rotating "I build ___" line, a status pill with a pinging dot, magnetic buttons with a liquid fill, and a rotating 3D dot globe with two orbit rings on the right. No drifting blob, no spinning circular badge.
1. **Layout (`Hero.astro`, rewritten):**
   - Two columns from `lg` (text `1.1fr`, globe `1fr`) in a 1200px container. Below that it's one column, with the globe under the text (at most about 340px on phones).
   - Order: status pill → name → "I build ___" → tagline (kept for recruiters) → buttons + GitHub/LinkedIn icons.
   - The visible "AI/ML Engineer" line goes (the role stays in the title, SEO and JSON-LD). The top glow and grid stay until 14j.
2. **Status pill:** `site.status` with a green dot that pings. The ping stops for reduced motion.
3. **Name:** split into lines and letters when the site builds, so this needs no JS. Each letter rises with a slight rotation out of a clipped line. Size `clamp(56px, 10vw, 132px)`, and a hovered letter turns amber. An `sr-only` span holds the full name and the letters are `aria-hidden`, so screen readers say "Ayush Jha".
4. **"I build ___" slot:**
   - The phrases come from `site.phrases`, and an `sr-only` sentence reads them all.
   - A small script moves the list up one line every 2.5s and loops (a copy of the first phrase at the end, then a snap back). It pauses off-screen and when the tab is hidden.
   - **No layout shift:** the slot is always as wide as the longest phrase, and the longest phrase fits on one line at 320px.
   - Reduced motion or no JS: the first phrase only.
5. **Buttons (`.btn-liquid` in `global.css`, reusable):** "See my work ↓" (amber, `--on` text) → `#projects`, and "Say hello" (outlined) → `#contact`.
   - Liquid fill on hover: a `--text` layer rises and the label turns `--bg`.
   - Magnetic pull via `src/scripts/magnetic.ts` (`data-magnetic`), only for a mouse or trackpad and without reduced motion.
   - `data-cursor` words are added, ready for 14i.
6. **Dot globe (`HeroGlobe.astro` + `src/scripts/globe.ts`):** about 900 points on a sphere (500 on touch screens), turning slowly, with the back points smaller and fainter. Two tilted orbit rings with 3 satellites each, and a gentle mouse tilt (fine pointers).
   - Colors come from `--line` and redraw on theme change (`MutationObserver`).
   - It starts after `load` when the browser is idle, pauses off-screen and when the tab is hidden, caps DPR at 2, runs at about 30fps on phones and fades in.
   - Reduced motion: one still frame.
7. **Fast entrance:** the whole hero (name, slot, tagline, buttons) is fully visible within about 1.2s, so LCP isn't hurt. The globe fades in on its own. All of it is off for reduced motion.
8. **CSS in `global.css`,** with movement only inside `prefers-reduced-motion: no-preference`. Colors come from tokens, except the green status dot.
- No new packages. Check: build; both themes at 320 / 375 / 768 / 1440px; the globe recolors on theme switch; reduced motion; screen reader names; the globe pauses when scrolled away; **mobile Lighthouse Performance score reported**.

#### 14d: Tech marquee
**Goal:** a full-width band right under the hero with two rows of my AI/ML stack, sliding in opposite directions, with an amber ✦ between items. It pauses on hover.
1. **Content (`site.yaml` + schema):** a new `marquee` field with `top` and `bottom` lists. **Real skills only:**
   - top: Python, TensorFlow, Keras, scikit-learn, NLP, BiLSTM + Attention, TF-IDF, Pandas, NumPy, Jupyter / Colab
   - bottom: RAG, Gemini API, Sentence-Transformers, Embeddings, Semantic Search, RAG Evaluation, PyMuPDF, FastAPI
   - PyTorch, Transformers, XGBoost and AI Agents are left out for now.
2. **New `TechMarquee.astro`**, between the hero and About:
   - A full-width band (`border-y`, `bg-surface`).
   - Each row holds two identical halves and slides by exactly half its width, so the loop is seamless. The spacing is padding on each item, so both halves are equally wide.
   - Top: about 30s per round, sliding left. Bottom: about 36s, sliding right.
   - Space Grotesk 600 at `clamp(20px, 2.6vw, 30px)`, muted, with an amber ✦. Hovering the band pauses both rows.
   - **No gap on wide screens:** the items are repeated inside each half (worked out when the site builds) until a half is always wider than a 2560px screen. The loop time grows with the repeats, so the speed stays the same.
3. **Accessibility:** `<section aria-label="My AI/ML stack">`. Each skill is readable once, and every repeat and the ✦ are `aria-hidden`. No Tab stops.
4. **Reduced motion:** no animation. The repeats are hidden, and the rows wrap and center.
5. **Performance:** CSS only, `transform` only, clipped with `overflow: hidden` (no sideways scroll).
- No new packages. Check: build; both themes; hover pause; 320px with no sideways scroll; **2560px with no gap**; reduced motion; mobile Lighthouse.

#### 14e: About bento grid
**Goal:** About as a bento grid of rounded tiles: me (photo + bio), my AI/ML toolkit in orbit, a live Kathmandu clock, three animated counters with real numbers, a self-typing code tile and "Currently building". Two tiles get a rotating glowing border. No fake data anywhere.
1. **Layout (`About.astro`, rewritten):** the same id and heading, a 1200px container, 4 columns (2 below 900px, 1 below 560px), 16px gaps and 24px-rounded tiles.
   ```
   [ me: photo + bio  (2×2) ][ toolkit orbit   (2×2) ]
   [ clock ][ 287 tests ]    [ rag.py code     (2×1) ]
   [ 125k  ][ 183       ]    [ currently building (2×1, glow) ]
   ```
2. **Me tile:** the photo via `<Image>` (or the "AJ" tile) and the bio.
3. **Toolkit tile (glow):** an AJ core with 3 dashed rings turning at different speeds. The skill pills stay upright (counter-rotation). It's sized in percentages, so it fits 320px. The ring skills come from a new `orbit` field (inner / middle / outer, real only). Under it, a compact "Full toolkit" list from `skillGroups`, so every skill stays on the page. The orbit is `aria-hidden`.
4. **Kathmandu clock:** `Intl.DateTimeFormat` (Asia/Kathmandu), `HH:MM` plus amber `:SS`. It ticks only on screen and in a visible tab, with fixed-width digits and no live region.
5. **Counters (3):** from `site.counters`. They count up from 0 over 1.6s once, when 60% on screen. The real number is in the HTML (and an sr-only copy). A muted footnote sits under the grid.
6. **Code tile (`rag.py`):** short, simplified Python of how Nepal Law RAG really works: search sub-sections by embedding similarity, refuse if the best score is below a threshold, expand hits to whole sections (small-to-big), and answer with section citations. At most about 8 lines of 30 characters or fewer, so it never scrolls sideways at 320px. It's stored in `site.yaml` and highlighted when the site builds. It types itself out (38ms per character, blinking cursor, 2.6s pause) only on screen and in a visible tab, with a fixed minimum height. Full code for no-JS, reduced motion and screen readers.
7. **Currently building (glow):** the 3 items from `site.currentlyBuilding`.
8. **`.tile-glow`:** a thin amber conic-gradient ring turning around the tile edge (registered `@property` angle + mask). A still ring for reduced motion.
9. Mono labels use the system monospace stack (no font package). `src/scripts/about.ts` (new) holds the clock, counters and typing. The orbit and glow are CSS only.
- No new packages. Check: build; 320 / 768 / 1440 in both themes; no sideways scroll; CLS 0; reduced motion; screen readers; mobile Lighthouse.

#### 14f: Projects
**Goal:** the reference's "Selected work →" section with my real projects. On wide screens it pins and the cards slide sideways as you scroll down. Elsewhere it's a vertical stack.
1. **Heading:** keeps `id="projects"`. Eyebrow "Projects", a big `h2` "Selected **work** →" and "More on GitHub →" beside it.
2. **Pinned rail (desktop, `src/scripts/projects.ts`):**
   - Only at 1024px+ wide **and** 700px+ tall, without reduced motion. Otherwise (and without JS) it's the stack.
   - The section gets a `pinned` class and a height of one screen plus about half a screen per card. With 3 cards that's capped at about 2× the sideways distance, so it never feels stuck.
   - A sticky, one-screen box (`overflow: clip`) holds the rail, which moves with `translate3d` as you scroll (batched with `requestAnimationFrame`).
   - Tab focus on an off-screen card scrolls the page until it slides into view. The rail lines up with the 1200px container.
3. **Phones / tablets:** one column of cards (at most 640px, centered) with `.reveal`.
4. **Card (`ProjectCard.astro`):** 28px radius.
   - A screenshot via `<Image>` (responsive `widths`/`sizes`, lazy), or the turning gradient art when there's no image.
   - Title, status badge, description, highlights, mono tech chips, and "GitHub ↗" / "Live site ↗".
   - **Whole-card link:** the title links to GitHub (or the live site) and stretches over the card. The inner links still work. Screen readers hear "(opens in a new tab)". Keyboard focus rings the whole card.
   - Up to ~6° tilt towards the mouse (desktop mouse only, not for reduced motion). `data-cursor="View"`.
5. **Teaser support (no teaser card for now):** a `teaser` flag in the schema (default `false`). A teaser card gets art, text and chips, but no links and no tilt. Add one later as a project file with `teaser: true`. The rail is tuned to look balanced with today's 3 cards.
6. CSS in `global.css`, with movement only inside `prefers-reduced-motion: no-preference`.
- No new packages. Check: build. 1440×900 pins and the last card fully reaches view. 1024×650 and 768 / 375 / 320 stack, with no sideways scroll. The keyboard path works. Card and inner links work. Reduced motion. Both themes. Mobile Lighthouse.

#### 14g: Education + resume
**Goal:** the same content in the new look. A big heading, the timeline as rounded tiles on a glowing line, and a resume card with a glowing border and the liquid buttons. Two columns on desktop, one on phones.
1. **Heading:** eyebrow "Education" and a big `h2` "Where I'm **learning**". The amber word comes from a new optional `titleAccent` in `site.yaml`. The Projects heading style becomes a shared `.section-title` class.
2. **Layout (`Experience.astro`):** two columns from 900px (timeline left, resume card right, sticky). One column below that (timeline first).
3. **Timeline:** a vertical amber line fading out at the bottom. Each entry is a dot on the line plus a `.tile` with the dates (mono, amber), title, school and bullet points, fading in one after another.
   - **Only ongoing entries ping:** a new optional `current` flag (default `false`) in the education schema. `current: true` gives the dot a pulsing ring; other entries get a still dot. Pulchowk is `current: true`.
4. **Resume card:** a `.tile.tile-glow` with a `resume.pdf` label, "Resume", the note, and two liquid buttons:
   - "Download resume ↓" (fill, magnetic, `download` as before)
   - "Open in new tab ↗" (outline, with "(opens in a new tab)" for screen readers)
   - Both are at least 44px tall.
5. **Content/schema:** `titleAccent` (settings) and `current` (education). No other content changes; the resume is still `public/resume.pdf`.
6. CSS in `global.css`. Movement only inside `prefers-reduced-motion: no-preference`.
- No new packages. **Check:** build; two columns at 1440 / 1024 and one column at 768 / 375 / 320 with no sideways scroll; button heights; Projects heading unchanged; reduced motion; both themes; mobile Lighthouse.

#### 14h: Contact
**Goal:** the reference's contact section with the real form. Two columns: on the left a big "Let's **talk**.", the intro, a copy-email chip and the social links; on the right a glowing form card with floating labels and a paper-plane send button. **The sending logic stays exactly as it is:** `PUBLIC_WEB3FORMS_KEY` from `.env`, the honeypot, fetch with the no-JS fallback (plain form post), the success / error messages and the email fallback in the error.
1. **Heading and text (`site.yaml` → `contact:`):**
   - The title becomes "Let's talk." with a new optional `titleAccent: talk` (amber), the same as Education.
   - Size: `.section-title` plus a bigger variant, `clamp(48px, 9vw, 128px)`, that must fit one line at 320px.
   - The eyebrow stays "Contact". The intro text is unchanged.
2. **Layout (`Contact.astro`, rewritten markup):**
   - two columns from 900px (text left, form right), one column below that (text first)
   - a thin top border on the section, as in the reference
   - the content lines up with the 1200px container, like Projects and Education
3. **Copy-email chip:** a mono pill button "✉ jhaayush2024@gmail.com" (from `site.email`).
   - **Click:** copies the email, and a status line says "Email copied." for screen readers too.
   - **If copying isn't possible:** the status line shows the email as a `mailto:` link instead.
   - **Without JS:** the chip is a plain `mailto:` link, upgraded to a button by the script, so the email always works.
   - `data-magnetic`, `data-cursor="Copy"`.
4. **Social links:** "GitHub ↗" and "LinkedIn ↗" as outlined pills from `site.socials` (mail is left out, since the chip covers it). Each has "(opens in a new tab)" for screen readers and `data-cursor="Open"`. They are at least 44px tall.
5. **Form card:** a `.tile`-style card (28px radius) with the turning glow border (`.tile-glow`).
   - **Floating labels:** each field has a real `<label>` that sits inside the field, then shrinks and moves up (amber) when the field is focused or filled (`:placeholder-shown` trick). An amber underline grows from the left on focus.
   - **Fields:** "Your name", "Email", "What's on your mind?". They keep `required`, `type="email"`, `autocomplete` and the 16px text (no zoom on iPhone).
   - **The browser checks the fields** as now (no `novalidate`).
   - **Hidden fields:** the Web3Forms hidden fields and the honeypot are untouched.
6. **Send button:** the liquid-fill amber button "Send message ✈" (`btn-liquid`, `data-magnetic`, `data-cursor="Send"`).
   - **While sending:** the ✈ flies up and away (a class added by the script); it comes back when the request finishes.
   - **Reduced motion:** no flight. The label still changes to "Sending…" as now.
   - The status line under the button (`role="status"`) is unchanged.
   - **After a successful send:** the form is reset, so the floating labels go back to their resting place. **After an error:** everything the visitor typed stays in the fields.
7. **Script:** stays in `Contact.astro`, with the same fetch / success / error code. It only adds the plane class and the copy-chip handler.
8. **Content/schema:** `titleAccent` added (optional) to `contact`. `title: Let's talk.` and `titleAccent: talk` in `site.yaml`.
9. **CSS in `global.css`:** a Contact block. Movement only inside `prefers-reduced-motion: no-preference`.
- **Not touched:** `SectionHeading.astro` (About still uses it; whether About gets the big heading too is a 14j question).
- No new packages.
- **Check:**
  - build
  - two columns at 1440 / 1024, one column at 768 / 375 / 320, with no sideways scroll; the heading fits on one line at 320
  - tap targets ≥ 44px
  - labels float when the field is focused or filled
  - browser validation blocks an empty send
  - a real test send from the preview, done by me in the browser (I don't send test emails myself)
  - the error path with no key, which shows the email link
  - copy chip, reduced motion, both themes, keyboard order, mobile Lighthouse

#### 14i: Cursor bubble + footer
**Goal:** a small amber bubble with a word ("View", "Copy", …) that follows the mouse over elements with `data-cursor`, only on desktop with a mouse. Plus a footer that matches the redesign.
1. **Cursor bubble (`src/scripts/cursor.ts`, loaded in `BaseLayout.astro`):**
   - Only with a mouse/trackpad (`pointer: fine` + `hover: hover`) and no reduced motion. Otherwise nothing is created.
   - One `aria-hidden` div (`pointer-events: none`, fixed, above the navbar). One listener on the page (event delegation) finds `data-cursor` elements. The bubble scales up to a 64px amber circle with the word, and back to 0 when you leave. It shows for the mouse only (`pointerType === "mouse"`).
   - It trails the pointer (20% of the way each frame) and sits **below-right of the pointer**, so it never covers what you're clicking. The normal cursor stays.
   - **Kept on screen:** near the right edge it flips to the left of the pointer, and near the bottom edge it flips above.
   - The frame loop runs only while the bubble is moving or visible and stops when it settles. It moves with `transform` only. It hides when the mouse leaves the window or the tab is hidden.
2. **More words:**
   - "More on GitHub" → "Open"
   - footer socials → "Open" (email → "Write")
   - "Back to top" → "Top"
   - Navbar links: none.
3. **Footer (`Footer.astro`):**
   - **Container:** 1200px, with a top border.
   - **Left:** "© year Ayush Jha" and a mono note from `site.yaml` (`footer.note`: "Built with Astro & Tailwind · Kathmandu, Nepal").
   - **Middle:** 44px round outlined social icons with an amber border on hover.
   - **Right:** a "Back to top ↑" pill (44px, magnetic) whose arrow nudges up on hover.
   - **Phones:** stacked and centered; one row from 640px.
4. **Content/schema:** `footer: { note }`.
5. CSS in `global.css`. Movement only inside `prefers-reduced-motion: no-preference`.
- No new packages. **Check:**
  - build
  - bubble words, the edge flip, no bubble with touch or reduced motion, the idle loop stops, clicks never blocked
  - footer at 1440 / 768 / 375 / 320 with no sideways scroll and taps ≥ 44px
  - both themes, Lighthouse

#### 14j: Speed, responsiveness, accessibility pass
**Goal:** measure properly, fix what the measurements and checks find, and leave the site at Lighthouse 90+ everywhere (median), with no layout shift, no sideways scroll at any width, and nothing that only works with a mouse.

1. **Measure mobile Performance properly (before and after):**
   - **Setup:**
     - a fresh production build served with `astro preview`
     - nothing else of mine running: no dev server, no test browsers, no other Lighthouse runs (I check with `ps` first)
     - one Lighthouse run at a time
   - **Runs:** **7 mobile runs and 5 desktop runs.** I report the **median** score plus the median LCP, TBT and CLS, and the lowest and highest score, so the spread is visible.
   - **Before and after:** the "before" set is taken at the start of 14j, before any change, and the "after" set at the end. Both go in LEARNING.md.
   - **If the median mobile TBT is still high (over 200ms):**
     - read Lighthouse's "main-thread work" and "long tasks" lists to find which script is slow
     - fix only our own code: for example, spread the globe's start-up work out, or start a script later
2. **The 0.006 hero layout shift (desktop):**
   - **Find the cause first:** a DevTools performance trace of the page load shows which element moved and when.
   - **Likely cause:** the heading font arriving after the first paint, which makes the name taller or shorter and moves the centered hero grid.
   - **Likely fix:** preload the two main font files (Space Grotesk and Inter, latin, imported as `?url` in `BaseLayout.astro`) so they're ready before the first paint. If the cause turns out to be something else, I fix that instead and say what it was.
   - **Target:** CLS 0 on desktop and mobile in every run.
3. **Navbar logo label (Lighthouse "label-content-name-mismatch"):**
   - **Now:** the link shows "AJ", but its name is "Ayush Jha, back to top", which doesn't contain the visible text. Voice-control users say what they see ("click AJ"), so the name must include it.
   - **Fix:** `aria-label="AJ, Ayush Jha, back to top"`, built from `site.name`, so the visible text comes first.
4. **Tap targets (phones):**
   - **Script check:** a script lists every link and button smaller than 44×44px at 375px. Links inside sentences don't count.
   - **Fix what it finds by enlarging the clickable area** (padding or `min-height`), not the look. Expected:
     - the menu button and theme toggle (36px → 44px on touch screens)
     - the project cards' "GitHub ↗ / Live site ↗" links
     - "More on GitHub"
5. **Responsiveness sweep:**
   - **Widths:** 320, 375, 414, 768, 1024, 1280, 1440, 1920 and 2560, plus a phone in landscape (812×375).
   - **For each:** the document width equals the window (no sideways scroll), and no element overlaps or is cut off. I take a full-page screenshot of each and look at it.
   - **Landscape:** the hero and navbar still fit.
6. **Motion safety:**
   - **Reduced motion:** with it turned on, `document.getAnimations()` should list nothing running (except the theme-switch reveal, which is skipped anyway).
   - **Globe:** it stops drawing when scrolled off-screen and when the tab is hidden (frames counted).
   - **Nothing flashes:** nothing blinks more than 3 times a second.
7. **Keyboard and screen readers:**
   - **Keyboard:** Tab through the whole page in both themes. Every element shows a visible focus ring, the order makes sense, and the skip link works.
   - **Projects:** the pinned rail still slides cards into view (the 14f check, run again).
   - **Headings:** a list of headings (h1 → h2 → h3) with no skipped levels.
8. **Contrast:**
   - **Lighthouse:** its check runs in both themes.
   - **Script check:** a script also checks muted text on tiles, the amber chips and the cursor bubble text against their backgrounds, aiming for 4.5:1 for text.
9. **Top glow and grid:** check that the soft amber glow and faint grid behind the hero still look right with the new hero (both themes, 375 and 1440). Tweak the strength only if it's too strong or invisible.
10. **`content-visibility: auto`:**
    - **Try it** on the sections below the hero (About, Education, Contact; not the pinned Projects, which measures its own width).
    - **Keep it only if** the median numbers improve **and** the navbar links still land exactly on their sections. Otherwise drop it and note why.
11. **About heading:** About is the last section still using the small `SectionHeading`. It changes to the big `.section-title` with "A bit about **me**" (amber word), like the other sections. `SectionHeading.astro` is then unused, so it is deleted.
12. **OG share image (stays light):**
    - **Regenerate** `public/og-image.png` at 1200×630 with the same light design.
    - **Change:** only the bottom-left line, from "NLP · RAG · Full-stack" to **"NLP · RAG · GenAI"** (the AI/ML focus from section 1).
    - **How:** made by screenshotting a small HTML file in the scratchpad (not added to the repo) with the site's real fonts and colors.
13. **PLAN.md section 3 (Design direction):** rewrite it to describe the finished redesign:
    - light by default
    - amber accent
    - big headings
    - bento tiles
    - the pinned projects rail with tilt and the whole-card link
    - glowing borders
    - the cursor bubble
    - motion only without reduced motion
    - lighter on phones

    The old lines it replaces ("cards don't lift", "sticky navbar with blur") no longer match.
- **No new packages.** Lighthouse is run with the cached `npx --no-install` copy, as before.
- **Check:**
  - build
  - before/after medians reported
  - CLS 0
  - no Lighthouse a11y notes
  - every check above passes, with screenshots reviewed

### Stage 15: Admin panel (skipped for now)
**Skipped for now — content is edited in `src/content/` files.** The idea below is kept in case it's picked up later.

**Goal:** a TinaCMS admin at `/admin` (Tina Cloud handles login; the site stays static) that edits the content collections from 14a: add/edit/delete projects with screenshot upload, edit bio/photo/contact/settings and education entries. Saving commits to GitHub, so Vercel redeploys.
- Starts only after Stage 14 is merged into `main`.
- The packages it needs (`tinacms`, `@tinacms/cli`) must be explained and approved first.
- The image paths from 14a (relative `src/assets/...` paths checked by `image()`) may need adjusting so Tina's media manager can write them. Checked when this stage is planned.

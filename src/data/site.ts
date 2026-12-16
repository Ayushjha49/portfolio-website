// Site-wide content: edit these values to update the navbar and footer.

export const site = {
  name: "Ayush Jha",
  email: "jhaayush2024@gmail.com",
  resumeUrl: "/resume.pdf", // the file lives at public/resume.pdf

  // Hero section (top of the home page)
  role: "AI/ML Engineer",
  tagline:
    "Computer Engineering student at Pulchowk Campus building NLP and RAG systems — and the web apps that put them in people's hands.",
  status: "Open to AI/ML internships · Graduating 2027", // the small badge above the name

  // Search results and link previews (LinkedIn, WhatsApp, Slack, X)
  title: "Ayush Jha · AI/ML Engineer", // browser tab and Google result title
  description:
    "Ayush Jha, Computer Engineering student at Pulchowk Campus building NLP and RAG systems. Open to AI/ML internships.", // keep it around 150 characters
  ogImage: "/og-image.png", // the share preview image (1200×630), in public/
  school: "Institute of Engineering, Pulchowk Campus", // used in the structured data for Google
};

// Links in the navbar. The "/" in front makes them work from any page.
export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Education", href: "/#education" }, // rename to "Experience" (and "/#experience") once you add work entries
  { label: "Contact", href: "/#contact" },
];

// Social links in the footer. "icon" picks which icon to draw.
export const socials = [
  { label: "GitHub", href: "https://github.com/Ayushjha49", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ayush-jha-269220208/", icon: "linkedin" },
  { label: "Email", href: `mailto:${site.email}`, icon: "mail" },
] as const;

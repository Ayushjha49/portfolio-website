// Content for the Contact section: edit the text here, not in Contact.astro.
// The email and social links come from src/data/site.ts.

export const section = {
  id: "contact", // must match the navbar link's "#contact" in site.ts
  eyebrow: "Contact",
  title: "Get in touch",
};

// The short line next to the form
export const intro =
  "Looking for an AI/ML intern, or have an idea to build together? Send me a message and I'll get back to you soon.";

// The subject line of the email you receive for each message
export const emailSubject = "New message from your portfolio";

// Messages shown under the button after sending
export const messages = {
  success: "Thanks! Your message was sent. I'll reply soon.",
  error: "Sorry, something went wrong. Please email me directly at", // the email address is added after this
};

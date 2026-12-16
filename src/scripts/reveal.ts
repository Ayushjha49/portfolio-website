// Scroll reveal: adds "is-visible" to each .reveal element when it scrolls
// into view. The fade/slide itself is CSS (see "Motion" in global.css).
const elements = document.querySelectorAll<HTMLElement>(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // animate only once
        }
      });
    },
    // Start a little before the element is fully on screen
    { rootMargin: "0px 0px -40px 0px" },
  );
  elements.forEach((element) => observer.observe(element));
} else {
  // Very old browser: just show everything
  elements.forEach((element) => element.classList.add("is-visible"));
}

// Magnetic buttons: add data-magnetic to a link or button, and it leans
// towards the mouse while the mouse is over it, then springs back.
// Only for a mouse or trackpad, and never for visitors who prefer reduced motion.
const PULL = 0.35; // how far it follows: 35% of the distance from its center

const finePointer = window.matchMedia("(pointer: fine)").matches;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (finePointer && !reduceMotion) {
  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const box = element.getBoundingClientRect();
      const x = (event.clientX - box.left - box.width / 2) * PULL;
      const y = (event.clientY - box.top - box.height / 2) * PULL;
      element.style.transform = `translate(${x}px, ${y}px)`;
    });
    element.addEventListener("pointerleave", () => {
      element.style.transform = "";
    });
  });
}

// Projects: the pinned sideways rail (wide, tall screens only) and the card tilt.
//
// How the rail works: the section is made taller than the screen. Inside it,
// a box one screen tall sticks to the top (position: sticky) while the
// section scrolls past. The further you scroll, the further the rail of
// cards moves left, so scrolling down slides the cards sideways.
const section = document.querySelector<HTMLElement>("[data-projects]");
const rail = section?.querySelector<HTMLElement>("[data-rail]");

const wideScreen = window.matchMedia("(min-width: 1024px) and (min-height: 700px)");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

if (section && rail) {
  const cardCount = rail.children.length;
  let pinned = false;
  let shift = 0; // how far (px) the rail must move to show the last card
  let extra = 0; // how much extra page scroll that takes
  let frame = 0;

  // Where the rail should be for the current scroll position
  function update() {
    frame = 0;
    if (!pinned) return;
    const progress = clamp(-section!.getBoundingClientRect().top / extra, 0, 1);
    rail!.style.transform = `translate3d(${-progress * shift}px, 0, 0)`;
  }

  // Decide whether to pin, and measure the sizes (on load and on resize)
  function measure() {
    pinned = wideScreen.matches && !reduceMotion.matches;
    section!.classList.toggle("is-pinned", pinned);
    section!.style.height = "";
    rail!.style.transform = "";
    if (!pinned) return;

    shift = Math.max(0, rail!.scrollWidth - section!.clientWidth);
    if (shift === 0) {
      // Everything already fits: no need to pin
      pinned = false;
      section!.classList.remove("is-pinned");
      return;
    }
    // About half a screen of scrolling per card, but never more than twice the
    // sideways distance, so a short rail doesn't feel stuck
    extra = Math.min(cardCount * 0.5 * window.innerHeight, shift * 2);
    section!.style.height = `${window.innerHeight + extra}px`;
    update();
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!frame) frame = requestAnimationFrame(update);
    },
    { passive: true },
  );
  window.addEventListener("resize", measure);
  window.addEventListener("load", measure);
  wideScreen.addEventListener("change", measure);
  reduceMotion.addEventListener("change", measure);
  measure();

  // Keyboard: when Tab lands on a card that's off to the side,
  // scroll the page just enough for that card to slide into view
  rail.addEventListener("focusin", (event) => {
    if (!pinned) return;
    const slot = (event.target as HTMLElement).closest<HTMLElement>(".project-slot");
    if (!slot) return;
    const paddingLeft = parseFloat(getComputedStyle(rail).paddingLeft);
    const current = clamp(-section.getBoundingClientRect().top / extra, 0, 1) * shift;
    const left = slot.offsetLeft - current;
    const fullyVisible = left >= 0 && left + slot.offsetWidth <= section.clientWidth;
    if (fullyVisible) return;
    const wanted = clamp(slot.offsetLeft - paddingLeft, 0, shift);
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: sectionTop + (wanted / shift) * extra });
  });
}

// Tilt: cards lean a little towards the mouse (mouse/trackpad only, never with reduced motion)
if (window.matchMedia("(pointer: fine)").matches && !reduceMotion.matches) {
  const MAX_TILT = 12; // degrees across the whole card, so at most 6° each way
  document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5; // -0.5 (left) to 0.5 (right)
      const y = (event.clientY - box.top) / box.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * MAX_TILT}deg) rotateX(${-y * MAX_TILT}deg)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

// Cursor bubble: over anything with data-cursor="Word", a small amber circle
// with that word follows the mouse (below-right of the pointer, so it never
// covers what you're about to click). Mouse/trackpad only, never with reduced motion.
const SIZE = 64; // bubble size in px (matches .cursor-bubble in global.css)
const GAP = 18; // space between the pointer and the bubble
const EDGE = 8; // keep at least this far from the window edges
const FOLLOW = 0.2; // each frame the bubble moves 20% of the way to the pointer

const hasMouse = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (hasMouse && !reduceMotion) {
  const bubble = document.createElement("div");
  bubble.className = "cursor-bubble";
  bubble.setAttribute("aria-hidden", "true"); // decoration only
  const label = document.createElement("span");
  bubble.append(label);
  document.body.append(bubble);

  let pointerX = 0;
  let pointerY = 0;
  let x = 0; // where the bubble is now
  let y = 0;
  let current: Element | null = null; // the data-cursor element under the mouse
  let frame = 0; // the waiting animation frame (0 = loop stopped)

  // Where the bubble should be: below-right of the pointer,
  // flipped left / up when it would run off the right / bottom edge.
  const target = () => {
    let tx = pointerX + GAP;
    let ty = pointerY + GAP;
    if (tx + SIZE > window.innerWidth - EDGE) tx = pointerX - GAP - SIZE;
    if (ty + SIZE > window.innerHeight - EDGE) ty = pointerY - GAP - SIZE;
    return { tx, ty };
  };

  const place = () => {
    bubble.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  // The frame loop: runs only while the bubble is showing and still catching up
  const tick = () => {
    frame = 0;
    if (!current) return;
    const { tx, ty } = target();
    x += (tx - x) * FOLLOW;
    y += (ty - y) * FOLLOW;
    const settled = Math.abs(tx - x) < 0.5 && Math.abs(ty - y) < 0.5;
    if (settled) {
      x = tx;
      y = ty;
    }
    place();
    if (!settled) frame = requestAnimationFrame(tick);
  };

  const startLoop = () => {
    if (!frame) frame = requestAnimationFrame(tick);
  };

  const hide = () => {
    current = null;
    bubble.classList.remove("is-visible");
  };

  // Show, change or hide the bubble for whatever is under the pointer
  const update = (under: Element | null) => {
    const element = under?.closest("[data-cursor]") ?? null;
    const word = element?.getAttribute("data-cursor");
    if (!element || !word) {
      hide();
      return;
    }
    if (!current) {
      // Appearing: start right at its spot instead of sliding in from far away
      const { tx, ty } = target();
      x = tx;
      y = ty;
      place();
    }
    current = element;
    label.textContent = word;
    bubble.classList.add("is-visible");
    startLoop();
  };

  // One listener for the whole page ("event delegation") instead of one per element
  document.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse") return; // never for touch or pen
      pointerX = event.clientX;
      pointerY = event.clientY;
      update(event.target as Element);
    },
    { passive: true },
  );

  // Scrolling moves the page under a still mouse, so check again what's under it
  window.addEventListener(
    "scroll",
    () => {
      if (current) update(document.elementFromPoint(pointerX, pointerY));
    },
    { passive: true },
  );

  document.documentElement.addEventListener("mouseleave", hide);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) hide();
  });
}

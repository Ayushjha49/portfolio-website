// The rotating dot globe in the hero, drawn on a <canvas>.
//
// Each frame: clear the canvas, turn every point of the sphere a little,
// flatten it to 2D (points further back are smaller and fainter), then draw
// two tilted orbit rings with satellites moving along them.
//
// Kept light: it starts once the page has loaded and the browser is idle,
// pauses when off-screen or when the tab is hidden, and draws one still
// frame for visitors who prefer reduced motion.

const canvas = document.querySelector<HTMLCanvasElement>("[data-globe]");
const ctx = canvas?.getContext("2d");

if (canvas && ctx) {
  const root = document.documentElement;
  const hero = canvas.closest("section");
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── Settings ─────────────────────────────────────────────
  const POINT_COUNT = finePointer ? 900 : 500; // fewer points on phones
  const FRAME_MS = finePointer ? 0 : 1000 / 30; // phones: about 30 frames a second
  const SPIN_SPEED = 0.00025; // radians per millisecond

  // Points spread evenly over a sphere of radius 1 (a "Fibonacci sphere")
  const points: [number, number, number][] = [];
  for (let i = 0; i < POINT_COUNT; i++) {
    const y = 1 - (i / (POINT_COUNT - 1)) * 2; // from 1 (top) to -1 (bottom)
    const ringRadius = Math.sqrt(1 - y * y);
    const angle = i * 2.399963; // the "golden angle" keeps points from lining up
    points.push([Math.cos(angle) * ringRadius, y, Math.sin(angle) * ringRadius]);
  }

  let size = 0; // canvas width = height, in CSS pixels
  let color = readColor();
  let time = 0; // total animated time, so the globe continues where it paused
  let lastFrame = 0;
  let running = false;
  let onScreen = false;
  let frameId = 0;
  // Mouse tilt: where it should lean (target) and where it is now (eases towards the target)
  let targetX = 0;
  let targetY = 0;
  let tiltX = 0;
  let tiltY = 0;

  // The accent as "R G B" numbers from the --line token (changes with the theme)
  function readColor() {
    return getComputedStyle(root).getPropertyValue("--line").trim() || "251 191 36";
  }

  // Match the canvas pixels to its size on screen (max 2x for sharp but cheap drawing)
  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    size = canvas!.clientWidth;
    canvas!.width = Math.round(size * ratio);
    canvas!.height = Math.round(size * ratio);
    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function draw() {
    const radius = size * 0.3;
    const center = size / 2;
    ctx!.clearRect(0, 0, size, size);

    // Turn around the vertical axis (plus the mouse), and lean back a little
    const turn = time * SPIN_SPEED + tiltX * 0.6;
    const lean = -0.35 + tiltY * 0.4;
    const sinT = Math.sin(turn);
    const cosT = Math.cos(turn);
    const sinL = Math.sin(lean);
    const cosL = Math.cos(lean);

    for (const [px, py, pz] of points) {
      // Rotate the 3D point, first around the vertical axis, then the horizontal one
      const x = px * cosT - pz * sinT;
      let z = px * sinT + pz * cosT;
      const y = py * cosL - z * sinL;
      z = py * sinL + z * cosL;

      // Flatten to 2D: z is -1 at the back and 1 at the front
      const scale = 1.3 / (1.9 - z * 0.6); // closer points spread out a little more
      const depth = (z + 1) / 2; // 0 = back, 1 = front
      ctx!.fillStyle = `rgb(${color} / ${0.12 + depth * 0.75})`;
      ctx!.beginPath();
      ctx!.arc(center + x * radius * scale, center + y * radius * scale, 0.6 + depth * 1.5, 0, Math.PI * 2);
      ctx!.fill();
    }

    // Two tilted orbit rings, each with three satellites (moving in opposite directions)
    const rings = [
      { tilt: -0.5, size: 1.35, speed: -0.0004 },
      { tilt: 0.9, size: 1.55, speed: 0.0006 },
    ];
    ctx!.lineWidth = 1;
    for (const ring of rings) {
      const rx = radius * ring.size;
      const ry = rx * 0.28; // squashed circle = a ring seen from the side
      ctx!.strokeStyle = `rgb(${color} / 0.25)`;
      ctx!.beginPath();
      ctx!.ellipse(center, center, rx, ry, ring.tilt, 0, Math.PI * 2);
      ctx!.stroke();

      ctx!.fillStyle = `rgb(${color} / 0.95)`;
      for (let s = 0; s < 3; s++) {
        const angle = time * ring.speed + (s * Math.PI * 2) / 3;
        const ex = Math.cos(angle) * rx;
        const ey = Math.sin(angle) * ry;
        // Tilt the point the same way as the ring
        const sx = center + ex * Math.cos(ring.tilt) - ey * Math.sin(ring.tilt);
        const sy = center + ex * Math.sin(ring.tilt) + ey * Math.cos(ring.tilt);
        ctx!.beginPath();
        ctx!.arc(sx, sy, 3.5, 0, Math.PI * 2);
        ctx!.fill();
      }
    }
  }

  // The animation loop: runs right before each screen refresh
  function frame(now: number) {
    if (!running) return;
    frameId = requestAnimationFrame(frame);
    if (FRAME_MS && now - lastFrame < FRAME_MS) return; // phones: skip frames to stay near 30fps

    // Move by the time that passed (capped, so a long pause doesn't cause a jump)
    time += lastFrame ? Math.min(now - lastFrame, 100) : 16;
    lastFrame = now;
    tiltX += (targetX - tiltX) * 0.05;
    tiltY += (targetY - tiltY) * 0.05;
    draw();
  }

  // Run only while the globe is on screen and the tab is visible
  function updateRunning() {
    const shouldRun = onScreen && !document.hidden && !reduceMotion;
    if (shouldRun && !running) {
      running = true;
      lastFrame = 0;
      frameId = requestAnimationFrame(frame);
    } else if (!shouldRun && running) {
      running = false;
      cancelAnimationFrame(frameId);
    }
  }

  function start() {
    resize();
    draw();
    canvas!.classList.add("is-ready"); // fades it in (see global.css)

    new ResizeObserver(() => {
      resize();
      draw();
    }).observe(canvas!);

    new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      updateRunning();
    }).observe(canvas!);

    document.addEventListener("visibilitychange", updateRunning);

    // Redraw in the new colors as soon as the theme changes
    new MutationObserver(() => {
      color = readColor();
      draw();
    }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    // Gentle tilt towards the mouse (mouse/trackpad only)
    if (hero && finePointer && !reduceMotion) {
      hero.addEventListener("pointermove", (event) => {
        targetX = event.clientX / window.innerWidth - 0.5;
        targetY = event.clientY / window.innerHeight - 0.5;
      });
      hero.addEventListener("pointerleave", () => {
        targetX = 0;
        targetY = 0;
      });
    }
  }

  // Start after the page has loaded, once the browser has nothing more important to do
  function whenIdle() {
    if ("requestIdleCallback" in window) requestIdleCallback(start, { timeout: 2000 });
    else setTimeout(start, 200);
  }
  if (document.readyState === "complete") whenIdle();
  else window.addEventListener("load", whenIdle, { once: true });
}

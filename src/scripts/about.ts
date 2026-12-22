// The moving parts of the About bento: the Kathmandu clock, the counters
// and the self-typing code. Each one only works while it's on screen and
// the tab is visible, so nothing runs in the background.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Calls start() when the element is on screen in a visible tab, and stop() when it isn't
function whileVisible(element: Element, start: () => void, stop: () => void) {
  let onScreen = false;
  let running = false;
  const update = () => {
    const shouldRun = onScreen && !document.hidden;
    if (shouldRun && !running) {
      running = true;
      start();
    } else if (!shouldRun && running) {
      running = false;
      stop();
    }
  };
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  }).observe(element);
  document.addEventListener("visibilitychange", update);
}

// ── Clock: the time in Kathmandu, whatever the visitor's own time zone ──
const clock = document.querySelector<HTMLElement>("[data-clock]");
if (clock) {
  const format = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kathmandu",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  const tick = () => {
    const [hours, minutes, seconds] = format.format(new Date()).split(":");
    clock.innerHTML = `${hours}:${minutes}<span class="text-accent-text">:${seconds}</span>`;
  };
  tick();
  let timer = 0;
  whileVisible(
    clock,
    () => {
      tick();
      timer = window.setInterval(tick, 1000);
    },
    () => clearInterval(timer),
  );
}

// ── Counters: count up from 0 to the real number, once, when 60% visible ──
if (!reduceMotion) {
  document.querySelectorAll<HTMLElement>("[data-count]").forEach((number) => {
    const target = Number(number.dataset.count);
    const suffix = number.dataset.suffix ?? "";
    const tile = number.closest(".tile") ?? number;
    number.textContent = `0${suffix}`;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect(); // only once
        const startTime = performance.now();
        const step = (now: number) => {
          const progress = Math.min((now - startTime) / 1600, 1);
          const eased = 1 - Math.pow(1 - progress, 4); // fast at first, gentle at the end
          number.textContent = `${Math.round(target * eased)}${suffix}`;
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    observer.observe(tile);
  });
}

// ── Code: type the code out one character at a time, then start again ──
const code = document.querySelector<HTMLElement>("[data-code]");
if (code && !reduceMotion) {
  const pieces: { cls: string; text: string }[] = JSON.parse(code.dataset.code ?? "[]");
  const total = pieces.reduce((sum, piece) => sum + piece.text.length, 0);
  const TYPE_MS = 38; // per character
  const HOLD_TICKS = Math.round(2600 / TYPE_MS); // pause on the finished code
  const escapeHtml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // Show the first `count` characters, keeping their colors, plus a blinking cursor
  const render = (count: number) => {
    let html = "";
    let left = count;
    for (const piece of pieces) {
      if (left <= 0) break;
      const part = piece.text.slice(0, left);
      left -= part.length;
      html += piece.cls ? `<span class="code-${piece.cls}">${escapeHtml(part)}</span>` : escapeHtml(part);
    }
    code.innerHTML = `${html}<span class="code-cursor"></span>`;
  };

  let typed = 0;
  let held = 0;
  let timer = 0;
  const tick = () => {
    if (typed < total) {
      typed++;
      render(typed);
    } else if (++held > HOLD_TICKS) {
      typed = 0;
      held = 0;
      render(0);
    }
  };
  whileVisible(
    code,
    () => (timer = window.setInterval(tick, TYPE_MS)),
    () => clearInterval(timer),
  );
}

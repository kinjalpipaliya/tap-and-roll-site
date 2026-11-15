// The hero demo: the same nine-flip roll the app uses, with the same timings.
(function () {
  const stage = document.getElementById("demo");
  const face = document.getElementById("demo-face");
  const dots = document.getElementById("demo-dots");
  const result = document.getElementById("demo-result");
  if (!stage || !face || !dots) return;

  // Half-durations of each flip in milliseconds. Twice the sum is one second.
  const HALVES = [25, 28, 33, 39, 47, 57, 71, 90, 110];
  const PALETTE = ["#FF6A1A", "#7C3AED", "#E11D74", "#2563EB", "#0D9488", "#16A34A",
                   "#DC2626", "#0891B2", "#9333EA", "#EA580C", "#DB2777", "#4F46E5"];
  // Lit cells on a 3×3 grid, numbered left to right, top to bottom.
  const LAYOUTS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let color = PALETTE[0];
  let rolling = false;

  function show(value) {
    // Never the same color twice in a row.
    const choices = PALETTE.filter((c) => c !== color);
    color = choices[Math.floor(Math.random() * choices.length)];
    face.style.background = color;
    dots.innerHTML = LAYOUTS[value]
      .map((cell) => `<circle cx="${50 + (cell % 3) * 100}" cy="${50 + Math.floor(cell / 3) * 100}" r="33" fill="#fff"/>`)
      .join("");
  }

  const randomValue = () => 1 + Math.floor(Math.random() * 6);

  function turn(from, to, duration, easing) {
    return face.animate(
      [{ transform: `rotateY(${from}deg)` }, { transform: `rotateY(${to}deg)` }],
      { duration, easing, fill: "forwards" }
    ).finished;
  }

  async function roll() {
    if (rolling) return;
    rolling = true;
    const value = randomValue();

    if (reduceMotion.matches || !face.animate) {
      show(value);
    } else {
      for (let i = 0; i < HALVES.length; i++) {
        const last = i === HALVES.length - 1;
        await turn(0, 90, HALVES[i], last ? "ease-in" : "linear");
        show(last ? value : randomValue());
        await turn(-90, 0, HALVES[i], last ? "ease-out" : "linear");
      }
    }
    if (result) result.textContent = `Rolled ${value}`;
    rolling = false;
  }

  show(5);
  face.style.background = color = PALETTE[0];
  stage.addEventListener("click", roll);
})();

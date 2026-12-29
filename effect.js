// Sample the pen in travel order. Each dot keeps its own age, including across pen lifts.
// Hand-drawn curls in pen order, including the separate dot on the i.
const strokes = [
  "M30 201 C30 216 11 208 17 194 C26 176 47 186 46 210 L43 246 C42 267 24 264 31 253 C39 246 46 254 51 227 C56 194 87 192 87 216 C87 239 75 269 93 277 C116 288 122 259 108 260 C99 260 101 269 105 269",
  "M110 241 Q127 234 131 208 C129 239 141 250 152 241 C163 229 143 221 145 234",
  "M130 185 q4 -3 4 1 q-1 4 -5 1 Z",
  "M174 182 C168 196 151 173 166 165 C195 152 182 224 176 240 C170 257 157 244 171 239 C188 232 191 199 210 205 C230 211 203 246 224 246 Q235 246 234 234",
  "M286 207 C265 190 233 221 247 241 C261 257 284 229 286 207 C279 241 298 253 308 238 C317 222 295 219 300 231",
  "M342 179 C343 196 315 189 323 168 C331 150 356 157 354 182 C351 209 320 262 345 266 C365 270 368 245 354 248 Q348 250 352 255",
];
const samples = [];
for (const d of strokes) {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  const length = path.getTotalLength();
  for (let j = 0; j < length; j += 0.7) samples.push(path.getPointAtLength(j));
}
let clock = performance.now() / 1000,
  started = clock + 0.3,
  index = 0,
  pen = null;
let particles = [];
function ink(x, y) {
  for (let i = 0; i < 5; i++) {
    const angle = Math.random() * TAU,
      r = Math.sqrt(Math.random()) * 4;
    particles.push({
      x: x + r * cos(angle),
      y: y + r * sin(angle),
      t: clock,
      demo: !pen,
      r: Math.random() * 0.94 + 0.36,
      seed: angle,
    });
  }
}
run(
  380,
  445,
  () => {
    clock = performance.now() / 1000;
    if (!pen && clock >= started) {
      const end = min(
        samples.length,
        floor(((clock - started) * samples.length) / 2.35),
      );
      while (index < end) {
        const p = samples[index++];
        ink(p.x, p.y);
      }
      if (index === samples.length) {
        started = clock + 3;
        index = 0;
      }
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i],
        age = clock - p.t;
      if (age >= 3.6) {
        particles.splice(i, 1);
        continue;
      }
      const grow = 1 + age * 0.023;
      c.globalAlpha = 0.9 * (1 - ease(clamp((age - 2.38) / 1.22)));
      const x = 190 + (p.x - 190) * grow + sin(p.seed + age) * age * 0.56;
      const y =
        225 + (p.y - 225) * grow - 4 * age + cos(p.seed + age) * age * 0.56;
      dot(x, y, p.r * grow, p.seed < 3 ? "#c6adff" : "#9577ff");
    }
  },
  (type, x, y) => {
    clock = performance.now() / 1000;
    if (type === "start") {
      // Interrupt only the demonstration. Earlier handwritten strokes age normally.
      particles = particles.filter((p) => !p.demo);
      index = 0;
      pen = { x, y };
    }
    if (!pen) return;
    const steps = Math.max(1, Math.ceil(hypot(x - pen.x, y - pen.y) / 0.64));
    for (let j = 1; j <= steps; j++)
      ink(mix(pen.x, x, j / steps), mix(pen.y, y, j / steps));
    pen = type === "end" ? null : { x, y };
    started = performance.now() / 1000 + 3;
  },
);

/**
 * The waving arm, drawn from cut-out pieces that turn at the shoulder, elbow and wrist (like a paper puppet).
 * t = 0 is exactly the resting picture (hand in the pocket), t = 1 exactly the raised-arm picture.
 * All coordinates are pixels of the 1254 x 1254 character pictures. Pieces: public/character-2/wave-arm.webp.
 */
type P = [number, number];
/** piece: x, y, width, height in the sheet, then where its corner sits in the character picture */
const PIECES = {
  torsoC: [0, 0, 474, 705, 433, 549],
  foreR: [478, 0, 220, 401, 860, 578],
  upperC: [702, 0, 188, 348, 804, 684],
  foreC: [894, 0, 200, 253, 796, 899],
  upperR: [1098, 0, 240, 288, 807, 691],
  hand: [1342, 0, 190, 275, 893, 377],
  lining: [1536, 0, 109, 37, 925, 583],
  skinC: [1649, 0, 78, 116, 792, 1022],
} as const;
type Piece = keyof typeof PIECES;

const SHOULDER: P = [850, 650];
const REST = { elbow: [935, 985] as P, wrist: [833, 1078] as P };
const UP = { elbow: [950, 870] as P, wrist: [978, 612] as P };

const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const step = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const len = (a: P, b: P) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const ang = (a: P, b: P) => Math.atan2(b[1] - a[1], b[0] - a[0]);

/** Move a piece so that its own bone a-b lies on A-B: turned, stretched along the bone, scaled by `w` across it. */
const bone = (c: CanvasRenderingContext2D, a: P, b: P, A: P, B: P, w = 1) => {
  c.translate(A[0], A[1]); c.rotate(ang(A, B)); c.scale(len(A, B) / len(a, b), w); c.rotate(-ang(a, b)); c.translate(-a[0], -a[1]);
};

/** Draw the arm. `t`: 0 resting to 1 raised; `wave`: degrees the hand is tilted at the wrist. */
export function drawArm(c: CanvasRenderingContext2D, sheet: CanvasImageSource, t: number, wave = 0) {
  const put = (n: Piece) => { const [sx, sy, w, h, x, y] = PIECES[n]; c.drawImage(sheet, sx, sy, w, h, x, y, w, h); };
  const layer = (alpha: number, f: () => void) => { if (alpha <= .002) return; c.save(); c.globalAlpha = alpha; f(); c.restore(); };

  // joints: the elbow lifts out to the side and pulls the hand from the pocket, then the forearm swings round and up
  const lift = step(.1, .88, t), flare = Math.sin(Math.PI * clamp(t / .8)) ** 1.2;
  const elbow: P = [mix(REST.elbow[0], UP.elbow[0], lift) + 22 * flare, mix(REST.elbow[1], UP.elbow[1], lift) - 22 * step(0, .34, t) * (1 - lift)];
  const dir = mix(ang(REST.elbow, REST.wrist), ang(UP.elbow, UP.wrist), step(.12, 1, t));
  // half way round the arm points a little toward the viewer, so it looks shorter (and stays on a phone's screen)
  const near = step(.3, .62, t) * (1 - step(.66, .97, t));
  const reach = mix(len(REST.elbow, REST.wrist), len(UP.elbow, UP.wrist), step(.3, 1, t)) * (1 - .34 * near);
  const wrist: P = [elbow[0] + Math.cos(dir) * reach, elbow[1] + Math.sin(dir) * reach];
  const raisedFore = () => bone(c, UP.elbow, UP.wrist, elbow, wrist, mix(.86, 1, step(.5, 1, t)));

  layer(1 - step(0, .3, t), () => put('torsoC'));
  if (t > .8) layer(1, () => { bone(c, SHOULDER, UP.elbow, SHOULDER, elbow); put('upperR'); });
  layer(1 - step(.84, .97, t), () => { bone(c, SHOULDER, REST.elbow, SHOULDER, elbow); put('upperC'); });

  // the hand, hidden behind the pocket edge until it has slid out
  c.save();
  if (t < .4) {
    c.beginPath();
    for (const [x, y] of [[778, 300], [778, 980], [800, 1030], [846, 1130], [868, 1254], [1700, 1254], [1700, 300]]) c.lineTo(x, y);
    c.closePath(); c.clip();
  }
  layer(step(.8, .98, t), () => { raisedFore(); put('lining'); });
  const size = mix(.62, 1, step(.1, .8, t)) * (1 - .12 * near);
  c.translate(wrist[0], wrist[1]); c.rotate(dir - ang(UP.elbow, UP.wrist) + wave * Math.PI / 180); c.scale(size, size);
  c.translate(-UP.wrist[0], -UP.wrist[1] + 26 * (1 - step(.5, .8, t)));
  put('hand');
  c.restore();

  // the sleeve: the resting one hands over to the raised one in the fastest part of the swing
  layer(1 - step(.03, .16, t), () => { bone(c, REST.elbow, REST.wrist, elbow, wrist); put('skinC'); });
  layer(1 - step(.49, .6, t), () => { bone(c, REST.elbow, REST.wrist, elbow, wrist, mix(1, .76, step(.22, .52, t))); put('foreC'); });
  layer(step(.4, .52, t), () => { raisedFore(); put('foreR'); });
}

const RAISE = 1050, LOWER = 1050;
const WAVE = [[0, 0], [260, -11], [600, 15], [940, -11], [1280, 14], [1620, -8], [1950, 0]]; // ms, degrees
const REST_UP = 180; // a short hold before the arm comes down
export const WAVE_MS = RAISE + 1950 + REST_UP + LOWER;
const ease = (x: number) => { x = clamp(x); return x * x * x * (x * (6 * x - 15) + 10); }; // starts and stops gently

/** The whole hello at `ms`: how far the arm is raised, and the tilt of the hand. */
export function helloAt(ms: number): { t: number; wave: number } {
  // the hand starts to swing just before the arm has settled, so the two movements run into each other
  const w = ms - RAISE + 120;
  let wave = 0;
  for (let i = 1; i < WAVE.length; i++) {
    const [a, from] = WAVE[i - 1], [b, to] = WAVE[i];
    if (w >= a && w < b) { wave = mix(from, to, (1 - Math.cos(Math.PI * (w - a) / (b - a))) / 2); break; }
  }
  const down = ms - (WAVE_MS - LOWER);
  return { t: down > 0 ? 1 - ease(down / LOWER) : ease(ms / RAISE), wave };
}

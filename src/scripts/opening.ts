/**
 * Opening scene (about 4 s, once per session): the character stands still in the dark, looking at the visitor. A torch
 * finds her, a light rises from below, and that light opens into the home page around her. Only the light moves.
 *
 * Layers, back to front: `back` (2D canvas: darkness, torch beam, glow, the opening), `rays` (WebGL light rays from
 * below), `actor` (WebGL: her existing front picture, relit per pixel; the picture itself is never changed).
 */
import { particleRays } from './particle-rays';

const LENGTH = 4.1;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** Eased 0 to 1 between two moments (seconds), with no sudden start or stop. */
const ease = (a: number, b: number, t: number) => { const x = clamp((t - a) / (b - a)); return x * x * x * (x * (x * 6 - 15) + 10); };

/** The light, as a function of time. */
const direct = (t: number) => ({
  rim: ease(0, .7, t),                                       // silhouette
  torch: ease(.35, 1.6, t),
  spot: [.16 * (1 - ease(.35, 1.7, t)), .6 + .16 * ease(.35, 1.7, t), .3 + .5 * ease(.4, 1.9, t)], // x, y, radius
  beam: ease(.2, 1.3, t) * (1 - ease(1.9, 2.9, t)),          // the torch's beam in the air
  under: ease(1.7, 2.8, t),                                  // light from below
  day: ease(2.75, 3.75, t),                                  // scene light gives way to her normal look
  open: ease(2.65, 4.15, t),                                 // the light spreads over the screen
  move: ease(2.7, 3.9, t),                                   // low windows only, see `glide`
});
type Light = ReturnType<typeof direct>;

const VERT = `#version 300 es
out vec2 p;
void main() {
  vec2 q = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
  p = vec2(q.x * .5, q.y * .5 + .5);   // origin at the bottom centre of the picture, y up
  gl_Position = vec4(q, 0., 1.);
}`;

const FRAG = `#version 300 es
precision highp float;
in vec2 p;
out vec4 frag;
uniform sampler2D picture;
uniform float torch, rim, under, day;
uniform vec3 spot;

const vec2 F = vec2(.009, .805);       // between her eyes
vec4 look(vec2 q, float blur) { return textureLod(picture, vec2(q.x + .5, q.y), blur); }
float lum(vec2 q) { return dot(look(q, .6).rgb, vec3(.33)); }
float facing(vec3 n, vec3 l, float wrap) { return max(0., dot(n, l) * (1. - wrap) + wrap); }

void main() {
  vec4 px = texture(picture, vec2(p.x + .5, p.y));
  if (px.a < .004) { frag = vec4(0.); return; }
  if (day > .999) { frag = px; return; }
  vec3 skin = px.rgb / px.a;

  // Dim light swallows fine detail, so strands, and lashes get a little of it back
  vec4 soft = look(p, 1.4);
  vec3 crisp = max(vec3(0.), skin + (skin - soft.rgb / max(soft.a, .01)) * .55 * smoothstep(.9, 1., soft.a));

  // Shape: an ellipsoid head on a rounded torso, plus fine relief taken from the picture (hair strands, folds)
  vec2 h = (p - F - vec2(-.007, -.02)) / vec2(.21, .30);
  vec3 nHead = normalize(vec3(h, sqrt(max(.22, 1. - dot(h, h)))));
  vec3 nBody = normalize(vec3(p.x / .38, (p.y - .04) * 1.3, .85));
  vec3 n = mix(nBody, nHead, smoothstep(-.21, -.10, p.y - F.y));
  const float e = .003;
  vec2 relief = vec2(lum(p + vec2(e, 0.)) - lum(p - vec2(e, 0.)), lum(p + vec2(0., e)) - lum(p - vec2(0., e)));
  n = normalize(n - vec3(relief * 1.5, 0.));

  // Torch: from the upper left, a soft pool that finds her face
  const vec3 T = vec3(-.4070, .4845, .7752), U = vec3(0., -.7828, .6222);
  float pool = 1. - smoothstep(spot.z * .25, spot.z, length((p - spot.xy) * vec2(1., .82)));
  float beam = torch * (1. - .62 * under) * pool;
  vec3 light = vec3(.020, .014, .016) * rim;
  light += beam * pow(facing(n, T, .16), 1.2) * vec3(1.85, 1.64, 1.42);
  // Light from below: strongest on the chin, cheeks and chest
  light += under * mix(1.2, .72, p.y) * pow(facing(n, U, .24), 1.35) * vec3(1.95, 1.22, 1.0);
  vec3 col = crisp * light;
  // Small highlights on hair and skin
  const vec3 eye = vec3(0., 0., 1.);
  col += beam * pow(max(0., dot(n, normalize(T + eye))), 38.) * vec3(.13, .11, .09) * (.4 + skin);
  col += under * pow(max(0., dot(n, normalize(U + eye))), 26.) * vec3(.12, .07, .055) * (.4 + skin);

  // Edge light: the faint outline in the dark, then a warm one from below
  float top = 1. - look(p + vec2(-.007, .009), 1.4).a, side = 1. - look(p + vec2(.009, .005), 1.4).a;
  float low = 1. - look(p + vec2(0., -.010), 1.4).a;
  col += (top * .75 + side * .45) * rim * vec3(.34, .19, .21) * (.35 + skin);
  col += low * under * vec3(.42, .24, .19) * (.3 + skin);
  col = 1. - exp(-col * 1.28);         // soft shoulder: never blows out
  frag = vec4(mix(col, skin, day) * px.a, px.a);
}`;

function actorStage(canvas: HTMLCanvasElement, picture: HTMLImageElement) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: false, stencil: false });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.warn('Opening:', gl.getProgramInfoLog(program)); return null; }
  gl.useProgram(program);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const at = (n: string) => gl.getUniformLocation(program, n);
  const names = ['torch', 'rim', 'under', 'day'] as const;
  const loc = names.map((n) => [n, at(n)] as const), spot = at('spot');
  return {
    size(px: number) { canvas.width = canvas.height = px; gl.viewport(0, 0, px, px); },
    draw(d: Light) {
      loc.forEach(([n, l]) => gl.uniform1f(l, d[n]));
      gl.uniform3fv(spot, d.spot);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    free() { gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}

export interface OpeningParts {
  root: HTMLElement;
  /** the character's box on the home page */
  home: HTMLElement;
  basePath: string;
  /** the light starts to open: the page underneath may begin its own entrance */
  onOpen: () => void;
  /** the scene is over and the character is exactly in place */
  onEnd: () => void;
}

/** Plays the scene. Resolves to false, having changed nothing, if this browser cannot show it. */
export async function playOpening({ root, home, basePath, onOpen, onEnd }: OpeningParts): Promise<boolean> {
  const img = new Image(); img.fetchPriority = 'high';
  const picture = await Promise.race([
    // the load event, not decode(): decode() can stall for seconds while the window is covered
    new Promise<HTMLImageElement | null>((r) => { img.onload = () => r(img); img.onerror = () => r(null); img.src = `${basePath}/center.webp`; }),
    new Promise<null>((r) => setTimeout(() => r(null), 3000)),
  ]);
  if (!picture) return false;
  const back = root.querySelector<HTMLCanvasElement>('.pl-back')!, raysEl = root.querySelector<HTMLCanvasElement>('.pl-rays')!;
  const actorEl = root.querySelector<HTMLCanvasElement>('.pl-actor')!;
  const actor = actorStage(actorEl, picture), ctx = back.getContext('2d');
  if (!actor || !ctx) return false;

  const K = 0.4;                                // the backdrop is all soft gradients, so it can be drawn small
  const beam = document.createElement('canvas');
  // She stands where the page has her, so nothing moves. Where that place is mostly below the screen
  // (very low windows) she starts in view and is carried to it while the page opens (`glide`).
  let W = 0, H = 0, size = 0, x0 = 0, y0 = 0, cx = 0, gy = 0, glide = false;   // cx, gy: the point below her the light comes from
  const layout = () => {
    W = root.clientWidth; H = root.clientHeight;
    back.width = Math.ceil(W * K); back.height = Math.ceil(H * K);
    const b = home.getBoundingClientRect();
    glide = H - b.top < b.height * .7;
    size = glide ? Math.min(W * 1.2, H * .66) : b.width;
    x0 = glide ? (W - size) / 2 : b.left; y0 = glide ? H - size * .97 : b.top;
    cx = x0 + size / 2; gy = glide ? H : Math.min(H, b.bottom);
    raysEl.style.top = `${gy - H}px`;
    actorEl.style.width = actorEl.style.height = `${size}px`;
    // the screen's own sharpness, up to a little over what the picture holds
    actor.size(Math.round(Math.min(1400, size * Math.min(devicePixelRatio || 1, 3))));
    paintBeam();
  };
  /** The torch's beam in the air, from the upper left to her face: painted once, then only faded in and out. */
  const paintBeam = () => {
    beam.width = back.width; beam.height = back.height;
    const g = beam.getContext('2d');
    if (!g || !g.createConicGradient) return;
    g.scale(K, K);
    const x = cx - size * .95, y = y0 - size * .5, ty = y0 + size * .2, L = Math.hypot(cx - x, ty - y) * 1.3;
    const half = .3, wide = half / Math.PI, cone = g.createConicGradient(Math.atan2(ty - y, cx - x) - half, x, y);
    for (let i = 0; i <= 16; i++) cone.addColorStop(wide * i / 16, `rgba(236,170,146,${(.24 * Math.sin(Math.PI * i / 16) ** 2.4).toFixed(4)})`);
    cone.addColorStop(wide + .001, 'rgba(236,170,146,0)');
    g.fillStyle = cone; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'destination-in';
    const far = g.createRadialGradient(x, y, 0, x, y, L);
    far.addColorStop(0, '#000'); far.addColorStop(.35, 'rgba(0,0,0,.62)'); far.addColorStop(.7, 'rgba(0,0,0,.22)'); far.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = far; g.fillRect(0, 0, W, H);
  };

  const radial = (x: number, y: number, r: number, stops: [number, string][]) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, Math.max(1, r));
    stops.forEach(([o, c]) => g.addColorStop(o, c));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  };
  const backdrop = (d: Light, t: number) => {
    ctx.setTransform(K, 0, 0, K, 0, 0);
    ctx.globalCompositeOperation = 'copy'; ctx.fillStyle = '#080506'; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    const wall = .34 * d.torch + .05 * d.rim;   // the torch also touches the air behind her
    radial(cx - size * .06, y0 + size * .3, size * .95, [[0, `rgba(122,52,60,${wall})`], [.45, `rgba(84,30,38,${wall * .5})`], [1, 'rgba(60,20,28,0)']]);
    if (d.beam > .002) { ctx.globalAlpha = d.beam; ctx.drawImage(beam, 0, 0, W, H); ctx.globalAlpha = 1; }
    radial(cx, gy, H * (.35 + .75 * d.under), [[0, `rgba(255,190,160,${.62 * d.under})`], [.35, `rgba(205,92,98,${.34 * d.under})`], [1, 'rgba(122,38,51,0)']]);
    if (gy < H - 2) {                           // she stands above the screen's edge: a dark floor, and the light is a slit in it
      const f = ctx.createLinearGradient(0, gy, 0, H);
      f.addColorStop(0, 'rgba(8,5,6,.62)'); f.addColorStop(.5, 'rgba(8,5,6,.95)'); f.addColorStop(1, '#080506');
      ctx.fillStyle = f; ctx.fillRect(0, gy, W, H - gy);
      const slit = ctx.createLinearGradient(cx - W / 2, 0, cx + W / 2, 0), a = .9 * d.under;
      slit.addColorStop(0, 'rgba(255,190,160,0)'); slit.addColorStop(.5, `rgba(255,214,190,${a})`); slit.addColorStop(1, 'rgba(255,190,160,0)');
      ctx.fillStyle = slit; ctx.fillRect(0, gy - 1, W, 2.5);
    }
    if (d.open <= 0) return;
    const far = Math.hypot(Math.max(cx, W - cx), Math.max(gy, H - gy)), r = far * 3 * d.open * d.open + far * .12 * d.open;
    ctx.globalCompositeOperation = 'destination-out';
    radial(cx, gy, r, [[0, '#000'], [.42, '#000'], [.72, 'rgba(0,0,0,.6)'], [1, 'rgba(0,0,0,0)']]);
    ctx.globalCompositeOperation = 'source-over';
    const glow = .5 * ease(2.65, 3.1, t) * (1 - ease(3.45, 4.0, t));
    radial(cx, gy, r * 1.25, [[0, `rgba(214,96,92,${glow * .45})`], [.3, `rgba(232,112,100,${glow * .5})`], [.55, `rgba(255,158,132,${glow})`], [.78, `rgba(190,66,80,${glow * .55})`], [1, 'rgba(122,38,51,0)']]);
  };

  layout(); addEventListener('resize', layout);
  const rays = particleRays(raysEl, { color: '#c4485a', particleColor: '#f0bfa6', intensity: .8, reveal: 1.3, particles: W < 761 ? 4500 : 9000, maxRatio: 1, x: cx / W });
  // A tap, key or scroll plays the rest faster instead of cutting it off
  let rate = 1; const hurry = () => { rate = 3; };
  const ac = new AbortController(); const on = { signal: ac.signal, passive: true };
  ['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach((e) => addEventListener(e, hurry, on));

  const render = (t: number) => {
    const d = direct(t);
    backdrop(d, t);
    raysEl.style.opacity = String(1 - ease(2.8, 3.55, t));
    const b = home.getBoundingClientRect(), m = glide ? d.move : 1;
    actorEl.style.transform = `translate3d(${x0 + (b.left - x0) * m}px, ${y0 + (b.top - y0) * m}px, 0) scale(${1 + (b.width / size - 1) * m})`;
    actor.draw(d);
  };

  await new Promise<void>((done) => {
    let t = 0, last = 0, lit = false, opened = false;
    const frame = (now: number) => {
      t = Math.min(LENGTH, t + (last ? Math.min(.1, (now - last) / 1000) : 0) * rate); last = now;
      render(t);
      if (!lit) { lit = true; root.classList.add('pl-live'); }
      if (t >= 1.6 && t < 3.55) rays.open(); else if (t >= 3.55) rays.stop();
      if (!opened && t >= 3.0) { opened = true; onOpen(); }
      if (t < LENGTH) requestAnimationFrame(frame); else done();
    };
    requestAnimationFrame(frame);
  });
  ac.abort(); removeEventListener('resize', layout);
  onEnd();
  actor.free();
  return true;
}

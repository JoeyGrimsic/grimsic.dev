// The cave at the top of grimsic.dev. It is the "slabs" scene from Element's light lab, drawn live with light.js:
// three layers of blocks, one behind the other, each working out its own light and leaking a little into the next.
// The lamp follows the pointer, and pressing on rock digs through to the layer behind.
// If WebGL 2 or float render targets are missing, the hero gets the class "still" and shows element/poster.jpg instead.
(() => {
  const hero = document.querySelector('.hero'), canvas = document.getElementById('scene');
  if (!hero || !canvas) return;
  let raf = 0;
  const still = () => { cancelAnimationFrame(raf); raf = 0; hero.classList.remove('live'); hero.classList.add('still'); };
  if (typeof ElementLight == 'undefined') return still();
  const { GLX, Slabs, LOOK, growGrass, growThreads, drawGrass, drawThreads, line, h21, fbm, mix, WARM } = ElementLight;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches; // no drifting lamp, no sway: the light only moves with the pointer

  // How the rock, the air and the sky look (from the lab's slabs demo).
  const MAT = LOOK + `float extinction(int m,int s,vec2 p){ return SIG[m]; } vec3 bounce(int m,int s,ivec2 c){ return ALB[m]; } vec3 glowing(int m,int s,vec2 p){ return vec3(0); }`;
  const VIEWLOOK = `uniform vec4 uMoon;
vec3 surface(int s,int m,vec2 uv,vec2 at,int face,vec3 L){ vec2 q = groundPixel(uv); if(m==1){ float t=.86+.40*(fbm(q*vec2(.8,1.6),41)-.5); if(h21(ivec2(floor(q*8.)),43)>.965) t*=1.35; return ALB[1]*t*L; }
 if(m==4){ float a=(q.x+q.y)*.9+.7*vnoise(q*.8,71); return ALB[4]*(.5+.6*fract(a))*L; } Ground g = ground(q+vec2(0,float(s)*13.)); vec3 c = ALB[m]*g.tone*L; if(g.vein>.5) c += L*.12; return c; }
void air(int m,int s,vec2 p,float seg,vec3 L,inout vec3 C,inout vec3 T){ float a = .055*seg; C += T*a*L; T *= 1.-.25*a; }
vec3 skyColor(vec2 d,vec2 px){ float g = clamp(.5+d.y*.7,0.,1.); vec3 c = mix(vec3(.045,.075,.14),vec3(.012,.022,.055),g); vec2 q = floor(d*340.); if(h21(ivec2(q),5)>.9985) c += .5*h21(ivec2(q),6); vec2 b = floor(d*170.)/170.; c += vec3(.05,.08,.12)*smoothstep(.5,.8,fbm(b*vec2(3.,11.)+vec2(uT*.006,0),9)); c *= 1.5; vec2 m = (floor(d*uMoon.w)+.5)/uMoon.w - uMoon.xy; float r = length(m)/uMoon.z; if(r<1.){ float k = sqrt(1.-r*r); float cr = smoothstep(.35,.62,fbm(m/uMoon.z*1.7+3.,12)); c = mix(vec3(.50,.62,.95),vec3(1.,.93,.80),k)*(.24+.42*k)*(1.-.42*cr); } c += vec3(.16,.22,.36)*exp(-max(r-1.,0.)*1.7)*.42; return c; }`;

  // S is what the lab calls the shell: the canvas, its size in pixels, the quality scale and the clock.
  const S = { canvas, w: 0, h: 0, cw: 0, ch: 0, d: 1, q: 1, asp: 1, t: calm ? 1.2 : 0 }, MAX_PX = 1.75e6;
  let G, w, lines, dyn, grass, threads, ready = false;

  function build() { // a cave in front, then an arch behind an arch behind an arch
    const area = 1500, a = S.asp; let CH = Math.round(Math.sqrt(area / a)), CW = Math.round(area / CH); CW += 14; CH += 14; w.size(CW, CH);
    w.cam = [CW / 2, CH / 2 - .5, 0, .767]; const vis = CH - 14; w.cam[2] = vis / 2 / .767 + 1; w.vis = [vis * a, vis]; w.cam[1] -= vis * (a < 1 ? .22 : .07); // look a little low, so the cave sits above the words
    const cx = CW / 2, cy = CH / 2 - vis * .5 + 4, dim = Math.min(vis, vis * a), tall = mix(dim, vis, .45);
    for (let s = 0; s < 3; s++) for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
      const n = fbm(x * .17, y * .17, 3 + s) - .5, dx = (x + .5 - cx - (s - 1) * 1.2), W = [.80, .335, .17][s] * dim, Ht = [.72, .58, .36][s] * tall, X = s == 0 ? dx / (vis * a * .46) : dx / W, Y = (y + .5 - cy) / Ht;
      let solid = !(Y > -.02 && X * X + Math.max(0, Y) ** 2 + n * (s ? .45 : .95) < 1); if (s == 0 && Y > -.02 && Y < .06 && Math.abs(X) < 1.0) solid = false;
      const step = s == 0 ? Math.max(0, Math.floor((Math.abs(dx) - vis * a * .30) / 2.2)) : s == 1 ? 1 : 2; if (y < cy + step) solid = true;
      w.set(x, y, s, solid ? (s == 2 ? 3 : 2) : 0);
    }
    if (vis * a > 30) for (const [x, y, l] of [[-.36, .40, 4], [.31, .46, 5], [.40, .26, 3]]) for (let i = 0; i < l; i++) w.set(Math.round(cx + x * vis * a + i), Math.round(cy + y * vis), 0, 2);
    grass = growGrass(w, 3, 6, [0, 1, 2]); threads = growThreads(w, 5, .13, [0, 1]); w.home = [cx, cy, dim, tall];
  }

  function size() {
    const cw = hero.clientWidth, ch = hero.clientHeight; if (!cw || !ch) return;
    const d = Math.min(devicePixelRatio || 1, Math.sqrt(MAX_PX / (cw * ch))) * S.q, W = Math.max(2, Math.round(cw * d)), H = Math.max(2, Math.round(ch * d));
    if (W == S.w && H == S.h && cw == S.cw && ch == S.ch) return;
    const reshaped = cw != S.cw || ch != S.ch;
    canvas.width = S.w = W; canvas.height = S.h = H; S.cw = cw; S.ch = ch; S.d = d; S.asp = W / H;
    if (ready) { if (reshaped) build(); w.screen(); }
  }

  try {
    size(); if (!S.w) return still();
    G = GLX(canvas, false);
    const gl = G.gl, rt = G.rt; // the light needs float render targets: say so now, not with a black screen later
    G.rt = (...a) => { const r = rt(...a); if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) != gl.FRAMEBUFFER_COMPLETE) throw new Error('no float render targets'); return r; };
    w = Slabs(G, S, { mat: MAT, look: VIEWLOOK, R: 6 }); w.leak = .45; lines = w.newLines(); dyn = w.newLines();
    build(); w.screen(); ready = true;
  } catch (e) { return still(); }

  // The lamp wanders on its own until a pointer arrives, then goes to it; it drifts back a while after the pointer has gone.
  let hand = null, inside = false, lastHand = -1e9, follow = 0, digging = false, tap = null;
  const at = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * S.d, (e.clientY - r.top) * S.d]; };
  function dig(x, y) {
    const h = w.pick(x, y); if (!h) return;
    for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const X = Math.floor(h.px - .5) + i, Y = Math.floor(h.py - .5) + j; if (X > 1 && Y > 1 && X < w.CW - 2 && Y < w.CH - 1 && Math.hypot(X + .5 - h.px, Y + .5 - h.py) < .95) w.set(X, Y, h.s, 0); }
    grass = grass.filter(b => w.at(b[6], b[7] - 1, b[8]) && !w.at(b[6], b[7], b[8])); threads = threads.filter(v => w.at(v.cx, v.cy + 1, v.s));
  }
  hero.addEventListener('pointermove', e => {
    if (e.pointerType != 'mouse' && !tap) return; // a finger moves the lamp only while it is down on the scene
    hand = at(e); lastHand = performance.now(); inside = e.pointerType == 'mouse';
    if (digging) dig(...hand);
  });
  hero.addEventListener('pointerleave', () => { inside = false; });
  canvas.addEventListener('pointerdown', e => {
    if (e.pointerType == 'mouse') { if (e.button != 0) return; digging = true; hand = at(e); dig(...hand); try { canvas.setPointerCapture(e.pointerId); } catch (_) { } }
    else { const p = at(e); tap = { x: e.clientX, y: e.clientY, t: performance.now(), p }; hand = p; lastHand = tap.t; }
  });
  canvas.addEventListener('pointerup', e => { // a short touch that did not travel is a dig
    if (tap && performance.now() - tap.t < 450 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 12) dig(...tap.p);
    digging = false; tap = null;
  });
  canvas.addEventListener('pointercancel', () => { digging = false; tap = null; });
  canvas.addEventListener('mousedown', e => e.preventDefault()); // dragging to dig should not select the text on top
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); still(); });

  let lampP = [0, 0];
  function frame(dt, t) {
    const [cx, cy, dim, tall] = w.home, vw = w.vis; w.cam[0] = w.CW / 2 + Math.sin(t * .23) * 1.0;
    const auto = [cx + Math.sin(t * .37) * dim * .42, cy + tall * .30 + Math.sin(t * .74 + 1) * dim * .10];
    const want = hand && (inside || performance.now() - lastHand < 3500) ? 1 : 0; follow += (want - follow) * (1 - Math.exp(-dt * (want ? 7 : 1.3)));
    if (hand) { const p = w.unproject(hand[0], hand[1], .5); lampP = [mix(auto[0], p[0], follow), mix(auto[1], p[1], follow)]; } else lampP = auto;
    const a = [], b = [], fl = 1 + .05 * Math.sin(t * 9) + .04 * Math.sin(t * 23), z = .5;
    drawGrass(a, grass, t, .75); drawThreads(w, a, threads, t);
    w.lamp(lampP[0], lampP[1], 0, .42, WARM, 19 * fl); w.lamp(cx + 1.2, cy + tall * .17, 2, 1.6, [.45, .62, 1], .55); // the lamp, and the moon's light on the back wall
    for (let i = 0; i < 26; i++) { // motes
      const r = k => h21(i, k, 6), q = t * (.12 + .1 * r(1)) + r(2) * 9, x = cx + (r(3) - .5) * vw[0] * .8 + Math.sin(q * 2) * 1.5, y = cy + 1 + r(4) * vw[1] * .55 + Math.cos(q * 1.7 + r(5) * 5) * 1.2, s = i % 3 == 0 ? 1 : 0;
      if (w.at(x, y, s)) continue; const an = q * 5; line(a, x, y, x + .10 * Math.cos(an), y + .10 * Math.sin(an), .5 - s, .05, .05, 0, [1, .85, .65], 2.6 * (.6 + .4 * Math.sin(q * 11)));
    }
    lines.set(new Float32Array(a));
    line(b, lampP[0], lampP[1], lampP[0], lampP[1], z, .85, .85, 0, WARM, .55 * fl, 1);
    for (let i = 0; i < 5; i++) { const u = t * .6 + i * 1.257, l = .20 + .12 * Math.sin(i * 2.3); line(b, lampP[0], lampP[1], lampP[0] + Math.cos(u) * l, lampP[1] + Math.sin(u) * l, z + .02, .10, .02, 0, [1, .82, .55], 2.6); }
    dyn.set(new Float32Array(b));
    w.solve();
    const D = w.cam[2] + 2; w.draw(t, { uMoon: [(cx + .7 - w.CW / 2) / D, (cy + tall * .20 - w.cam[1]) / D, dim * .115 / D, 1 / (w.cam[3] * 2 / 150)] });
    w.ribbons(lines); w.ribbons(dyn, true); w.finish();
  }

  // Draw only while the hero is on screen. On a slow machine, draw fewer pixels.
  let last = 0, slow = 0, drawn = 0;
  function tick(now) {
    raf = requestAnimationFrame(tick);
    const gap = now - last, dt = Math.min(gap / 1000, .05);
    if (last && gap < 250) { slow = Math.max(0, slow + (gap > 22 ? 1 : -.5)); if (slow > 40 && S.q > .5) { S.q *= .8; slow = 0; size(); } }
    last = now; if (!calm) S.t += dt;
    try { frame(dt, S.t); } catch (e) { return still(); }
    if (++drawn == 4) hero.classList.add('live'); // the light settles over the first few frames
  }
  new ResizeObserver(size).observe(hero);
  new IntersectionObserver(es => {
    const on = es[es.length - 1].isIntersecting; if (hero.classList.contains('still')) return;
    if (on && !raf) { last = 0; raf = requestAnimationFrame(tick); } else if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
  }).observe(hero);
})();

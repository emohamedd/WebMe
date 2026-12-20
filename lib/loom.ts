/* One silk cloth hanging from the loom. It is a small cloth simulation drawn
   with a thread-level shader, and it is rewoven at the edge between sections. */
import * as THREE from "three";

export type Bolt = { el: HTMLElement; tex: string | null; mode: 0 | 1 | 2; c1: string; c2: string; band?: boolean };
export type LoomOptions = {
  fixed: boolean;
  host: HTMLElement;
  bolts: Bolt[];
  still: boolean;
  onReady: () => void;
  onFail: () => void;
};

const NX = 30, NY = 38, GRID = [190, 237], DEPTH = 1300, LINES = 95;

const common = /* glsl */ `
uniform float uFront, uDpr, uModeA, uModeB;
float rnd(float n){ return fract(sin(n*127.1)*43758.5453); }
`;

const vert = /* glsl */ `
out vec2 vUv; out vec3 vN;
void main(){ vUv=uv; vN=normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }
`;

const frag = /* glsl */ `
precision highp float;
in vec2 vUv; in vec3 vN; out vec4 o;
uniform sampler2D tA, tB, tBand;
uniform vec3 uA1,uA2,uB1,uB2;
uniform float uReveal, uBandA, uBandB, uTime;
${common}
float bayer2(vec2 a){ a=floor(a); return fract(a.x/2.+a.y*a.y*.75); }
float bayer8(vec2 a){ return ((bayer2(.25*a)*.25+bayer2(.5*a))*.25+bayer2(a)); }

vec3 thread(float lum, vec2 f, float w, vec3 c1, vec3 c2, float th){
  float over=step(th,lum);
  float round_=1.-pow(abs((over>.5?f.y:f.x)-.5)*2.,2.);
  vec3 c=mix(c1,c2,over)*(.72+.34*round_);
  vec3 avg=mix(c1,c2,lum)*.96;
  return mix(c,avg,smoothstep(.4,.95,w));
}
void main(){
  float y=gl_FragCoord.y/uDpr;
  float line=floor(vUv.x*${LINES}.);
  float edge=uFront+(rnd(line)-.5)*16.;
  bool isA=y>edge;
  float mode=isA?uModeA:uModeB;
  float d=abs(y-edge);
  vec2 g=vec2(${GRID[0]}.,${GRID[1]}.);
  vec2 cell=vUv*g, id=floor(cell), f=fract(cell);
  float w=max(fwidth(cell.x),fwidth(cell.y));
  float warp=1.-smoothstep(.16,.3,abs(fract(vUv.x*${LINES}.)-.5));
  vec3 c1=isA?uA1:uB1, c2=isA?uA2:uB2;
  vec2 cid=(id+.5)/g;
  float band=isA?uBandA:uBandB;

  if(mode<.5){
    /* the cloth ends here: a few loose threads, then nothing */
    vec3 k=isA?uB2:uA2;
    float len=14.+rnd(line+3.)*46.;
    if(d>len||uFront<-900.) discard;
    o=vec4(k,warp*(1.-d/len)); if(o.a<.02) discard; return;
  }

  vec3 col;
  if(mode<1.5) col=isA?texture(tA,vUv).rgb:texture(tB,vUv).rgb;
  else {
    float l=isA?textureLod(tA,cid,1.).r:textureLod(tB,cid,1.).r;
    col=thread(clamp((l-.5)*1.12+.5,0.,1.),f,w,c1,c2,(bayer8(id)+.008));
  }
  /* woven name band */
  float by=(1.-vUv.y)*g.y;
  if(band>.5){
    float b0=g.y-46., b1=g.y-12.;
    if(by>b0&&by<b1){
      float t=texelFetch(tBand,ivec2(int(id.x),33-int(by-b0)),0).r;
      float rim=step(by,b0+2.)+step(b1-2.,by);
      col=thread(max(step(.5,t),rim),f,w,vec3(.97,.94,.91),vec3(.69,.11,.35),.5);
    }
  }

  /* silk: light slides along each thread, and the two thread colours trade places with the angle */
  vec3 N=normalize(vN); if(N.z<0.) N=-N;
  vec3 V=vec3(0.,0.,1.), L=normalize(vec3(-.45,.55,.75)), H=normalize(L+V);
  vec3 B=normalize(cross(vec3(0.,1.,0.),N)), T=cross(N,B);
  float tilt=N.x*1.5+N.y*.9;
  vec3 shot=mix(c1,c2,smoothstep(-.42,.42,tilt));
  float dif=.80+.30*clamp(dot(N,L),0.,1.);
  float sT=pow(sqrt(max(0.,1.-pow(dot(T,H),2.))),46.), sB=pow(sqrt(max(0.,1.-pow(dot(B,H),2.))),30.);
  float grain=.82+.18*sin(vUv.x*g.x*6.2831)*(1.-smoothstep(.4,.9,w));
  col=mix(col,col*shot*1.9,.16);
  col*=dif;
  col+=(mix(vec3(1.),c2,.55)*sT*.17+mix(vec3(1.),c1,.35)*sB*.10)*grain;
  col+=shot*abs(tilt)*.10;

  /* selvedge */
  float ex=min(vUv.x,1.-vUv.x)*g.x;
  if(ex<2.) col=mix(c1,c2,step(.5,f.y))*dif;

  float a=1.;
  /* bare warp while a new image is being woven */
  float open=1.-smoothstep(3.,17.,d);
  if(open>0.&&uFront>-900.){ vec3 wc=mix(uA2,uB2,.5); col=mix(col,wc,open*.6); a=mix(1.,warp,open); }
  float rv=(1.-vUv.y)-uReveal*1.06+rnd(line+7.)*.035;
  if(rv>0.){ col=c2*(.8+.2*warp); a=warp*.75; }
  else if(rv>-.02) col+=.25;
  if(a<.02) discard;
  o=vec4(col,a);
}
`;

const lineVert = /* glsl */ `
in float aLine; in float aFade; out float vFade; out float vLine;
void main(){ vFade=aFade; vLine=aLine; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }
`;
const lineFrag = /* glsl */ `
precision highp float; in float vFade; in float vLine; out vec4 o;
uniform vec3 uA1,uA2,uB1,uB2; ${common}
void main(){
  float y=gl_FragCoord.y/uDpr; bool a=y>uFront;
  if((a?uModeA:uModeB)<.5) discard;
  vec3 c1=a?uA1:uB1,c2=a?uA2:uB2;
  o=vec4(mix(c1,c2,step(.5,rnd(vLine))),vFade);
}
`;

const glowVert = `out vec2 vP; void main(){ vP=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const glowFrag = /* glsl */ `
precision highp float; in vec2 vP; out vec4 o;
uniform vec3 uA1,uA2,uB1,uB2; uniform float uTime; ${common}
float box(vec2 p, vec2 b, float s){ vec2 q=abs(p)-b; float d=length(max(q,0.))+min(max(q.x,q.y),0.); return 1.-smoothstep(-s,s,d); }
void main(){
  float y=gl_FragCoord.y/uDpr; float k=smoothstep(-40.,40.,y-uFront);
  float on=mix(uModeB<.5?0.:1.,uModeA<.5?0.:1.,k);
  vec3 c1=mix(uB1,uA1,k), c2=mix(uB2,uA2,k);
  float shade=box(vP-vec2(.03,-.04),vec2(.46,.56),.16)*.34;
  float r=length(vP*vec2(1.,.92));
  float wave=.5+.5*sin(vP.x*2.6+vP.y*1.7+uTime*.35);
  float aura=smoothstep(1.,.25,r)*.42;
  vec3 col=mix(mix(c1,c2,wave),vec3(1.),.35*wave);
  vec3 c=mix(col,c1*.25,shade/(shade+aura+.001));
  float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
  o=vec4(c,max(0.,max(shade,aura)+n*.016)*on);
}
`;

export function createLoom(o: LoomOptions) {
  const canvas = document.createElement("canvas");
  canvas.className = "loom";
  canvas.setAttribute("aria-hidden", "true");
  o.host.appendChild(canvas);
  let gl: THREE.WebGLRenderer;
  try {
    gl = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  } catch {
    canvas.remove(); o.onFail(); return null;
  }
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, 100, 4000);
  cam.position.z = DEPTH;

  const u: Record<string, THREE.IUniform> = {
    tA: { value: null }, tB: { value: null }, tBand: { value: null },
    uA1: { value: new THREE.Color() }, uA2: { value: new THREE.Color() }, uB1: { value: new THREE.Color() }, uB2: { value: new THREE.Color() },
    uFront: { value: -999 }, uDpr: { value: dpr }, uModeA: { value: 0 }, uModeB: { value: 0 },
    uReveal: { value: o.still ? 1 : 0 }, uBandA: { value: 0 }, uBandB: { value: 0 }, uTime: { value: 0 },
  };
  const mat = (vertexShader: string, fragmentShader: string, depth = false) =>
    new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: u, vertexShader, fragmentShader, transparent: true, side: THREE.DoubleSide, depthWrite: depth, depthTest: depth });

  /* cloth */
  const geo = new THREE.PlaneGeometry(1, 1, NX, NY);
  const N = (NX + 1) * (NY + 1);
  const pos = geo.attributes.position.array as Float32Array;
  const old = new Float32Array(N * 3), pin = new Float32Array((NX + 1) * 3);
  const cloth = new THREE.Mesh(geo, mat(vert, frag, true));
  cloth.frustumCulled = false;
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat(glowVert, glowFrag));
  glow.position.z = -90; glow.renderOrder = -1;

  /* warp threads above, loose ends below */
  const SEG = 5;
  const lp = new Float32Array(LINES * (1 + SEG) * 6), lf = new Float32Array(LINES * (1 + SEG) * 2), ll = new Float32Array(LINES * (1 + SEG) * 2);
  const lg = new THREE.BufferGeometry();
  lg.setAttribute("position", new THREE.BufferAttribute(lp, 3).setUsage(THREE.DynamicDrawUsage));
  lg.setAttribute("aFade", new THREE.BufferAttribute(lf, 1));
  lg.setAttribute("aLine", new THREE.BufferAttribute(ll, 1));
  for (let i = 0; i < LINES; i++) for (let s = 0; s <= SEG; s++) {
    const k = (i * (SEG + 1) + s) * 2; ll[k] = ll[k + 1] = i;
    if (s === SEG) { lf[k] = .75; lf[k + 1] = .75; } else { lf[k] = .9 * (1 - s / SEG); lf[k + 1] = .9 * (1 - (s + 1) / SEG); }
  }
  const lines = new THREE.LineSegments(lg, mat(lineVert, lineFrag));
  lines.frustumCulled = false;
  scene.add(glow, cloth, lines);

  let W = 1, H = 1, vw = 1, vh = 1, cx = 0, top = 0, rx = 0, ry = 0, rd = 0, box = new DOMRect();
  const at = (i: number, j: number) => (j * (NX + 1) + i) * 3;

  function layout() {
    const r = o.host.getBoundingClientRect();
    vw = o.fixed ? document.documentElement.clientWidth : r.width;
    vh = o.fixed ? window.innerHeight : r.height;
    gl.setPixelRatio(dpr); gl.setSize(vw, vh, false); u.uDpr.value = dpr;
    cam.aspect = vw / vh; cam.fov = (2 * Math.atan(vh / 2 / DEPTH) * 180) / Math.PI; cam.updateProjectionMatrix();
    const w0 = W, h0 = H, cx0 = cx, top0 = top;
    if (o.fixed) {
      H = Math.min(vh * .78, 900, vw * .36 / .8); W = H * .8; cx = vw * .755 - vw / 2; top = vh / 2 - Math.max(96, (vh - H) * .42);
    } else { W = Math.min(vw * .8, (vh - 70) * .8); H = W / .8; cx = 0; top = vh / 2 - 26; }
    rx = W / NX; ry = H / NY; rd = Math.hypot(rx, ry);
    for (let i = 0; i <= NX; i++) {
      const t = i / NX;
      pin[i * 3] = cx + (t - .5) * W * .985; pin[i * 3 + 1] = top; pin[i * 3 + 2] = Math.sin(t * Math.PI * 4.2 + .6) * W * .022;
    }
    for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) {
      const k = at(i, j);
      if (w0 === 1) {
        pos[k] = pin[i * 3]; pos[k + 1] = top - j * ry; pos[k + 2] = pin[i * 3 + 2];
      } else { pos[k] = cx + (pos[k] - cx0) * W / w0; pos[k + 1] = top + (pos[k + 1] - top0) * H / h0; pos[k + 2] *= W / w0; }
      old[k] = pos[k]; old[k + 1] = pos[k + 1]; old[k + 2] = pos[k + 2];
    }
    glow.scale.set(W * 1.75, H * 1.5, 1); glow.position.x = cx; glow.position.y = top - H * .52;
  }

  /* pointer */
  const ptr = { x: 1e5, y: 1e5, vx: 0, vy: 0, grab: -1 };
  const toWorld = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left - vw / 2, vh / 2 - (e.clientY - r.top)]; };
  const move = (e: PointerEvent) => { const [x, y] = toWorld(e); if (ptr.x < 9e4) { ptr.vx += x - ptr.x; ptr.vy += y - ptr.y; } ptr.x = x; ptr.y = y; };
  const down = (e: PointerEvent) => {
    if (!(e.target as HTMLElement).closest?.("[data-grab]") || paused) return;
    const [x, y] = toWorld(e); let best = (W * .12) ** 2;
    for (let n = NX + 1; n < N; n++) { const d = (pos[n * 3] - x) ** 2 + (pos[n * 3 + 1] - y) ** 2; if (d < best) { best = d; ptr.grab = n; } }
    ptr.x = x; ptr.y = y;
  };
  const up = () => { ptr.grab = -1; };
  const leave = () => { ptr.x = ptr.y = 1e5; };
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerdown", down, { passive: true });
  window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
  document.addEventListener("pointerleave", leave);

  let kick = 0, t = 0;
  function step(wind: number) {
    t += 1 / 60;
    const R = W * .26, q0 = W / 540, sp = Math.min(40, Math.hypot(ptr.vx, ptr.vy));
    for (let j = 1; j <= NY; j++) {
      const fall = j / NY;
      for (let i = 0; i <= NX; i++) {
        const k = at(i, j);
        let vx = (pos[k] - old[k]) * .978, vy = (pos[k + 1] - old[k + 1]) * .978, vz = (pos[k + 2] - old[k + 2]) * .972;
        old[k] = pos[k]; old[k + 1] = pos[k + 1]; old[k + 2] = pos[k + 2];
        const a = i / NX;
        vy -= .32 * q0;
        vz += q0 * wind * fall * (.075 * Math.sin(t * .9 + a * 5. - fall * 3.2) + .045 * Math.sin(t * 1.7 - a * 8. + fall * 5.)) ;
        vx += q0 * wind * .018 * Math.sin(t * .6 + fall * 4.) * fall;
        vz += kick * fall * .05 * Math.cos(a * 4. + fall * 3.);
        vy += kick * .012 * fall;
        vz -= pos[k + 2] * .0045;
        vx += (cx + (a - .5) * W - pos[k]) * .0035;
        const dx = pos[k] - ptr.x, dy = pos[k + 1] - ptr.y, d = Math.hypot(dx, dy);
        if (d < R) { const q = (1 - d / R) ** 2; vz -= q * q0 * (.35 + sp * .16); vx += q * ptr.vx * .06; vy += q * ptr.vy * .06; }
        pos[k] += vx; pos[k + 1] += vy; pos[k + 2] += vz;
      }
    }
    ptr.vx *= .6; ptr.vy *= .6; kick *= .9;
    for (let it = 0; it < 7; it++) {
      for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) {
        const k = at(i, j);
        if (i < NX) link(k, k + 3, rx, j === 0, j === 0);
        if (j < NY) { const b = k + (NX + 1) * 3; link(k, b, ry, j === 0, false); if (i < NX) link(k, b + 3, rd, j === 0, false, .35); if (i > 0) link(k, b - 3, rd, j === 0, false, .35); }
      }
      if (ptr.grab >= 0) {
        const k = ptr.grab * 3, i = ptr.grab % (NX + 1), j = Math.floor(ptr.grab / (NX + 1));
        const hx = cx + (i / NX - .5) * W, hy = top - j * ry, m = W * .42, q = Math.hypot(ptr.x - hx, ptr.y - hy), s = q > m ? m / q : 1;
        pos[k] = hx + (ptr.x - hx) * s; pos[k + 1] = hy + (ptr.y - hy) * s; pos[k + 2] = W * .12;
      }
      for (let i = 0; i <= NX; i++) { pos[i * 3] = pin[i * 3]; pos[i * 3 + 1] = pin[i * 3 + 1]; pos[i * 3 + 2] = pin[i * 3 + 2]; }
    }
  }
  function link(a: number, b: number, len: number, fa: boolean, fb: boolean, stiff = 1) {
    const dx = pos[b] - pos[a], dy = pos[b + 1] - pos[a + 1], dz = pos[b + 2] - pos[a + 2];
    const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1, q = ((d - len) / d) * stiff;
    const wa = fa ? 0 : fb ? 1 : .5, wb = fb ? 0 : fa ? 1 : .5;
    pos[a] += dx * q * wa; pos[a + 1] += dy * q * wa; pos[a + 2] += dz * q * wa;
    pos[b] -= dx * q * wb; pos[b + 1] -= dy * q * wb; pos[b + 2] -= dz * q * wb;
  }
  function threads() {
    for (let i = 0; i < LINES; i++) {
      const s = ((i + .5) / LINES) * NX, a = Math.floor(s), f = s - a;
      const b = at(a, NY), c = at(Math.min(NX, a + 1), NY);
      let x = pos[b] + (pos[c] - pos[b]) * f, y = pos[b + 1] + (pos[c + 1] - pos[b + 1]) * f, z = pos[b + 2] + (pos[c + 2] - pos[b + 2]) * f;
      const len = H * (.045 + .022 * Math.abs(Math.sin(i * 12.9)));
      for (let q = 0; q < SEG; q++) {
        const k = (i * (SEG + 1) + q) * 6; lp[k] = x; lp[k + 1] = y; lp[k + 2] = z;
        x += Math.sin(t * 1.1 + i * .5 + q * .7) * .55 * (q + 1) * .5; y -= len / SEG; z *= .96;
        lp[k + 3] = x; lp[k + 4] = y; lp[k + 5] = z;
      }
      const k = (i * (SEG + 1) + SEG) * 6, pa = a * 3, pb = Math.min(NX, a + 1) * 3;
      const px = pin[pa] + (pin[pb] - pin[pa]) * f, pz = pin[pa + 2] + (pin[pb + 2] - pin[pa + 2]) * f;
      lp[k] = px; lp[k + 1] = top; lp[k + 2] = pz; lp[k + 3] = px; lp[k + 4] = vh / 2 + 60; lp[k + 5] = 0;
    }
    lg.attributes.position.needsUpdate = true;
  }

  /* textures */
  const cache = new Map<string, THREE.Texture>(), loader = new THREE.TextureLoader();
  const load = (src: string) => {
    let x = cache.get(src);
    if (!x) {
      x = loader.load(src, () => { dirty = true; });
      x.colorSpace = THREE.NoColorSpace; x.generateMipmaps = true; x.minFilter = THREE.LinearMipmapLinearFilter; x.anisotropy = 4;
      cache.set(src, x);
    }
    return x;
  };
  const blank = new THREE.DataTexture(new Uint8Array([160, 160, 160, 255]), 1, 1); blank.needsUpdate = true;
  u.tA.value = u.tB.value = blank;

  /* name band */
  const bc = document.createElement("canvas"); bc.width = GRID[0]; bc.height = 34;
  const bt = new THREE.CanvasTexture(bc); bt.minFilter = bt.magFilter = THREE.NearestFilter; bt.generateMipmaps = false; bt.flipY = true; bt.colorSpace = THREE.NoColorSpace;
  u.tBand.value = bt;
  let word = "";
  function weave(text: string) {
    word = text.trim().slice(0, 28);
    const g = bc.getContext("2d")!, fam = getComputedStyle(document.body).fontFamily;
    g.fillStyle = "#000"; g.fillRect(0, 0, bc.width, 34); g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle";
    let size = 27; do { g.font = `800 ${size}px ${fam}`; size -= 1; } while (g.measureText(word).width > GRID[0] - 16 && size > 7);
    g.fillText(word, GRID[0] / 2, 18); bt.needsUpdate = true; dirty = true;
  }

  const setC = (c: THREE.IUniform, v: string) => { const n = parseInt(v.slice(1), 16); (c.value as THREE.Color).setRGB((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, THREE.ColorManagement.workingColorSpace); };
  let live = false;
  function pick() {
    const r = canvas.getBoundingClientRect(), t0 = o.fixed ? 60 : 0;
    let a = -1, b = -1, edge = -999;
    for (let i = 0; i < o.bolts.length; i++) {
      const q = o.bolts[i].el.getBoundingClientRect(), y0 = q.top - r.top, y1 = q.bottom - r.top;
      if (y1 <= t0 || y0 >= vh) continue;
      if (a < 0) a = i; else if (b < 0) { b = i; edge = vh - y0; }
      if (o.fixed && q.top < vh * 1.6 && o.bolts[i].tex) load(o.bolts[i].tex!);
    }
    for (const i of [a, b]) if (i >= 0 && i + 1 < o.bolts.length && o.bolts[i + 1].tex) load(o.bolts[i + 1].tex!);
    const put = (i: number, s: "A" | "B") => {
      const p = i >= 0 ? o.bolts[i] : null;
      u["uMode" + s].value = p?.tex ? p.mode : 0;
      if (!p) return;
      if (p.tex) u["t" + s].value = load(p.tex);
      setC(u[`u${s}1`], p.c1); setC(u[`u${s}2`], p.c2);
      u["uBand" + s].value = p.band && word ? 1 : 0;
    };
    if (b < 0) b = a;
    put(a, "A"); put(b, "B"); u.uFront.value = edge;
    const was = live;
    live = a >= 0 && (u.uModeA.value > 0 || u.uModeB.value > 0);
    if (was !== live) document.documentElement.classList.toggle("loom-live", live);
  }

  let paused = o.still, dirty = true, raf = 0, last = 0, acc = 0, sy = window.scrollY, born = 0, slow = 0, frames = 0, stop = false, cleared = false, seen = true;
  const io = new IntersectionObserver((e) => { seen = e[0].isIntersecting; if (!seen && live) { live = false; document.documentElement.classList.remove("loom-live"); } }); io.observe(canvas);
  layout(); pick();
  for (let i = 0; i < (paused ? 160 : 60); i++) step(paused ? .5 : .6);

  function frame(now: number) {
    if (stop) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(60, now - last || 16); last = now;
    const s = window.scrollY, ds = s - sy; sy = s;
    if (ds) dirty = true;
    if (!seen || document.hidden || (paused && !dirty)) return;
    pick();
    if (!live) { if (!cleared) { gl.clear(); cleared = true; } dirty = false; return; }
    cleared = false;
    const main = (o.bolts[0].tex && cache.get(o.bolts[0].tex)?.image) as unknown;
    if (!paused) {
      kick = Math.max(-26, Math.min(26, kick + ds * .05 * (W / 540)));
      acc += dt; let n = 0; while (acc >= 16.6 && n < 2) { step(1); acc -= 16.6; n++; } if (n === 2) acc = 0;
      if (main && !born) born = now;
      if (born) u.uReveal.value = Math.min(1, (now - born) / 1500);
      u.uTime.value = t;
      if (++frames > 30 && dt < 59) { slow = slow * .95 + dt * .05; if (slow > 25 && frames > 120 && dpr > 1) { dpr = Math.max(1, dpr - .5); frames = 30; slow = 16; layout(); } }
    } else u.uReveal.value = 1;
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); threads();
    gl.render(scene, cam);
    if (main && !ready) { ready = true; o.onReady(); }
    dirty = false;
  }
  let ready = false;
  raf = requestAnimationFrame(frame);
  const ro = new ResizeObserver(() => { layout(); dirty = true; });
  ro.observe(o.fixed ? document.documentElement : o.host);
  const onResize = () => { layout(); dirty = true; };
  window.addEventListener("resize", onResize);
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); api.destroy(); o.onFail(); });

  const api = {
    weave,
    pause(p: boolean) { paused = p; dirty = true; ptr.grab = -1; },
    destroy() {
      stop = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      window.removeEventListener("resize", onResize); window.removeEventListener("pointermove", move); window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); document.removeEventListener("pointerleave", leave);
      cache.forEach((x) => x.dispose()); geo.dispose(); lg.dispose(); bt.dispose(); gl.dispose(); canvas.remove(); document.documentElement.classList.remove("loom-live");
    },
  };
  return api;
}
export type LoomApi = NonNullable<ReturnType<typeof createLoom>>;

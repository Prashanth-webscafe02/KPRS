// Homepage assembly section: the shared procedural transformer taken apart and
// put back together as the reader scrolls.
//
// Adapted from anatomyScene.ts (same model, keyframe idea, ghosted tank walls
// and demand rendering) with three differences:
//  - no pinning: the section scrolls normally and a sticky column holds the
//    canvas, so page scroll is never captured (progress comes from setProgress);
//  - a perspective camera and the hero's paper light rig, so the machine looks
//    the same as in the hero above it;
//  - several labels per step, each with a connector line to a point on the model.
//
// The model is ILLUSTRATIVE (see three/homeHero.ts). Frames are drawn only when
// the smoothed progress changes, while the canvas is on screen.
import * as THREE from 'three';
import { buildTransformer } from './transformer';
import { createStage, compileInBackground, project, lerp, smooth } from './stage';
import type { AssemblyAnchor } from '@/content/assembly';

interface Key { rad: number; cover: number; walls: number; wind: number; yoke: number; hv: number; yaw: number; pitch: number; zoom: number; ty: number }

// One pose per step (content/assembly.ts). Units: metres / radians.
const KEYS: Key[] = [
  { rad: 0,   cover: 0,   walls: 0, wind: 0,   yoke: 0,   hv: 0, yaw: -.62, pitch: .2,  zoom: 1,    ty: 0 },
  { rad: .35, cover: 1.4, walls: 0, wind: 0,   yoke: 0,   hv: 0, yaw: -.4,  pitch: .28, zoom: 1.04, ty: .6 },
  { rad: .55, cover: 2.1, walls: 1, wind: 0,   yoke: 0,   hv: 0, yaw: -.22, pitch: .28, zoom: 1.02, ty: .8 },
  { rad: .55, cover: 2.6, walls: 1, wind: 1.5, yoke: 2.3, hv: 0, yaw: .3,   pitch: .22, zoom: 1.12, ty: 1.35 },
  { rad: .55, cover: 2.6, walls: 1, wind: 0,   yoke: 1.1, hv: 1, yaw: -.5,  pitch: .2,  zoom: 1.04, ty: 1.0 },
  { rad: 0,   cover: 0,   walls: 0, wind: 0,   yoke: 0,   hv: 0, yaw: -.95, pitch: .18, zoom: 1,    ty: 0 },
];
const HOLD = .3; // share of each step spent holding its pose

function sample(f: number): Key {
  const i = Math.min(KEYS.length - 2, Math.max(0, Math.floor(f)));
  let t = f - i;
  t = smooth(Math.min(1, Math.max(0, (t - HOLD / 2) / (1 - HOLD))));
  const a = KEYS[i], b = KEYS[i + 1];
  const o = {} as Key;
  (Object.keys(a) as (keyof Key)[]).forEach(k => { o[k] = lerp(a[k], b[k], t); });
  return o;
}

export interface AssemblyOptions {
  canvas: HTMLCanvasElement;
  /** Label elements: data-step (index) and data-anchor (AssemblyAnchor). */
  labels: HTMLElement[];
  leaders: SVGSVGElement;
  reduced: boolean;
  onReady: () => void;
}

export function createAssemblyScene({ canvas, labels, leaders: svg, reduced, onReady }: AssemblyOptions) {
  const stage = createStage(canvas, { alpha: true, envIntensity: .45 });
  const { renderer, scene, camera, size } = stage;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  stage.resize();
  renderer.setClearColor(0x000000, 0);
  renderer.toneMappingExposure = 1.02;

  const T = buildTransformer({ tone: 'paper', ghostLines: true });
  T.M.paint.color.set(0x7b8a93);
  T.M.fin.color.set(0x74838c);
  for (const bank of T.radiators) {
    const fan = bank.userData.fan as THREE.Group | undefined;
    if (fan) fan.visible = false;
  }
  const box = new THREE.Box3().setFromObject(T.root);
  const centre = box.getCenter(new THREE.Vector3());
  T.root.position.set(-centre.x, 0, -centre.z);
  scene.add(T.root);
  const radius = box.getBoundingSphere(new THREE.Sphere()).radius;
  const aim = new THREE.Vector3(0, centre.y * .9, 0);

  // walls share one transparent material so they can ghost to a line drawing
  const wallMat = T.M.paint.clone();
  wallMat.transparent = true;
  Object.values(T.walls).forEach(w => w.traverse(o => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).material = wallMat; }));
  T.lineMaterial!.color.set(0x0b2341);

  /* anchors: the model's own, plus four for the inside */
  const add = (parent: THREE.Object3D, x: number, y: number, z: number) => {
    const a = new THREE.Object3D(); a.position.set(x, y, z); parent.add(a); return a;
  };
  const anchors: Record<AssemblyAnchor, THREE.Object3D> = {
    conservator: T.anchors.conservator,
    bushing: T.anchors.bushing,
    radiator: T.anchors.radiator,
    tank: T.anchors.tank,
    cover: T.anchors.cover,
    core: T.anchors.core,
    yoke: add(T.yokeT, .9, .15, .25),
    winding: T.anchors.winding,
    hv: add(T.hvCoils[2], .35, .2, .38),
    lv: add(T.windings[1], 0, .05, .35),
    barrier: add(T.windings[0], .27, -.35, .27),
  };

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ color: 0x0b2341, opacity: .18 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const hemi = new THREE.HemisphereLight(0xf4f1ea, 0x7d786e, .85);
  const key = new THREE.DirectionalLight(0xfff3e4, 3.1);
  key.position.set(-6, 12, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -7, right: 7, top: 10, bottom: -3, near: .5, far: 45 });
  key.shadow.bias = -.0005; key.shadow.normalBias = .03;
  const rim = new THREE.DirectionalLight(0xd9e8f4, 1.5); rim.position.set(7, 5, -6);
  scene.add(hemi, key, rim);

  /* camera: fitted to the opened-up machine, so lifted parts stay in frame */
  const fitDistance = () => {
    const v = THREE.MathUtils.degToRad(camera.fov) / 2;
    const h = Math.atan(Math.tan(v) * camera.aspect);
    return (radius * 1.22 / Math.sin(Math.min(v, h))) * .9;
  };
  let dist = fitDistance();
  const look = new THREE.Vector3();

  /* labels and connector lines */
  const lines = labels.map(() => {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.innerHTML = '<polyline/><circle r="3"/>';
    svg.appendChild(g);
    return { g, poly: g.querySelector('polyline')!, dot: g.querySelector('circle')! };
  });
  const meta = labels.map(el => ({ step: Number(el.dataset.step), anchor: el.dataset.anchor as AssemblyAnchor, w: -1, on: false }));
  const measure = () => meta.forEach((m, i) => { m.w = labels[i].offsetWidth; });

  const { walls, radiators, cover, windings, hvCoils, yokeT } = T;
  const hvLift = [.55, 1.45, .25];
  function apply(k: Key) {
    const wo = k.walls * .55;
    walls.front.position.z = walls.front.userData.home.z + wo;
    walls.back.position.z = walls.back.userData.home.z - wo;
    walls.left.position.x = walls.left.userData.home.x - wo;
    walls.right.position.x = walls.right.userData.home.x + wo;
    wallMat.opacity = 1 - k.walls * .93;
    wallMat.depthWrite = k.walls < .5;
    T.lineMaterial!.opacity = k.walls * .6;
    T.lines!.children.forEach(l => {
      const w = walls[l.userData.wall as keyof typeof walls];
      if (w) l.position.copy(w.position);
      else l.position.y = T.dims.base + T.dims.H + .035 + k.cover;
    });
    radiators.forEach(r => { r.position.x = r.userData.home.x + r.userData.side * (k.rad + wo); });
    cover.position.y = cover.userData.home.y + k.cover;
    yokeT.position.y = yokeT.userData.home.y + k.yoke;
    windings.forEach((w, i) => { w.position.y = w.userData.home.y + k.wind * (1 + i * .06); });
    hvCoils.forEach((h, i) => { h.position.y = k.hv * hvLift[i]; });
  }

  const S = { p: 0, sp: 0, drawn: NaN };
  let dirty = true;
  const steps = KEYS.length;

  function draw() {
    dirty = false;
    S.drawn = S.sp;
    const f = S.sp * (steps - 1);
    const k = sample(f);
    apply(k);
    look.set(aim.x, aim.y + k.ty, aim.z);
    const d = dist * k.zoom;
    camera.position.set(
      look.x + Math.sin(k.yaw) * Math.cos(k.pitch) * d,
      look.y + Math.sin(k.pitch) * d,
      look.z + Math.cos(k.yaw) * Math.cos(k.pitch) * d,
    );
    camera.lookAt(look);
    camera.updateMatrixWorld();
    renderer.render(scene, camera);

    // labels belong to the nearest step and show only while its pose holds
    const near = Math.round(f);
    const held = Math.abs(f - near) < .32;
    if (meta.some(m => m.w < 0)) measure();
    const placed: { i: number; a: { x: number; y: number }; right: boolean; ly: number }[] = [];
    meta.forEach((m, i) => {
      const on = held && m.step === near;
      if (on !== m.on) { m.on = on; labels[i].classList.toggle('is-on', on); lines[i].g.classList.toggle('is-on', on); }
      if (!on) return;
      const a = project(anchors[m.anchor], camera, size);
      placed.push({ i, a, right: a.x > size.w * .5, ly: Math.max(24, a.y - 46) });
    });
    // keep labels on the same side at least GAP px apart vertically
    const GAP = 32;
    for (const side of [true, false]) {
      const col = placed.filter(q => q.right === side).sort((x, y) => x.ly - y.ly);
      for (let j = 1; j < col.length; j++) col[j].ly = Math.max(col[j].ly, col[j - 1].ly + GAP);
    }
    for (const { i, a, right, ly } of placed) {
      const m = meta[i];
      const lx = right ? Math.min(size.w - 16, a.x + 70) : Math.max(16, a.x - 70);
      const tx = right ? Math.min(lx + 8, size.w - m.w - 8) : Math.max(8, lx - 8 - m.w);
      labels[i].style.transform = `translate(${tx.toFixed(1)}px, ${(ly - 11).toFixed(1)}px)`;
      lines[i].poly.setAttribute('points', `${a.x.toFixed(1)},${a.y.toFixed(1)} ${(a.x + (lx - a.x) * .45).toFixed(1)},${ly.toFixed(1)} ${lx.toFixed(1)},${ly.toFixed(1)}`);
      lines[i].dot.setAttribute('cx', a.x.toFixed(1)); lines[i].dot.setAttribute('cy', a.y.toFixed(1));
    }
  }

  /* demand loop: runs only while the smoothed progress is still moving */
  let raf = 0, last = 0, ready = false, inView = false;
  const EPS = 1e-5;
  const frame = (now: number) => {
    raf = 0;
    const dt = last ? Math.min((now - last) / 1000, .05) : 1 / 60;
    last = now;
    S.sp = reduced ? S.p : S.sp + (S.p - S.sp) * (1 - Math.pow(1 - .1, dt * 60));
    if (Math.abs(S.p - S.sp) < EPS) S.sp = S.p;
    if (dirty || Math.abs(S.sp - S.drawn) >= EPS) draw();
    if (inView && S.sp !== S.p) raf = requestAnimationFrame(frame);
    else last = 0;
  };
  const kick = () => { if (ready && inView && !raf) raf = requestAnimationFrame(frame); };
  const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) dirty = true; kick(); }, { rootMargin: '10% 0px' });
  io.observe(canvas);
  const onResize = () => { dist = fitDistance(); meta.forEach(m => { m.w = -1; }); dirty = true; kick(); };
  window.addEventListener('resize', onResize);
  document.fonts?.ready.then(() => { meta.forEach(m => { m.w = -1; }); dirty = true; kick(); });

  apply(KEYS[0]);
  const compile = compileInBackground(renderer, scene, camera);
  compile.promise.then(ok => {
    if (!ok) return;
    ready = true;
    dirty = true;
    onReady();
    kick();
  });

  return {
    /** Section progress, 0 at the first step, 1 at the last. */
    setProgress(p: number) { S.p = Math.min(1, Math.max(0, p)); kick(); },
    dispose() {
      cancelAnimationFrame(raf);
      io.disconnect();
      compile.cancel();
      window.removeEventListener('resize', onResize);
      lines.forEach(l => l.g.remove());
      labels.forEach(el => { el.classList.remove('is-on'); el.style.removeProperty('transform'); });
      wallMat.dispose();
      key.shadow.map?.dispose();
      stage.dispose();
    },
  };
}

// Homepage hero: the shared procedural power transformer, standing on the page.
//
// Reuses buildTransformer / createStage / compileInBackground. Studio-style
// industrial light on the warm paper surface: a raking key with one soft shadow,
// a cool rim and a low fill. Lights and model never move; only the camera
// orbits, so the shadow map is drawn once and never updated.
//
// Motion: a slow, bounded sweep of the camera (the front stays in view; the
// machine never spins round to show its back) plus a small pointer offset on
// fine-pointer devices. Frames are drawn only while the canvas is on screen and
// the tab is visible. With reduced motion a single still frame is drawn.
//
// The model is ILLUSTRATIVE: the generic three-phase oil-immersed transformer
// used across the site, finished in admiralty grey as KPRS publishes (IS 5,
// shade 631). ONAF fans are hidden (not in the published KPRS specification);
// the core and windings are hidden here because the tank never opens.
import * as THREE from 'three';
import { buildTransformer } from './transformer';
import { createStage, compileInBackground } from './stage';

export interface HomeHeroOptions {
  canvas: HTMLCanvasElement;
  reduced: boolean;
  pointer: boolean;
  onReady: () => void;
}

const BASE_YAW = -.62;  // three-quarter view, HV side towards the viewer
const SWEEP = .42;      // ± radians of the slow sweep
const PERIOD = 46;      // seconds for one full sweep cycle

export function createHomeHero({ canvas, reduced, pointer, onReady }: HomeHeroOptions) {
  const stage = createStage(canvas, { alpha: true, envIntensity: .45 });
  const { renderer, scene, camera } = stage;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  stage.resize();
  renderer.setClearColor(0x000000, 0);
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.autoUpdate = false;

  const T = buildTransformer({ tone: 'paper' });
  T.active.visible = false;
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
  const aim = new THREE.Vector3(0, centre.y * .72, 0);

  // ground: shadow only, so the page surface shows through
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ color: 0x0b2341, opacity: .2 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  const hemi = new THREE.HemisphereLight(0xf4f1ea, 0x7d786e, .85);
  const key = new THREE.DirectionalLight(0xfff3e4, 3.1);
  key.position.set(-6, 10, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 7, bottom: -3, near: .5, far: 40 });
  key.shadow.bias = -.0005; key.shadow.normalBias = .03;
  key.shadow.radius = 6;
  const rim = new THREE.DirectionalLight(0xd9e8f4, 1.5); rim.position.set(7, 5, -6);
  scene.add(hemi, key, rim);

  /* camera */
  const fitDistance = () => {
    const v = THREE.MathUtils.degToRad(camera.fov) / 2;
    const h = Math.atan(Math.tan(v) * camera.aspect);
    return (radius / Math.sin(Math.min(v, h))) * 1.02;
  };
  let dist = fitDistance();
  const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
  let intro = reduced ? 1 : 0;      // linear 0→1 over the entrance
  function place(t: number, e: number) {
    const sweep = reduced ? 0 : Math.sin((t / PERIOD) * Math.PI * 2) * SWEEP;
    const yaw = BASE_YAW + sweep + ptr.sx * .22 - (1 - e) * .35;
    const pitch = .2 - ptr.sy * .07;
    const d = dist * (1 + (1 - e) * .12);
    camera.position.set(aim.x + Math.sin(yaw) * Math.cos(pitch) * d, aim.y + Math.sin(pitch) * d, aim.z + Math.cos(yaw) * Math.cos(pitch) * d);
    camera.lookAt(aim);
  }

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    ptr.x = e.clientX / window.innerWidth - .5;
    ptr.y = e.clientY / window.innerHeight - .5;
  };
  if (pointer && !reduced) window.addEventListener('pointermove', onMove, { passive: true });

  /* demand loop: runs while visible on screen and in a visible tab */
  let playing = false;
  let raf = 0, ready = false, inView = false, start = 0, last = 0;
  const frame = (now: number) => {
    raf = 0;
    if (!start) start = now;
    const dt = last ? Math.min((now - last) / 1000, .05) : 1 / 60;
    last = now;
    const k = 1 - Math.pow(1 - .06, dt * 60);
    ptr.sx += (ptr.x - ptr.sx) * k; ptr.sy += (ptr.y - ptr.sy) * k;
    if (playing && intro < 1) intro = Math.min(1, intro + dt / 2.2);
    place((now - start) / 1000, 1 - Math.pow(1 - intro, 3));
    renderer.render(scene, camera);
    if (!reduced && inView && !document.hidden) raf = requestAnimationFrame(frame);
    else last = 0;
  };
  const kick = () => { if (ready && inView && !document.hidden && !raf) raf = requestAnimationFrame(frame); };
  const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; kick(); }, { threshold: 0 });
  io.observe(canvas);
  const onVis = () => kick();
  document.addEventListener('visibilitychange', onVis);
  const onResize = () => { dist = fitDistance(); if (ready && reduced) { place(0, 1); renderer.render(scene, camera); } kick(); };
  window.addEventListener('resize', onResize);

  place(0, reduced ? 1 : 0);
  const compile = compileInBackground(renderer, scene, camera);
  compile.promise.then(ok => {
    if (!ok) return;
    ready = true;
    renderer.shadowMap.needsUpdate = true;
    onReady();
    kick();
  });

  return {
    /** Starts the entrance (after the preloader has gone). */
    play() { playing = true; start = 0; kick(); },
    dispose() {
      cancelAnimationFrame(raf);
      io.disconnect();
      compile.cancel();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      key.shadow.map?.dispose();
      stage.dispose();
    },
  };
}

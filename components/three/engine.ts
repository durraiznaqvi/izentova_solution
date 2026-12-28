/**
 * One WebGL context shared by every 3D view on the page. Each view renders into
 * a corner of an off-screen canvas, which is then copied to the view's own 2D
 * canvas. Views only render while on screen.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { builders, composite, type Art, type Kind, type SceneModel } from "./models";

export type View = { setActive: (i: number) => void; destroy: () => void };
export type ViewOptions = {
  canvas: HTMLCanvasElement;
  kind: Kind | Art | "hero" | "diagram";
  order?: Kind[];
  /** Element whose pointer movement steers the view. */
  pointerArea: HTMLElement;
  still: boolean;
  onReady: () => void;
  onLost: () => void;
  onLabels?: (points: { x: number; y: number }[]) => void;
  onHover?: (i: number) => void;
  onSelect?: (i: number) => void;
};

type Live = { frame: (now: number) => void };

let renderer: THREE.WebGLRenderer | null = null;
let environment: THREE.Texture | null = null;
const live = new Set<Live>();
const lost = new Set<() => void>();
let raf = 0;

function getRenderer() {
  if (renderer) return renderer;
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  r.setPixelRatio(1);
  r.setSize(2, 2, false);
  r.toneMapping = THREE.NeutralToneMapping;
  r.shadowMap.enabled = true;
  r.shadowMap.type = THREE.PCFShadowMap;
  r.setClearColor(0xffffff, 0);
  r.domElement.addEventListener("webglcontextlost", () => lost.forEach((f) => f()));
  const pmrem = new THREE.PMREMGenerator(r);
  environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  renderer = r;
  return r;
}

function loop(now: number) {
  live.forEach((v) => v.frame(now));
  raf = live.size ? requestAnimationFrame(loop) : 0;
}

export function createView(o: ViewOptions): View {
  const gl = getRenderer();
  const ctx = o.canvas.getContext("2d");
  if (!ctx) throw new Error("2d canvas unavailable");

  const big = o.kind === "hero" || o.kind === "diagram";
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const scene = new THREE.Scene();
  scene.environment = environment;
  scene.environmentIntensity = 0.55;

  const model: SceneModel = big
    ? composite(o.order!, o.kind as "hero" | "diagram")
    : builders[o.kind as Kind | Art]();
  const stage = new THREE.Group();
  stage.add(model.group);
  scene.add(stage);

  const sun = new THREE.DirectionalLight(0xffffff, 1.9);
  sun.position.set(3.5, 8, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(big && !coarse ? 1024 : 512);
  sun.shadow.radius = 5;
  sun.shadow.normalBias = 0.02;
  const reach = big ? 6 : 2.4;
  Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, far: 22 });
  const rim = new THREE.DirectionalLight(0x8fd6a8, 0.9);
  rim.position.set(-5, 2, -4);
  scene.add(sun, rim, new THREE.HemisphereLight(0xffffff, 0xcfe5d7, 0.5));

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ color: 0x104523, opacity: 0.13 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.01;
  ground.receiveShadow = true;
  scene.add(ground);

  const camera = new THREE.PerspectiveCamera(big ? 30 : 28, 1, 0.1, 100);
  // radius that must stay in frame, and the point the camera looks at
  const fit = o.kind === "hero" ? 4.85 : o.kind === "diagram" ? 4.6 : 1.98;
  const focus = new THREE.Vector3(0, big ? 0.5 : 1.45, 0);
  const elevation = o.kind === "hero" ? 0.55 : o.kind === "diagram" ? 0.6 : 0.3;

  const pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };
  let inside = false;
  let visible = false;
  let width = 0;
  let height = 0;
  let last = 0;
  let ready = false;
  let slow = 0;
  let active = -1;

  const draw = (t: number) => {
    if (!width || !height) return;
    model.update(t, inside ? 1 : 0);

    const scroll = big ? Math.min(Math.max(window.scrollY / 700, 0), 1) : 0;
    const sway = o.still ? 0 : Math.sin(t * (big ? 0.16 : 0.5)) * (big ? 0.14 : 0.3);
    const base = o.kind === "hero" ? 0 : o.kind === "diagram" ? 0.1 : 0.35;
    stage.rotation.y = base + sway + eased.x * (big ? 0.22 : 0.7) + (o.kind === "hero" ? scroll * 0.35 : 0);

    const half = THREE.MathUtils.degToRad(camera.fov / 2);
    const dist = fit / Math.sin(Math.min(half, Math.atan(Math.tan(half) * camera.aspect)));
    const tilt = elevation + eased.y * 0.1 + (o.kind === "hero" ? scroll * 0.16 : 0);
    const d = dist * (o.kind === "hero" ? 0.87 : 1);
    camera.position.set(0, focus.y + Math.sin(tilt) * d, Math.cos(tilt) * d);
    camera.lookAt(focus);

    const size = gl.getSize(new THREE.Vector2());
    if (size.x < width || size.y < height) gl.setSize(Math.max(size.x, width), Math.max(size.y, height), false);
    const full = gl.getSize(new THREE.Vector2());
    gl.setViewport(0, 0, width, height);
    gl.setScissor(0, 0, width, height);
    gl.setScissorTest(true);
    gl.render(scene, camera);
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(gl.domElement, 0, full.y - height, width, height, 0, 0, width, height);

    if (model.anchors && o.onLabels) {
      stage.updateMatrixWorld();
      o.onLabels(
        model.anchors.map((a) => {
          const p = a.clone().applyMatrix4(stage.matrixWorld).project(camera);
          return { x: (p.x + 1) / 2, y: (1 - p.y) / 2 };
        })
      );
    }
    if (!ready) {
      ready = true;
      o.onReady();
    }
  };

  const item: Live = {
    frame(now) {
      // idle views run at half rate
      const step = inside || active >= 0 || (big && !coarse) ? 15 : 32;
      if (now - last < step) return;
      const gap = now - last;
      last = now;
      eased.x += (pointer.x - eased.x) * 0.08;
      eased.y += (pointer.y - eased.y) * 0.08;
      draw(now / 1000);
      // a device that cannot keep up gets a still picture instead
      slow = gap > 140 && gap < 1000 ? slow + 1 : 0;
      if (slow > 20) live.delete(item);
    },
  };

  const start = () => {
    if (!visible || document.hidden) return;
    if (o.still) return draw(1.4);
    live.add(item);
    if (!raf) raf = requestAnimationFrame(loop);
  };
  const stop = () => live.delete(item);

  const resize = () => {
    const rect = o.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 1.75);
    // offsetWidth ignores the reveal/hover transforms
    width = Math.round((o.canvas.offsetWidth || rect.width) * dpr);
    height = Math.round((o.canvas.offsetHeight || rect.height) * dpr);
    o.canvas.width = width;
    o.canvas.height = height;
    camera.aspect = width / Math.max(height, 1);
    camera.updateProjectionMatrix();
    if (visible) draw(o.still ? 1.4 : performance.now() / 1000);
  };

  const ro = new ResizeObserver(resize);
  ro.observe(o.canvas);
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) {
      resize();
      start();
    } else stop();
  }, { rootMargin: "80px" });
  io.observe(o.canvas);
  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener("visibilitychange", onVisibility);

  const ray = new THREE.Raycaster();
  const pick = (e: PointerEvent | MouseEvent) => {
    if (!model.targets) return -1;
    const r = o.canvas.getBoundingClientRect();
    ray.setFromCamera(
      new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1),
      camera
    );
    const hit = ray.intersectObjects(model.targets, true)[0];
    let node: THREE.Object3D | null = hit?.object ?? null;
    while (node && !model.targets.includes(node)) node = node.parent;
    return node ? model.targets.indexOf(node) : -1;
  };

  const move = (e: PointerEvent) => {
    if (o.still) return;
    const r = o.pointerArea.getBoundingClientRect();
    inside = true;
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = ((e.clientY - r.top) / r.height) * 2 - 1;
  };
  const leave = () => {
    inside = false;
    pointer.x = pointer.y = 0;
  };
  o.pointerArea.addEventListener("pointermove", move);
  o.pointerArea.addEventListener("pointerleave", leave);
  const hover = (e: PointerEvent) => {
    const i = pick(e);
    o.canvas.style.cursor = i >= 0 ? "pointer" : "";
    if (i >= 0) o.onHover?.(i);
  };
  const click = (e: MouseEvent) => {
    const i = pick(e);
    if (i >= 0) o.onSelect?.(i);
  };
  if (model.targets && (o.onHover || o.onSelect)) {
    o.canvas.addEventListener("pointermove", hover);
    o.canvas.addEventListener("click", click);
  }

  const onLost = () => {
    stop();
    o.onLost();
  };
  lost.add(onLost);

  return {
    setActive(i) {
      active = i;
      model.setActive?.(i);
      if (o.still && visible) {
        // let the eased highlight settle before drawing the still frame
        for (let k = 0; k < 30; k++) model.update(1.4, 0);
        draw(1.4);
      }
    },
    destroy() {
      stop();
      lost.delete(onLost);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      o.pointerArea.removeEventListener("pointermove", move);
      o.pointerArea.removeEventListener("pointerleave", leave);
      o.canvas.removeEventListener("pointermove", hover);
      o.canvas.removeEventListener("click", click);
      // materials are shared between views, so only geometry is released
      scene.traverse((n) => (n as THREE.Mesh).geometry?.dispose());
      sun.shadow.dispose();
    },
  };
}

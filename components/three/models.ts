/**
 * The six service models plus the two composite scenes, built in code so there
 * are no model files to download. Every model stands on y = 0 and fits a
 * radius of about 1.6 units.
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { Solution } from "@/data/solutions";

export type Kind = Solution["visual"];
/** Artwork for the engagement-area cards. */
export type Art = "ai-core" | "net-map" | "defense";
export type Model = { group: THREE.Group; update: (t: number, energy: number) => void };

const GREEN = 0x165d31;
const DEEP = 0x104523;
const BRIGHT = 0x2f9e5a;

const std = (color: number, extra: THREE.MeshPhysicalMaterialParameters = {}) =>
  new THREE.MeshPhysicalMaterial({ color, roughness: 0.34, metalness: 0.12, clearcoat: 0.5, clearcoatRoughness: 0.3, ...extra });

let cache: ReturnType<typeof makeMaterials> | null = null;
const makeMaterials = () => ({
  green: std(GREEN),
  deep: std(DEEP, { roughness: 0.42 }),
  white: std(0xffffff, { roughness: 0.3, metalness: 0.02 }),
  soft: std(0xbfdcca),
  steel: std(0xc9d3cd, { metalness: 0.75, roughness: 0.3 }),
  glow: std(BRIGHT, { emissive: BRIGHT, emissiveIntensity: 0.55 }),
});
const mats = () => (cache ??= makeMaterials());

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);

function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, parent: THREE.Object3D, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}
const box = (w: number, h: number, d: number, r = 0.04) => new RoundedBoxGeometry(w, h, d, 3, r);
const ball = (r: number) => new THREE.SphereGeometry(r, 24, 16);
const cyl = (r: number, h: number, seg = 24) => new THREE.CylinderGeometry(r, r, h, seg);

/** Many thin struts drawn as a single instanced mesh. */
function struts(pairs: [THREE.Vector3, THREE.Vector3][], radius: number, mat: THREE.Material, parent: THREE.Object3D) {
  const inst = new THREE.InstancedMesh(new THREE.CylinderGeometry(radius, radius, 1, 8), mat, pairs.length);
  const o = new THREE.Object3D();
  pairs.forEach(([a, b], i) => {
    const d = b.clone().sub(a);
    o.position.copy(a).addScaledVector(d, 0.5);
    o.scale.set(1, d.length(), 1);
    o.quaternion.setFromUnitVectors(UP, d.normalize());
    o.updateMatrix();
    inst.setMatrixAt(i, o.matrix);
  });
  inst.castShadow = true;
  parent.add(inst);
  return inst;
}

/** Small spheres that travel along curves: the "energy trails". */
function pulses(curves: THREE.Curve<THREE.Vector3>[], size: number, parent: THREE.Object3D, speed = 0.35) {
  const dots = curves.map(() => mesh(ball(size), mats().glow, parent));
  return (t: number) =>
    dots.forEach((d, i) => d.position.copy(curves[i].getPoint((t * speed + i * 0.37) % 1)));
}

function tube(points: THREE.Vector3[], radius: number, mat: THREE.Material, parent: THREE.Object3D) {
  const curve = new THREE.CatmullRomCurve3(points);
  mesh(new THREE.TubeGeometry(curve, 40, radius, 8), mat, parent);
  return curve;
}

function extrude(shape: THREE.Shape, depth: number, bevel: number) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 24,
  });
  g.translate(0, 0, -depth / 2);
  return g;
}

/* 01: lattice radio tower, sector antennas, signal waves, linked sites */
function telecom(): Model {
  const m = mats();
  const group = new THREE.Group();
  const leg = (i: number, h: number) => {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const r = 0.62 - (h / 2.2) * 0.48;
    return V(Math.cos(a) * r, h, Math.sin(a) * r);
  };
  const legs: [THREE.Vector3, THREE.Vector3][] = [];
  const braces: [THREE.Vector3, THREE.Vector3][] = [];
  for (let i = 0; i < 4; i++) {
    legs.push([leg(i, 0), leg(i, 2.2)]);
    for (let k = 0; k < 4; k++) {
      const h = k * 0.55;
      braces.push([leg(i, h), leg((i + 1) % 4, h + 0.55)], [leg((i + 1) % 4, h), leg(i, h + 0.55)]);
      braces.push([leg(i, h + 0.55), leg((i + 1) % 4, h + 0.55)]);
    }
  }
  struts(legs, 0.038, m.green, group);
  struts(braces, 0.014, m.green, group);
  mesh(cyl(0.27, 0.06), m.deep, group, 0, 2.22);
  mesh(cyl(0.035, 0.75), m.steel, group, 0, 2.6);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const p = mesh(box(0.13, 0.44, 0.07), m.white, group, Math.sin(a) * 0.26, 2.5, Math.cos(a) * 0.26);
    p.rotation.y = a;
  }
  mesh(ball(0.085), m.glow, group, 0, 3.0);

  const waves = [0, 1, 2].map(() => {
    const mat = new THREE.MeshBasicMaterial({ color: BRIGHT, transparent: true, depthWrite: false });
    const pair = new THREE.Group();
    for (const side of [0, Math.PI]) {
      const arc = new THREE.Mesh(new THREE.TorusGeometry(1, 0.018, 8, 40, Math.PI / 2.4), mat);
      arc.rotation.z = side - Math.PI / 4.8;
      pair.add(arc);
    }
    pair.position.y = 3.0;
    group.add(pair);
    return { pair, mat };
  });

  const sites = [V(-1.35, 0.14, 0.55), V(1.3, 0.14, 0.75), V(0.85, 0.14, -1.15), V(-0.9, 0.14, -1.05)];
  const links = sites.map((s) => {
    mesh(cyl(0.2, 0.09), m.white, group, s.x, 0.045, s.z);
    mesh(ball(0.11), m.green, group, s.x, 0.19, s.z);
    return tube([V(0, 0.08, 0), s.clone().multiplyScalar(0.55).setY(0.36), s], 0.014, m.soft, group);
  });
  const flow = pulses(links, 0.045, group);
  for (const [x, z] of [[1.3, -0.15], [-1.3, -0.3]]) {
    mesh(box(0.3, 0.44, 0.26), m.white, group, x, 0.22, z);
    for (let k = 0; k < 3; k++) mesh(box(0.18, 0.03, 0.02, 0.006), m.green, group, x, 0.13 + k * 0.1, z + 0.135);
  }

  return {
    group,
    update(t) {
      waves.forEach(({ pair, mat }, i) => {
        const k = (t * 0.45 + i / 3) % 1;
        pair.scale.setScalar(0.25 + k * 0.85);
        mat.opacity = (1 - k) * 0.85;
      });
      flow(t);
    },
  };
}

/* 02: a two-hemisphere brain with a neural network across its surface */
function neural(): Model {
  const m = mats();
  const group = new THREE.Group();
  const brain = new THREE.Group();
  brain.position.y = 1.55;
  brain.scale.setScalar(1.08);
  group.add(brain);

  // wrinkle field: its zero crossings are the grooves (sulci) of the cortex
  const groove = (d: THREE.Vector3) => {
    const f =
      Math.sin(d.x * 7 + Math.sin(d.y * 6 + d.z * 3) * 2.4) +
      Math.sin(d.y * 8 + Math.sin(d.z * 7) * 2.2) +
      Math.sin(d.z * 7.5 + Math.sin(d.x * 5 + d.y * 4) * 2.4);
    return Math.exp(-((f / 0.42) ** 2));
  };
  // point on the right (side = 1) or left hemisphere for a unit direction
  const surface = (d: THREE.Vector3, side: number, lift = 0) => {
    const ridge = 1.02 - 0.085 * groove(d) + lift;
    const p = V(d.x * 0.66, d.y * (d.y < 0 ? 0.68 : 0.98), d.z * 1.32).multiplyScalar(ridge);
    p.x = side * (Math.max(p.x * side, -0.08) + 0.1);
    return p;
  };
  const cortex = std(0xffffff, { roughness: 0.45 });
  cortex.vertexColors = true;
  const crest = new THREE.Color(0xdcefe3);
  const fold = new THREE.Color(0x4f9470);
  for (const side of [-1, 1]) {
    const geo = new THREE.SphereGeometry(1, 128, 96);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const d = V(pos.getX(i), pos.getY(i), pos.getZ(i)).normalize();
      const p = surface(d, side);
      pos.setXYZ(i, p.x, p.y, p.z);
      c.lerpColors(crest, fold, groove(d)).toArray(colors, i * 3);
    }
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    mesh(geo, cortex, brain);
  }
  const cerebellum = mesh(ball(0.48), m.soft, brain, 0, -0.62, -0.78);
  cerebellum.scale.set(1.45, 0.7, 0.9);
  tube([V(0, -0.45, -0.3), V(0, -0.95, -0.35), V(0, -1.35, -0.2)], 0.14, m.soft, brain);

  const paths: THREE.Curve<THREE.Vector3>[] = [];
  for (const side of [-1, 1]) {
    const dirs = Array.from({ length: 9 }, (_, i) => {
      const y = 1 - (i / 8) * 1.45;
      const r = Math.sqrt(Math.max(1 - y * y, 0));
      const a = i * 2.39996;
      const x = Math.abs(Math.cos(a) * r);
      return V(side * x, y, Math.sin(a) * r).normalize();
    });
    const nodes = dirs.map((d) => surface(d, side, 0.11));
    nodes.forEach((p, i) => mesh(ball(i % 3 ? 0.05 : 0.08), i % 3 ? m.green : m.glow, brain, p.x, p.y, p.z));
    const done = new Set<string>();
    dirs.forEach((d, i) => {
      dirs
        .map((e, j) => [d.distanceTo(e), j])
        .sort((a, b) => a[0] - b[0])
        .slice(1, 3)
        .forEach(([, j]) => {
          const key = [i, j].sort().join();
          if (done.has(key)) return;
          done.add(key);
          const mid = surface(d.clone().add(dirs[j]).normalize(), side, 0.11);
          const curve = tube([nodes[i], mid, nodes[j]], 0.011, m.green, brain);
          if (done.size % 2 === 0) paths.push(curve);
        });
    });
  }
  const flow = pulses(paths, 0.05, brain, 0.45);
  return {
    group,
    update(t, energy) {
      flow(t * (1 + energy));
      brain.rotation.y = 1.15 + Math.sin(t * 0.4) * 0.12;
    },
  };
}

/* 03: cloud above server racks, connected by live cabling */
function infrastructure(): Model {
  const m = mats();
  const group = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(-0.72, -0.32);
  s.bezierCurveTo(-1.22, -0.32, -1.22, 0.33, -0.72, 0.3);
  s.bezierCurveTo(-0.72, 0.72, -0.14, 0.86, 0.08, 0.5);
  s.bezierCurveTo(0.34, 0.76, 0.82, 0.55, 0.76, 0.2);
  s.bezierCurveTo(1.18, 0.2, 1.18, -0.32, 0.72, -0.32);
  s.closePath();
  const cloud = new THREE.Group();
  cloud.position.y = 2.35;
  group.add(cloud);
  mesh(extrude(s, 0.34, 0.1), m.white, cloud);
  for (const x of [-0.42, 0, 0.42]) mesh(ball(0.065), m.glow, cloud, x, -0.04, 0.29);

  const leds: THREE.Mesh[] = [];
  const cables: THREE.Curve<THREE.Vector3>[] = [];
  [-0.95, 0, 0.95].forEach((x, r) => {
    const z = r === 1 ? 0.35 : -0.1;
    mesh(box(0.74, 0.08, 0.66), m.deep, group, x, 0.04, z);
    for (let u = 0; u < 4; u++) {
      const y = 0.22 + u * 0.27;
      mesh(box(0.68, 0.22, 0.6), r === 1 ? m.green : m.white, group, x, y, z);
      for (let v = 0; v < 4; v++) mesh(box(0.035, 0.1, 0.02, 0.008), r === 1 ? m.soft : m.steel, group, x - 0.22 + v * 0.07, y, z + 0.305);
      leds.push(mesh(ball(0.028), m.glow, group, x + 0.23, y, z + 0.31));
    }
    cables.push(tube([V(x * 0.45, 2.02, 0), V(x * 0.95, 1.6, z), V(x, 1.15, z)], 0.02, m.soft, group));
  });
  for (const x of [-0.5, 0.5]) {
    for (let k = 0; k < 3; k++) {
      mesh(cyl(0.2, 0.11, 32), m.soft, group, x, 0.07 + k * 0.14, 0.95);
      mesh(new THREE.TorusGeometry(0.2, 0.012, 8, 40), m.green, group, x, 0.125 + k * 0.14, 0.95).rotation.x = Math.PI / 2;
    }
    cables.push(tube([V(x, 0.45, 0.95), V(x * 1.5, 0.62, 0.72), V(x * 1.9, 0.6, 0.25)], 0.016, m.soft, group));
  }
  const flow = pulses(cables, 0.055, group, 0.45);
  return {
    group,
    update(t) {
      cloud.position.y = 2.35 + Math.sin(t * 1.1) * 0.05;
      leds.forEach((l, i) => l.scale.setScalar(0.65 + 0.35 * Math.abs(Math.sin(t * 2 + i * 1.7))));
      flow(t);
    },
  };
}

/** Outline of a shield, scaled by k. */
function shield(k: number) {
  const s = new THREE.Shape();
  s.moveTo(0, 1.25 * k);
  s.bezierCurveTo(0.4 * k, 1.0 * k, 0.75 * k, 0.95 * k, 1.05 * k, 0.95 * k);
  s.bezierCurveTo(1.05 * k, -0.15 * k, 0.75 * k, -0.85 * k, 0, -1.3 * k);
  s.bezierCurveTo(-0.75 * k, -0.85 * k, -1.05 * k, -0.15 * k, -1.05 * k, 0.95 * k);
  s.bezierCurveTo(-0.75 * k, 0.95 * k, -0.4 * k, 1.0 * k, 0, 1.25 * k);
  return s;
}

/* 04: bevelled shield with a padlock core */
function security(): Model {
  const m = mats();
  const group = new THREE.Group();
  const body = new THREE.Group();
  body.position.y = 1.62;
  group.add(body);
  mesh(extrude(shield(1), 0.24, 0.08), m.green, body);
  mesh(extrude(shield(0.8), 0.1, 0.035), m.white, body, 0, 0, 0.19);

  mesh(box(0.66, 0.52, 0.22, 0.08), m.deep, body, 0, -0.17, 0.42);
  mesh(new THREE.TorusGeometry(0.21, 0.062, 16, 40, Math.PI), m.steel, body, 0, 0.24, 0.42);
  for (const x of [-0.21, 0.21]) mesh(cyl(0.062, 0.16), m.steel, body, x, 0.16, 0.42);
  const key = mesh(cyl(0.075, 0.02), m.glow, body, 0, -0.13, 0.54);
  key.rotation.x = Math.PI / 2;
  mesh(box(0.05, 0.16, 0.02, 0.008), m.glow, body, 0, -0.24, 0.535);

  body.position.y = 1.9;
  body.scale.setScalar(0.9);
  mesh(box(1.0, 0.16, 1.0, 0.06), m.deep, group, 0, 0.08);
  mesh(box(0.6, 0.12, 0.6, 0.04), m.white, group, 0, 0.22);
  mesh(box(0.28, 0.08, 0.28, 0.02), m.glow, group, 0, 0.31);
  const links = [V(-1.35, 0.1, 0.45), V(1.35, 0.1, 0.45), V(-1.0, 0.1, -1.0), V(1.0, 0.1, -1.0)].map((p) => {
    mesh(box(0.34, 0.2, 0.34, 0.04), m.white, group, p.x, 0.1, p.z);
    mesh(ball(0.07), m.green, group, p.x, 0.27, p.z);
    return tube([V(p.x * 0.35, 0.12, p.z * 0.35), V(p.x * 0.7, 0.09, p.z * 0.45), p], 0.018, m.soft, group);
  });
  const flow = pulses(links, 0.05, group, 0.4);

  const ring = new THREE.Group();
  ring.position.y = 1.9;
  group.add(ring);
  mesh(new THREE.TorusGeometry(1.55, 0.012, 8, 120), m.soft, ring).rotation.x = Math.PI / 2;
  const guards = [0, 1, 2].map((i) => mesh(ball(0.085), i ? m.green : m.glow, ring));
  ring.rotation.x = 0.2;
  return {
    group,
    update(t, energy) {
      guards.forEach((g, i) => {
        const a = t * (0.5 + energy * 0.5) + (i / 3) * Math.PI * 2;
        g.position.set(Math.cos(a) * 1.55, 0, Math.sin(a) * 1.55);
      });
      key.scale.setScalar(1 + Math.sin(t * 2.4) * 0.08);
      flow(t);
    },
  };
}

/* 05: layered enterprise architecture, steered by a compass */
function strategy(): Model {
  const m = mats();
  const group = new THREE.Group();
  const floor = (y: number, size: number, mat: THREE.Material) => mesh(box(size, 0.13, size, 0.05), mat, group, 0, y);
  floor(0.07, 2.2, m.deep);
  floor(0.8, 1.8, m.white);
  floor(1.5, 1.42, m.green);
  const columns: [THREE.Vector3, THREE.Vector3][] = [];
  for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    columns.push([V(x * 0.74, 0.1, z * 0.74), V(x * 0.74, 0.8, z * 0.74)]);
    columns.push([V(x * 0.56, 0.8, z * 0.56), V(x * 0.56, 1.5, z * 0.56)]);
  }
  struts(columns, 0.032, m.steel, group);
  [[-0.4, 0.3], [0.35, -0.35], [0.4, 0.4], [-0.35, -0.3]].forEach(([x, z], i) => {
    mesh(box(0.24, 0.24 + (i % 2) * 0.14, 0.24), m.soft, group, x, 0.27 + (i % 2) * 0.07, z);
    mesh(box(0.2, 0.2, 0.2), i % 2 ? m.green : m.deep, group, x * 0.8, 0.97, z * 0.8);
  });

  const path = [V(-1.3, 0.14, 0.95), V(-0.45, 0.2, 1.12), V(0.6, 0.5, 1.05), V(1.12, 0.88, 0.65), V(1.0, 1.58, 0.2), V(0.6, 2.05, 0.15)];
  const road = tube(path, 0.032, m.green, group);
  [1, 2, 3, 4].forEach((i) => mesh(ball(0.09), i === 4 ? m.glow : m.white, group, path[i].x, path[i].y, path[i].z));
  const flow = pulses([road], 0.075, group, 0.22);

  const compass = new THREE.Group();
  compass.position.y = 2.22;
  compass.rotation.x = 0.55;
  group.add(compass);
  mesh(cyl(0.66, 0.09, 48), m.white, compass);
  mesh(new THREE.TorusGeometry(0.67, 0.055, 16, 64), m.green, compass, 0, 0.03).rotation.x = Math.PI / 2;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    mesh(box(0.025, 0.025, i % 3 ? 0.07 : 0.14, 0.006), m.deep, compass, Math.sin(a) * 0.51, 0.055, Math.cos(a) * 0.51).rotation.y = a;
  }
  const needle = new THREE.Group();
  needle.position.y = 0.11;
  compass.add(needle);
  for (const [dir, mat] of [[1, m.green], [-1, m.steel]] as const) {
    const cone = mesh(new THREE.ConeGeometry(0.11, 0.46, 4), mat, needle, 0, 0, dir * 0.23);
    cone.rotation.x = dir * (Math.PI / 2);
    cone.scale.z = 0.4;
  }
  mesh(ball(0.065), m.glow, needle, 0, 0.04);
  return {
    group,
    update(t, energy) {
      needle.rotation.y = Math.sin(t * 0.8) * (0.5 + energy * 0.5) + 0.6;
      flow(t);
    },
  };
}

/* Engagement art: layered neural network rising from a processor */
function aiCore(): Model {
  const m = mats();
  const group = new THREE.Group();
  mesh(box(2.3, 0.14, 1.7, 0.06), m.white, group, 0, 0.07);
  mesh(box(1.1, 0.16, 0.9, 0.05), m.deep, group, 0, 0.22);
  mesh(box(0.6, 0.08, 0.5, 0.02), m.glow, group, 0, 0.33);
  for (let i = 0; i < 6; i++) {
    const x = -0.45 + i * 0.18;
    for (const z of [-0.6, 0.6]) mesh(box(0.07, 0.04, 0.32, 0.01), m.steel, group, x, 0.16, z);
  }
  const layer = (x: number, n: number) =>
    Array.from({ length: n }, (_, i) => V(x, 1.65 + (i - (n - 1) / 2) * 0.46, i % 2 ? 0.28 : -0.28));
  const layers = [layer(-1.15, 3), layer(0, 5), layer(1.15, 3)];
  const links: [THREE.Vector3, THREE.Vector3][] = [];
  const routes: THREE.Curve<THREE.Vector3>[] = [];
  for (let l = 0; l < 2; l++)
    layers[l].forEach((a, i) =>
      layers[l + 1].forEach((b, j) => {
        links.push([a, b]);
        if ((i * 2 + j) % 4 === 0) routes.push(new THREE.LineCurve3(a, b));
      })
    );
  struts(links, 0.009, m.soft, group);
  layers.forEach((nodes, l) =>
    nodes.forEach((p) => mesh(ball(l === 1 ? 0.14 : 0.12), l === 1 ? m.green : m.white, group, p.x, p.y, p.z))
  );
  layers[1].forEach((p) =>
    mesh(new THREE.TorusGeometry(0.19, 0.012, 8, 32), m.green, group, p.x, p.y, p.z)
  );
  tube([V(0, 0.36, 0), V(0, 0.55, -0.1), layers[1][0]], 0.025, m.green, group);
  const flow = pulses(routes, 0.05, group, 0.5);
  return { group, update: (t, energy) => flow(t * (1 + energy)) };
}

/* Engagement art: a modernised network of masts joined by live links */
function netMap(): Model {
  const m = mats();
  const group = new THREE.Group();
  mesh(cyl(1.7, 0.1, 64), m.white, group, 0, 0.05);
  mesh(new THREE.TorusGeometry(1.7, 0.02, 8, 120), m.soft, group, 0, 0.1).rotation.x = Math.PI / 2;
  const sites: [number, number, number][] = [
    [0, 0, 2.1], [-1.2, 0.55, 1.15], [1.2, 0.45, 1.35], [0.7, -1.05, 0.95], [-0.8, -0.95, 1.5],
  ];
  const rings: THREE.Mesh[] = [];
  const tops = sites.map(([x, z, h], i) => {
    mesh(cyl(0.22, 0.14, 32), i ? m.green : m.deep, group, x, 0.17, z);
    struts([-1, 0, 1].map((k) => {
      const a = (k + 1) * ((Math.PI * 2) / 3);
      return [V(x + Math.cos(a) * 0.14, 0.2, z + Math.sin(a) * 0.14), V(x, h, z)] as [THREE.Vector3, THREE.Vector3];
    }), 0.022, m.green, group);
    mesh(ball(i ? 0.09 : 0.14), m.glow, group, x, h + 0.05, z);
    const ring = mesh(new THREE.TorusGeometry(i ? 0.22 : 0.34, 0.012, 8, 48), m.soft, group, x, h + 0.05, z);
    ring.rotation.x = Math.PI / 2;
    rings.push(ring);
    return V(x, h + 0.05, z);
  });
  const arc = (a: THREE.Vector3, b: THREE.Vector3) =>
    tube([a, a.clone().add(b).multiplyScalar(0.5).add(V(0, 0.45, 0)), b], 0.013, m.green, group);
  const routes = [1, 2, 3, 4].map((i) => arc(tops[0], tops[i]));
  routes.push(arc(tops[1], tops[4]), arc(tops[2], tops[3]));
  const flow = pulses(routes, 0.055, group, 0.45);
  return {
    group,
    update(t, energy) {
      rings.forEach((r, i) => r.scale.setScalar(1 + 0.35 * ((t * 0.6 + i * 0.21) % 1)));
      flow(t * (1 + energy));
    },
  };
}

/* Engagement art: defence in depth around a protected core */
function defense(): Model {
  const m = mats();
  const group = new THREE.Group();
  mesh(cyl(1.7, 0.12, 64), m.white, group, 0, 0.06);
  const walls = [
    { r: 1.5, h: 0.2, mat: m.soft, n: 6, speed: 0.12 },
    { r: 1.1, h: 0.36, mat: m.green, n: 4, speed: -0.18 },
    { r: 0.72, h: 0.54, mat: m.deep, n: 3, speed: 0.26 },
  ].map(({ r, h, mat, n, speed }) => {
    const wall = new THREE.Group();
    group.add(wall);
    for (let i = 0; i < n; i++) {
      const arc = (Math.PI * 2) / n - 0.24;
      const s = new THREE.Shape();
      s.absarc(0, 0, r + 0.07, 0, arc, false);
      s.absarc(0, 0, r - 0.07, arc, 0, true);
      const seg = mesh(new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 32 }), mat, wall, 0, 0.12);
      seg.rotation.set(-Math.PI / 2, 0, (i / n) * Math.PI * 2);
    }
    return { wall, speed };
  });
  mesh(cyl(0.34, 0.75, 32), m.white, group, 0, 0.5);
  mesh(cyl(0.36, 0.08, 32), m.glow, group, 0, 0.9);
  const badge = new THREE.Group();
  badge.scale.setScalar(0.62);
  group.add(badge);
  mesh(extrude(shield(1), 0.24, 0.08), m.green, badge);
  mesh(extrude(shield(0.78), 0.1, 0.035), m.white, badge, 0, 0, 0.19);
  tube([V(-0.4, 0.05, 0.3), V(-0.1, -0.28, 0.3), V(0.45, 0.35, 0.3)], 0.085, m.deep, badge);
  return {
    group,
    update(t, energy) {
      walls.forEach(({ wall, speed }) => (wall.rotation.y = t * speed * (1 + energy)));
      badge.position.y = 1.95 + Math.sin(t * 1.3) * 0.06;
    },
  };
}

/* Coordination: a planning board linked to teams, resources and vendors, with a milestone track */
function coordination(): Model {
  const m = mats();
  const group = new THREE.Group();
  mesh(cyl(1.62, 0.12, 64), m.white, group, 0, 0.06);

  // central project board with scheduled work on it
  const hub = new THREE.Group();
  hub.position.y = 0.12;
  group.add(hub);
  mesh(cyl(0.34, 0.16, 6), m.green, hub, 0, 0.08);
  mesh(cyl(0.05, 0.7), m.soft, hub, 0, 0.5);
  const board = new THREE.Group();
  board.position.y = 1.28;
  hub.add(board);
  mesh(box(1.14, 0.82, 0.08), m.white, board);
  mesh(box(1.14, 0.14, 0.1), m.deep, board, 0, 0.34);
  [[-0.18, 0.56], [0.06, 0.7], [0.22, 0.44]].forEach(([x, w], i) =>
    mesh(box(w, 0.1, 0.05, 0.02), i === 1 ? m.glow : m.green, board, x, 0.12 - i * 0.19, 0.06)
  );

  // a team, a resource stack and a vendor
  const posts = [V(-1.15, 0.12, -0.35), V(0, 0.12, -1.22), V(1.15, 0.12, -0.35)];
  posts.forEach((p) => mesh(cyl(0.34, 0.08, 32), m.soft, group, p.x, p.y + 0.04, p.z));
  for (const [x, z] of [[-0.14, 0.04], [0.14, 0.04], [0, -0.14]]) {
    mesh(cyl(0.07, 0.2), m.green, group, posts[0].x + x, 0.3, posts[0].z + z);
    mesh(ball(0.075), m.deep, group, posts[0].x + x, 0.47, posts[0].z + z);
  }
  mesh(box(0.22, 0.2, 0.22), m.green, group, posts[1].x - 0.12, 0.3, posts[1].z);
  mesh(box(0.22, 0.2, 0.22), m.green, group, posts[1].x + 0.12, 0.3, posts[1].z);
  mesh(box(0.22, 0.2, 0.22), m.deep, group, posts[1].x, 0.5, posts[1].z);
  mesh(box(0.42, 0.3, 0.3), m.green, group, posts[2].x, 0.35, posts[2].z);
  mesh(box(0.48, 0.08, 0.36), m.deep, group, posts[2].x, 0.54, posts[2].z);

  const links = posts.map((p) =>
    tube([V(p.x, 0.62, p.z), V(p.x * 0.55, 1.5, p.z * 0.55), V(p.x * 0.12, 1.3, p.z * 0.12 - 0.08)], 0.018, m.soft, group)
  );
  const flow = pulses(links, 0.055, group, 0.3);

  // milestones across the front
  const stops = [-0.96, -0.48, 0, 0.48, 0.96];
  const track: [THREE.Vector3, THREE.Vector3][] = [[V(-0.96, 0.17, 0.95), V(0.96, 0.17, 0.95)]];
  struts(track, 0.03, m.green, group);
  const flags = stops.map((x, i) => mesh(cyl(0.11, 0.1, 24), i < 3 ? m.green : m.soft, group, x, 0.18, 0.95));
  const marker = mesh(ball(0.09), m.glow, group, -0.96, 0.34, 0.95);

  return {
    group,
    update(t, energy) {
      board.position.y = 1.28 + Math.sin(t * 1.1) * 0.035;
      flow(t * (1 + energy));
      const at = (t * 0.18 * (1 + energy)) % 1;
      marker.position.x = -0.96 + at * 1.92;
      flags.forEach((f, i) => f.scale.setScalar(Math.abs(marker.position.x - stops[i]) < 0.14 ? 1.3 : 1));
    },
  };
}

export const builders: Record<Kind | Art, () => Model> = {
  network: telecom, neural, infrastructure, security, strategy, coordination,
  "ai-core": aiCore, "net-map": netMap, defense,
};

export type SceneModel = Model & {
  /** World points for HTML labels, one per discipline. */
  anchors?: THREE.Vector3[];
  /** Objects that can be hovered or clicked, one per discipline. */
  targets?: THREE.Object3D[];
  setActive?: (i: number) => void;
};

/** Discipline models on plinths, linked through a shared core. */
export function composite(order: Kind[], variant: "hero" | "diagram"): SceneModel {
  const m = mats();
  const group = new THREE.Group();
  const R = variant === "hero" ? 3.45 : 3.6;
  const core = new THREE.Group();
  group.add(core);
  mesh(cyl(1.05, 0.14, 6), m.white, core, 0, 0.07);
  mesh(cyl(0.72, 0.16, 6), m.green, core, 0, 0.22);
  const gem = mesh(new THREE.IcosahedronGeometry(0.5, 0), std(GREEN, { flatShading: true, metalness: 0.4, roughness: 0.22 }), core, 0, 1.15);
  const halo = mesh(new THREE.TorusGeometry(0.82, 0.02, 8, 80), m.glow, core, 0, 1.15);

  const spokes: THREE.Curve<THREE.Vector3>[] = [];
  const spokeMats: THREE.MeshPhysicalMaterial[] = [];
  const nodes: THREE.Group[] = [];
  const marks: THREE.Mesh[] = [];
  const models: Model[] = [];
  const anchors: THREE.Vector3[] = [];
  const pos = order.map((_, i) => {
    const a = (i / order.length) * Math.PI * 2 - Math.PI * 0.8;
    return V(Math.sin(a) * R, 0, Math.cos(a) * R);
  });
  const rings: [THREE.Vector3, THREE.Vector3][] = [];
  order.forEach((kind, i) => {
    const p = pos[i];
    const node = new THREE.Group();
    node.position.copy(p);
    group.add(node);
    mesh(cyl(1.0, 0.12, 48), m.white, node, 0, 0.06);
    mesh(new THREE.TorusGeometry(1.0, 0.022, 8, 80), m.soft, node, 0, 0.13).rotation.x = Math.PI / 2;
    const mark = mesh(new THREE.TorusGeometry(1.1, 0.06, 12, 80), m.glow, node, 0, 0.1);
    mark.rotation.x = Math.PI / 2;
    mark.visible = false;
    marks.push(mark);
    const model = builders[kind]();
    model.group.scale.setScalar(0.6);
    model.group.position.y = 0.13;
    node.add(model.group);
    nodes.push(node);
    models.push(model);
    anchors.push(V(p.x * 1.08, variant === "hero" ? -0.05 : 2.35, p.z * 1.08 + (variant === "hero" ? 1.0 : 0)));
    const mat = std(0xbfdcca, { emissive: BRIGHT, emissiveIntensity: 0 });
    spokeMats.push(mat);
    spokes.push(tube([V(0, 0.16, 0), p.clone().multiplyScalar(0.5).setY(0.55), p.clone().multiplyScalar(0.74).setY(0.12)], 0.028, mat, group));
    const q = pos[(i + 1) % pos.length];
    if (variant === "diagram" ? i < order.length - 1 : true)
      rings.push([p.clone().lerp(q, 0.25).setY(0.08), p.clone().lerp(q, 0.75).setY(0.08)]);
  });
  struts(rings, 0.016, m.soft, group);
  const flow = pulses(spokes, 0.07, group, 0.3);
  let active = -1;

  return {
    group,
    anchors,
    targets: nodes,
    setActive(i) { active = i; },
    update(t, energy) {
      gem.rotation.y = t * 0.4;
      gem.position.y = 1.15 + Math.sin(t) * 0.06;
      halo.position.y = gem.position.y;
      halo.rotation.set(Math.PI / 2 + Math.sin(t * 0.5) * 0.35, Math.cos(t * 0.5) * 0.35, 0);
      nodes.forEach((n, i) => {
        const on = i === active;
        marks[i].visible = on;
        const goal = active < 0 ? 1 : on ? 1.18 : 0.88;
        n.scale.setScalar(THREE.MathUtils.lerp(n.scale.x, goal, 0.12));
        n.position.y = THREE.MathUtils.lerp(n.position.y, on ? 0.3 : 0, 0.12);
        spokeMats[i].emissiveIntensity = on ? 0.9 : 0;
        models[i].update(t, on ? 1 : energy);
      });
      flow(t * (active < 0 ? 1 : 1.6));
    },
  };
}

/**
 * The service models, built in code so there
 * are no model files to download. Every model stands on y = 0 and fits a
 * radius of about 1.6 units.
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { Solution } from "@/data/solutions";

export type Kind = Exclude<Solution["visual"], "software"> | "neural";
/** Artwork for the engagement-area cards. */
export type Art = "net-map";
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

/* construction: a building frame going up beside a tower crane */
function construction(): Model {
  const m = mats();
  const group = new THREE.Group();
  mesh(cyl(1.62, 0.12, 64), m.white, group, 0, 0.06);

  const xs = [-0.95, -0.35, 0.25];
  const zs = [-0.4, 0.4];
  const columns: [THREE.Vector3, THREE.Vector3][] = [];
  for (const x of xs) for (const z of zs) columns.push([V(x, 0.12, z), V(x, 1.92, z)]);
  struts(columns, 0.035, m.green, group);
  // two finished floors and an open top frame
  for (const y of [0.72, 1.32]) mesh(box(1.4, 0.09, 1.0, 0.02), m.white, group, -0.35, y, 0);
  const beams: [THREE.Vector3, THREE.Vector3][] = [];
  for (const z of zs) beams.push([V(-0.95, 1.92, z), V(0.25, 1.92, z)]);
  for (const x of xs) beams.push([V(x, 1.92, -0.4), V(x, 1.92, 0.4)]);
  struts(beams, 0.03, m.green, group);
  for (const x of [-0.65, -0.05]) mesh(box(0.46, 0.46, 0.05, 0.02), m.soft, group, x, 0.41, 0.4);
  mesh(box(0.46, 0.46, 0.05, 0.02), m.soft, group, -0.65, 1.015, 0.4);

  // tower crane
  const mast: [THREE.Vector3, THREE.Vector3][] = [];
  const corner = (i: number, y: number) => V(0.85 + (i % 2 ? 0.1 : -0.1), y, -0.3 + (i < 2 ? 0.1 : -0.1));
  for (let i = 0; i < 4; i++) mast.push([corner(i, 0.12), corner(i, 2.6)]);
  for (let k = 0; k < 6; k++) {
    const y = 0.12 + k * 0.41;
    mast.push([corner(0, y), corner(1, y + 0.41)], [corner(2, y), corner(3, y + 0.41)]);
  }
  struts(mast, 0.02, m.deep, group);
  mesh(box(0.32, 0.22, 0.3), m.green, group, 0.85, 2.68, -0.3);
  struts([[V(1.35, 2.82, -0.3), V(-0.75, 2.82, -0.3)], [V(0.85, 3.1, -0.3), V(-0.4, 2.82, -0.3)], [V(0.85, 3.1, -0.3), V(1.3, 2.82, -0.3)], [V(0.85, 2.7, -0.3), V(0.85, 3.1, -0.3)]], 0.022, m.deep, group);
  mesh(box(0.26, 0.2, 0.24), m.deep, group, 1.28, 2.7, -0.3);
  const load = new THREE.Group();
  load.position.set(-0.45, 2.82, -0.3);
  group.add(load);
  const cable = mesh(cyl(0.008, 1, 6), m.steel, load);
  const beam = mesh(box(0.55, 0.09, 0.12, 0.02), m.glow, load);

  // materials and a hard hat on site
  for (const [x, y] of [[0.75, 0.22], [1.0, 0.22], [0.875, 0.42]]) mesh(box(0.22, 0.18, 0.3), m.soft, group, x, y, 0.65);
  mesh(new THREE.SphereGeometry(0.16, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), m.glow, group, -0.2, 0.14, 1.05);
  mesh(cyl(0.2, 0.03), m.glow, group, -0.2, 0.135, 1.05);

  return {
    group,
    update(t, energy) {
      const drop = 0.38 + Math.sin(t * 0.8 * (1 + energy * 0.5)) * 0.14;
      cable.scale.y = drop;
      cable.position.y = -drop / 2;
      beam.position.y = -drop;
    },
  };
}

export const builders: Record<Kind | Art, () => Model> = {
  network: telecom, construction, neural, coordination, "net-map": netMap,
};

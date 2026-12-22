import * as THREE from "three";
import { distance, wrap, type SceneId } from "../laboratorio4/gallery-data";
import { animateSymbol, buildBrandDecoration, isBrandScene } from "../laboratorio4/brand-scenes";
import { box, buildDecoration, cardAt, circle, grid, pathLine, view, type Layout, type Pose } from "../laboratorio4/gallery-layouts";
import { expandedCatalog } from "./catalog";

const count = expandedCatalog.length;
const tau = Math.PI * 2;
const amber = 0xff812f;
const front = new THREE.Vector3(0, 0, 1);
const point = new THREE.Vector3();
const q = new THREE.Quaternion();
const deltaFor = (index: number, progress: number) => distance(index - progress, count);
const focus = (delta: number) => Math.max(0, 1 - Math.abs(delta));

function interpolate(views: THREE.Quaternion[], progress: number) {
  const step = Math.floor(progress);
  return q.copy(views[wrap(step, count)]).slerp(views[wrap(step + 1, count)], progress - step);
}

const ring: Layout = (cards, _decoration, progress) => {
  cards.forEach((card, index) => {
    const inner = index % 2;
    const angle = (index - progress) * tau / count;
    const radius = inner ? 6.9 : 9.0;
    const lift = focus(deltaFor(index, progress));
    cardAt(card, Math.sin(angle) * radius, inner ? 1.62 : -.65, Math.cos(angle) * radius, 0, angle, 0, (inner ? .74 : .87) + lift * .10);
  });
  return view(0, 6.4, 21.0, 37, 0, -1.05, 0);
};

const sphereNormals = [
  { latitude: -1.02, items: 4 }, { latitude: -.35, items: 8 },
  { latitude: .35, items: 8 }, { latitude: 1.02, items: 4 },
].flatMap(({ latitude, items }, row) => Array.from({ length: items }, (_, i) => {
  const angle = (i + (row % 2) * .5) * tau / items;
  return new THREE.Vector3(Math.sin(angle) * Math.cos(latitude), Math.sin(latitude), Math.cos(angle) * Math.cos(latitude));
}));
const sphereViews = sphereNormals.map(normal => new THREE.Quaternion().setFromUnitVectors(normal, front));
const sphereOrientations = sphereNormals.map(normal => new THREE.Quaternion().setFromUnitVectors(front, normal));

const sphere: Layout = (cards, decoration, progress) => {
  const orientation = interpolate(sphereViews, progress);
  decoration.quaternion.copy(orientation);
  cards.forEach((card, index) => {
    const lift = focus(deltaFor(index, progress));
    card.visible = true;
    card.position.copy(sphereNormals[index]).multiplyScalar(6.35 + lift * .52).applyQuaternion(orientation);
    card.quaternion.copy(orientation).multiply(sphereOrientations[index]);
    card.scale.setScalar(.71 + lift * .4);
  });
  return view(0, .55, 19.2, 42);
};

const helix: Layout = (cards, _decoration, progress) => {
  cards.forEach((card, index) => {
    const delta = deltaFor(index, progress);
    const angle = delta * tau / 8.25;
    cardAt(card, Math.sin(angle) * 5.35, -delta * .63, Math.cos(angle) * 5.35, 0, angle, .02, .78 + focus(delta) * .27);
  });
  return view(0, 2.5, 17.4, 42, 0, -.35);
};

const coverflow: Layout = (cards, _decoration, progress) => {
  cards.forEach((card, index) => {
    const delta = deltaFor(index, progress), depth = Math.abs(delta);
    cardAt(card, 2.04 * Math.tanh(delta * 1.75) + delta * 1.02, -.075 * depth, -.67 * depth, 0, -Math.sign(delta) * .99 * Math.tanh(depth * 2), 0, 1.2 - Math.min(depth, 9) * .047 + focus(delta) * .23);
  });
  return view(0, 1.35, 12.2, 40, 0, -.08, 0);
};

const cubeSize = 7.85;
const cubeFaces = [
  new THREE.Euler(0, 0, 0), new THREE.Euler(0, Math.PI / 2, 0),
  new THREE.Euler(0, Math.PI, 0), new THREE.Euler(0, -Math.PI / 2, 0),
  new THREE.Euler(-Math.PI / 2, 0, 0), new THREE.Euler(Math.PI / 2, 0, 0),
].map(euler => new THREE.Quaternion().setFromEuler(euler));
const cubeTilt = new THREE.Quaternion().setFromEuler(new THREE.Euler(-.19, -.40, -.045));
const cubeViews = expandedCatalog.map((_, index) => cubeTilt.clone().multiply(cubeFaces[Math.floor(index / 4)].clone().invert()));

const cube: Layout = (cards, decoration, progress) => {
  const orientation = interpolate(cubeViews, progress);
  decoration.quaternion.copy(orientation);
  cards.forEach((card, index) => {
    const face = cubeFaces[Math.floor(index / 4)];
    const lift = focus(deltaFor(index, progress)) * .13;
    card.visible = true;
    card.position.set(index % 2 ? 1.86 : -1.86, index % 4 < 2 ? 1.48 : -1.48, cubeSize / 2 + .09 + lift).applyQuaternion(face).applyQuaternion(orientation);
    card.quaternion.copy(orientation).multiply(face);
    card.scale.setScalar(.84);
  });
  return view(0, 2.45, 19.3, 38);
};

const museumPositions = expandedCatalog.map((_, index) => {
  const wall = Math.floor(index / 8), column = index % 4;
  const across = (column - 1.5) * 4.25;
  const y = index % 8 < 4 ? 1.64 : -1.64;
  if (wall === 0) return { position: new THREE.Vector3(across, y, -8.05), turn: 0, wall };
  if (wall === 1) return { position: new THREE.Vector3(-8.9, y, across), turn: Math.PI / 2, wall };
  return { position: new THREE.Vector3(8.9, y, across), turn: -Math.PI / 2, wall };
});

function museumStop(index: number) {
  const { position, wall } = museumPositions[index];
  if (wall === 0) return view(position.x * .48, .7 + position.y * .3, 14.6, 44, position.x * .7, position.y * .63, -6.1);
  const side = wall === 1 ? -1 : 1;
  return view(-side * 1.35, .55 + position.y * .32, position.z + 9.6, 44, side * 8.4, position.y * .8, position.z);
}

const museum: Layout = (cards, _decoration, progress) => {
  cards.forEach((card, index) => {
    const item = museumPositions[index];
    const lift = focus(deltaFor(index, progress)) * .18;
    cardAt(card, item.position.x + Math.sin(item.turn) * lift, item.position.y, item.position.z + Math.cos(item.turn) * lift, 0, item.turn, 0, .89);
  });
  const step = Math.floor(progress);
  const from = museumStop(wrap(step, count)), to = museumStop(wrap(step + 1, count));
  const fraction = progress - step;
  return { position: from.position.lerp(to.position, fraction), target: from.target.lerp(to.target, fraction), fov: THREE.MathUtils.lerp(from.fov, to.fov, fraction) };
};

const fan: Layout = (cards, _decoration, progress) => {
  cards.forEach((card, index) => {
    const delta = deltaFor(index, progress), angle = delta * .112, lift = focus(delta);
    cardAt(card, Math.sin(angle) * 8.2, Math.cos(angle) * 3.0 - 2.82 + lift * .38, -Math.abs(delta) * .41 + lift * .85, -.15 - Math.abs(delta) * .035, -angle * .36, -angle * .85, 1.02 + lift * .28);
  });
  return view(0, 3.0, 13.6, 41, 0, -.28);
};

const tunnel: Layout = (cards, decoration, progress) => {
  decoration.position.z = wrap(progress, 2) * 1.78;
  cards.forEach((card, index) => {
    const delta = deltaFor(index, progress), side = index % 2 ? 1 : -1, lift = focus(delta);
    cardAt(card, side * (3.35 + Math.max(0, -delta) * 1.6) * (1 - lift), Math.sin(index * 1.8) * .42 * (1 - lift), -delta * 2.15, .04, -side * .4 * (1 - lift), 0, 1.04 - Math.min(Math.abs(delta), 8) * .036 + lift * .24);
    card.visible = delta > -2.6;
  });
  return view(0, .65, 10.5, 42, 0, 0, -1.1);
};

const terracePositions = expandedCatalog.map((_, index) => {
  const row = Math.floor(index / 6), column = index % 6;
  return new THREE.Vector3((column - 2.5) * 3.65, -1.6 + row * .74, (1.5 - row) * 3.6);
});

const terraces: Layout = (cards, _decoration, progress) => {
  cards.forEach((card, index) => {
    const position = terracePositions[index], lift = focus(deltaFor(index, progress));
    cardAt(card, position.x, position.y + lift * 1.24, position.z, -.84 + lift * .43, .11 + lift * .18, 0, .78 + lift * .22);
  });
  const step = Math.floor(progress);
  point.copy(terracePositions[wrap(step, count)]).lerp(terracePositions[wrap(step + 1, count)], progress - step);
  return view(8.8 + point.x * .18, 14.7, 21.7 + point.z * .16, 41, point.x * .24, -.45, point.z * .15);
};

function orbitPoint(angle: number, lane: number, target: THREE.Vector3) {
  target.set(Math.cos(angle) * (lane ? 7.2 : 9.0), Math.sin(angle) * (lane ? 3.5 : 4.25), Math.sin(angle) * (lane ? -3.25 : 3.3));
  return target.applyAxisAngle(front, lane ? -.31 : .31);
}

const orbits: Layout = (cards, _decoration, progress, elapsed) => {
  cards.forEach((card, index) => {
    const delta = deltaFor(index, progress), lane = index % 2, lift = focus(delta), angle = delta * tau / count + Math.sin(elapsed * .35) * .07;
    orbitPoint(angle, lane, point).lerp(new THREE.Vector3(0, 0, 4.4), lift);
    cardAt(card, point.x, point.y, point.z, Math.sin(angle) * -.15 * (1 - lift), -point.x * .045 * (1 - lift), Math.cos(angle) * .07 * (1 - lift), .62 + lift * .75);
  });
  return view(0, 1.1, 19.2, 41);
};

const coreLayouts = { ring, sphere, helix, coverflow, cube, museum, fan, tunnel, terraces, orbits };

function brand(id: Extract<SceneId, `brand-${string}` | "open-crown">, cards: THREE.Group[], decoration: THREE.Group, progress: number, elapsed: number): Pose {
  animateSymbol(decoration, id, elapsed);
  cards.forEach((card, index) => {
    const lane = index % 2, delta = deltaFor(index, progress);
    const selected = focus(delta);
    const angle = (index - progress) * tau / count + elapsed * .095;
    let scale: number, rx = 0, ry = 0, rz = 0;
    if (id === "brand-studio") {
      const radius = lane ? 6.9 : 9.1;
      point.set(Math.sin(angle) * radius, lane ? 1.75 + Math.cos(angle) * .5 : -.95 + Math.cos(angle) * .35, Math.cos(angle) * (lane ? 4.0 : 5.5) - 1.3);
      scale = (lane ? .72 : .87) + selected * .04;
      ry = angle;
      rx = -.05;
    } else if (id === "brand-dual") {
      const travel = (index - progress) * tau / count + elapsed * (lane ? -.105 : .105);
      orbitPoint(travel, lane, point);
      scale = (lane ? .66 : .73) + selected * .04;
      ry = -point.x * .055;
      rx = -point.y * .06;
      rz = lane ? -.06 : .06;
    } else if (id === "brand-vortex") {
      const fraction = wrap(index - progress, count) / count;
      point.set(Math.cos(angle) * (5.2 + fraction * 4.9), Math.sin(angle) * (2.95 + fraction * 1.42), -2.8 + fraction * 5.0);
      scale = .5 + fraction * .26 + selected * .05;
      ry = -point.x * .05;
      rx = Math.sin(angle) * -.14;
      rz = Math.cos(angle) * .10;
    } else {
      const open = id === "open-crown";
      const radius = lane ? (open ? 6.65 : 6.95) : 9.1;
      point.set(Math.cos(angle) * radius, Math.sin(angle) * (lane ? 3.3 : 4.45), Math.sin(angle + .3) * (lane ? 1.6 : 2.35) + (lane ? 1.25 : -.8));
      scale = (lane ? .61 : .73) + selected * .06;
      ry = -point.x * .047;
      rx = -point.y * .055;
      rz = Math.cos(angle) * .055;
    }
    cardAt(card, point.x, point.y, point.z, rx, ry, rz, scale);
  });
  if (id === "brand-studio") return view(0, 4.0, 23.5, 39, 0, -.3);
  return view(0, .65, 20.3, 40);
}

export function denseLayout(id: SceneId, cards: THREE.Group[], decoration: THREE.Group, progress: number, elapsed: number) {
  return isBrandScene(id) ? brand(id, cards, decoration, progress, elapsed) : coreLayouts[id](cards, decoration, progress, elapsed);
}

function cubeDecoration(group: THREE.Group) {
  const cube = box(group, cubeSize, cubeSize, cubeSize, 0, 0, 0, 0x28282b, .37);
  group.add(new THREE.LineSegments(new THREE.EdgesGeometry(cube.geometry), new THREE.LineBasicMaterial({ color: 0x8a7770, transparent: true, opacity: .6 })));
}

function museumDecoration(group: THREE.Group) {
  box(group, 18.2, .22, 20, 0, -3.85, 1.1, 0xb6afa3);
  box(group, 18.2, 7.6, .16, 0, 0, -8.3, 0xe8e1d6);
  for (const side of [-1, 1]) {
    box(group, .16, 7.6, 18.0, side * 9.14, 0, .7, side < 0 ? 0xd0c9bd : 0xc1baaf);
    box(group, .06, .055, 17.7, side * 8.98, 3.14, .7, 0xffb16e);
  }
  box(group, 17.9, .055, .06, 0, 3.14, -8.1, 0xffb16e);
}

export function buildDenseDecoration(id: SceneId) {
  if (isBrandScene(id)) return buildBrandDecoration(id);
  if (id === "coverflow" || id === "fan" || id === "tunnel") return buildDecoration(id);
  const group = new THREE.Group();
  switch (id) {
    case "ring":
      circle(group, 9, -2.1, amber, .55);
      circle(group, 6.9, -.12, amber, .35);
      circle(group, 9.55, -2.1, 0x918477, .16);
      grid(group, -2.2, false, 48);
      break;
    case "sphere":
      for (let n = 0; n < 3; n++) {
        const line = new THREE.Group();
        circle(line, 5.9, 0, n === 0 ? amber : 0xc7c4bc, n === 0 ? .41 : .16);
        line.rotation.z = n * Math.PI / 2;
        line.rotation.y = n * Math.PI / 3;
        group.add(line);
      }
      break;
    case "helix":
      pathLine(group, Array.from({ length: 240 }, (_, index) => {
        const delta = index / 239 * 25 - 12.5, angle = delta * tau / 8.25;
        return new THREE.Vector3(Math.sin(angle) * 5.3, -delta * .63 - 1.1, Math.cos(angle) * 5.3);
      }), amber, .59);
      pathLine(group, [new THREE.Vector3(0, -9, 0), new THREE.Vector3(0, 9, 0)], 0x9e8b7c, .22);
      break;
    case "cube":
      cubeDecoration(group);
      break;
    case "museum":
      museumDecoration(group);
      break;
    case "terraces":
      grid(group, -2.3, true, 46);
      terracePositions.forEach(position => {
        const plinth = box(group, 3.44, 2.58, .15, position.x - .015, position.y - .17, position.z - .15, 0xbeb8ad, .58);
        plinth.rotation.set(-.84, .11, 0);
      });
      break;
    case "orbits":
      for (let lane = 0; lane < 2; lane++) pathLine(group, Array.from({ length: 120 }, (_, index) => orbitPoint(index * tau / 120, lane, new THREE.Vector3())), lane ? 0xb2a59a : amber, lane ? .3 : .54, true);
      break;
  }
  return group;
}

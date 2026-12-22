import * as THREE from "three";
import { distance, projects, wrap, type SceneId } from "./gallery-data";

export const CARD_WIDTH = 4.2;
export const CARD_HEIGHT = CARD_WIDTH * 833 / 1200;
const count = projects.length;
const tau = 2 * Math.PI;
const front = new THREE.Vector3(0, 0, 1);
const cubeSize = 7.15;
const cubeFaces = [
  new THREE.Euler(0, 0, 0), new THREE.Euler(0, Math.PI / 2, 0),
  new THREE.Euler(0, Math.PI, 0), new THREE.Euler(0, -Math.PI / 2, 0),
  new THREE.Euler(-Math.PI / 2, 0, 0), new THREE.Euler(Math.PI / 2, 0, 0),
].map(euler => new THREE.Quaternion().setFromEuler(euler));
const sphereNormals = projects.map((_, index) => {
  const latitude = (index % 2 ? -1 : 1) * .53;
  const angle = Math.floor(index / 2) * tau / 6 + (index % 2 ? tau / 12 : 0);
  return new THREE.Vector3(Math.sin(angle) * Math.cos(latitude), Math.sin(latitude), Math.cos(angle) * Math.cos(latitude));
});
const sphereOrientations = sphereNormals.map(normal => new THREE.Quaternion().setFromUnitVectors(front, normal));
const sphereViews = sphereNormals.map(normal => new THREE.Quaternion().setFromUnitVectors(normal, front));
const cubeTilt = new THREE.Quaternion().setFromEuler(new THREE.Euler(-.18, -.38, -.06));
const cubeViews = projects.map((_, index) => cubeTilt.clone().multiply(cubeFaces[Math.floor(index / 2)].clone().invert()));
const quaternion = new THREE.Quaternion();
const temp = new THREE.Vector3();
const focus = (delta: number) => Math.max(0, 1 - Math.abs(delta));

export type Pose = { position: THREE.Vector3; target: THREE.Vector3; fov: number };
export type Layout = (cards: THREE.Group[], decoration: THREE.Group, progress: number, elapsed: number) => Pose;
type CoreSceneId = Exclude<SceneId, `brand-${string}` | "open-crown">;

export function view(x: number, y: number, z: number, fov: number, tx = 0, ty = 0, tz = 0): Pose {
  return { position: new THREE.Vector3(x, y, z), target: new THREE.Vector3(tx, ty, tz), fov };
}

export function cardAt(card: THREE.Group, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, scale = 1) {
  card.visible = true;
  card.position.set(x, y, z);
  card.rotation.set(rx, ry, rz);
  card.scale.setScalar(scale);
}

function interpolateQuaternion(values: THREE.Quaternion[], progress: number) {
  const step = Math.floor(progress);
  return quaternion.copy(values[wrap(step, count)]).slerp(values[wrap(step + 1, count)], progress - step);
}

const ring: Layout = (cards, _decoration, progress) => {
  cards.forEach((card, index) => {
    const angle = (index - progress) * tau / count;
    cardAt(card, Math.sin(angle) * 7.75, .1, Math.cos(angle) * 7.75, 0, angle, 0, .88 + focus(distance(index - progress)) * .06);
  });
  return view(0, 5.3, 18.5, 36, 0, -.85, .15);
};

const sphere: Layout = (cards, decoration, progress) => {
  const orientation = interpolateQuaternion(sphereViews, progress);
  decoration.quaternion.copy(orientation);
  cards.forEach((card, index) => {
    const emphasis = focus(distance(index - progress));
    card.visible = true;
    card.position.copy(sphereNormals[index]).multiplyScalar(5.15 + emphasis * .3).applyQuaternion(orientation);
    card.quaternion.copy(orientation).multiply(sphereOrientations[index]);
    card.scale.setScalar(.83 + emphasis * .29);
  });
  return view(0, .55, 16.2, 42);
};

const helix: Layout = (cards, _decoration, progress) => {
  cards.forEach((card, index) => {
    const delta = distance(index - progress);
    const angle = delta * tau / 5.5;
    cardAt(card, Math.sin(angle) * 4.85, -delta * .86, Math.cos(angle) * 4.85, 0, angle, .02, .83 + focus(delta) * .23);
  });
  return view(0, 2.5, 15.7, 42, 0, -.4, 0);
};

const coverflow: Layout = (cards, _decoration, progress) => {
  cards.forEach((card, index) => {
    const delta = distance(index - progress);
    const depth = Math.abs(delta);
    const spread = 2.04 * Math.tanh(delta * 1.75) + delta * 1.48;
    cardAt(card, spread, -.13 * depth, -1.03 * depth, 0, -Math.sign(delta) * .94 * Math.tanh(depth * 2), 0, 1.26 - Math.min(depth, 5) * .095 + focus(delta) * .17);
  });
  return view(0, 1.35, 11.9, 39, 0, -.1, 0);
};

const cube: Layout = (cards, decoration, progress) => {
  const orientation = interpolateQuaternion(cubeViews, progress);
  decoration.quaternion.copy(orientation);
  cards.forEach((card, index) => {
    const face = cubeFaces[Math.floor(index / 2)];
    const lift = focus(distance(index - progress)) * .12;
    card.visible = true;
    card.position.set(0, index % 2 ? -1.76 : 1.76, cubeSize / 2 + .09 + lift).applyQuaternion(face).applyQuaternion(orientation);
    card.quaternion.copy(orientation).multiply(face);
    card.scale.setScalar(1.12);
  });
  return view(0, 2.2, 17.4, 39, 0, 0, 0);
};

const museumPositions = projects.map((_, index) => {
  const wall = Math.floor(index / 4);
  const column = index % 2 ? 1 : -1;
  const y = index % 4 < 2 ? 1.6 : -1.62;
  if (wall === 0) return { position: new THREE.Vector3(column * 2.42, y, -4.65), turn: 0 };
  if (wall === 1) return { position: new THREE.Vector3(-6.45, y, column * 2.43), turn: Math.PI / 2 };
  return { position: new THREE.Vector3(6.45, y, column * 2.43), turn: -Math.PI / 2 };
});

function museumStop(index: number) {
  const item = museumPositions[index];
  const wall = Math.floor(index / 4);
  if (wall === 0) return view(item.position.x * .6, .55 + item.position.y * .35, 10.8, 46, item.position.x * .85, item.position.y * .65, -4);
  const side = wall === 1 ? -1 : 1;
  return view(-side * 1.2, .55 + item.position.y * .32, item.position.z + 7.3, 44, side * 6.1, item.position.y * .86, item.position.z);
}

const museum: Layout = (cards, _decoration, progress) => {
  cards.forEach((card, index) => {
    const item = museumPositions[index];
    const lift = focus(distance(index - progress)) * .2;
    cardAt(card, item.position.x + Math.sin(item.turn) * lift, item.position.y, item.position.z + Math.cos(item.turn) * lift, 0, item.turn, 0, .92);
  });
  const step = Math.floor(progress);
  const from = museumStop(wrap(step, count)), to = museumStop(wrap(step + 1, count));
  const fraction = progress - step;
  return { position: from.position.lerp(to.position, fraction), target: from.target.lerp(to.target, fraction), fov: THREE.MathUtils.lerp(from.fov, to.fov, fraction) };
};

const fan: Layout = (cards, _decoration, progress) => {
  cards.forEach((card, index) => {
    const delta = distance(index - progress);
    const angle = delta * .19;
    const emphasis = focus(delta);
    cardAt(card,
      Math.sin(angle) * 6.8,
      Math.cos(angle) * 2.6 - 2.45 + emphasis * .38,
      -Math.abs(delta) * .49 + emphasis * .85,
      -.16 - Math.abs(delta) * .06,
      -angle * .37,
      -angle * .85,
      1.03 + emphasis * .28,
    );
  });
  return view(0, 3.2, 12.6, 41, 0, -.3, 0);
};

const tunnel: Layout = (cards, decoration, progress) => {
  decoration.position.z = wrap(progress, 2) * 1.7;
  cards.forEach((card, index) => {
    const delta = distance(index - progress);
    const side = index % 2 ? 1 : -1;
    const depth = Math.abs(delta);
    const center = focus(delta);
    const spread = (3.1 + Math.max(0, -delta) * 1.6) * (1 - center);
    cardAt(card, side * spread, Math.sin(index * 1.8) * .42 * (1 - center), -delta * 2.65, .04, -side * .4 * (1 - center), 0, 1.06 - Math.min(depth, 5) * .048 + center * .18);
    card.visible = delta > -2.3;
  });
  return view(0, .65, 10.3, 42, 0, 0, -1.1);
};

const terracePositions = projects.map((_, index) => {
  const row = Math.floor(index / 4), column = index % 4;
  return new THREE.Vector3((column - 1.5) * 3.95, -1.4 + row * .84, (1 - row) * 3.85);
});

const terraces: Layout = (cards, _decoration, progress) => {
  cards.forEach((card, index) => {
    const position = terracePositions[index];
    const lift = focus(distance(index - progress));
    cardAt(card, position.x, position.y + lift * 1.24, position.z, -.84 + lift * .43, .11 + lift * .18, 0, .86 + lift * .15);
  });
  const step = Math.floor(progress);
  temp.copy(terracePositions[wrap(step, count)]).lerp(terracePositions[wrap(step + 1, count)], progress - step);
  return view(7.2 + temp.x * .22, 11.6, 16.5 + temp.z * .2, 41, temp.x * .22, .1, temp.z * .12);
};

function orbitalPoint(angle: number, ring: number, target: THREE.Vector3) {
  const radius = ring ? 6.8 : 7.7;
  target.set(Math.cos(angle) * radius, Math.sin(angle) * (ring ? 3.75 : 3.45), Math.sin(angle) * (ring ? -3.5 : 3.25));
  target.applyAxisAngle(front, ring ? -.34 : .34);
  return target;
}

const orbits: Layout = (cards, _decoration, progress, elapsed) => {
  cards.forEach((card, index) => {
    const delta = distance(index - progress);
    const ring = index % 2;
    const angle = delta * tau / count + (ring ? .27 : 0) + Math.sin(elapsed * .35) * .08;
    const lift = focus(delta);
    orbitalPoint(angle, ring, temp).lerp(new THREE.Vector3(0, 0, 4.2), lift);
    cardAt(card, temp.x, temp.y, temp.z, Math.sin(angle) * -.16 * (1 - lift), -temp.x * .046 * (1 - lift), Math.cos(angle) * .09 * (1 - lift), .66 + lift * .68);
  });
  return view(0, 1.2, 17.3, 42);
};

export const layouts: Record<CoreSceneId, Layout> = { ring, sphere, helix, coverflow, cube, museum, fan, tunnel, terraces, orbits };

export function pathLine(group: THREE.Group, points: THREE.Vector3[], color: number, opacity: number, loop = false) {
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false });
  group.add(loop ? new THREE.LineLoop(geometry, material) : new THREE.Line(geometry, material));
}

export function circle(group: THREE.Group, radius: number, y: number, color: number, opacity: number) {
  pathLine(group, Array.from({ length: 96 }, (_, i) => {
    const a = i * tau / 96;
    return new THREE.Vector3(Math.cos(a) * radius, y, Math.sin(a) * radius);
  }), color, opacity, true);
}

export function grid(group: THREE.Group, y: number, light = false, size = 40) {
  const helper = new THREE.GridHelper(size, 28, light ? 0x7b746b : 0xae572d, light ? 0xbeb8ad : 0x6c4b3c);
  helper.position.y = y;
  const material = helper.material as THREE.LineBasicMaterial;
  material.transparent = true;
  material.opacity = light ? .22 : .17;
  material.depthWrite = false;
  group.add(helper);
}

export function box(group: THREE.Group, width: number, height: number, depth: number, x: number, y: number, z: number, color: number, roughness = .83) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), new THREE.MeshStandardMaterial({ color, roughness, metalness: .06 }));
  mesh.position.set(x, y, z);
  group.add(mesh);
  return mesh;
}

function decorateCube(group: THREE.Group) {
  const geometry = new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize);
  const body = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0x28282b, roughness: .27, metalness: .65 }));
  group.add(body);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geometry), new THREE.LineBasicMaterial({ color: 0x8a7770, transparent: true, opacity: .7 }));
  group.add(edges);
}

function decorateMuseum(group: THREE.Group) {
  box(group, 13.55, .22, 13, 0, -3.85, 1.5, 0xb6afa3);
  box(group, 13.55, 7.6, .16, 0, 0, -4.9, 0xe8e1d6);
  box(group, .16, 7.6, 11.85, -6.73, 0, .92, 0xd0c9bd);
  box(group, .16, 7.6, 11.85, 6.73, 0, .92, 0xc1baaf);
  for (const side of [-1, 1]) {
    box(group, .08, .05, 11.6, side * 6.55, -3.69, .9, 0x7d6b54);
    box(group, .05, .07, 11.2, side * 6.55, 3.15, .9, 0xffb16e);
  }
  box(group, 13.1, .055, .06, 0, 3.15, -4.68, 0xffb16e);
}

function decorateTerraces(group: THREE.Group) {
  grid(group, -2.06, true, 36);
  terracePositions.forEach(position => {
    const plinth = box(group, 3.76, 2.65, .17, position.x - .015, position.y - .17, position.z - .15, 0xbeb8ad, .58);
    plinth.rotation.set(-.84, .11, 0);
  });
}

export function buildDecoration(id: CoreSceneId) {
  const group = new THREE.Group();
  const amber = 0xff812f;
  switch (id) {
    case "ring":
      circle(group, 7.75, -1.42, amber, .64);
      circle(group, 8.3, -1.42, 0x918477, .22);
      circle(group, 5.65, -1.42, 0xad794e, .22);
      grid(group, -1.48);
      break;
    case "sphere":
      for (let n = 0; n < 3; n++) {
        const line = new THREE.Group();
        circle(line, 4.65, 0, n === 0 ? amber : 0xc7c4bc, n === 0 ? .45 : .19);
        line.rotation.z = n * Math.PI / 2;
        line.rotation.y = n * Math.PI / 3;
        group.add(line);
      }
      break;
    case "helix":
      pathLine(group, Array.from({ length: 180 }, (_, index) => {
        const delta = index / 179 * 13 - 6.5, angle = delta * tau / 5.5;
        return new THREE.Vector3(Math.sin(angle) * 4.75, -delta * .86 - 1.15, Math.cos(angle) * 4.75);
      }), amber, .64);
      pathLine(group, [new THREE.Vector3(0, -7.2, 0), new THREE.Vector3(0, 7.2, 0)], 0x9e8b7c, .28);
      circle(group, 4.85, -6.25, amber, .27);
      break;
    case "coverflow":
      grid(group, -2.28, true, 46);
      pathLine(group, [new THREE.Vector3(-21, -2.23, 0), new THREE.Vector3(21, -2.23, 0)], 0xbb8b69, .5);
      break;
    case "cube":
      decorateCube(group);
      break;
    case "museum":
      decorateMuseum(group);
      break;
    case "fan":
      grid(group, -2.05, true, 32);
      circle(group, 6.1, -2.01, 0xa36f4a, .32);
      circle(group, 4.6, -2.01, 0xad8b70, .2);
      break;
    case "tunnel":
      for (let n = 0; n < 9; n++) {
        const z = 5.5 - n * 3.4;
        pathLine(group, [new THREE.Vector3(-6.5,-3.8,z), new THREE.Vector3(-6.5,3.8,z), new THREE.Vector3(6.5,3.8,z), new THREE.Vector3(6.5,-3.8,z)], n % 3 === 0 ? amber : 0x947259, n % 3 === 0 ? .4 : .19);
      }
      for (const side of [-1, 1]) pathLine(group, [new THREE.Vector3(side * 2.15,-2.25,9), new THREE.Vector3(side * 2.15,-2.25,-31)], amber, .55);
      break;
    case "terraces":
      decorateTerraces(group);
      break;
    case "orbits":
      for (let n = 0; n < 2; n++) {
        const points = Array.from({ length: 120 }, (_, index) => orbitalPoint(index * tau / 120, n, new THREE.Vector3()));
        pathLine(group, points, n ? 0xb2a59a : amber, n ? .38 : .62, true);
      }
      circle(group, .55, -2.8, amber, .45);
      break;
  }
  return group;
}

export function disposeDecoration(group: THREE.Group) {
  const disposed = new Set<THREE.Material>();
  group.traverse(object => {
    if (!(object instanceof THREE.Mesh || object instanceof THREE.Line)) return;
    object.geometry.dispose();
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    materials.forEach(material => {
      if (!disposed.has(material)) {
        material.dispose();
        disposed.add(material);
      }
    });
  });
  group.removeFromParent();
}

import * as THREE from "three";
import { distance, projects, wrap, type SceneId } from "./gallery-data";

type BrandId = Extract<SceneId, `brand-${string}` | "open-crown">;
const tau = Math.PI * 2;
const count = projects.length;
const orange = 0xff5500;

export function isBrandScene(id: SceneId): id is BrandId {
  return id.startsWith("brand-") || id === "open-crown";
}

const size = 4.65 / 903;
const ringCenterY = (451.5 - 319) * size;
const bevel = .058;

function extrusion(shape: THREE.Shape, thickness: number, bevelSize: number) {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: thickness, bevelEnabled: true, bevelThickness: bevelSize * 1.2,
    bevelSize, bevelSegments: 6, curveSegments: 48, steps: 1,
  });
  geometry.translate(0, 0, -thickness / 2);
  return geometry;
}

function capsule(centerY: number) {
  const width = 391 * size - bevel * 2, height = 97 * size - bevel * 2;
  const radius = height / 2, end = width / 2 - radius;
  const shape = new THREE.Shape();
  shape.moveTo(-end, centerY - radius);
  shape.lineTo(end, centerY - radius);
  shape.absarc(end, centerY, radius, -Math.PI / 2, Math.PI / 2, false);
  shape.lineTo(-end, centerY + radius);
  shape.absarc(-end, centerY, radius, Math.PI / 2, Math.PI * 1.5, false);
  shape.closePath();
  return shape;
}

// The supplied 3767 x 903 logo was measured from its orange pixels: the circle
// is 638 x 638, the inner aperture 403 wide and the two 391 x 97 capsules
// are centered at y=723.5 and y=854. The wordmark is deliberately excluded.
function createSymbol(id: BrandId) {
  const metalness = id === "brand-dual" ? .84 : id === "brand-studio" ? .62 : id === "brand-vortex" ? .23 : .45;
  const material = new THREE.MeshPhysicalMaterial({
    color: orange,
    metalness,
    roughness: id === "brand-studio" ? .19 : id === "brand-dual" ? .24 : .27,
    clearcoat: .84,
    clearcoatRoughness: .15,
    envMapIntensity: id === "brand-dual" ? 1.05 : .82,
  });
  const symbol = new THREE.Group();
  symbol.name = "ideamos-symbol";
  const outer = new THREE.Shape();
  outer.absarc(0, ringCenterY, 319 * size - bevel, 0, tau, false);
  const hole = new THREE.Path();
  hole.absarc(0, ringCenterY, 201.5 * size + bevel, 0, tau, true);
  outer.holes.push(hole);
  const thickness = id === "brand-studio" ? .59 : id === "brand-dual" ? .44 : .36;
  for (const shape of [outer, capsule((451.5 - 723.5) * size), capsule((451.5 - 854) * size)]) {
    symbol.add(new THREE.Mesh(extrusion(shape, thickness, bevel), material));
  }
  return symbol;
}

function orbitGuide(group: THREE.Group, radiusX: number, radiusY: number, depth: number, roll: number, color: number, opacity: number) {
  const points = Array.from({ length: 128 }, (_, index) => {
    const angle = index * tau / 128;
    return new THREE.Vector3(Math.cos(angle) * radiusX, Math.sin(angle) * radiusY, Math.sin(angle) * depth).applyAxisAngle(new THREE.Vector3(0, 0, 1), roll);
  });
  group.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(points), new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false })));
}

export function buildBrandDecoration(id: BrandId) {
  const group = new THREE.Group();
  if (id !== "open-crown") {
    group.add(createSymbol(id));
    const key = new THREE.PointLight(0xffe2b8, 155, 34, 2);
    key.name = "studio-key";
    const rim = new THREE.PointLight(0xff6b27, 180, 34, 2);
    rim.name = "studio-rim";
    const fill = new THREE.PointLight(0x91c8ff, 65, 30, 2);
    fill.name = "studio-fill";
    group.add(key, rim, fill);
  }
  if (id === "brand-dual") {
    orbitGuide(group, 7.8, 3.55, 2.5, .31, 0xff812f, .23);
    orbitGuide(group, 6.6, 3.5, -2.3, -.37, 0xa9bac8, .19);
  } else if (id === "brand-vortex") {
    const points = Array.from({ length: 150 }, (_, index) => {
      const fraction = index / 149, angle = fraction * tau * 1.7;
      return new THREE.Vector3(Math.cos(angle) * (4.3 + fraction * 4.5), Math.sin(angle) * (2.5 + fraction * 1.6), fraction * 5 - 3);
    });
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), new THREE.LineBasicMaterial({ color: orange, transparent: true, opacity: .25, depthWrite: false })));
  } else if (id === "brand-studio") {
    const points = Array.from({ length: 128 }, (_, index) => {
      const angle = index * tau / 128;
      return new THREE.Vector3(Math.sin(angle) * 8, -2.7, Math.cos(angle) * 5.1);
    });
    group.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(points), new THREE.LineBasicMaterial({ color: 0xff8e51, transparent: true, opacity: .28, depthWrite: false })));
  }
  return group;
}

export function animateSymbol(group: THREE.Group, id: BrandId, elapsed: number) {
  const symbol = group.getObjectByName("ideamos-symbol");
  if (!symbol) return;
  const studio = id === "brand-studio", dual = id === "brand-dual";
  symbol.position.set(0, studio ? .38 : 0, studio ? 6.6 : 4.45);
  symbol.scale.setScalar(studio ? 1.09 : 1);
  symbol.rotation.set(
    -.17 + Math.sin(elapsed * .37) * .16,
    .32 + Math.sin(elapsed * .56) * (dual ? .64 : .47),
    -.055 + Math.sin(elapsed * .42) * .10,
  );
  const key = group.getObjectByName("studio-key") as THREE.PointLight;
  const rim = group.getObjectByName("studio-rim") as THREE.PointLight;
  const fill = group.getObjectByName("studio-fill") as THREE.PointLight;
  const phase = elapsed * .65;
  key.position.set(Math.cos(phase) * 5.8, 3.5 + Math.sin(phase) * 2.8, symbol.position.z + 4.4);
  key.intensity = 132 + Math.sin(phase * .83) * 46;
  key.color.setHSL(.095 + Math.sin(phase * .63) * .04, .82, .79);
  rim.position.set(-Math.cos(phase + .8) * 6.1, -1.5 + Math.sin(phase + .8) * 3.2, symbol.position.z - 3.2);
  rim.intensity = 142 + Math.sin(phase + 1.6) * 43;
  rim.color.setHSL(.045 + Math.sin(phase * .53) * .03, .98, .60);
  fill.position.set(Math.sin(phase * .76) * 4.3, -2.8, symbol.position.z + 5.5);
  fill.color.setHSL(.55 + Math.sin(phase * .4) * .06, .58, .8);
}

const point = new THREE.Vector3();
const axis = new THREE.Vector3(0, 0, 1);

export function brandLayout(id: BrandId, cards: THREE.Group[], group: THREE.Group, progress: number, elapsed: number) {
  animateSymbol(group, id, elapsed);
  cards.forEach((card, index) => {
    const delta = distance(index - progress);
    const rotating = (index - progress) * tau / count + elapsed * .105;
    const selected = Math.max(0, 1 - Math.abs(delta));
    let scale = .78;
    let rx = 0, ry = 0, rz = 0;
    switch (id) {
      case "brand-ring":
        point.set(Math.cos(rotating) * 7.6, Math.sin(rotating) * 3.86, Math.sin(rotating) * 1.8 + .35 * Math.cos(rotating));
        scale = .77 + (point.z + 2.2) * .028 + selected * .04;
        rx = -point.y * .055;
        ry = -point.x * .044;
        rz = Math.cos(rotating) * .055;
        break;
      case "brand-dual": {
        const ring = index % 2;
        const angle = (index - progress) * tau / count + (ring ? .22 : 0) + elapsed * (ring ? -.12 : .12);
        point.set(Math.cos(angle) * (ring ? 6.6 : 7.8), Math.sin(angle) * (ring ? 3.5 : 3.55), Math.sin(angle) * (ring ? -2.3 : 2.5)).applyAxisAngle(axis, ring ? -.37 : .31);
        scale = (ring ? .69 : .82) + selected * .035;
        rx = -point.y * .07;
        ry = -point.x * .06;
        rz = (ring ? -.07 : .07) + Math.sin(angle) * .035;
        break;
      }
      case "brand-vortex": {
        const fraction = wrap(index - progress, count) / count;
        const angle = rotating + fraction * .24;
        point.set(Math.cos(angle) * (4.7 + fraction * 4.4), Math.sin(angle) * (2.75 + fraction * 1.55), -2.5 + fraction * 5.3);
        scale = .56 + fraction * .32 + selected * .05;
        rx = -.12 + Math.sin(angle) * .10;
        ry = -point.x * .055;
        rz = Math.cos(angle) * .13;
        break;
      }
      case "brand-studio":
        point.set(Math.sin(rotating) * 8.1, .35 + Math.cos(rotating) * .95 + (index % 2 ? -.62 : .62), Math.cos(rotating) * 5.0);
        scale = .81 + selected * .035;
        ry = rotating;
        rx = -.05;
        break;
      case "open-crown":
        point.set(Math.cos(rotating) * 7.8, Math.sin(rotating) * 4.05, -.9 + Math.sin(rotating + .5) * 2.6);
        scale = .90 + (point.z + 3.5) * .024 + selected * .05;
        rx = -point.y * .065;
        ry = -point.x * .053;
        rz = Math.cos(rotating) * .08;
        break;
    }
    card.visible = true;
    card.position.copy(point);
    card.rotation.set(rx, ry, rz);
    card.scale.setScalar(scale);
  });
  if (id === "brand-studio") return { position: new THREE.Vector3(0, 3.6, 22.2), target: new THREE.Vector3(0, -.2, 0), fov: 37 };
  if (id === "brand-vortex") return { position: new THREE.Vector3(0, .65, 18.5), target: new THREE.Vector3(), fov: 42 };
  return { position: new THREE.Vector3(0, .6, 18.7), target: new THREE.Vector3(), fov: id === "open-crown" ? 42 : 40 };
}

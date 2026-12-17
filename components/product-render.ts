import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
const tau = 2 * Math.PI;
export function mount(canvas: HTMLCanvasElement, range: HTMLInputElement, color?: number) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  const pm = new T.PMREMGenerator(renderer),
    room = new RoomEnvironment(),
    env = pm.fromScene(room, 0.04);
  room.dispose();
  pm.dispose();
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(38, 1, 0.1, 50),
    group = new T.Group();
  scene.environment = env.texture;
  scene.add(group);
  const light = new T.DirectionalLight(0xff7a33, 4);
  light.position.set(-3, 3, -2);
  scene.add(light);
  const metal = (c: number, m = 0.85, r = 0.26) =>
    new T.MeshStandardMaterial({ color: c, metalness: m, roughness: r, side: T.DoubleSide });
  const alloy = metal(0xccced0),
    dark = metal(0x292929, 0.5),
    orange = metal(0xff5509, 0.45);
  function part(geo: T.BufferGeometry, mat: T.Material, parent: T.Object3D = group) {
    const mesh = new T.Mesh(geo, mat);
    parent.add(mesh);
    return mesh;
  }
  function surface(
    fn: (u: number, v: number) => number[],
    mat: T.Material,
    parent: T.Object3D = group,
    n = 48,
    k = 32,
  ) {
    const geo = new T.PlaneGeometry(1, 1, n, k),
      points = geo.attributes.position;
    for (let i = 0; i < points.count; i++) {
      const [x, y, z] = fn((i % (n + 1)) / n, Math.floor(i / (n + 1)) / k);
      points.setXYZ(i, x, y, z);
    }
    geo.computeVertexNormals();
    return part(geo, mat, parent);
  }
  const engine = color === undefined;
  const rotor = new T.Group(),
    bearing = new T.Group(),
    shaft = new T.Group();
  if (engine) {
    group.add(rotor, bearing, shaft);
    const ring = (parent: T.Group, outer: number, inner: number, h: number, y: number, mat: T.Material) => {
      const points = [
        [inner, -h],
        [outer - 0.018, -h],
        [outer, -h + 0.016],
        [outer, h - 0.016],
        [outer - 0.018, h],
        [inner, h],
        [inner, -h],
      ].map(([x, z]) => new T.Vector2(x, z));
      part(new T.LatheGeometry(points, 96), mat, parent).position.y = y;
    };
    ring(rotor, 1.42, 0.21, 0.08, -0.43, alloy);
    ring(rotor, 0.32, 0.21, 0.48, 0, alloy);
    ring(rotor, 0.33, 0.21, 0.04, 0.47, dark);
    for (let i = 0; i < 16; i++) {
      const blade = surface(
        (u, v) => {
          const r = 0.3 + 1.115 * u,
            a = 0.53 * u + 0.32 * v * (1 - u) + 0.13 * u * u;
          return [r * Math.cos(a), -0.37 + v * (0.33 + 0.52 * (1 - u) ** 3), r * Math.sin(a)];
        },
        alloy,
        rotor,
        24,
        10,
      );
      blade.rotation.y = (tau * i) / 16;
    }
    ring(bearing, 0.68, 0.56, 0.11, 0, alloy);
    ring(bearing, 0.39, 0.22, 0.11, 0, alloy);
    ring(bearing, 0.685, 0.67, 0.018, 0, orange);
    for (let i = 0; i < 14; i++)
      part(new T.SphereGeometry(0.09, 16, 12), alloy, bearing).position.set(
        0.475 * Math.sin((i * tau) / 14),
        0,
        0.475 * Math.cos((i * tau) / 14),
      );
    ring(shaft, 0.207, 0.12, 0.58, 0, alloy);
    ring(shaft, 0.23, 0.12, 0.05, 0.56, orange);
  } else {
    const fabric = metal(color ? 0xf05620 : 0xd6bd93, 0.03, 0.85),
      rubber = metal(color ? 0x292623 : 0xe2d7bd, 0.04, 0.75);
    const foot = (u: number, v: number) => {
      const t = tau * v,
        x = (u - 0.5) * 3.5,
        w =
          0.56 *
          Math.pow(Math.max(0, Math.sin(u * Math.PI)), 0.24) *
          (1 - 0.21 * Math.exp(-((u - 0.63) ** 2) / 0.017));
      const h = 0.32 + 0.56 / (1 + Math.exp(-15 * (u - 0.44))) + 0.17 * Math.exp(-((u - 0.59) ** 2) / 0.018);
      return [x, -0.24 + 0.24 * (1 - u) ** 8 + h * Math.max(0, Math.sin(t)) ** 0.72, w * Math.cos(t)];
    };
    surface(foot, fabric, group, 80, 56);
    surface((u, v) => {
      const [x, y, z] = foot(u, v);
      return [x, y - 0.19, z * 1.05];
    }, rubber);
    surface((u, v) => {
      const [x, , z] = foot(u, v / 2);
      return [x, -0.46 + 0.32 * (1 - u) ** 8 + 0.23 * Math.sin(v * Math.PI), z * 1.04];
    }, rubber);
    for (let i = 0; i < 23; i++) {
      const u = 0.03 + i * 0.042,
        [x, , z] = foot(u, 0);
      part(new T.BoxGeometry(0.11, 0.07, z * 1.8), dark).position.set(x, -0.48 + 0.32 * (1 - u) ** 8, 0);
    }
    const tube = (arr: number[][], radius: number, mat: T.Material) =>
      part(
        new T.TubeGeometry(
          new T.CatmullRomCurve3(arr.map(([x, y, z]) => new T.Vector3(x, y, z))),
          28,
          radius,
          7,
        ),
        mat,
      );
    for (let i = 0; i < 7; i++)
      tube(
        Array.from({ length: 14 }, (_, j) =>
          foot(0.32 + 0.047 * i + (0.025 * j) / 13, 0.15 + (0.2 * j) / 13),
        ),
        0.026,
        orange,
      );
    for (const side of [0, 1])
      for (const off of [0, 0.034, 0.068])
        tube(
          Array.from({ length: 22 }, (_, j) =>
            foot(0.33 + j * 0.023 + off, side ? 0.49 - (0.07 * j) / 21 : 0.01 + (0.07 * j) / 21),
          ),
          0.019,
          alloy,
        );
    const cuff = part(new T.SphereGeometry(1, 40, 18), dark);
    cuff.scale.set(0.428, 0.09, 0.273);
    cuff.position.set(1, 0.644, 0);
  }
  let start = 0,
    angle = 0,
    frame = 0,
    active = true;
  const draw = () => {
    frame = 0;
    if (!active) return;
    const rect = canvas.getBoundingClientRect(),
      w = rect.width,
      h = rect.height;
    if (!w || !h) return;
    const motion = !matchMedia("(prefers-reduced-motion:reduce)").matches;
    const t = motion ? T.MathUtils.clamp((innerHeight * 0.54 - rect.top) / h, 0, 1) : 0.72;
    camera.aspect = w / h;
    camera.position.z = engine ? 8.5 : Math.max(5.15, 7.2 / camera.aspect);
    camera.updateProjectionMatrix();
    group.rotation.set(
      engine ? 0.64 : 0.17,
      ((+range.value - 180) * tau) / 360 + (engine ? t * 0.6 : 0),
      engine ? -0.47 : 0.08,
    );
    group.position.y = engine ? -0.14 : -0.18;
    bearing.position.y = 0.12 + t * 0.68;
    shaft.position.y = 0.2 + t * 1.31;
    rotor.position.y = -t * 0.54;
    renderer.render(scene, camera);
  };
  const update = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };
  const resize = new ResizeObserver(() => {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    update();
  });
  resize.observe(canvas);
  canvas.onpointerdown = (e) => {
    start = e.clientX;
    angle = +range.value;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (canvas.hasPointerCapture(e.pointerId)) {
      range.value = String((angle + ((e.clientX - start) * 360) / canvas.clientWidth + 720) % 360);
      update();
    }
  };
  range.oninput = update;
  if (engine) window.addEventListener("scroll", update, { passive: true });
  return () => {
    active = false;
    resize.disconnect();
    window.removeEventListener("scroll", update);
    cancelAnimationFrame(frame);
    canvas.onpointerdown = canvas.onpointermove = range.oninput = null;
    group.traverse((o) => {
      if (o instanceof T.Mesh) {
        o.geometry.dispose();
        o.material.dispose();
      }
    });
    env.dispose();
    renderer.dispose();
  };
}

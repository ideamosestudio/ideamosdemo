import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { distance, projects, wrap, type GalleryProject, type SceneId } from "./gallery-data";
import { buildDecoration, CARD_WIDTH, disposeDecoration, layouts } from "./gallery-layouts";
import { brandLayout, buildBrandDecoration, isBrandScene } from "./brand-scenes";

type DenseScenes = typeof import("../laboratorio5/dense-layouts");
type PanelGeometry = { frame: THREE.BoxGeometry; screen: THREE.PlaneGeometry; outline: THREE.EdgesGeometry };

// Only one renderer and one set of image textures are owned by the entire lab.
export class GalleryEngine {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(40, 1, .1, 120);
  private readonly cards: THREE.Group[] = [];
  private readonly highlights: THREE.LineSegments[] = [];
  private readonly materials: THREE.Material[] = [];
  private readonly geometries = new Map<number, PanelGeometry>();
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointer = new THREE.Vector2();
  private readonly pointerTarget = new THREE.Vector2();
  private readonly resizeObserver: ResizeObserver;
  private readonly ambient = new THREE.HemisphereLight(0xfff7e9, 0x42424b, 2.15);
  private readonly key = new THREE.DirectionalLight(0xffe2c8, 3.1);
  private readonly fill = new THREE.DirectionalLight(0xbac9e5, 1.5);
  private environment: THREE.WebGLRenderTarget | null = null;
  private decoration: THREE.Group | null = null;
  private host: HTMLDivElement | null = null;
  private view: SceneId = "ring";
  private current = 0;
  private target = 0;
  private elapsed = 0;
  private frame = 0;
  private lastTime = 0;
  private dragStart = 0;
  private dragging = false;
  private playing = false;
  private reduced = false;
  private disposed = false;
  private lost = false;

  private constructor(renderer: THREE.WebGLRenderer, private readonly textures: THREE.Texture[], private readonly onLost: () => void, catalog: GalleryProject[], private readonly denseScenes: DenseScenes | null) {
    this.renderer = renderer;
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.addEventListener("webglcontextlost", this.contextLost);
    this.resizeObserver = new ResizeObserver(this.resize);

    this.key.position.set(-7, 11, 12);
    this.fill.position.set(8, 4, -12);
    this.scene.add(this.ambient, this.key, this.fill);

    const frameMaterial = new THREE.MeshStandardMaterial({
      color: 0x302f30, metalness: .62, roughness: .29,
    });
    const outlineMaterial = new THREE.LineBasicMaterial({ color: 0xff6509, transparent: true, opacity: .9 });
    this.materials.push(frameMaterial, outlineMaterial);
    textures.forEach((texture, index) => {
      const project = catalog[index];
      const ratio = project.height / project.width;
      let geometry = this.geometries.get(ratio);
      if (!geometry) {
        const frame = new THREE.BoxGeometry(CARD_WIDTH + .10, CARD_WIDTH * ratio + .10, .13);
        geometry = { frame, screen: new THREE.PlaneGeometry(CARD_WIDTH, CARD_WIDTH * ratio), outline: new THREE.EdgesGeometry(frame) };
        this.geometries.set(ratio, geometry);
      }
      const card = new THREE.Group();
      const frame = new THREE.Mesh(geometry.frame, frameMaterial);
      const photo = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
      const reverse = new THREE.MeshBasicMaterial({ map: texture, color: 0xaaaaaa, toneMapped: false });
      this.materials.push(photo, reverse);
      const image = new THREE.Mesh(geometry.screen, photo);
      image.position.z = .069;
      const back = new THREE.Mesh(geometry.screen, reverse);
      back.position.z = -.069;
      back.rotation.y = Math.PI;
      const outline = new THREE.LineSegments(geometry.outline, outlineMaterial);
      outline.scale.setScalar(1.002);
      outline.visible = false;
      card.add(frame, image, back, outline);
      card.traverse(node => { node.userData.project = index; });
      this.cards.push(card);
      this.highlights.push(outline);
      this.scene.add(card);
    });
  }

  static async create(onLost: () => void, catalog = projects, expanded = false) {
    const denseScenes = expanded ? await import("../laboratorio5/dense-layouts") : null;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    const loader = new THREE.TextureLoader();
    const results = await Promise.allSettled(catalog.map(project => new Promise<THREE.Texture>((resolve, reject) => {
      let expired = false;
      const timer = window.setTimeout(() => {
        expired = true;
        reject(new Error("Tiempo de carga excedido"));
      }, 15000);
      loader.load(project.src, texture => {
        window.clearTimeout(timer);
        if (expired) texture.dispose();
        else resolve(texture);
      }, undefined, error => {
        window.clearTimeout(timer);
        reject(error);
      });
    })));
    const textures = results.flatMap(result => result.status === "fulfilled" ? [result.value] : []);
    if (textures.length !== catalog.length) {
      textures.forEach(texture => texture.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      throw new Error("No se pudieron cargar todas las imágenes del portfolio");
    }
    const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    textures.forEach(texture => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = anisotropy;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
    });
    return new GalleryEngine(renderer, textures, onLost, catalog, denseScenes);
  }

  mount(host: HTMLDivElement, id: SceneId, index: number, playing: boolean, reduced: boolean) {
    if (this.disposed || this.lost) return false;
    this.detach();
    this.view = id;
    this.host = host;
    this.current = this.target = index;
    this.playing = playing;
    this.reduced = reduced;
    this.elapsed = 0;
    this.pointer.set(0, 0);
    this.pointerTarget.set(0, 0);
    this.decoration = this.denseScenes ? this.denseScenes.buildDenseDecoration(id) : isBrandScene(id) ? buildBrandDecoration(id) : buildDecoration(id);
    this.scene.add(this.decoration);
    const litSymbol = id.startsWith("brand-");
    if (litSymbol && !this.environment) {
      const studio = new RoomEnvironment();
      const generator = new THREE.PMREMGenerator(this.renderer);
      this.environment = generator.fromScene(studio, .05);
      studio.dispose();
      generator.dispose();
    }
    this.scene.environment = litSymbol ? this.environment?.texture ?? null : null;
    this.scene.environmentIntensity = litSymbol ? .65 : 1;
    this.renderer.toneMapping = litSymbol ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping;
    this.renderer.toneMappingExposure = 1;
    this.ambient.intensity = litSymbol ? .63 : 2.15;
    this.key.intensity = litSymbol ? .8 : 3.1;
    this.fill.intensity = litSymbol ? .4 : 1.5;
    host.appendChild(this.renderer.domElement);
    this.resizeObserver.observe(host);
    this.resize();
    this.requestFrame();
    return true;
  }

  detach() {
    this.stop();
    this.resizeObserver.disconnect();
    this.renderer.domElement.remove();
    if (this.decoration) disposeDecoration(this.decoration);
    this.decoration = null;
    this.host = null;
    this.dragging = false;
  }

  setMotion(playing: boolean, reduced: boolean) {
    this.playing = playing && !reduced;
    this.reduced = reduced;
    if (reduced) {
      this.current = this.target;
      this.pointer.set(0, 0);
      this.pointerTarget.set(0, 0);
      this.stop();
      this.render();
    } else {
      this.requestFrame();
    }
  }

  select(index: number) {
    this.target += distance(index - this.target, this.cards.length);
    if (this.reduced) {
      this.current = this.target;
      this.render();
    } else this.requestFrame();
  }

  beginDrag() {
    this.dragging = true;
    this.dragStart = this.current;
    this.target = this.current;
  }

  dragBy(slides: number) {
    if (!this.dragging || this.reduced) return;
    this.current = this.target = this.dragStart + slides;
    this.render();
  }

  endDrag(slides = 0) {
    if (this.reduced) this.target = this.dragStart + slides;
    this.dragging = false;
    this.target = Math.round(this.target);
    if (this.reduced) this.current = this.target;
    this.requestFrame();
    return wrap(this.target, this.cards.length);
  }

  cancelDrag(index: number) {
    this.dragging = false;
    this.select(index);
  }

  movePointer(x: number, y: number) {
    if (this.reduced || this.dragging) return;
    this.pointerTarget.set(x, y);
    this.requestFrame();
  }

  hit(clientX: number, clientY: number) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    this.raycaster.setFromCamera(new THREE.Vector2(
      (clientX - rect.left) / rect.width * 2 - 1,
      -(clientY - rect.top) / rect.height * 2 + 1,
    ), this.camera);
    const hits = this.raycaster.intersectObjects(this.cards.filter(card => card.visible), true).filter(hit => hit.object instanceof THREE.Mesh);
    return hits.length ? Number(hits[0].object.userData.project) : null;
  }

  private resize = () => {
    if (!this.host || this.lost) return;
    const { clientWidth, clientHeight } = this.host;
    if (!clientWidth || !clientHeight) return;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.denseScenes ? (clientWidth < 650 ? 1.35 : 1.5) : (clientWidth < 650 ? 1.5 : 1.65)));
    this.renderer.setSize(clientWidth, clientHeight, false);
    this.camera.aspect = clientWidth / clientHeight;
    this.render();
  };

  private render() {
    if (!this.decoration || !this.host || this.lost || this.disposed) return;
    const pose = this.denseScenes
      ? this.denseScenes.denseLayout(this.view, this.cards, this.decoration, this.current, this.elapsed)
      : isBrandScene(this.view)
      ? brandLayout(this.view, this.cards, this.decoration, this.current, this.elapsed)
      : layouts[this.view](this.cards, this.decoration, this.current, this.elapsed);
    this.highlights.forEach((outline, index) => { outline.visible = Math.abs(distance(index - this.current, this.cards.length)) < .5; });
    // Widen the horizontal field on phones while retaining the same 3D scene.
    const angle = THREE.MathUtils.degToRad(pose.fov) / 2;
    const mobile = Math.max(1, 1.36 / this.camera.aspect);
    this.camera.fov = Math.min(72, THREE.MathUtils.radToDeg(Math.atan(Math.tan(angle) * mobile)) * 2);
    const sway = this.playing && !this.reduced ? Math.sin(this.elapsed * .44) * .18 : 0;
    this.camera.position.copy(pose.position);
    this.camera.position.x += this.pointer.x * .58 + sway;
    this.camera.position.y += this.pointer.y * .35;
    this.camera.lookAt(pose.target);
    this.camera.updateProjectionMatrix();
    this.renderer.render(this.scene, this.camera);
  }

  private requestFrame() {
    if (this.frame || !this.host || this.lost || this.disposed) return;
    this.frame = requestAnimationFrame(this.tick);
  }

  private tick = (time: number) => {
    this.frame = 0;
    if (!this.host || this.lost) return;
    const delta = this.lastTime ? Math.min(.05, Math.max(0, (time - this.lastTime) / 1000)) : 1 / 60;
    this.lastTime = time;
    if (this.playing && !this.reduced && !this.dragging) this.elapsed += delta;
    if (!this.dragging) this.current = this.reduced ? this.target : THREE.MathUtils.damp(this.current, this.target, 5.9, delta);
    if (Math.abs(this.current - this.target) < .002) this.current = this.target;
    const mix = this.reduced ? 1 : 1 - Math.exp(-7 * delta);
    this.pointer.lerp(this.pointerTarget, mix);
    this.render();
    const pending = !this.reduced && (this.playing || this.current !== this.target || this.pointer.distanceToSquared(this.pointerTarget) > .00001);
    if (pending && !this.dragging) this.requestFrame();
    else this.lastTime = 0;
  };

  private stop() {
    if (this.frame) cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.lastTime = 0;
  }

  private contextLost = (event: Event) => {
    event.preventDefault();
    this.lost = true;
    this.stop();
    this.onLost();
  };

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.detach();
    this.renderer.domElement.removeEventListener("webglcontextlost", this.contextLost);
    this.geometries.forEach(geometry => {
      geometry.frame.dispose();
      geometry.screen.dispose();
      geometry.outline.dispose();
    });
    this.materials.forEach(material => material.dispose());
    this.textures.forEach(texture => texture.dispose());
    this.environment?.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}

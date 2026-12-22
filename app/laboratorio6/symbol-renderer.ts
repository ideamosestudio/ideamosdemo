import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { buildBrandDecoration } from "../laboratorio4/brand-scenes";

export class SymbolRenderer {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(33, 1, .1, 30);
  private readonly symbol: THREE.Group;
  private readonly key = new THREE.DirectionalLight(0xffe4be, 3.4);
  private readonly rim = new THREE.DirectionalLight(0xff6c2b, 2.8);
  private readonly fill = new THREE.DirectionalLight(0xfff8ed, 1.4);
  private environment: THREE.WebGLRenderTarget;
  private host: HTMLDivElement | null = null;
  private width = 0;
  private height = 0;

  constructor(private readonly onLost: () => void) {
    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power", preserveDrawingBuffer: true });
    this.renderer.setClearColor(0, 0);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = .90;
    this.renderer.domElement.setAttribute("aria-hidden", "true");
    this.renderer.domElement.addEventListener("webglcontextlost", this.lost);
    const decoration = buildBrandDecoration("brand-studio");
    this.symbol = decoration.getObjectByName("ideamos-symbol") as THREE.Group;
    this.scene.add(this.symbol, this.key, this.rim, this.fill, new THREE.HemisphereLight(0xffe8d0, 0x69300e, 1.5));
    // Dispose the scene-specific ring guide from the borrowed brand geometry.
    decoration.traverse(object => {
      if (object instanceof THREE.Line) {
        object.geometry.dispose();
        (object.material as THREE.Material).dispose();
      }
    });
    const room = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.environment = pmrem.fromScene(room, .045);
    this.scene.environment = this.environment.texture;
    room.dispose();
    pmrem.dispose();
    this.camera.position.set(0, 0, 10.3);
    this.camera.lookAt(0, 0, 0);
    this.fill.position.set(4, -2, 5);
  }

  private lost = (event: Event) => {
    event.preventDefault();
    this.detach();
    this.onLost();
  };

  attach(host: HTMLDivElement) {
    if (this.host === host) return;
    this.detach();
    this.host = host;
    host.appendChild(this.renderer.domElement);
    this.width = 0;
    this.height = 0;
  }

  detach() {
    if (!this.host) return;
    this.host.removeAttribute("data-rendered");
    this.renderer.domElement.remove();
    this.host = null;
  }

  render(time: number, progress: number, pointerX: number, pointerY: number, motion: number, light: boolean, quiet = false) {
    if (!this.host) return;
    const width = this.host.clientWidth, height = this.host.clientHeight;
    if (!width || !height) return;
    if (width !== this.width || height !== this.height) {
      this.width = width;
      this.height = height;
      this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.7));
      this.renderer.setSize(width, height, false);
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
    }
    const phase = time * (quiet ? .38 : .82);
    this.symbol.rotation.set(
      -.10 + Math.sin(phase * .67) * (quiet ? .065 : .12) - pointerY * .17,
      .19 + Math.sin(phase) * (quiet ? .12 : motion === 9 ? .48 : .28) + pointerX * .34,
      -.045 + Math.sin(phase * .48) * (quiet ? .018 : .035),
    );
    this.symbol.scale.setScalar(.91 + .09 * progress + Math.sin(phase * 1.4) * (quiet ? .007 : .018));
    this.key.position.set(Math.cos(phase) * 5.5, 5 + Math.sin(phase) * 1.9, 7);
    this.key.intensity = (quiet ? 2.15 : 2.7) + Math.sin(phase * .8) * (quiet ? .24 : .60);
    this.rim.position.set(-Math.cos(phase + .9) * 5.8, -2 + Math.sin(phase) * 3, -3.5);
    this.rim.intensity = (quiet ? 1.8 : 2.1) + Math.sin(phase + .8) * (quiet ? .20 : .48);
    this.fill.color.set(light ? 0xffffff : 0xffb477);
    this.renderer.render(this.scene, this.camera);
    this.host.dataset.rendered = "true";
  }

  dispose() {
    this.detach();
    this.renderer.domElement.removeEventListener("webglcontextlost", this.lost);
    const materials = new Set<THREE.Material>();
    this.symbol.traverse(object => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();
        for (const material of Array.isArray(object.material) ? object.material : [object.material]) materials.add(material);
      }
    });
    materials.forEach(material => material.dispose());
    this.environment.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}

import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type Model = {kind:"metal"|"motor"|"building";material?:string; thickness?:number; layers?:boolean[]; part?:number; open?:boolean};

export function studio(canvas: HTMLCanvasElement, initial: Model, pick?:(index:number)=>void){
  const renderer = new T.WebGLRenderer({canvas,alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(1.6,window.devicePixelRatio));
  const scene=new T.Scene(), group=new T.Group();
  scene.add(group);
  const camera=new T.OrthographicCamera(-5,5,4,-4,.1,100);
  camera.position.set(0,0,20);
  const pm=new T.PMREMGenerator(renderer);
  const room=new RoomEnvironment();
  const env=pm.fromScene(room,.045);
  room.dispose();pm.dispose();
  scene.environment=env.texture;
  const light=new T.DirectionalLight(0xfff7ee,2.3);
  light.position.set(3,7,5);scene.add(light);
  const rim=new T.DirectionalLight(0xff7830,4);
  rim.position.set(-4,1,-4);scene.add(rim);
  const alloy=(color:number,m=.78,r=.28)=>new T.MeshStandardMaterial({color,metalness:m,roughness:r});
  const steel=alloy(0xe4e8ee), dark=alloy(0x323942),orange=alloy(0xff6017,.45), bronze=alloy(0xc7652d),roof=alloy(0xbcbcbc,.48);
  const plate=alloy(0xe5e5e5);
  const parts=[new T.Group(),new T.Group(),new T.Group()];
  group.add(...parts);
  function mesh(parent:T.Group,shape:T.BufferGeometry,mat:T.Material,x=0,y=0,z=0){
    const item=new T.Mesh(shape,mat); item.position.set(x,y,z);parent.add(item);return item;
  }
  function box(g:T.Group,mat:T.Material,w:number,h:number,d:number,x:number,y:number,z:number){
    return mesh(g,new T.BoxGeometry(w,h,d),mat,x,y,z);
  }
  function ring(g:T.Group,mat:T.Material,x:number,outer:number,inner:number,length:number){
    const shape=new T.Shape();
    shape.absarc(0,0,outer,0,2*Math.PI,false);
    const hole=new T.Path();hole.absarc(0,0,inner,0,2*Math.PI,true);shape.holes.push(hole);
    const body=mesh(g,new T.ExtrudeGeometry(shape,{depth:length,bevelThickness:.018,bevelSize:.018,bevelSegments:2,curveSegments:36}),mat,x-length/2);
    body.rotation.y=Math.PI/2;
  }
  const {kind}=initial;
  let manual=false;
  if(kind==="metal"){
    const shape=new T.Shape();
    shape.moveTo(-3,-1.8);shape.lineTo(3,-1.8);shape.lineTo(3,1.4);shape.quadraticCurveTo(3,1.8,2.6,1.8);
    shape.lineTo(-2.6,1.8);shape.quadraticCurveTo(-3,1.8,-3,1.4);shape.closePath();
    for(const x of [-2.35,0,2.35])for(const y of (x?[.99,-.99]:[0])){
      const hole=new T.Path();hole.absarc(x,y,x?.26:.94,0,2*Math.PI,true);shape.holes.push(hole);
    }
    mesh(parts[0],new T.ExtrudeGeometry(shape,{depth:1,bevelSize:.035,bevelThickness:.05,bevelSegments:4,curveSegments:34}),plate);
    box(parts[1],plate,6,1,1,0,-1.8,-.5);
  }else if(kind==="motor"){
    const [bearing,rotor,stator]=parts;
    renderer.toneMapping=T.ACESFilmicToneMapping;
    renderer.toneMappingExposure=.95;
    scene.environmentIntensity=.72;
    steel.roughness=.29;
    bronze.metalness=.9;
    const strip=new T.DirectionalLight(0xc3dcff,2.6);
    strip.position.set(-7,3,1);scene.add(strip);
    for(let n=0;n<8;n++){
      const a=n*Math.PI/4;
      const bolt=mesh(stator,new T.CylinderGeometry(.071,.071,.072,6),steel,-1.52,1.86*Math.cos(a),1.86*Math.sin(a));
      bolt.rotation.z=Math.PI/2;
    }
    for(const z of [-.42,.42])for(const x of [-.45,.57]){
      mesh(stator,new T.CylinderGeometry(.064,.064,.065,6),steel,x,2.4,z);
    }
    ring(bearing,bronze,-.125,.735,.658,.038);
    ring(rotor,steel,-1.66,.4,.34,.08);
    ring(bearing,steel,0,1,.84,.42);ring(bearing,steel,0,.52,.365,.42);
    ring(bearing,dark,.16,.83,.53,.05);
    for(let i=0;i<14;i++)mesh(bearing,new T.SphereGeometry(.142,16,12),steel,0,.678*Math.cos(i*Math.PI/7),.678*Math.sin(i*Math.PI/7));
    ring(rotor,steel,0,.34,.1,4.6);ring(rotor,dark,0,1.09,.345,2.36);
    for(let j=0;j<26;j++)ring(rotor,j%4?steel:dark,-1.13+j*.09,1.15,1.08,.054);
    ring(rotor,bronze,-1.22,1.14,.37,.12);ring(rotor,steel,-1.32,.62,.35,.16);
    ring(stator,dark,0,1.92,1.25,2.85);
    for(let i=0;i<32;i++){
      const a=i*Math.PI/16;
      box(stator,dark,2.6,.24,.065,0,1.99*Math.cos(a),1.99*Math.sin(a)).rotation.x=a;
      const coil=mesh(stator,new T.TorusGeometry(.145,.093,10,24),bronze,-1.48,1.51*Math.cos(a),1.51*Math.sin(a));
      coil.rotation.x=a;coil.scale.x=2;
    }
    ring(stator,steel,-1.43,1.96,1.76,.12);
    ring(stator,dark,1.43,1.98,.4,.18);
    box(stator,dark,1.35,.62,1.1,.08,2,0);
    box(stator,steel,1.45,.1,1.2,.08,2.33,0);
  }else{
    for(let i=0;i<=5;i++){
      const z=(i-2.5)*1.18;
      for(const side of [-1,1]){
        box(parts[0],steel,.74,.36,.76,side*2,-1.73,z);
        box(parts[1],orange,.14,2.74,.16,side*2,-.21,z);
        box(parts[1],orange,2.27,.16,.14,side,1.6,z).rotation.z=-side*.43;
        if(i===0) for(let n=0;n<4;n++)box(parts[2],roof,.08,.08,6.35,side*(.24+n*.56),2.12-(.24+n*.56)*.46,0);
      }
    }
    for(const side of [-1,1])box(parts[2],roof,2.42,.068,6.3,side*1.09,1.64,0).rotation.z=-side*.43;
  }
  const finishes = kind==="motor"?parts.map(g=>{
    const variants=new Map<T.MeshStandardMaterial,T.MeshStandardMaterial>();
    g.traverse(o=>{
      if(!(o instanceof T.Mesh))return;
      const source=o.material as T.MeshStandardMaterial;
      if(!variants.has(source))variants.set(source,source.clone());
      o.material=variants.get(source);
    });
    return [...variants.entries()];
  }):[];
  group.rotation.order="YXZ";
  const start=kind==="metal"?[-.78,-.46]:kind==="motor"?[.36,.7]:[.38,-.58];
  function reset(){
    group.rotation.set(start[0],start[1],kind==="motor"?.21:0,"XYZ");
  }
  reset();
  let raf=0;
  const draw=()=>renderer.render(scene,camera);
  function fit(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    const radius=kind==="motor"?5.7:kind==="metal"?3.78:4.45;
    const half=Math.max(radius*.78,radius*h/w);
    camera.top=half;camera.bottom=-half;camera.right=half*w/h;camera.left=-camera.right;
    camera.updateProjectionMatrix();renderer.setSize(w,h,false);draw();
  }
  const observer=new ResizeObserver(fit);observer.observe(canvas);
  function update(m:Model,first=false){
    cancelAnimationFrame(raf);
    if(!first)manual=true;
    if(kind==="metal"){
      const t=(m.thickness??3)*.075;
      parts[0].scale.z=t;parts[1].scale.y=t;parts[1].position.y=1.8*t-1.8+t/2;
      plate.color.set(m.material==="Aluminio"?0xffffff:m.material==="Inoxidable"?0xb8c2d0:0x4b4b4c);
      plate.roughness=m.material==="Inoxidable"?.22:.46;
    }else if(kind==="building"){
      parts.forEach((g,i)=>g.visible=m.layers?.[i]??true);
    }else{
      finishes.forEach((list,i)=>list.forEach(([source,surface])=>{
        const selected=m.part===i;
        surface.color.copy(source.color).multiplyScalar(selected?1:.64);
        surface.emissive.setHex(selected?0xff681b:0);
        surface.emissiveIntensity=selected?.095:0;
      }));
      const target=m.open?[-4,-.68,2.45]:[-1.84,0,0];
      const from=parts.map(g=>g.position.x);
      const now=performance.now();
      const animate=()=>{
        const k=first||matchMedia("(prefers-reduced-motion: reduce)").matches?1:Math.min(1,(performance.now()-now)/800);
        parts.forEach((g,i)=>{
          const phase=T.MathUtils.smoothstep(k,(m.open?i:2-i)*.09,.82+(m.open?i:2-i)*.09);
          g.position.x=from[i]+(target[i]-from[i])*phase;
          g.scale.setScalar(m.part===i?1.045:1);
        });
        draw();
        if(k<1)raf=requestAnimationFrame(animate);
      };
      animate();
    }
    draw();
  }
  let prev:[number,number]|undefined;
  let startPoint:[number,number]|undefined;
  canvas.onpointerup=e=>{
    if(!pick||kind!=="motor"||!startPoint||Math.hypot(e.clientX-startPoint[0],e.clientY-startPoint[1])>6)return;
    const rect=canvas.getBoundingClientRect(),ray=new T.Raycaster();
    ray.setFromCamera(new T.Vector2(2*(e.clientX-rect.left)/rect.width-1,1-2*(e.clientY-rect.top)/rect.height),camera);
    const hit=ray.intersectObjects(parts,true)[0];
    if(hit){const i=parts.findIndex(p=>p.getObjectById(hit.object.id));if(i>=0)pick(i)}
  };
  canvas.onpointerdown=e=>{startPoint=[e.clientX,e.clientY];prev=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);};
  canvas.onlostpointercapture=()=>{prev=undefined;};
  function turn(x:number,y:number){
    group.rotation.y+=x;group.rotation.x=Math.max(-1.55,Math.min(1.55,group.rotation.x+y));draw();
  }
  canvas.onpointermove=e=>{
    if(!prev)return;
    turn((e.clientX-prev[0])*.012,(e.clientY-prev[1])*.01);
    prev=[e.clientX,e.clientY];
  };
  canvas.onkeydown=e=>{
    if(!e.key.startsWith("Arrow"))return;
    e.preventDefault();turn(e.key==="ArrowRight"?.18:e.key==="ArrowLeft"?-.18:0,e.key==="ArrowDown"?.14:e.key==="ArrowUp"?-.14:0);
  };
  fit();update(initial,true);
  // Map the approach to the viewport onto the exploded view. Never capture scroll.
  let scrollFrame=0;
  function follow(){
    if(manual||scrollFrame)return;
    scrollFrame=requestAnimationFrame(()=>{
      scrollFrame=0;
      const rect=canvas.getBoundingClientRect();
      if(manual||rect.bottom<0||rect.top>innerHeight)return;
      const t=T.MathUtils.smoothstep(1-rect.top/innerHeight,0,.62);
      parts.forEach((g,i)=>g.position.x=T.MathUtils.lerp([-1.84,0,0][i],[-4,-.68,2.45][i],t));
      draw();
    });
  }
  if(kind==="motor"&&!canvas.closest("[data-lite]")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
    follow();window.addEventListener("scroll",follow,{passive:true});
  }
  return {update,zoom(value:number){camera.zoom=value;camera.updateProjectionMatrix();draw()},reset(){camera.zoom=1;camera.updateProjectionMatrix();reset();draw();},dispose(){
    window.removeEventListener("scroll",follow);cancelAnimationFrame(scrollFrame);cancelAnimationFrame(raf);observer.disconnect();
    canvas.onpointerup=canvas.onpointermove=canvas.onpointerdown=canvas.onlostpointercapture=canvas.onkeydown=null;
    group.traverse(o=>{if(o instanceof T.Mesh)o.geometry.dispose();});
    finishes.flat().forEach(([,m])=>m.dispose());
    [steel,dark,bronze,roof,orange,plate].forEach(mat=>mat.dispose());env.dispose();renderer.dispose();
  }};
}

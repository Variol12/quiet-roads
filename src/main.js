import * as THREE from 'three';
import './style.css';

const mount = document.querySelector('#scene');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#9db7bd');
scene.fog = new THREE.FogExp2('#aabdb6', 0.009);
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.1, 500);
camera.position.set(0, 3.2, 8);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
mount.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight('#dce9e8', '#56614a', 2.0));
const sun = new THREE.DirectionalLight('#fff0d4', 2.5);
sun.position.set(-35, 55, 25); sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024); sun.shadow.camera.left = -45; sun.shadow.camera.right = 45; sun.shadow.camera.top = 45; sun.shadow.camera.bottom = -45;
scene.add(sun);

const mat = (color, roughness=1) => new THREE.MeshStandardMaterial({color, roughness});
const groundMat=mat('#667653'), roadMat=mat('#464b47'), lineMat=mat('#d8d1b5'), trunkMat=mat('#594536'), leafMat=mat('#526b4a'), leafLight=mat('#70845a');
const ground = new THREE.Mesh(new THREE.PlaneGeometry(500,500),groundMat); ground.rotation.x=-Math.PI/2; ground.position.y=-.08; ground.receiveShadow=true; scene.add(ground);
const road = new THREE.Mesh(new THREE.PlaneGeometry(7,420),roadMat); road.rotation.x=-Math.PI/2; road.position.set(0,0,-150); road.receiveShadow=true; scene.add(road);
for(let z=35;z>-350;z-=12){const dash=new THREE.Mesh(new THREE.PlaneGeometry(.12,5),lineMat);dash.rotation.x=-Math.PI/2;dash.position.set(0,.012,z);scene.add(dash)}
// Distant rolling hills
for(let i=0;i<18;i++){const hill=new THREE.Mesh(new THREE.SphereGeometry(1,18,12),mat(i%2?'#74866b':'#82947a'));hill.scale.set(18+Math.random()*24,5+Math.random()*9,12+Math.random()*16);hill.position.set((i%2?1:-1)*(32+Math.random()*55),-1+hill.scale.y*.45,-65-Math.floor(i/2)*42);scene.add(hill)}
// Roadside trees, varied in scale and spacing
for(let side of [-1,1]) for(let i=0;i<48;i++){const z=22-i*8.2-Math.random()*4;const x=side*(7+Math.random()*17);const h=2.2+Math.random()*2.7;const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.12,.22,h,7),trunkMat);trunk.position.set(x,h/2-.05,z);trunk.castShadow=true;scene.add(trunk);const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),i%3?leafMat:leafLight);crown.scale.set(1.2+Math.random()*.6,1.4+Math.random()*.9,1.1+Math.random()*.5);crown.position.set(x,h+.8,z);crown.castShadow=true;scene.add(crown)}
// Low roadside grass clumps
for(let i=0;i<500;i++){const x=(Math.random()-.5)*75;if(Math.abs(x)<4.5)continue;const z=30-Math.random()*360;const blade=new THREE.Mesh(new THREE.ConeGeometry(.07,.35,4),mat(i%2?'#7f925d':'#91a36c'));blade.position.set(x,.13,z);blade.rotation.z=(Math.random()-.5)*.5;scene.add(blade)}

// Motorcycle group, facing down -Z
const bike=new THREE.Group();scene.add(bike);
const black=mat('#171b1b',.55), metal=mat('#8d9998',.32), paint=mat('#263d42',.38), rubber=mat('#101313'), lampMat=new THREE.MeshStandardMaterial({color:'#fff1c8',emissive:'#f7df9b',emissiveIntensity:1.3});
function box(parent,w,h,d,material,x,y,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m}
function wheel(z){const g=new THREE.Group();g.position.set(0,.62,z);const tire=new THREE.Mesh(new THREE.TorusGeometry(.48,.105,12,28),rubber);tire.rotation.y=Math.PI/2;g.add(tire);const rim=new THREE.Mesh(new THREE.TorusGeometry(.34,.025,8,24),metal);rim.rotation.y=Math.PI/2;g.add(rim);for(let i=0;i<12;i++){const a=i*Math.PI/6;const spoke=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.66,5),metal);spoke.rotation.z=a;spoke.rotation.y=Math.PI/2;g.add(spoke)}const hub=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.18,12),metal);hub.rotation.z=Math.PI/2;g.add(hub);bike.add(g);return g}
const rearWheel=wheel(.9),frontWheel=wheel(-1.05);
const frame=box(bike,.22,.25,1.45,metal,0,1.08,-.05);frame.rotation.x=-.16;
const tank=new THREE.Mesh(new THREE.SphereGeometry(1,18,14),paint);tank.scale.set(.43,.34,.62);tank.position.set(0,1.55,-.1);tank.castShadow=true;bike.add(tank);
const seat=box(bike,.48,.16,.8,black,0,1.64,.53);seat.rotation.x=-.04;
const engine=box(bike,.56,.62,.5,metal,0,1.0,.1);
box(bike,.62,.09,.42,black,0,.68,.15);
const forkL=new THREE.Mesh(new THREE.CylinderGeometry(.055,.07,.95,10),metal);forkL.position.set(-.23,1.08,-.86);forkL.rotation.x=-.2;bike.add(forkL);
const forkR=forkL.clone();forkR.position.x=.23;bike.add(forkR);
const handle=box(bike,.95,.07,.08,black,0,1.82,-.78);handle.rotation.z=.02;
const head=new THREE.Mesh(new THREE.SphereGeometry(.2,14,10),lampMat);head.scale.set(1,.7,.55);head.position.set(0,1.75,-.91);bike.add(head);
const tail=new THREE.Mesh(new THREE.BoxGeometry(.16,.1,.08),new THREE.MeshStandardMaterial({color:'#b53c32',emissive:'#9e211b',emissiveIntensity:.8}));tail.position.set(0,1.72,.97);bike.add(tail);
for(let side of [-1,1]){const mirrorStem=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.38,6),metal);mirrorStem.position.set(side*.35,1.98,-.65);mirrorStem.rotation.z=side*.4;bike.add(mirrorStem);const mirror=new THREE.Mesh(new THREE.SphereGeometry(.11,10,8),black);mirror.scale.set(1,.7,.28);mirror.position.set(side*.43,2.14,-.65);bike.add(mirror)}
// Simplified rider silhouette
const jacket=mat('#333d3c'), helmet=mat('#202c2d');
const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.25,.55,5,9),jacket);torso.position.set(0,2.03,.25);torso.rotation.x=-.28;bike.add(torso);
const riderHead=new THREE.Mesh(new THREE.SphereGeometry(.2,12,10),helmet);riderHead.position.set(0,2.52,.02);bike.add(riderHead);
const riderLegL=box(bike,.16,.62,.18,black,-.2,1.25,.48);riderLegL.rotation.x=-.35;
const riderLegR=riderLegL.clone();riderLegR.position.x=.2;bike.add(riderLegR);
bike.position.set(0,0,4);

let speed=0, steer=0, cameraMode=0, throttle=false, braking=false, left=false, right=false;
const speedEl=document.querySelector('#speed');
const bindHold=(id,set)=>{const el=document.getElementById(id);const on=e=>{e.preventDefault();set(true)};const off=()=>set(false);el.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(ev=>el.addEventListener(ev,off))};
bindHold('throttle',v=>throttle=v);bindHold('brake',v=>braking=v);bindHold('left',v=>left=v);bindHold('right',v=>right=v);
document.querySelector('#camera').addEventListener('click',()=>cameraMode=1-cameraMode);
let last=performance.now();
function animate(now){requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.04);last=now;
 if(throttle)speed=Math.min(42,speed+13*dt);else speed=Math.max(0,speed-3.2*dt);if(braking)speed=Math.max(0,speed-24*dt);
 const direction=(right?1:0)-(left?1:0);steer=THREE.MathUtils.damp(steer,direction,.9,dt);bike.rotation.y-=steer*speed*.00075;bike.rotation.z=THREE.MathUtils.damp(bike.rotation.z,-steer*.16,.8,dt);
 bike.position.x+=Math.sin(bike.rotation.y)*speed*dt*.22;bike.position.z-=speed*dt*.22;
 rearWheel.rotation.x-=speed*dt*.07;frontWheel.rotation.x-=speed*dt*.07;frontWheel.rotation.y=-steer*.22;
 const target=cameraMode?new THREE.Vector3(bike.position.x,2.5,bike.position.z+5.7):new THREE.Vector3(bike.position.x,2.15,bike.position.z+1.0);
 const look=cameraMode?new THREE.Vector3(bike.position.x,1.1,bike.position.z-7):new THREE.Vector3(bike.position.x,1.5,bike.position.z-12);
 camera.position.lerp(target,.08);camera.lookAt(look);
 speedEl.textContent=Math.round(speed).toString();renderer.render(scene,camera)}
requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))});
setTimeout(()=>document.querySelector('#loading').classList.add('done'),900);

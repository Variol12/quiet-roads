import * as THREE from 'three';
import './style.css';
const $=s=>document.querySelector(s),scene=new THREE.Scene();
scene.background=new THREE.Color('#9bb7bd');scene.fog=new THREE.FogExp2('#aabbb0',.0027);
const camera=new THREE.PerspectiveCamera(66,innerWidth/innerHeight,.1,1800);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;$('#scene').appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight('#e3eeee','#59634a',1.8));const sun=new THREE.DirectionalLight('#fff0d7',2.35);sun.position.set(-90,130,65);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.camera.left=-95;sun.shadow.camera.right=95;sun.shadow.camera.top=110;sun.shadow.camera.bottom=-110;scene.add(sun);
const mat=(c,r=1,e={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,...e}),roadCenter=z=>Math.sin(z*.0028)*17+Math.sin(z*.008)*3.5;
const ground=new THREE.Mesh(new THREE.PlaneGeometry(2200,2200),mat('#657752'));ground.rotation.x=-Math.PI/2;ground.position.y=-.12;ground.receiveShadow=true;scene.add(ground);
function strip(w,y,c,off=0){const p=[],ix=[];for(let z=100;z>=-1500;z-=4){const x=roadCenter(z)+off;p.push(x-w/2,y,z,x+w/2,y,z)}for(let i=0;i<p.length/6-1;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();const m=new THREE.Mesh(g,c&&c.isMaterial?c:mat(c));m.receiveShadow=true;scene.add(m)}
strip(9.8,-.015,'#a39b83');const asphaltCanvas=document.createElement('canvas');asphaltCanvas.width=256;asphaltCanvas.height=256;
const asphaltCtx=asphaltCanvas.getContext('2d');asphaltCtx.fillStyle='#353a38';asphaltCtx.fillRect(0,0,256,256);
for(let i=0;i<12500;i++){const v=35+Math.random()*65;asphaltCtx.fillStyle='rgba('+v+','+v+','+v+','+(Math.random()*.18)+')';const s=.5+Math.random()*2.2;asphaltCtx.fillRect(Math.random()*256,Math.random()*256,s,s)}
const asphaltTexture=new THREE.CanvasTexture(asphaltCanvas);asphaltTexture.wrapS=asphaltTexture.wrapT=THREE.RepeatWrapping;asphaltTexture.repeat.set(2,95);asphaltTexture.colorSpace=THREE.SRGBColorSpace;
const asphaltMat=new THREE.MeshStandardMaterial({color:'#777b76',map:asphaltTexture,roughness:.96});
strip(8.2,.005,asphaltMat);strip(.13,.02,'#d6cfb4');for(const s of [-1,1])strip(.13,.02,'#d6cfb4',s*3.75);
for(let z=90;z>-1480;z-=18){const d=new THREE.Mesh(new THREE.PlaneGeometry(.13,7),mat('#d6cfb4'));d.rotation.x=-Math.PI/2;d.position.set(roadCenter(z),.026,z);scene.add(d)}
// Natural roadside trees: tapered trunks, visible branching, and layered irregular crowns.
const barkMats=['#514033','#604a36','#6b523d','#4b3a30'].map(c=>mat(c,1));
const foliage=[
  ['#344d35','#405d3d','#526d45','#647a4d'],
  ['#3d5638','#4c6740','#60764a','#718455'],
  ['#344a3c','#47634a','#587452','#6d825b']
].map(row=>row.map(c=>mat(c,.92)));
function makeTree(x,z,seed){
  const rng=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  const group=new THREE.Group();group.position.set(x,0,z);scene.add(group);
  const height=5.5+rng()*6.5, radius=.24+rng()*.18, bark=barkMats[Math.floor(rng()*barkMats.length)];
  const trunkGeo=new THREE.CylinderGeometry(radius*.48,radius,height,9,5);
  const trunkMesh=new THREE.Mesh(trunkGeo,bark);trunkMesh.position.y=height/2;trunkMesh.castShadow=true;trunkMesh.receiveShadow=true;group.add(trunkMesh);
  const species=Math.floor(rng()*foliage.length), leaves=foliage[species];
  const branchCount=5+Math.floor(rng()*4);
  for(let b=0;b<branchCount;b++){
    const a=(b/branchCount)*Math.PI*2+rng()*.5, level=height*(.48+rng()*.37);
    const len=1.25+rng()*1.7, rise=.8+rng()*1.35;
    const branch=new THREE.Mesh(new THREE.CylinderGeometry(.035,.095,len,6),bark);
    branch.position.set(Math.cos(a)*len*.42,level+rise*.28,Math.sin(a)*len*.42);
    branch.rotation.z=-Math.cos(a)*.72;branch.rotation.x=Math.sin(a)*.72;
    branch.castShadow=true;group.add(branch);
  }
  const crownY=height*.83, crownR=2.1+rng()*1.5;
  const crownParts=7+Math.floor(rng()*4);
  for(let k=0;k<crownParts;k++){
    const a=rng()*Math.PI*2, ring=(rng()-.5)*1.35;
    const blob=new THREE.Mesh(new THREE.IcosahedronGeometry(1,2),leaves[Math.floor(rng()*leaves.length)]);
    blob.scale.set(crownR*(.55+rng()*.35),1.8+rng()*1.45,crownR*(.55+rng()*.35));
    blob.position.set(Math.cos(a)*ring,crownY+(rng()-.5)*2.5,Math.sin(a)*ring);
    blob.rotation.set(rng()*.35,rng()*Math.PI,rng()*.35);blob.castShadow=true;blob.receiveShadow=true;group.add(blob);
  }
  return group;
}
for(const side of [-1,1])for(let i=0;i<92;i++){
  const z=105-i*16.8-(i%3)*3.2;
  const x=roadCenter(z)+side*(13+Math.random()*43);
  makeTree(x,z,Math.floor((i+1)*(side+4)*9187));
}
for(let i=0;i<1800;i++){const z=90-Math.random()*1550,s=Math.random()<.5?-1:1,x=roadCenter(z)+s*(5.5+Math.random()*62),g=new THREE.Mesh(new THREE.ConeGeometry(.055,.25+Math.random()*.2,4),mat(i%2?'#81945f':'#91a16b'));g.position.set(x,.1,z);g.rotation.z=(Math.random()-.5)*.4;scene.add(g)}
for(const side of [-1,1])for(let run=0;run<9;run++)for(let j=0;j<13;j++){const z=-80-run*155-j*3.1,x=roadCenter(z)+side*(13+run%3*2),p=new THREE.Mesh(new THREE.BoxGeometry(.13,.9,.13),trunk);p.position.set(x,.45,z);scene.add(p);if(j<12){const r=new THREE.Mesh(new THREE.BoxGeometry(.1,.1,3.1),trunk);r.position.set(x,.65,z-1.55);scene.add(r)}}
const root=new THREE.Group();scene.add(root);const chassis=new THREE.Group();root.add(chassis);
const black=mat('#171b1b',.55),metal=mat('#9aa5a2',.3),dark=mat('#3a4140',.48),paint=mat('#263f43',.34),rubber=mat('#101313',.98),lamp=mat('#fff0c7',.25,{emissive:'#f0dca2',emissiveIntensity:1.1}),red=mat('#9d3029',.35,{emissive:'#8b1f19',emissiveIntensity:.8});
function box(p,w,h,d,m,x,y,z){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;p.add(o);return o}
function cyl(p,r1,r2,l,m,x,y,z,rx=0,rz=0){const o=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,l,12),m);o.position.set(x,y,z);o.rotation.set(rx,0,rz);o.castShadow=true;p.add(o);return o}
function wheel(parent,z){const p=new THREE.Group();p.position.set(0,.61,z);parent.add(p);const t=new THREE.Mesh(new THREE.TorusGeometry(.48,.115,14,36),rubber);t.rotation.y=Math.PI/2;t.castShadow=true;p.add(t);const r=new THREE.Mesh(new THREE.TorusGeometry(.345,.025,9,32),metal);r.rotation.y=Math.PI/2;p.add(r);const h=new THREE.Mesh(new THREE.CylinderGeometry(.095,.095,.22,16),dark);h.rotation.z=Math.PI/2;p.add(h);for(let n=0;n<14;n++){const s=new THREE.Mesh(new THREE.CylinderGeometry(.009,.009,.67,5),metal);s.rotation.set(0,Math.PI/2,n*Math.PI/7);p.add(s)}const disc=new THREE.Mesh(new THREE.TorusGeometry(.24,.018,7,30),metal);disc.rotation.y=Math.PI/2;disc.position.x=.13;p.add(disc);return p}
const rear=wheel(chassis,.92),frontSteer=new THREE.Group();frontSteer.position.set(0,0,-1.04);chassis.add(frontSteer);const front=wheel(frontSteer,-.01);
box(chassis,.2,.2,1.45,metal,0,1.02,-.03);box(chassis,.48,.12,.72,black,0,1.62,.53);
const tank=new THREE.Mesh(new THREE.SphereGeometry(1,22,16),paint);tank.scale.set(.45,.36,.66);tank.position.set(0,1.57,-.15);tank.castShadow=true;chassis.add(tank);
const engine=new THREE.Mesh(new THREE.BoxGeometry(.57,.62,.5),dark);engine.position.set(0,1.02,.08);engine.castShadow=true;chassis.add(engine);
for(const s of [-1,1]){cyl(chassis,.055,.07,1.02,metal,s*.23,1.07,-.98,-.14);cyl(chassis,.035,.035,.54,black,s*.28,.79,.45,Math.PI/2);cyl(chassis,.018,.018,.42,metal,s*.37,2,-.76,0,s*.35);const m=new THREE.Mesh(new THREE.SphereGeometry(.115,12,9),black);m.scale.set(1,.72,.28);m.position.set(s*.45,2.19,-.76);chassis.add(m)}
box(frontSteer,1,.065,.08,black,0,1.85,.05);for(const s of [-1,1])cyl(frontSteer,.055,.055,.22,black,s*.53,1.85,.05,0,Math.PI/2);
const head=new THREE.Mesh(new THREE.SphereGeometry(.2,16,12),lamp);head.scale.set(1,.8,.6);head.position.set(0,1.76,-1.1);chassis.add(head);const glow=new THREE.PointLight('#ffe9bb',.65,12);glow.position.set(0,1.7,-1.3);chassis.add(glow);box(chassis,.17,.1,.1,red,0,1.72,1.02);
const jacket=mat('#303c3c'),helmetMat=mat('#202a2c',.26),torso=new THREE.Mesh(new THREE.CapsuleGeometry(.25,.55,5,10),jacket);torso.position.set(0,2.05,.26);torso.rotation.x=-.3;chassis.add(torso);const helmet=new THREE.Mesh(new THREE.SphereGeometry(.205,16,12),helmetMat);helmet.position.set(0,2.55,.03);chassis.add(helmet);for(const s of [-1,1]){const leg=box(chassis,.17,.62,.2,black,s*.2,1.27,.5);leg.rotation.x=-.35;cyl(chassis,.105,.12,.72,jacket,s*.3,1.93,-.34,-.65,s*.18)}
const st={speed:0,lateral:0,steer:0,lean:0,throttle:false,brake:false,left:false,right:false,mode:0,distance:0},speedText=$('#speed'),camLabel=$('#camera-label'),camButton=$('#camera');
for(const [id,key] of [['throttle','throttle'],['brake','brake'],['left','left'],['right','right']]){const el=document.getElementById(id);el.addEventListener('pointerdown',e=>{e.preventDefault();el.setPointerCapture?.(e.pointerId);st[key]=true});for(const ev of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(ev,()=>st[key]=false)}
function setMode(m){st.mode=m;camLabel.textContent=m?'RIDER':'CHASE'}camButton.addEventListener('click',()=>setMode(1-st.mode));
addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();if(e.key==='ArrowUp'||e.key.toLowerCase()==='w')st.throttle=true;if(e.key==='ArrowDown'||e.key.toLowerCase()==='s'||e.key===' ')st.brake=true;if(e.key==='ArrowLeft'||e.key.toLowerCase()==='a')st.left=true;if(e.key==='ArrowRight'||e.key.toLowerCase()==='d')st.right=true;if(e.key.toLowerCase()==='c')setMode(1-st.mode)});
addEventListener('keyup',e=>{if(e.key==='ArrowUp'||e.key.toLowerCase()==='w')st.throttle=false;if(e.key==='ArrowDown'||e.key.toLowerCase()==='s'||e.key===' ')st.brake=false;if(e.key==='ArrowLeft'||e.key.toLowerCase()==='a')st.left=false;if(e.key==='ArrowRight'||e.key.toLowerCase()==='d')st.right=false});
addEventListener('blur',()=>{st.throttle=st.brake=st.left=st.right=false});document.addEventListener('visibilitychange',()=>{if(document.hidden)st.throttle=st.brake=st.left=st.right=false});
const camPos=new THREE.Vector3(),look=new THREE.Vector3();let prev=performance.now();
function animate(now){requestAnimationFrame(animate);const dt=Math.min((now-prev)/1000,.04);prev=now;if(st.throttle)st.speed+=5.2*dt;else st.speed-=(.55+st.speed*.035)*dt;if(st.brake)st.speed-=13.5*dt;st.speed=THREE.MathUtils.clamp(st.speed,0,33.5);
const kmh=st.speed*3.6,input=(st.right?1:0)-(st.left?1:0);st.steer=THREE.MathUtils.damp(st.steer,input,5.5,dt);const z=-st.distance,curve=roadCenter(z);st.lateral=THREE.MathUtils.clamp(st.lateral+st.steer*(.45+st.speed*.065)*dt,-3.2,3.2);const heading=Math.atan((roadCenter(z-2)-roadCenter(z+2))/4),yaw=heading-st.steer*Math.min(.22,st.speed*.009);root.position.set(THREE.MathUtils.damp(root.position.x,curve+st.lateral,5,dt),0,z);root.rotation.y=THREE.MathUtils.damp(root.rotation.y,yaw,4.5,dt);st.lean=THREE.MathUtils.damp(st.lean,-st.steer*Math.min(.28,st.speed*.012),4,dt);chassis.rotation.z=st.lean;chassis.position.y=.015+Math.sin(now*.012)*.012*(st.speed/15)+(st.brake?-.025:0);rear.rotation.x-=st.speed*dt/.48;front.rotation.x-=st.speed*dt/.48;frontSteer.rotation.y=-st.steer*.28;st.distance+=st.speed*dt;
const f=new THREE.Vector3(Math.sin(root.rotation.y),0,-Math.cos(root.rotation.y));if(!st.mode){camPos.set(root.position.x-f.x*7.2,3.55,root.position.z-f.z*7.2);look.set(root.position.x+f.x*5,1.35,root.position.z+f.z*5)}else{const rider=new THREE.Vector3(0,2.43,-.24).applyEuler(root.rotation).add(root.position);camPos.copy(rider);look.copy(rider).addScaledVector(f,24).add(new THREE.Vector3(0,-.9,0))}
camera.position.lerp(camPos,1-Math.exp(-5*dt));camera.lookAt(look);speedText.textContent=Math.round(kmh);renderer.render(scene,camera)}
requestAnimationFrame(animate);
function resize(){camera.aspect=innerWidth/innerHeight;camera.fov=innerHeight>innerWidth?78:66;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));document.body.classList.toggle('portrait',innerHeight>innerWidth)}addEventListener('resize',resize);resize();setTimeout(()=>$('#loading').classList.add('done'),700);

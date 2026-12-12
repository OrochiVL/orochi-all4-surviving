import * as THREE from 'three';

const mount = document.getElementById('game');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111619);
scene.fog = new THREE.FogExp2(0x111619, 0.026);
const camera = new THREE.PerspectiveCamera(65, innerWidth/innerHeight, 0.1, 180);
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
mount.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0x87939a,0x24201e,1.35));
const moon = new THREE.DirectionalLight(0xa5b3bc,2.0);
moon.position.set(-18,30,12); moon.castShadow=true; moon.shadow.mapSize.set(1024,1024); scene.add(moon);
const redLight = new THREE.PointLight(0xb52d27,35,17); redLight.position.set(4,4,-7); scene.add(redLight);

const mat=(color,roughness=0.9,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const concrete=mat(0x454746), dark=mat(0x202526), rust=mat(0x593b31), wet=mat(0x171d20,.24,.25), neon= new THREE.MeshStandardMaterial({color:0xb52d27,emissive:0x7b100d,emissiveIntensity:1.8});
const floor=new THREE.Mesh(new THREE.PlaneGeometry(100,100),mat(0x252a29,.42));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);

function box(x,y,z,sx,sy,sz,material,rot=0){
 const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),material);m.position.set(x,y,z);m.rotation.y=rot;m.castShadow=true;m.receiveShadow=true;scene.add(m);return m;
}
// Ruined Kinaxixi market lanes
for(let i=0;i<13;i++){
 const x=-24+i*4;
 box(x,4,-18,3.4,8,2.8,i%3?concrete:dark,(Math.random()-.5)*.08);
 box(x,3,18,3.6,6,2.6,i%2?dark:concrete,(Math.random()-.5)*.12);
}
for(let i=0;i<8;i++){
 const z=-15+i*4.2;
 box(-25,2.8,z,2.5,5.6,3.8,concrete,.04);
 box(25,3.5,z,2.7,7,3.8,dark,-.04);
}
// broken market stalls, rubble and road barriers
for(let i=0;i<26;i++){
 const x=(Math.random()-.5)*38,z=(Math.random()-.5)*30;
 if(Math.abs(x)<4 && z>2) continue;
 const h=.3+Math.random()*1.4;
 box(x,h/2,z,.5+Math.random()*1.6,h,.5+Math.random()*1.4,i%3?rust:concrete,Math.random()*2);
}
for(let i=0;i<7;i++){const x=-15+i*5;box(x,.7,-3,3,1.4,.35,dark,(Math.random()-.5)*.2)}
// puddles
for(let i=0;i<12;i++){let p=new THREE.Mesh(new THREE.CircleGeometry(1+Math.random()*1.5,24),wet);p.rotation.x=-Math.PI/2;p.position.set((Math.random()-.5)*35,.012,(Math.random()-.5)*30);p.scale.y=.5;scene.add(p)}
// neon sign
box(7,5,-13,5,.22,.18,neon,-.08);

const player=new THREE.Group();scene.add(player);
const body=new THREE.Mesh(new THREE.CapsuleGeometry(.42,.85,5,8),mat(0x292c2d));body.position.y=1.05;body.castShadow=true;player.add(body);
const head=new THREE.Mesh(new THREE.SphereGeometry(.29,12,10),mat(0x77736d));head.position.set(0,1.78,0);player.add(head);
const jacket=new THREE.Mesh(new THREE.BoxGeometry(.86,.55,.48),mat(0x343331));jacket.position.set(0,1.2,0);player.add(jacket);
player.position.set(0,0,10);

const enemies=[];
function makeEnemy(x,z){
 const g=new THREE.Group();g.position.set(x,0,z);
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.38,.7,4,7),mat(0x4b2824));torso.position.y=1;g.add(torso);
 const h=new THREE.Mesh(new THREE.SphereGeometry(.25,10,8),mat(0x8a7468));h.position.y=1.68;g.add(h);
 const lamp=new THREE.PointLight(0xb92f25,2,3);lamp.position.set(0,1.8,0);g.add(lamp);
 scene.add(g);enemies.push({group:g,hp:2,alert:false,alive:true});
}
makeEnemy(-8,-7);makeEnemy(9,-5);makeEnemy(1,-17);
const pickups=[];
function pickup(x,z,type,label){
 const m=new THREE.Mesh(new THREE.BoxGeometry(.55,.4,.45),type==='ammo'?neon:mat(0x8d7953));m.position.set(x,.35,z);m.castShadow=true;scene.add(m);pickups.push({mesh:m,type,label,taken:false});
}
pickup(-6,4,'food','RAÇÃO ENCONTRADA');pickup(6,-1,'ammo','MUNIÇÃO +3');pickup(13,10,'food','ÁGUA E MANTIMENTOS');
const exit=new THREE.Mesh(new THREE.TorusGeometry(1.1,.08,8,24),neon);exit.position.set(0,1,-24);scene.add(exit);
box(0,2,-25,5,4,.5,dark);

let health=100,ammo=6,food=0,objective=0,started=false,ended=false,shotCooldown=0,damageCooldown=0, rage=0;
const keys={};let yaw=0,pitch=0,moveX=0,moveY=0,joystick=false;
const hud=document.getElementById('hud'),intro=document.getElementById('intro'),message=document.getElementById('message');
function say(t){message.textContent=t;message.classList.add('show');clearTimeout(say.timer);say.timer=setTimeout(()=>message.classList.remove('show'),2300)}
function updateHUD(){
 document.getElementById('health').style.width=health+'%';
 document.getElementById('ammo').textContent='MUNIÇÃO '+String(ammo).padStart(2,'0');
 document.getElementById('objective').textContent=objective===0?'ENCONTRA 2 MANTIMENTOS':objective===1?'CHEGA À SAÍDA':'MISSÃO CONCLUÍDA';
}
function start(){started=true;intro.classList.add('hidden');hud.style.display='block';say('Kinaxixi. Pouco barulho. Poucas balas.');if(innerWidth>700)renderer.domElement.requestPointerLock?.()}
document.getElementById('start').onclick=start;
document.getElementById('restart').onclick=()=>location.reload();
document.addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyE')interact();if(e.code==='KeyF')activateRage();if(e.code==='Space')attack()});
document.addEventListener('keyup',e=>keys[e.code]=false);
document.addEventListener('mousemove',e=>{if(document.pointerLockElement===renderer.domElement){yaw-=e.movementX*.0025;pitch=Math.max(-.35,Math.min(.45,pitch-e.movementY*.0018))}});
renderer.domElement.addEventListener('click',()=>{if(started&&innerWidth>700&&document.pointerLockElement!==renderer.domElement)renderer.domElement.requestPointerLock?.()});
function attack(){
 if(!started||ended||shotCooldown>0)return;
 shotCooldown=.42;
 if(ammo<=0){say('Sem munição. Usa o que tens.');return}
 ammo--;let target=null,best=12;
 for(const e of enemies){if(!e.alive)continue;const d=e.group.position.distanceTo(player.position);if(d<best){const dir=e.group.position.clone().sub(player.position).normalize();const facing=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));if(dir.dot(facing)>.62){best=d;target=e}}}
 if(target){target.hp--;if(target.hp<=0){target.alive=false;scene.remove(target.group);say('Ameaça neutralizada. Não há vitória aqui.')}else say('Atingiste o alvo.')}
 else say('O disparo perdeu-se na chuva.');
 updateHUD();
}
function activateRage(){if(!started||ended||rage>0||health<22)return;health-=15;rage=5;scene.fog.density=.045;scene.fog.color.set(0x431b1a);say('FÚRIA NEON // 5 SEGUNDOS // CUSTO: 15% DE VIDA');updateHUD()}
function interact(){
 if(!started||ended)return;
 let nearest=null,dist=2.4;
 for(const p of pickups){if(p.taken)continue;const d=p.mesh.position.distanceTo(player.position);if(d<dist){nearest=p;dist=d}}
 if(nearest){nearest.taken=true;scene.remove(nearest.mesh);if(nearest.type==='food')food++;else ammo+=3;say(nearest.label);if(food>=2){objective=1;say('Mantimentos recolhidos. Encontra a saída.')}updateHUD();return}
 if(player.position.distanceTo(exit.position)<3.2&&objective===1){finish();return}
 say('Nada útil ao alcance.');
}
function finish(){ended=true;document.getElementById('ending').classList.remove('hidden');document.getElementById('ending-text').textContent=`Recolheste ${food} mantimentos. Restam ${ammo} balas. A saída está aberta — mas a Rede NEON continua activa.`}
document.getElementById('mobile-use').onclick=interact;
document.getElementById('mobile-attack').onclick=attack;
document.getElementById('mobile-rage').onclick=activateRage;
const stick=document.getElementById('stick'),knob=document.getElementById('knob');
function stickMove(e){const r=stick.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const len=Math.hypot(dx,dy),max=39;if(len>max){dx=dx/len*max;dy=dy/len*max}moveX=dx/max;moveY=dy/max;knob.style.transform=`translate(${dx}px,${dy}px)`}
stick.addEventListener('pointerdown',e=>{joystick=true;stick.setPointerCapture(e.pointerId);stickMove(e)});
stick.addEventListener('pointermove',e=>{if(joystick)stickMove(e)});
stick.addEventListener('pointerup',()=>{joystick=false;moveX=moveY=0;knob.style.transform='translate(0,0)'});
function tick(){
 requestAnimationFrame(tick);
 const dt=Math.min(clock.getDelta(),.04);
 if(started&&!ended){
  if(shotCooldown>0)shotCooldown-=dt;if(damageCooldown>0)damageCooldown-=dt;
  const ix=(keys.KeyD?1:0)-(keys.KeyA?1:0)+moveX;
  const iz=(keys.KeyS?1:0)-(keys.KeyW?1:0)+moveY;
  const forward=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));
  const right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
  const move=right.multiplyScalar(ix).add(forward.multiplyScalar(-iz));
  if(move.length()>1)move.normalize();
  player.position.addScaledVector(move,(rage>0?7.4:4.2)*dt);
  player.position.x=THREE.MathUtils.clamp(player.position.x,-21,21);player.position.z=THREE.MathUtils.clamp(player.position.z,-22,15);
  player.rotation.y=yaw;
  if(rage>0){rage-=dt;if(rage<=0){scene.fog.density=.026;scene.fog.color.set(0x111619)}}
  for(const e of enemies){if(!e.alive)continue;const d=e.group.position.distanceTo(player.position);if(d<9){e.group.lookAt(player.position.x,0,player.position.z);if(d>1.55)e.group.position.add(new THREE.Vector3(player.position.x-e.group.position.x,0,player.position.z-e.group.position.z).normalize().multiplyScalar(dt*(rage>0?1.2:.65)));else if(damageCooldown<=0){health-=8;damageCooldown=1.1;say('Foste atingido.');updateHUD();if(health<=0){health=0;ended=true;document.getElementById('ending').classList.remove('hidden');document.getElementById('ending-text').textContent='Orochi caiu no Kinaxixi. A Rede NEON continua.'}}}}
  const camOffset=new THREE.Vector3(0,3.1,6.5).applyAxisAngle(new THREE.Vector3(0,1,0),yaw);
  const desired=player.position.clone().add(camOffset);
  camera.position.lerp(desired,.13);
  const look=player.position.clone().add(new THREE.Vector3(0,1.35,0));camera.lookAt(look);
 }
 renderer.render(scene,camera);
}
const clock=new THREE.Clock();updateHUD();tick();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const $ = id => document.getElementById(id);
const ui = {
  menu:$('menu-screen'), briefing:$('briefing-screen'), hud:$('hud'), pause:$('pause-screen'),
  complete:$('complete-screen'), gameover:$('gameover-screen'), mobile:$('mobile-controls'), objective:$('objective-text'),
  sub:$('objective-sub'), prompt:$('interaction-prompt'), toast:$('toast'), combo:$('combo-fill'),
  comboLabel:$('combo-label'), health:$('health-fill'), healthLabel:$('health-label'), ammoLabel:$('ammo-label'),
  allyState:$('ally-state'), threatCount:$('threat-count'), ally:$('ally-btn'), mobileAlly:$('mobile-ally'), crosshair:$('crosshair'), radar:$('radar-map'), evadeFill:$('evade-fill'), evadeLabel:$('evade-label'), evidenceCount:$('evidence-count')
};
const isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
const sceneHost = $('scene');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x101b27);
scene.fog = new THREE.Fog(0x101b27, 15, 52);
const camera = new THREE.PerspectiveCamera(66, innerWidth/innerHeight, .1, 120);
const renderer = new THREE.WebGLRenderer({antialias:!isTouch, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio, isTouch ? 1.5 : 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = !isTouch;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
sceneHost.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0x9db7ca,0x18202a,2.1));
const keyLight = new THREE.DirectionalLight(0xffd8a0,2.3);
keyLight.position.set(-8,14,5); keyLight.castShadow=!isTouch; scene.add(keyLight);
const blueLight = new THREE.PointLight(0x39a9c7,25,18); blueLight.position.set(0,3,-8); scene.add(blueLight);
const redLight = new THREE.PointLight(0xb94c39,13,13); redLight.position.set(8,2,-14); scene.add(redLight);

const mat = (color,roughness=.82,metalness=.05) => new THREE.MeshStandardMaterial({color,roughness,metalness});
const floorMat=mat(0x283541), wallMat=mat(0x3a4650), darkMat=mat(0x111b25), goldMat=mat(0xb68a4d,.42,.4);
const cyanMat=mat(0x4ac4c5,.3,.25), enemyMat=mat(0x75483d), playerMat=mat(0x1d2937), skinMat=mat(0x98785d);
const colliders=[];
function box(w,h,d,material,x,y,z,cast=false){
 const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=cast;m.receiveShadow=true;scene.add(m);
 if(cast)colliders.push({x,z,halfW:w/2,halfD:d/2,object:m});
 return m;
}
function isBlocked(x,z,radius=.42){
 return colliders.some(c=>{
  if(c.object===door&&objective>=2)return false;
  return x+radius>c.x-c.halfW&&x-radius<c.x+c.halfW&&z+radius>c.z-c.halfD&&z-radius<c.z+c.halfD;
 });
}
box(36,.5,46,floorMat,0,-.35,-10);
box(36,.6,1,wallMat,0,4,-33);box(36,.6,1,wallMat,0,4,13);
box(1,4,46,wallMat,-18,1.7,-10);box(1,4,46,wallMat,18,1.7,-10);
for(let z=-28;z<10;z+=8){box(.35,4,1.2,darkMat,-9,1.7,z);box(.35,4,1.2,darkMat,9,1.7,z);}
for(let x=-14;x<=14;x+=7){box(1.3,.18,1.3,goldMat,x,3.7,-8);const lamp=new THREE.PointLight(0x79cbd1,7,9);lamp.position.set(x,3.3,-8);scene.add(lamp);}
for(let i=0;i<7;i++){box(2.2,1.4,1.5,darkMat,-13+(i%3)*3,.45,-24+Math.floor(i/3)*7,true);box(1.6,.1,.1,cyanMat,-13+(i%3)*3,1.2,-24+Math.floor(i/3)*7);}
box(5,.18,2,goldMat,0,.08,-27);
const door=box(7,3.5,.3,darkMat,0,1.45,-32);
const terminal= new THREE.Group(); terminal.position.set(0,0,-18);scene.add(terminal);
// Terminal console is assembled from separate low-poly meshes below.
const consoleBase=new THREE.Mesh(new THREE.BoxGeometry(1.8,1.2,.9),darkMat);consoleBase.position.set(0,.55,-18);scene.add(consoleBase);
const consoleScreen=new THREE.Mesh(new THREE.BoxGeometry(1.2,.72,.05),cyanMat);consoleScreen.position.set(0,1.35,-18.44);scene.add(consoleScreen);
const ring=new THREE.Mesh(new THREE.TorusGeometry(1.3,.035,8,48),goldMat);ring.rotation.x=Math.PI/2;ring.position.set(0,.05,-18);scene.add(ring);

function character(color,accent,role='operative'){
 const g=new THREE.Group(),armor=mat(color,.72,.12),trim=mat(accent,.48,.3),cloth=mat(0x17212b),skin=mat(0x98785d),boot=mat(0x101820,.9);
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.34,.78,5,10),armor);torso.position.y=1.22;torso.castShadow=true;g.add(torso);
 const chest=new THREE.Mesh(new THREE.BoxGeometry(.62,.48,.28),trim);chest.position.set(0,1.34,.22);g.add(chest);
 const belt=new THREE.Mesh(new THREE.BoxGeometry(.63,.12,.31),cloth);belt.position.set(0,.94,.05);g.add(belt);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.255,16,12),skin);head.scale.set(1,1.12,.92);head.position.y=1.96;head.castShadow=true;g.add(head);
 const neck=new THREE.Mesh(new THREE.CylinderGeometry(.12,.14,.2,10),skin);neck.position.y=1.72;g.add(neck);
 const hair=new THREE.Mesh(new THREE.SphereGeometry(.265,12,8,0,Math.PI*2,0,Math.PI*.55),mat(0x171a1b));hair.position.set(0,2.04,-.015);g.add(hair);
 const eyes=new THREE.Mesh(new THREE.BoxGeometry(.17,.035,.025),mat(0x171b20));eyes.position.set(0,1.99,.237);g.add(eyes);
 if(role==='hero'){
  const mask=new THREE.Mesh(new THREE.BoxGeometry(.39,.2,.12),mat(0x111923));mask.position.set(0,1.82,.21);g.add(mask);
  const hood=new THREE.Mesh(new THREE.SphereGeometry(.31,12,8,0,Math.PI*2,0,Math.PI*.56),mat(0x101923));hood.position.set(0,2.02,-.045);g.add(hood);
 }else if(role==='mentor'){
  const beret=new THREE.Mesh(new THREE.SphereGeometry(.29,14,8),trim);beret.scale.set(1.18,.28,1.05);beret.position.set(0,2.22,0);g.add(beret);
  const beard=new THREE.Mesh(new THREE.ConeGeometry(.16,.28,8),mat(0x252321));beard.position.set(0,1.73,.2);beard.rotation.x=-.18;g.add(beard);
  const scarf=new THREE.Mesh(new THREE.TorusGeometry(.22,.07,6,12),trim);scarf.position.set(0,1.68,0);scarf.rotation.x=Math.PI/2;g.add(scarf);
 }else{
  const helmet=new THREE.Mesh(new THREE.SphereGeometry(.29,12,8,0,Math.PI*2,0,Math.PI*.55),trim);helmet.position.set(0,2.04,0);g.add(helmet);
 }
 const rifle=new THREE.Group();
 const stock=new THREE.Mesh(new THREE.BoxGeometry(.12,.13,.55),cloth);stock.position.z=-.18;rifle.add(stock);
 const barrel=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.72,8),boot);barrel.rotation.x=Math.PI/2;barrel.position.set(0,.02,-.68);rifle.add(barrel);
 const grip=new THREE.Mesh(new THREE.BoxGeometry(.09,.23,.12),boot);grip.position.set(0,-.13,-.24);rifle.add(grip);
 rifle.position.set(.42,1.08,.28);rifle.rotation.x=-.08;g.add(rifle);
 const armPivots=[],legPivots=[];
 for(const side of [-1,1]){
  const arm=new THREE.Group();arm.position.set(side*.43,1.48,0);g.add(arm);armPivots.push(arm);
  const upper=new THREE.Mesh(new THREE.CapsuleGeometry(.13,.43,4,8),armor);upper.position.y=-.25;upper.rotation.z=side*.12;upper.castShadow=true;arm.add(upper);
  const fore=new THREE.Mesh(new THREE.CapsuleGeometry(.105,.37,4,8),cloth);fore.position.set(0,-.59,.06);fore.rotation.z=-side*.08;arm.add(fore);
  const glove=new THREE.Mesh(new THREE.SphereGeometry(.12,8,8),boot);glove.position.set(0,-.82,.1);arm.add(glove);
  const leg=new THREE.Group();leg.position.set(side*.2,.77,0);g.add(leg);legPivots.push(leg);
  const thigh=new THREE.Mesh(new THREE.CapsuleGeometry(.15,.42,4,8),cloth);thigh.position.y=-.23;leg.add(thigh);
  const shin=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.36,4,8),armor);shin.position.set(0,-.55,.02);leg.add(shin);
  const shoe=new THREE.Mesh(new THREE.BoxGeometry(.27,.15,.42),boot);shoe.position.set(0,-.79,.1);leg.add(shoe);
  const shoulder=new THREE.Mesh(new THREE.SphereGeometry(.19,10,8),trim);shoulder.position.set(side*.43,1.49,.02);g.add(shoulder);
 }
 const pack=new THREE.Mesh(new THREE.BoxGeometry(.48,.62,.24),cloth);pack.position.set(0,1.34,-.27);g.add(pack);
 const radio=new THREE.Mesh(new THREE.BoxGeometry(.12,.23,.09),trim);radio.position.set(-.36,1.08,.22);g.add(radio);
 const muzzleFlash=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6),new THREE.MeshBasicMaterial({color:0xffd58a}));
 muzzleFlash.position.set(0,.02,-1.08);muzzleFlash.visible=false;rifle.add(muzzleFlash);
 const muzzleLight=new THREE.PointLight(0xffa94f,0,3);muzzleLight.position.copy(muzzleFlash.position);rifle.add(muzzleLight);
 g.userData={armPivots,legPivots,torso,head,rifle,muzzleFlash,muzzleLight,armor,recoil:0,walkPhase:Math.random()*5};return g;
}
const player=character(0x1b2734,0x8d6d46,'hero');player.position.set(0,0,5);scene.add(player);
const savimbi=character(0x353d35,0xb68a4d,'mentor');savimbi.scale.set(1.1,1.1,1.1);savimbi.visible=false;scene.add(savimbi);
const enemies=[];
function makeEnemy(x,z,type='guard'){
 const profiles={
  rusher:{hp:3,speed:2.05,range:2.65,damage:9,cooldown:1.45,windup:.48,color:0x70463b,accent:0xc06c45,label:'ASSALTANTE'},
  marksman:{hp:3,speed:.72,range:15,damage:8,cooldown:2.65,windup:.95,color:0x3d4d59,accent:0x6c9aa6,label:'ATIRADOR'},
  heavy:{hp:7,speed:.82,range:3.15,damage:18,cooldown:2.25,windup:.82,color:0x49423d,accent:0xb28a55,label:'BLINDADO'},
  guard:{hp:4,speed:1.18,range:3.05,damage:12,cooldown:1.9,windup:.62,color:0x523c39,accent:0x7d4437,label:'SEGURANÇA'}
 };
 const p=profiles[type]||profiles.guard;
 const g=character(p.color,p.accent,'security');g.position.set(x,0,z);scene.add(g);
 const bar=new THREE.Group();bar.position.set(0,2.55,0);
 const back=new THREE.Mesh(new THREE.PlaneGeometry(.9,.11),mat(0x160f10));back.position.z=0;bar.add(back);
 const fill=new THREE.Mesh(new THREE.PlaneGeometry(.84,.065),mat(0xb64e3e));fill.position.set(0,0,.012);bar.add(fill);g.add(bar);
 const telegraph=new THREE.Mesh(new THREE.TorusGeometry(.72,.055,6,24),new THREE.MeshBasicMaterial({color:type==='marksman'?0xffbd63:0xff5b48,transparent:true,opacity:.8}));
 telegraph.rotation.x=-Math.PI/2;telegraph.position.y=.07;telegraph.visible=false;g.add(telegraph);
 enemies.push({mesh:g,type,label:p.label,speed:p.speed,range:p.range,damage:p.damage,cooldown:p.cooldown,windupDuration:p.windup,hp:p.hp,maxHp:p.hp,alive:true,attackWait:1.1+Math.random()*.9,windup:0,bar,barFill:fill,hitFlash:0,telegraph,flankSign:Math.random()<.5?-1:1,moving:false});
}
makeEnemy(-6,-12,'rusher');makeEnemy(6,-23,'marksman');makeEnemy(10,-5,'heavy');
function addFacilityDetails(){
 const pipeMat=mat(0x596873,.42,.62),warning=mat(0xd5a34e,.5,.25),screenMat=new THREE.MeshStandardMaterial({color:0x42b8c4,emissive:0x12616c,emissiveIntensity:1.8,roughness:.3});
 for(let z=-29;z<11;z+=7){
  const pipe=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,34,10),pipeMat);pipe.rotation.z=Math.PI/2;pipe.position.set(0,3.55,z);scene.add(pipe);
  for(const x of [-12,12]){const brace=new THREE.Mesh(new THREE.BoxGeometry(.16,.45,.16),warning);brace.position.set(x,3.15,z);scene.add(brace);}
 }
 for(const x of [-15,15])for(let z=-27;z<10;z+=9){
  const pillar=box(.65,4,.65,darkMat,x,1.65,z,true);
  const strip=new THREE.Mesh(new THREE.BoxGeometry(.08,2.8,.04),screenMat);strip.position.set(x+(x<0?.34:-.34),1.8,z+.34);scene.add(strip);
 }
 for(let i=0;i<8;i++){
  const x=(i%4)*8-12,z=-29+Math.floor(i/4)*32;
  const crate=box(1.25,1.15,1.15,mat(i%2?0x39444a:0x303b43),x,.25,z,true);
  const band=box(1.28,.08,1.18,warning,x,.6,z);
  box(.8,.08,.06,screenMat,x,.15,z+.6);
 }
 for(const z of [-26,-18,-10,-2,6]){
  const rail=box(32,.08,.08,pipeMat,0,2.75,z);
  for(let x=-14;x<=14;x+=7)box(.08,.55,.08,pipeMat,x,3,z);
 }
 const sign=addTextSprite('SECTOR 04  //  ACESSO RESTRITO');sign.position.set(-9,3.05,-7);sign.scale.set(5.2,.8,1);scene.add(sign);
}
addFacilityDetails();
const evidenceRecords=[
 {title:'PROTOCOLO MUXIMA',body:'Registo ficcional: o projecto procurava reconstruir memórias a partir de arquivos fragmentados. A origem dos dados não está validada.',x:-8,z:-8},
 {title:'ARQUIVO CIVIL 07',body:'Registo ficcional: nomes e testemunhos foram cruzados sem consentimento documentado. A cadeia de custódia está incompleta.',x:8,z:-17},
 {title:'NOTA DE LABORATÓRIO',body:'Registo ficcional: a reconstrução não distingue memória, testemunho e facto histórico. É necessário verificar cada fonte.',x:-4,z:-26}
].map((record,index)=>{
 const group=new THREE.Group();group.position.set(record.x,.8,record.z);group.visible=false;
 const core=new THREE.Mesh(new THREE.BoxGeometry(.42,.42,.42),new THREE.MeshStandardMaterial({color:0x69d9d2,emissive:0x176c70,emissiveIntensity:1.7,metalness:.35,roughness:.28}));
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.48,.035,6,24),new THREE.MeshBasicMaterial({color:0xd8ad62,transparent:true,opacity:.8}));ring.rotation.x=Math.PI/2;group.add(core,ring);scene.add(group);
 return {...record,group,core,ring,collected:false,index};
});
function updateEvidenceHud(){if(ui.evidenceCount)ui.evidenceCount.textContent=evidenceCount+' / '+evidenceRecords.length;}
function nearestEvidence(){
 let nearest=null,best=2.6;
 if(!mentorIntroduced)return null;
 for(const record of evidenceRecords){if(record.collected)continue;const d=player.position.distanceTo(new THREE.Vector3(record.x,0,record.z));if(d<best){best=d;nearest=record;}}
 return nearest;
}
function collectEvidence(record){
 if(!record||record.collected)return;
 record.collected=true;evidenceCount++;record.group.visible=false;updateEvidenceHud();
 showToast(record.title+' — '+record.body);
 setCombo(combo+10);
 if(evidenceCount===evidenceRecords.length)showToast('Todos os registos opcionais foram recolhidos. A origem dos dados continua por confirmar.');
}

const dustCount=180,dustPositions=new Float32Array(dustCount*3);
for(let i=0;i<dustCount;i++){dustPositions[i*3]=(Math.random()-.5)*32;dustPositions[i*3+1]=Math.random()*3.8;dustPositions[i*3+2]=Math.random()*42-31;}
const dustGeo=new THREE.BufferGeometry();dustGeo.setAttribute('position',new THREE.BufferAttribute(dustPositions,3));
const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:0xa9c2c9,size:.035,transparent:true,opacity:.35}));scene.add(dust);
const pickups=[];
function addTextSprite(text){const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;const c=canvas.getContext('2d');c.fillStyle='#07131ddd';c.fillRect(0,0,512,128);c.strokeStyle='#d8ad62';c.lineWidth=5;c.strokeRect(4,4,504,120);c.fillStyle='#f1e6d2';c.font='bold 34px Arial';c.textAlign='center';c.fillText(text,256,78);const tex=new THREE.CanvasTexture(canvas);const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true}));sprite.scale.set(4.2,1.05,1);return sprite;}
const terminalLabel=addTextSprite('TERMINAL DE ARQUIVO');terminalLabel.position.set(0,2.5,-18);scene.add(terminalLabel);
const exitLabel=addTextSprite('SAÍDA DE SERVIÇO');exitLabel.position.set(0,2.5,-30);scene.add(exitLabel);

let started=false,paused=false,completed=false,health=100,combo=0,cameraMode=0,objective=0,allyActive=false,mentorIntroduced=false,allyTimer=0,allyCooldown=0,attackCooldown=0,toastTimer=0,ammo=24,reserveAmmo=96,reloadTimer=0,audioCtx=null;
let yaw=0,pitch=.12,moveX=0,moveZ=0,keys={},lastTime=0,cinematic=0,allyShotCooldown=0,lookPointer=null,lastLookX=0,lastLookY=0,dodgeTimer=0,dodgeCooldown=0,invulnTimer=0,dodgeDir=new THREE.Vector3(),evidenceCount=0;
const clock=new THREE.Clock();
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function initAudio(){
 if(!audioCtx){const AudioContext=window.AudioContext||window.webkitAudioContext;if(AudioContext)audioCtx=new AudioContext();}
 if(audioCtx?.state==='suspended')audioCtx.resume();
}
function playTone(startHz,endHz,duration=.12,wave='sawtooth',volume=.035){
 if(!audioCtx)return;
 const osc=audioCtx.createOscillator(),gain=audioCtx.createGain(),now=audioCtx.currentTime;
 osc.type=wave;osc.frequency.setValueAtTime(startHz,now);osc.frequency.exponentialRampToValueAtTime(Math.max(1,endHz),now+duration);
 gain.gain.setValueAtTime(volume,now);gain.gain.exponentialRampToValueAtTime(.001,now+duration);
 osc.connect(gain);gain.connect(audioCtx.destination);osc.start(now);osc.stop(now+duration);
}
function updateAmmo(){if(ui.ammoLabel)ui.ammoLabel.textContent=ammo+' / '+reserveAmmo;}
function showToast(message){ui.toast.textContent=message;ui.toast.classList.remove('hidden');toastTimer=2.8;}
function setObjective(title,sub){ui.objective.textContent=title;ui.sub.textContent=sub;}
function setCombo(v){combo=clamp(v,0,100);ui.combo.style.width=combo+'%';ui.comboLabel.textContent=Math.round(combo)+' / 100';const ready=combo>=100&&!allyActive&&allyCooldown<=0;ui.ally.disabled=!ready;ui.mobileAlly.disabled=!ready;if(ready)ui.allyState.textContent='SAVIMBI · PODER DISPONÍVEL';else if(!allyActive&&mentorIntroduced&&allyCooldown<=0)ui.allyState.textContent='SAVIMBI · ACOMPANHA';}
function updateHealth(){ui.health.style.width=health+'%';ui.healthLabel.textContent=Math.round(health)+'%';}
function setScreen(which){[ui.menu,ui.briefing,ui.pause,ui.complete,ui.gameover].forEach(s=>s.classList.add('hidden'));if(which)which.classList.remove('hidden');}
function startGame(){setScreen(ui.briefing);}
function enterGame(){initAudio();started=true;paused=false;setScreen(null);ui.hud.classList.remove('hidden');ui.crosshair.classList.remove('hidden');if(isTouch)ui.mobile.classList.remove('hidden');showToast('Instalação localizada. Investiga o terminal.');renderer.domElement.requestPointerLock?.();clock.start();}
function pauseGame(){if(!started||completed)return;paused=true;document.exitPointerLock?.();setScreen(ui.pause);}
function resumeGame(){paused=false;setScreen(null);if(!isTouch)renderer.domElement.requestPointerLock?.();clock.getDelta();}
function resetGame(){location.reload();}
function interact(){
 if(!started||paused||completed||cinematic>0)return;
 const record=nearestEvidence();
 if(record){collectEvidence(record);return;}
 const dist=player.position.distanceTo(new THREE.Vector3(0,0,-18));
 if(objective===0&&dist<3.2){
  objective=1;mentorIntroduced=true;setObjective('Defende a instalação','Neutraliza as unidades de segurança. Recolhe os registos opcionais.');
  showToast('Terminal activo. A reconstrução começou.');consoleScreen.material=mat(0xe3b35c,.3);
  savimbi.visible=true;savimbi.position.set(1.8,0,-17.2);savimbi.rotation.y=Math.PI;cinematic=3.1;
  ui.allyState.textContent='SAVIMBI · ACOMPANHA';ui.allyState.style.color='#e3bd75';evidenceRecords.forEach(r=>r.group.visible=true);
  setTimeout(()=>{if(!completed)showToast('SAVIMBI: “Não confundas os registos com a verdade. Procura a origem de cada informação.”');},1700);
  return;
 }
 const exitDist=player.position.distanceTo(new THREE.Vector3(0,0,-30));
 if(objective>=2&&exitDist<3.5&&enemies.every(e=>!e.alive)){
  completed=true;
  try{localStorage.setItem('orochi_mission_01_complete','true');localStorage.setItem('orochi_mission_01_evidence',String(evidenceCount));}catch{}
  setScreen(ui.complete);ui.hud.classList.add('hidden');ui.mobile.classList.add('hidden');ui.crosshair.classList.add('hidden');return;
 }
 showToast('Aproxima-te de um registo, do terminal ou da saída indicada.');
}
const combatEffects=[];
function spawnTracer(start,end,color=0xffd18a){
 const geometry=new THREE.BufferGeometry().setFromPoints([start,end]);
 const line=new THREE.Line(geometry,new THREE.LineBasicMaterial({color,transparent:true,opacity:.95}));
 scene.add(line);combatEffects.push({object:line,life:.085,maxLife:.085});
}
function spawnImpact(point){
 const mesh=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),new THREE.MeshBasicMaterial({color:0xffc16b}));
 mesh.position.copy(point);scene.add(mesh);combatEffects.push({object:mesh,life:.16,maxLife:.16});
}
function updateCombatEffects(dt){
 for(let i=combatEffects.length-1;i>=0;i--){const fx=combatEffects[i];fx.life-=dt;fx.object.material.opacity=Math.max(0,fx.life/fx.maxLife);if(fx.life<=0){scene.remove(fx.object);fx.object.geometry.dispose();fx.object.material.dispose();combatEffects.splice(i,1);}}
}
function reloadWeapon(){
 if(!started||paused||completed||cinematic>0||reloadTimer>0||ammo>=24||reserveAmmo<=0)return;
 reloadTimer=1.25;showToast('A recarregar...');
}
const aimRaycaster=new THREE.Raycaster();
function attack(){
 if(!started||paused||completed||cinematic>0||attackCooldown>0||reloadTimer>0)return;
 if(ammo<=0){showToast('Carregador vazio. Prime R para recarregar.');playTone(170,110,.09,'square',.025);return;}
 ammo--;updateAmmo();playTone(180,75,.085,'sawtooth',.045);
 attackCooldown=.24;
 player.userData.recoil=.12;player.userData.muzzleFlash.visible=true;player.userData.muzzleLight.intensity=3;
 const origin=player.position.clone().add(new THREE.Vector3(0,1.42,0));
 camera.updateMatrixWorld();
 aimRaycaster.setFromCamera(new THREE.Vector2(0,0),camera);
 const ray=aimRaycaster.ray;
 const end=origin.clone().addScaledVector(ray.direction,26);
 let target=null,hitPoint=end,nearest=26;
 for(const enemy of enemies){
  if(!enemy.alive)continue;
  const hits=aimRaycaster.intersectObjects(enemy.mesh.children,true);
  const hit=hits.find(item=>item.distance>0&&item.distance<nearest);
  if(hit){target=enemy;nearest=hit.distance;hitPoint=hit.point.clone();}
 }
 if(target){
  playTone(520,260,.08,'triangle',.04);
  spawnTracer(origin,hitPoint);spawnImpact(hitPoint);target.hp--;target.hitFlash=.18;
  target.mesh.position.addScaledVector(ray.direction,-.16);
  setCombo(combo+16);
  target.barFill.scale.x=Math.max(.001,target.hp/target.maxHp);
  target.barFill.position.x=-(1-target.hp/target.maxHp)*.42;
  if(target.hp<=0){target.alive=false;scene.remove(target.mesh);setCombo(combo+14);showToast('Alvo neutralizado.');}
  else showToast('Impacto confirmado. Unidade inimiga ferida.');
 }else{
  spawnTracer(origin,end,0x9fc7d5);
 }
 if(enemies.every(enemy=>!enemy.alive)&&objective===1){objective=2;door.visible=false;setObjective('Alcança a saída','O corredor está livre. Segue para a saída de serviço.');showToast('Área segura. A saída foi desbloqueada.');}
}
function callSavimbi(){if(combo<100||allyActive||allyCooldown>0||cinematic>0)return;playTone(95,420,.65,'sawtooth',.07);allyActive=true;allyTimer=18;combo=0;setCombo(0);cinematic=2.5;savimbi.visible=true;savimbi.position.copy(player.position).add(new THREE.Vector3(0,0,3));ui.allyState.textContent='SAVIMBI · EM COMBATE';ui.allyState.style.color='#e3bd75';showToast('SAVIMBI: “Estou aqui. Avança, não pares!”');}
function updateAlly(dt){
 if(!allyActive)return;
 allyTimer-=dt;allyShotCooldown-=dt;
 let target=null,best=999;
 for(const e of enemies){if(!e.alive)continue;const d=savimbi.position.distanceTo(e.mesh.position);if(d<best){best=d;target=e;}}
 if(target){
  const dir=target.mesh.position.clone().sub(savimbi.position);dir.y=0;
  if(best>7){dir.normalize();savimbi.position.addScaledVector(dir,dt*4.2);}
  else if(allyShotCooldown<=0){
   allyShotCooldown=.42;
   savimbi.userData.recoil=.09;savimbi.userData.muzzleFlash.visible=true;savimbi.userData.muzzleLight.intensity=2.2;
   const muzzle=savimbi.position.clone().add(new THREE.Vector3(0,1.42,0));
   const aim=target.mesh.position.clone().add(new THREE.Vector3(0,1.15,0));
   spawnTracer(muzzle,aim,0xffd18a);spawnImpact(aim);
   target.hp-=1;target.hitFlash=.12;
   target.barFill.scale.x=Math.max(.001,target.hp/target.maxHp);
   target.barFill.position.x=-(1-target.hp/target.maxHp)*.42;
   if(target.hp<=0){target.alive=false;scene.remove(target.mesh);showToast('Savimbi neutralizou uma unidade.');if(enemies.every(e=>!e.alive)&&objective===1){objective=2;door.visible=false;setObjective('Alcança a saída','O corredor está livre. Segue para a saída de serviço.');}}
  }
  savimbi.rotation.y=Math.atan2(-dir.x,-dir.z);
 }else{
  const follow=player.position.clone().add(new THREE.Vector3(1.5,0,1.5));savimbi.position.lerp(follow,dt*1.8);
 }
 if(allyTimer<=0){
  allyActive=false;savimbi.visible=mentorIntroduced;allyCooldown=24;ui.allyState.textContent='SAVIMBI · ACOMPANHA';ui.allyState.style.color='#9ba8b2';showToast('Savimbi continua contigo. O apoio de combate está em recarga.');
  if(enemies.every(e=>!e.alive)&&objective===1){objective=2;door.visible=false;setObjective('Alcança a saída','O corredor está livre. Segue para a saída de serviço.');}
 }
}
function updateMentorFollow(dt){
 if(!mentorIntroduced||allyActive||!savimbi.visible||cinematic>0)return;
 const desired=player.position.clone().add(new THREE.Vector3(2.2,0,1.8));
 const delta=desired.sub(savimbi.position);delta.y=0;
 if(delta.length()>1.6){delta.normalize();savimbi.position.addScaledVector(delta,dt*3.2);savimbi.rotation.y=Math.atan2(-delta.x,-delta.z);}
}
function defeatPlayer(){
 health=0;updateHealth();started=false;document.exitPointerLock?.();
 ui.hud.classList.add('hidden');ui.mobile.classList.add('hidden');ui.crosshair.classList.add('hidden');setScreen(ui.gameover);
}
function damagePlayer(amount,message,attackerPosition){
 const savimbiProtects=allyActive&&savimbi.position.distanceTo(player.position)<4.5;
 if(invulnTimer>0)return;
 if(savimbiProtects){showToast('Savimbi interceptou o ataque!');return;}
 health=clamp(health-amount,0,100);updateHealth();playTone(115,52,.2,'square',.05);
 $('game-shell').classList.add('damage-hit');setTimeout(()=>$('game-shell').classList.remove('damage-hit'),180);
 if(health<=0){defeatPlayer();return;}
 showToast(message);
}
function updateEnemies(dt){
 if(!started||paused||cinematic>0)return;
 for(const e of enemies){
  if(!e.alive)continue;
  e.moving=false;e.bar.quaternion.copy(camera.quaternion);
  if(e.hitFlash>0){e.hitFlash=Math.max(0,e.hitFlash-dt);e.mesh.userData.armor.emissive.setHex(0xff5038);e.mesh.userData.armor.emissiveIntensity=1.35;}
  else{e.mesh.userData.armor.emissive.setHex(0x000000);e.mesh.userData.armor.emissiveIntensity=0;}
  const toPlayer=player.position.clone().sub(e.mesh.position);toPlayer.y=0;
  const dist=toPlayer.length();const forward=dist>.001?toPlayer.clone().normalize():new THREE.Vector3(0,0,1);
  const side=new THREE.Vector3(-forward.z,0,forward.x).multiplyScalar(e.flankSign*.22);
  if(e.windup<=0){
   let move=null;
   if(e.type==='rusher'&&dist>1.9&&dist<23)move=forward.clone().add(side);
   else if(e.type==='heavy'&&dist>2.65&&dist<17)move=forward.clone().add(side);
   else if(e.type==='guard'&&dist>2.5&&dist<19)move=forward.clone().add(side);
   else if(e.type==='marksman'){
    if(dist>10)move=forward.clone();
    else if(dist<6.8)move=forward.clone().negate();
    else if(dist>=6.8&&dist<=10)move=side.clone().multiplyScalar(.7);
   }
   if(move&&move.lengthSq()>.001){
    move.normalize();const next=e.mesh.position.clone().addScaledVector(move,dt*e.speed);
    if(!isBlocked(next.x,next.z,.48)){e.mesh.position.x=next.x;e.mesh.position.z=next.z;e.moving=true;}
    else e.flankSign*=-1;
   }
  }
  e.mesh.rotation.y=Math.atan2(-forward.x,-forward.z);
  const inRange=e.type==='marksman'?dist>3.5&&dist<e.range:dist<=e.range;
  if(inRange&&e.windup<=0){e.attackWait-=dt;if(e.attackWait<=0){e.windup=e.windupDuration;e.telegraph.visible=true;showToast(e.type==='marksman'?'Atirador inimigo está a preparar um disparo!':e.type==='heavy'?'Blindado prepara um ataque pesado!':'Ameaça inimiga a preparar ataque!');}}
  if(e.windup>0){
   e.windup-=dt;e.telegraph.material.opacity=.48+Math.sin(performance.now()*.025)*.32;
   if(e.windup<=0){
    e.telegraph.visible=false;e.attackWait=e.cooldown+Math.random()*.45;
    const range=e.mesh.position.distanceTo(player.position);
    const hit=e.type==='marksman'?(range<e.range&&range>3.1):range<e.range+.35;
    if(hit)damagePlayer(e.damage,e.type==='marksman'?'Foste atingido por um disparo. Procura cobertura!':e.type==='heavy'?'O ataque pesado atingiu-te!':'Foste atingido. Usa Shift para esquivar.',e.mesh.position);
   }
  }
 }
}
function animateCharacter(model,moving,dt,boost=1){
 const data=model.userData;if(!data.armPivots)return;data.walkPhase+=dt*(moving?10:2.2);
 data.recoil=Math.max(0,(data.recoil||0)-dt);
 if(data.muzzleFlash){data.muzzleFlash.visible=data.recoil>0;data.muzzleLight.intensity=data.recoil>0?2.8:0;data.rifle.position.z=.28+data.recoil*.65;data.rifle.rotation.x=-.08-data.recoil*.35;}
 const swing=moving?Math.sin(data.walkPhase)*.62:Math.sin(data.walkPhase)*.025;
 data.armPivots[0].rotation.x=swing;data.armPivots[1].rotation.x=-swing;
 data.legPivots[0].rotation.x=-swing*.85;data.legPivots[1].rotation.x=swing*.85;
 model.position.y=moving?Math.abs(Math.sin(data.walkPhase*2))*.045:0;
}
function startDodge(){
 if(!started||paused||completed||cinematic>0||dodgeCooldown>0)return;
 const forward=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw)),right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
 dodgeDir.set(0,0,0).addScaledVector(forward,moveZ).addScaledVector(right,moveX);
 if(dodgeDir.lengthSq()<.01)dodgeDir.copy(forward);
 dodgeDir.normalize();dodgeTimer=.24;invulnTimer=.42;dodgeCooldown=2.6;
 playTone(240,95,.16,'triangle',.035);setCombo(combo+4);showToast('Esquiva!');
}
function updateEvadeHud(){
 const ready=clamp(1-dodgeCooldown/2.6,0,1);
 if(ui.evadeFill)ui.evadeFill.style.width=(ready*100)+'%';
 if(ui.evadeLabel)ui.evadeLabel.textContent=dodgeCooldown<=0?'PRONTA':'A RECUPERAR';
}
function updatePlayer(dt){
 if(!started||paused||completed||cinematic>0)return;
 const fwd=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw)),right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw)),dir=new THREE.Vector3();
 dir.addScaledVector(fwd,moveZ);dir.addScaledVector(right,moveX);if(dir.lengthSq()>1)dir.normalize();
 if(dodgeTimer>0){
  dodgeTimer=Math.max(0,dodgeTimer-dt);const dash=dodgeDir.clone().multiplyScalar(dt*10.5);
  const dx=clamp(player.position.x+dash.x,-16,16),dz=clamp(player.position.z+dash.z,-31,10);
  if(!isBlocked(dx,player.position.z,.38))player.position.x=dx;
  if(!isBlocked(player.position.x,dz,.38))player.position.z=dz;
 }else{
  const step=dir.clone().multiplyScalar(dt*5.2),nx=clamp(player.position.x+step.x,-16,16),nz=clamp(player.position.z+step.z,-31,10);
  if(!isBlocked(nx,player.position.z))player.position.x=nx;
  if(!isBlocked(player.position.x,nz))player.position.z=nz;
 }
 player.rotation.y=dodgeTimer>0?Math.atan2(-dodgeDir.x,-dodgeDir.z):yaw;
 animateCharacter(player,dir.lengthSq()>.01||dodgeTimer>0,dt,dodgeTimer>0?1.7:1);
}
function updateCamera(dt){let desired;if(cinematic>0){cinematic-=dt;const target=savimbi.position.clone().add(new THREE.Vector3(0,1.2,0));desired=savimbi.position.clone().add(new THREE.Vector3(0,3,6));camera.position.lerp(desired,dt*2.5);camera.lookAt(target);return;}const target=player.position.clone().add(new THREE.Vector3(0,1.55,0));
 const lookDir=new THREE.Vector3(-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch));
 if(cameraMode===0){const offset=new THREE.Vector3(Math.sin(yaw)*7,3.3-pitch*2,Math.cos(yaw)*7);desired=target.clone().add(offset);camera.position.lerp(desired,1-Math.pow(.001,dt));camera.lookAt(target.clone().addScaledVector(lookDir,4));}
 else{const offset=new THREE.Vector3(Math.sin(yaw)*.7,2.05,Math.cos(yaw)*.7);desired=target.clone().add(offset);camera.position.lerp(desired,1-Math.pow(.001,dt));camera.lookAt(target.clone().addScaledVector(lookDir,12));}}
function toggleCamera(){cameraMode=1-cameraMode;showToast(cameraMode===0?'Câmara: terceira pessoa.':'Câmara: sobre o ombro.');}
function updateRadar(){
 const canvas=ui.radar;if(!canvas)return;const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 ctx.clearRect(0,0,w,h);ctx.fillStyle='rgba(5,13,22,.92)';ctx.fillRect(0,0,w,h);
 ctx.strokeStyle='rgba(150,180,190,.16)';ctx.lineWidth=1;
 for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(i*w/4,0);ctx.lineTo(i*w/4,h);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i*h/4);ctx.lineTo(w,i*h/4);ctx.stroke();}
 const point=(x,z)=>({x:(x+18)/36*w,y:(z+33)/46*h});
 const terminalPoint=point(0,-18),exitPoint=point(0,-30);
 const goal=objective===0?terminalPoint:objective>=2?exitPoint:null;
 if(goal){const p=point(player.position.x,player.position.z);ctx.strokeStyle='rgba(216,173,98,.65)';ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(goal.x,goal.y);ctx.stroke();ctx.setLineDash([]);}
 ctx.fillStyle='#d8ad62';ctx.fillRect(terminalPoint.x-3,terminalPoint.y-3,6,6);for(const r of evidenceRecords){if(r.collected)continue;const ep=point(r.x,r.z);ctx.fillStyle='#65d7d0';ctx.fillRect(ep.x-2,ep.y-2,4,4);}
 ctx.fillStyle=objective>=2?'#65d7d0':'#7e8d98';ctx.fillRect(exitPoint.x-3,exitPoint.y-3,6,6);
 const remaining=enemies.filter(e=>e.alive).length;if(ui.threatCount)ui.threatCount.textContent='AMEAÇAS '+remaining;for(const e of enemies){if(!e.alive)continue;const p=point(e.mesh.position.x,e.mesh.position.z);ctx.fillStyle=e.type==='marksman'?'#e5b45d':e.type==='heavy'?'#b48bd0':e.type==='rusher'?'#e36b58':'#d66b58';ctx.beginPath();if(e.type==='heavy'){ctx.rect(p.x-4,p.y-4,8,8);}else if(e.type==='marksman'){ctx.moveTo(p.x,p.y-5);ctx.lineTo(p.x+4,p.y+4);ctx.lineTo(p.x-4,p.y+4);ctx.closePath();}else{ctx.arc(p.x,p.y,e.type==='rusher'?4:3.5,0,Math.PI*2);}ctx.fill();}
 if(savimbi.visible){const p=point(savimbi.position.x,savimbi.position.z);ctx.fillStyle='#65d7d0';ctx.beginPath();ctx.arc(p.x,p.y,4,0,Math.PI*2);ctx.fill();}
 const p=point(player.position.x,player.position.z);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(-yaw);ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(0,-7);ctx.lineTo(5,6);ctx.lineTo(0,3);ctx.lineTo(-5,6);ctx.closePath();ctx.fill();ctx.restore();
}
function updatePrompt(){
 if(!started||paused||completed||cinematic>0){ui.prompt.classList.add('hidden');return;}
 const record=nearestEvidence(),d=player.position.distanceTo(new THREE.Vector3(0,0,-18)),exit=player.position.distanceTo(new THREE.Vector3(0,0,-30));
 const terminal=objective===0&&d<3.2,canExit=objective>=2&&exit<3.5&&enemies.every(e=>!e.alive);
 const can=!!record||terminal||canExit;ui.prompt.classList.toggle('hidden',!can);
 ui.prompt.textContent=record?'E · RECOLHER REGISTO':terminal?'E · ACEDER AO TERMINAL':'E · SAIR DA INSTALAÇÃO';
}
function tick(){requestAnimationFrame(tick);const dt=Math.min(clock.getDelta(),.04);if(started&&!paused&&!completed){if(attackCooldown>0)attackCooldown-=dt;if(dodgeCooldown>0)dodgeCooldown=Math.max(0,dodgeCooldown-dt);if(invulnTimer>0)invulnTimer=Math.max(0,invulnTimer-dt);updateEvadeHud();if(reloadTimer>0){reloadTimer-=dt;if(reloadTimer<=0){const needed=24-ammo;const loaded=Math.min(needed,reserveAmmo);ammo+=loaded;reserveAmmo-=loaded;updateAmmo();playTone(260,520,.16,'triangle',.035);showToast('Carregador pronto.');}}if(allyCooldown>0){allyCooldown-=dt;if(allyCooldown<=0){ui.allyState.textContent='SAVIMBI · ACOMPANHA';showToast('Savimbi está pronto. Enche o combo para activar o apoio.');}}if(toastTimer>0){toastTimer-=dt;if(toastTimer<=0)ui.toast.classList.add('hidden');}updatePlayer(dt);updateEnemies(dt);updateAlly(dt);updateMentorFollow(dt);updateCombatEffects(dt);updatePrompt();updateRadar();for(const r of evidenceRecords)if(!r.collected){r.group.rotation.y+=dt*.65;r.group.position.y=.8+Math.sin(performance.now()*.002+r.index)*.09;}}updateCamera(dt);if(savimbi.visible)animateCharacter(savimbi,allyActive,dt);for(const e of enemies)if(e.alive)animateCharacter(e.mesh,!!e.moving,dt);dust.rotation.y+=dt*.012;renderer.render(scene,camera);}
tick();

window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,isTouch?1.5:2));});
document.addEventListener('keydown',e=>{keys[e.code]=true;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();if(e.code==='KeyE')interact();if(e.code==='Space')attack();if((e.code==='ShiftLeft'||e.code==='ShiftRight')&&!e.repeat)startDodge();if(e.code==='KeyF')callSavimbi();if(e.code==='KeyR')reloadWeapon();if(e.code==='KeyG'||e.code==='KeyC')toggleCamera();if(e.code==='Escape'&&started&&!paused)pauseGame();});
document.addEventListener('keyup',e=>{keys[e.code]=false;});
function readKeys(){if(isTouch)return;moveX=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0);moveZ=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0);}
setInterval(readKeys,30);
document.addEventListener('mousemove',e=>{if(document.pointerLockElement===renderer.domElement&&started&&!paused){yaw-=e.movementX*.0024;pitch=clamp(pitch-e.movementY*.0015,-.4,.55);}});
renderer.domElement.addEventListener('click',()=>{if(started&&!paused&&!isTouch&&!document.pointerLockElement)renderer.domElement.requestPointerLock?.();});
renderer.domElement.addEventListener('pointerdown',e=>{
 if(!isTouch||!started||paused||e.clientX<innerWidth*.38)return;
 lookPointer=e.pointerId;lastLookX=e.clientX;lastLookY=e.clientY;renderer.domElement.setPointerCapture?.(lookPointer);
});
renderer.domElement.addEventListener('pointermove',e=>{
 if(!isTouch||e.pointerId!==lookPointer)return;
 const dx=e.clientX-lastLookX,dy=e.clientY-lastLookY;lastLookX=e.clientX;lastLookY=e.clientY;
 yaw-=dx*.006;pitch=clamp(pitch-dy*.004,-.55,.65);
});
function endLook(e){if(e.pointerId===lookPointer)lookPointer=null;}
renderer.domElement.addEventListener('pointerup',endLook);renderer.domElement.addEventListener('pointercancel',endLook);
$('start-btn').addEventListener('click',startGame);$('briefing-continue').addEventListener('click',enterGame);
$('pause-btn').addEventListener('click',()=>{if(started&&!paused)pauseGame();});$('retry-btn').addEventListener('click',resetGame);$('resume-btn').addEventListener('click',resumeGame);$('restart-btn').addEventListener('click',resetGame);$('replay-btn').addEventListener('click',resetGame);
$('camera-btn').addEventListener('click',toggleCamera);$('ally-btn').addEventListener('click',callSavimbi);$('reload-btn').addEventListener('click',reloadWeapon);
$('mobile-interact').addEventListener('pointerdown',e=>{e.preventDefault();interact();});$('mobile-attack').addEventListener('pointerdown',e=>{e.preventDefault();attack();});$('mobile-ally').addEventListener('pointerdown',e=>{e.preventDefault();callSavimbi();});$('mobile-camera').addEventListener('pointerdown',e=>{e.preventDefault();toggleCamera();});$('mobile-reload').addEventListener('pointerdown',e=>{e.preventDefault();reloadWeapon();});$('mobile-dodge').addEventListener('pointerdown',e=>{e.preventDefault();startDodge();});
const zone=$('joystick-zone'),knob=$('joystick-knob');let joyPointer=null,joyCenter=null;
zone.addEventListener('pointerdown',e=>{e.preventDefault();joyPointer=e.pointerId;zone.setPointerCapture(joyPointer);const r=zone.getBoundingClientRect();joyCenter={x:r.left+r.width/2,y:r.top+r.height/2};moveJoy(e);});
zone.addEventListener('pointermove',e=>{if(e.pointerId===joyPointer)moveJoy(e);});
function moveJoy(e){if(!joyCenter)return;const dx=e.clientX-joyCenter.x,dy=e.clientY-joyCenter.y;const len=Math.hypot(dx,dy),scale=Math.min(1,len/42);const x=len?dx/len*scale:0,y=len?dy/len*scale:0;knob.style.transform=`translate(${x*36}px,${y*36}px)`;moveX=x;moveZ=-y;}
function endJoy(e){if(e.pointerId!==joyPointer)return;joyPointer=null;joyCenter=null;moveX=0;moveZ=0;knob.style.transform='translate(0,0)';}
zone.addEventListener('pointerup',endJoy);zone.addEventListener('pointercancel',endJoy);
setCombo(0);updateHealth();updateAmmo();updateEvadeHud();updateEvidenceHud();setObjective('Investiga a instalação','Encontra o terminal de arquivo.');

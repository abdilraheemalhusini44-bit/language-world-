import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
const $=id=>document.getElementById(id);
let xp=Number(localStorage.getItem('lw-xp')||0);
let coins=Number(localStorage.getItem('lw-coins')||0);
const completed=JSON.parse(localStorage.getItem('lw-places')||'{}');
const learned=JSON.parse(localStorage.getItem('lw-stage-words')||'{}');
let activeStage=0;let pendingNext=localStorage.getItem('lw-pending-next')||'';function getStage(){let i=0;while(i<places.length&&(learned[places[i].id]||[]).length>=4){if(pendingNext===places[i].id)break;i++}return i}
function refreshXP(){$('xp').textContent=xp;$('level').textContent=Math.floor(xp/100)+1;if($('coins'))$('coins').textContent=coins}function addCoins(n){coins+=n;localStorage.setItem('lw-coins',coins);refreshXP()}refreshXP();
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9cc9e8);scene.fog=new THREE.Fog(0x9cc9e8,100,260);
const camera=new THREE.PerspectiveCamera(68,innerWidth/innerHeight,.1,220);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;renderer.outputColorSpace=THREE.SRGBColorSpace;$('game').appendChild(renderer.domElement);
$('startGame').onclick=()=>{$('bootStatus').textContent='Your world is ready. Have fun!';$('bootScreen').classList.add('done');setTimeout(()=>$('bootScreen').remove(),500)};
scene.add(new THREE.HemisphereLight(0xe8f4ff,0x53664c,1.65));const sun=new THREE.DirectionalLight(0xfff1d5,3.1);sun.position.set(-28,42,24);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-90;sun.shadow.camera.right=150;sun.shadow.camera.top=90;sun.shadow.camera.bottom=-90;sun.shadow.camera.near=1;sun.shadow.camera.far=150;sun.shadow.bias=-0.00025;sun.shadow.normalBias=0.025;scene.add(sun);
const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.78,metalness:.025});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(280,180),mat(0x79b978));ground.rotation.x=-Math.PI/2;ground.position.x=55;scene.add(ground);
function slab(w,d,x,z,color,y=.025){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat(color));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);scene.add(m)}
slab(12,100,0,0,0x777f89);slab(100,10,0,0,0x777f89);
slab(12,12,62,0,0x777f89);slab(12,12,74,0,0x777f89);slab(12,12,86,0,0x777f89);slab(12,12,98,0,0x777f89);slab(12,12,110,0,0x777f89);
slab(34,34,92,0,0x6da9c8);slab(25,25,92,0,0x79b978);
// Raised sidewalks, curbs and street furniture give the town stronger scale cues.
function curb(w,d,x,z,color=0xb8b8ad){const m=new THREE.Mesh(new THREE.BoxGeometry(w,.22,d),mat(color));m.position.set(x,.12,z);m.receiveShadow=true;scene.add(m)}
curb(2,100,-7.2,0);curb(2,100,7.2,0);curb(100,2,0,-7.2);curb(100,2,0,7.2);
curb(2,12,55,0);curb(2,12,69,0);curb(2,12,81,0);curb(2,12,93,0);curb(2,12,105,0);
for(let i=-45;i<=45;i+=5){slab(.18,2,0,i,0xe9e1bd,.04);slab(2,.18,i,0,0xe9e1bd,.04)}
function streetLamp(x,z){const pole=new THREE.Mesh(new THREE.CylinderGeometry(.075,.11,3.4,10),mat(0x34475a));pole.position.set(x,1.7,z);scene.add(pole);const arm=new THREE.Mesh(new THREE.BoxGeometry(.85,.09,.09),mat(0x34475a));arm.position.set(x+.34,3.28,z);scene.add(arm);const bulb=new THREE.Mesh(new THREE.SphereGeometry(.19,12,10),new THREE.MeshStandardMaterial({color:0xffedb0,emissive:0xffd36a,emissiveIntensity:.65,roughness:.35}));bulb.position.set(x+.7,3.18,z);scene.add(bulb)}
for(const z of [-24,-12,12,24]){streetLamp(-8.4,z);streetLamp(8.4,z)}
function signTexture(text){const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle='#142642';x.fillRect(0,0,512,128);x.fillStyle='#fff';x.font='bold 48px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(text,256,66);const t=new THREE.CanvasTexture(c);return new THREE.MeshBasicMaterial({map:t,transparent:false})}
const places=[
{id:'school',name:'School',ar:'المدرسة',x:13,z:-13,color:0xe2cf83,intro:'Learn the words you hear and see at school.',task:'Say the English word for كتاب (book).',words:[['Classroom','فصل دراسي'],['Teacher','مُعلّم'],['Student','طالب'],['Book','كتاب'],['Desk','مكتب'],['Pencil','قلم رصاص']]},
{id:'hospital',name:'Hospital',ar:'المستشفى',x:-14,z:-15,color:0xe9eeee,intro:'Learn useful words for a visit to the hospital.',task:'Say the English word for طبيب (doctor).',words:[['Doctor','طبيب'],['Nurse','ممرّض'],['Patient','مريض'],['Medicine','دواء'],['Hospital','مستشفى'],[' ambulance','سيارة إسعاف']]},
{id:'restaurant',name:'Restaurant',ar:'المطعم',x:15,z:13,color:0xd99060,intro:'Learn words you need when ordering food.',task:'Say the English word for قائمة الطعام (menu).',words:[['Menu','قائمة الطعام'],['Waiter','نادل'],['Table','طاولة'],['Water','ماء'],['Food','طعام'],['Bill','الحساب']]},
{id:'market',name:'Supermarket',ar:'السوبر ماركت',x:-14,z:13,color:0x8fc4a0,intro:'Learn the names of things you can buy.',task:'Say the English word for خبز (bread).',words:[['Milk','لبن'],['Bread','خبز'],['Fruit','فاكهة'],['Vegetables','خضروات'],['Cashier','أمين الصندوق'],['Basket','سلة']]},
{id:'home',name:'House',ar:'البيت',x:25,z:0,color:0xc59bdc,intro:'Explore rooms and objects found at home.',task:'Say the English phrase for غرفة النوم (bedroom).',words:[['Kitchen','مطبخ'],['Bedroom','غرفة نوم'],['Bathroom','حمّام'],['Living room','غرفة المعيشة'],['Door','باب'],['Window','نافذة']]},
{id:'cafe',name:'Cafe',ar:'الكافيه',x:-26,z:0,color:0xe4a16e,intro:'Practise friendly words for ordering a drink.',task:'Say the English word for قهوة (coffee).',words:[['Coffee','قهوة'],['Tea','شاي'],['Cup','كوب'],['Sugar','سكر'],['Menu','قائمة الطعام'],['Please','من فضلك']]},
{id:'library',name:'Library',ar:'المكتبة',x:0,z:25,color:0x9baddb,intro:'Discover words used in a library.',task:'Say the English word for مكتبة (library).',words:[['Library','مكتبة'],['Book','كتاب'],['Story','قصة'],['Read','يقرأ'],['Quiet','هادئ'],['Shelf','رف']]}
,
{id:'airport',name:'Airport',ar:'المطار',x:82,z:-12,color:0xc8d8e8,intro:'Welcome to the second region! Learn words used at the airport.',task:'Say the English word for جواز سفر (passport).',words:[['Airport','مطار'],['Passport','جواز سفر'],['Ticket','تذكرة'],['Plane','طائرة'],['Gate','بوابة'],['Luggage','أمتعة']]},
{id:'hotel',name:'Hotel',ar:'الفندق',x:102,z:-12,color:0xe0c49b,intro:'Explore the hotel and learn travel vocabulary.',task:'Say the English word for غرفة (room).',words:[['Hotel','فندق'],['Room','غرفة'],['Key','مفتاح'],['Reception','استقبال'],['Guest','ضيف'],['Elevator','مصعد']]},
{id:'park',name:'Park',ar:'الحديقة',x:82,z:13,color:0x8fbd83,intro:'Enjoy the park and learn outdoor words.',task:'Say the English word for شجرة (tree).',words:[['Park','حديقة'],['Tree','شجرة'],['Flower','زهرة'],['Bench','مقعد'],['Grass','عشب'],['Path','ممر']]},
{id:'station',name:'Train Station',ar:'محطة القطار',x:102,z:13,color:0xb4b8c9,intro:'Learn useful words for travelling by train.',task:'Say the English word for قطار (train).',words:[['Station','محطة'],['Train','قطار'],['Platform','رصيف'],['Passenger','راكب'],['Schedule','جدول'],['Departure','مغادرة']]}
];
const buildingMeshes=[],roomObjects=[],roomGroups=new Map();let currentPlace=null,nearObject=null,interiorSnapshot=null;const outsideBackground=scene.background.clone();
function setInteriorMode(place){
 document.body.classList.toggle('inside-building',!!place);
 if(place){
  if(interiorSnapshot)return;
  interiorSnapshot=scene.children.map(o=>[o,o.visible]);
  const keep=new Set([player,roomGroups.get(place.id)]);
  for(const obj of roomObjects){if(obj.place.id===place.id){keep.add(obj.mesh);keep.add(obj.tag)}}
  for(const o of scene.children)o.visible=o.isLight||keep.has(o);
  scene.background=new THREE.Color(0xc9b99c);
  scene.fog=new THREE.Fog(0xc9b99c,18,38);
 }else{
  if(!interiorSnapshot)return;
  for(const [o,visible] of interiorSnapshot)o.visible=visible;
  interiorSnapshot=null;
  scene.background=outsideBackground.clone();
  scene.fog=new THREE.Fog(0x9cc9e8,38,90);
 }
}
function makeRoom(p){
 const g=new THREE.Group();g.position.set(p.x,0,p.z);const wall=mat(0xe8e4d8),floor=mat(0xc9b99c),trim=mat(0x8b6849);
 const fl=new THREE.Mesh(new THREE.BoxGeometry(7.6,.18,7),floor);fl.position.set(0,.02,0);g.add(fl);
 const back=new THREE.Mesh(new THREE.BoxGeometry(7.6,3.5,.22),wall);back.position.set(0,1.8,-3.4);g.add(back);
 for(const x of [-3.7,3.7]){const m=new THREE.Mesh(new THREE.BoxGeometry(.22,3.5,7),wall);m.position.set(x,1.8,0);g.add(m)}
 for(const x of [-2.65,2.65]){const m=new THREE.Mesh(new THREE.BoxGeometry(2.3,3.5,.22),wall);m.position.set(x,1.8,3.4);g.add(m)}
 const lintel=new THREE.Mesh(new THREE.BoxGeometry(2.3,.65,.22),wall);lintel.position.set(0,3.25,3.4);g.add(lintel);
 // Keep the doorway open so the player and follow camera can pass through.
 const roof=new THREE.Mesh(new THREE.BoxGeometry(8.15,.3,7.55),mat(0x394b68));roof.position.set(0,3.65,0);g.add(roof);
 const roofRim=new THREE.Mesh(new THREE.BoxGeometry(8.35,.16,7.75),mat(p.color));roofRim.position.set(0,3.48,0);g.add(roofRim);
 for(const wx of [-2.25,2.25]){const pane=new THREE.Mesh(new THREE.BoxGeometry(1.25,1.05,.09),mat(0x82c9e8));pane.position.set(wx,2.05,3.53);g.add(pane);const frame=new THREE.Mesh(new THREE.BoxGeometry(1.42,1.2,.12),trim);frame.position.set(wx,2.05,3.58);g.add(frame);}
 for(const cx of [-1.35,1.35]){const column=new THREE.Mesh(new THREE.BoxGeometry(.18,2.7,.18),trim);column.position.set(cx,1.35,4.0);g.add(column);}
 const step=new THREE.Mesh(new THREE.BoxGeometry(3.2,.22,1.0),mat(0xaaa9a3));step.position.set(0,.12,4.0);g.add(step);
 const sign=new THREE.Mesh(new THREE.PlaneGeometry(4.4,.8),signTexture(p.name.toUpperCase()));sign.position.set(0,2.8,3.54);g.add(sign);
 if(p.id==='home'){
  const roomLabel=(label,x,z,color)=>{const plate=new THREE.Mesh(new THREE.BoxGeometry(2.05,.48,.07),mat(color));plate.position.set(x,2.75,z);g.add(plate);const text=new THREE.Mesh(new THREE.PlaneGeometry(1.85,.34),signTexture(label));text.position.set(x,2.76,z+.045);g.add(text)};
  const divider=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(0xd8d0c2));m.position.set(x,y,z);g.add(m)};
  divider(2.2,2.35,.14,-1.25,1.18,.05);divider(2.2,2.35,.14,1.25,1.18,.05);
  const zones=[[-2.35,-1.85,0xb98b72],[2.25,-1.85,0x8ca9bd],[-2.35,2.05,0xb9aa83],[2.25,2.05,0x9bb7a2]];
  for(const [x,z,c] of zones){const rug=new THREE.Mesh(new THREE.BoxGeometry(2.0,.035,1.55),mat(c));rug.position.set(x,.13,z);g.add(rug)}
  roomLabel('LIVING ROOM',-2.0,-3.22,0x76513e);roomLabel('BEDROOM',2.0,-3.22,0x526f91);roomLabel('KITCHEN',-2.0,3.16,0x8a6541);roomLabel('BATHROOM',2.0,3.16,0x4c8791);
 }
 scene.add(g);roomGroups.set(p.id,g);buildingMeshes.push({place:p,mesh:g,roof});
 const item=(en,ar,x,z,type='box')=>{
 const g=new THREE.Group(),wood=mat(0x98643d),darkWood=mat(0x68432f),fabric=mat(0x547c9e),metal=mat(0x65717c),white=mat(0xe8e5dc),green=mat(0x438d59),gold=mat(0xe0b65c);
 const part=(geo,material,px,py,pz)=>{const m=new THREE.Mesh(geo,material);m.position.set(px,py,pz);g.add(m);return m};
 if(en==='Chair'){
  part(new THREE.BoxGeometry(.85,.14,.78),wood,0,.62,0);part(new THREE.BoxGeometry(.85,.85,.13),fabric,0,1.08,-.31);
  for(const sx of [-.32,.32])for(const sz of [-.28,.28])part(new THREE.BoxGeometry(.09,.62,.09),darkWood,sx,.31,sz);
 }else if(en==='Desk'||en==='Table'){
  part(new THREE.BoxGeometry(1.55,.16,1.05),wood,0,.9,0);for(const sx of [-.62,.62])for(const sz of [-.38,.38])part(new THREE.BoxGeometry(.12,.86,.12),darkWood,sx,.43,sz);
 }else if(en==='Bed'){
  part(new THREE.BoxGeometry(1.45,.25,2.05),darkWood,0,.48,0);part(new THREE.BoxGeometry(1.38,.22,1.9),white,0,.7,0);part(new THREE.BoxGeometry(1.25,.2,.48),fabric,0,.84,-.66);part(new THREE.BoxGeometry(1.5,.22,.14),wood,0,.3,-.98);
 }else if(en==='Sofa'){
  part(new THREE.BoxGeometry(1.8,.42,.78),fabric,0,.58,0);part(new THREE.BoxGeometry(1.8,.8,.2),fabric,0,.98,-.29);for(const sx of [-.82,.82])part(new THREE.BoxGeometry(.18,.62,.8),fabric,sx,.72,0);
 }else if(en==='Shelf'||en==='Bookcase'){
  part(new THREE.BoxGeometry(1.4,1.9,.22),darkWood,0,1,0);for(const yy of [.4,.9,1.4,1.85])part(new THREE.BoxGeometry(1.35,.08,.65),wood,0,yy,.2);
  const colors=[0x9a4545,0x345d86,0xc69a42,0x56856b];for(let row=0;row<3;row++)for(let k=0;k<4;k++)part(new THREE.BoxGeometry(.2,.34,.16),mat(colors[k]),-.48+k*.31,.62+row*.48,.18);
 }else if(en==='Lamp'){
  part(new THREE.CylinderGeometry(.25,.3,.1,16),metal,0,.08,0);part(new THREE.CylinderGeometry(.045,.055,.8,12),metal,0,.5,0);part(new THREE.ConeGeometry(.3,.38,16),mat(0xf0d27b),0,1.05,0);
 }else if(en==='Tree'){
  part(new THREE.CylinderGeometry(.12,.2,1.1,8),wood,0,.55,0);part(new THREE.SphereGeometry(.62,12,10),green,0,1.45,0);
 }else if(en==='Bench'){
  part(new THREE.BoxGeometry(1.5,.14,.48),wood,0,.62,0);part(new THREE.BoxGeometry(1.5,.48,.12),wood,0,.94,-.2);for(const sx of [-.58,.58])part(new THREE.BoxGeometry(.1,.6,.1),metal,sx,.3,0);
 }else if(en==='Clock'){
  part(new THREE.CylinderGeometry(.48,.48,.1,24),white,0,1,0);part(new THREE.BoxGeometry(.04,.32,.035),darkWood,0,1.1,.07);part(new THREE.BoxGeometry(.25,.04,.035),darkWood,.1,.98,.07);
 }else if(en==='Book'||en==='Menu'||en==='Ticket'){
  part(new THREE.BoxGeometry(.72,.12,.92),mat(en==='Ticket'?0xe8d28b:0x315b8c),0,.5,0);part(new THREE.BoxGeometry(.04,.125,.92),mat(0xd8c7a4),-.32,.5,0);
 }else if(en==='Flower'){
  part(new THREE.CylinderGeometry(.035,.05,.48,8),green,0,.24,0);for(let k=0;k<5;k++){const a=k*Math.PI*2/5;part(new THREE.SphereGeometry(.13,8,7),mat(0xe78ca9),Math.cos(a)*.14,.55,Math.sin(a)*.14)}part(new THREE.SphereGeometry(.1,8,7),mat(0xf0c84a),0,.55,0);
 }else if(en==='Suitcase'){
  part(new THREE.BoxGeometry(.68,.9,.32),mat(0x9a5741),0,.55,0);part(new THREE.BoxGeometry(.3,.08,.08),metal,0,1.06,0);for(const sx of [-.23,.23])part(new THREE.CylinderGeometry(.045,.045,.07,10),darkWood,sx,.08,.1);
 }else if(en==='Wardrobe'){
  part(new THREE.BoxGeometry(1.05,2.15,.62),darkWood,0,1.08,0);part(new THREE.BoxGeometry(.035,1.95,.04),gold,0,1.08,.33);for(const sx of [-.18,.18])part(new THREE.SphereGeometry(.045,8,8),gold,sx,1.08,.38);
 }else if(en==='Fridge'){
  part(new THREE.BoxGeometry(.9,1.9,.72),white,0,.98,0);part(new THREE.BoxGeometry(.82,.025,.04),metal,0,1.15,.38);part(new THREE.BoxGeometry(.05,.42,.05),metal,.31,.83,.4);
 }else if(en==='TV'){
  part(new THREE.BoxGeometry(1.35,.82,.12),mat(0x151c28),0,1.45,0);part(new THREE.BoxGeometry(1.2,.66,.025),mat(0x24506c),0,1.46,.075);part(new THREE.BoxGeometry(.12,.28,.12),metal,0,.98,0);
 }else if(en==='Rug'){
  part(new THREE.BoxGeometry(1.8,.035,1.35),mat(0x9c5360),0,.06,0);
 }else if(en==='Pillow'){
  part(new THREE.BoxGeometry(.5,.16,.36),white,0,.57,0);
 }else if(en==='Mirror'){
  part(new THREE.BoxGeometry(.82,1.25,.08),trim,0,1.35,0);part(new THREE.BoxGeometry(.68,1.1,.035),mat(0x91c4d5),0,1.35,.06);
 }else if(en==='Sink'){
  part(new THREE.BoxGeometry(.9,.72,.55),white,0,.42,0);part(new THREE.BoxGeometry(.75,.12,.48),mat(0xb9dce5),0,.82,0);part(new THREE.CylinderGeometry(.035,.035,.35,10),metal,0,1.02,-.12);
 }else if(en==='Toilet'){
  part(new THREE.BoxGeometry(.55,.55,.42),white,0,.32,0);part(new THREE.BoxGeometry(.52,.12,.52),white,0,.62,.04);part(new THREE.BoxGeometry(.48,.62,.18),white,0,.94,-.18);
 }else if(en==='Shower'){
  part(new THREE.BoxGeometry(.9,.08,.9),mat(0x9bcbd7),0,.08,0);part(new THREE.CylinderGeometry(.035,.035,2.1,10),metal,-.38,1.05,-.38);part(new THREE.BoxGeometry(.8,.08,.8),mat(0xb7d8df),0,2.1,0);
 }else if(en==='Stove'){
  part(new THREE.BoxGeometry(.9,.85,.68),white,0,.48,0);for(const sx of [-.22,.22])for(const sz of [-.18,.18])part(new THREE.CylinderGeometry(.12,.12,.035,16),metal,sx,.93,sz);
 }else if(en==='Plant'){
  part(new THREE.CylinderGeometry(.2,.24,.38,12),mat(0xb66f43),0,.19,0);part(new THREE.SphereGeometry(.4,10,8),green,0,.72,0);
 }else if(type==='round')part(new THREE.CylinderGeometry(.35,.4,.7,16),mat(0x4c91b8),0,.45,0);
 else if(type==='ball')part(new THREE.SphereGeometry(.4,16,12),mat(0xe5a83b),0,.4,0);
 else part(new THREE.BoxGeometry(.85,.75,.75),wood,0,.45,0);
 g.position.set(p.x+x,0,p.z+z);scene.add(g);
 const tag=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.42),signTexture(en));tag.position.set(p.x+x,1.85,p.z+z);scene.add(tag);roomObjects.push({place:p,en,ar,mesh:g,tag})
};
 const items={school:[['Desk','مكتب',-2,-1],['Book','كتاب',0,-1],['Board','سبورة',0,-2.8],['Chair','كرسي',2,-1]],hospital:[['Bed','سرير',-1,-1],['Medicine','دواء',2,-2,'round'],['Chair','كرسي',2,1],['Desk','مكتب',-2,-2]],restaurant:[['Table','طاولة',-1,-1],['Chair','كرسي',2,-1],['Menu','قائمة الطعام',0,-2],['Cup','كوب',-2,1,'round']],market:[['Milk','لبن',-2,-1,'round'],['Bread','خبز',0,-1],['Apple','تفاحة',2,-1,'ball'],['Basket','سلة',0,1]],home:[['Sofa','أريكة',-2,-1],['TV','تلفاز',-2,-2.65],['Rug','سجادة',-1,-.7],['Bed','سرير',2,-2],['Pillow','وسادة',2,-2.5],['Wardrobe','خزانة ملابس',3,-.25],['Lamp','مصباح',-2,1,'round'],['Table','طاولة',-.2,1],['Fridge','ثلاجة',2.8,1.9],['Stove','موقد',1.5,2.2],['Sink','حوض',-.2,2.5],['Mirror','مرآة',-2.8,2.4],['Toilet','مرحاض',2.8,-1.7],['Shower','دُش',1.4,-.2],['Plant','نبات',-.1,-2.7]],cafe:[['Coffee','قهوة',-2,-1,'round'],['Cup','كوب',0,-1,'round'],['Table','طاولة',2,-1],['Chair','كرسي',1,1]],library:[['Book','كتاب',-2,-1],['Shelf','رف',2,-2],['Desk','مكتب',-1,1],['Chair','كرسي',2,1]],airport:[['Ticket','تذكرة',-2,-1],['Suitcase','حقيبة',0,-1],['Plane','طائرة',2,-1],['Gate','بوابة',0,1]],hotel:[['Bed','سرير',-2,-1],['Key','مفتاح',0,-1],['Bell','جرس',2,-1],['Desk','مكتب',0,1]],park:[['Tree','شجرة',-2,-1],['Bench','مقعد',0,-1],['Flower','زهرة',2,-1,'ball'],['Path','ممر',0,1]],station:[['Train','قطار',-2,-1],['Clock','ساعة',0,-1],['Ticket','تذكرة',2,-1],['Bench','مقعد',0,1]]}[p.id]||[];
 for(const v of items)item(...v);
}
for(const p of places)makeRoom(p);
function regionSign(label,x,z){const m=new THREE.Mesh(new THREE.PlaneGeometry(14,2.2),signTexture(label));m.position.set(x,5,z);scene.add(m)}
regionSign('REGION 1 · GREEN TOWN',0,-38);regionSign('REGION 2 · TRAVEL CITY',92,-38);
function makePortal(){
 const arch=new THREE.Group();arch.position.set(56,0,0);
 const stone=mat(0x243d65),gold=mat(0xe8bd63),glow=new THREE.MeshStandardMaterial({color:0x36c9ff,emissive:0x087ca8,emissiveIntensity:1.6,transparent:true,opacity:.72});
 for(const x of [-4,4]){const pillar=new THREE.Mesh(new THREE.BoxGeometry(.8,6,.9),stone);pillar.position.set(x,3,0);arch.add(pillar);const cap=new THREE.Mesh(new THREE.BoxGeometry(1.15,.35,1.2),gold);cap.position.set(x,6.1,0);arch.add(cap)}
 const lintel=new THREE.Mesh(new THREE.BoxGeometry(8.8,.8,1),stone);lintel.position.y=6.3;arch.add(lintel);
 const portal=new THREE.Mesh(new THREE.PlaneGeometry(6.7,5.4),glow);portal.position.set(0,3,0);arch.add(portal);
 const label=new THREE.Mesh(new THREE.PlaneGeometry(6.8,.8),signTexture('STAGE 2 · TRAVEL CITY'));label.position.set(0,7,0);arch.add(label);
 scene.add(arch);return portal
}
const stagePortal=makePortal();

function showCelebration(p){if(pendingNext===p.id&& !$('celebration').classList.contains('hidden'))return;pendingNext=p.id;localStorage.setItem('lw-pending-next',pendingNext);$('celebrationTitle').textContent=p.name+' completed!';$('celebrationText').textContent='Amazing work! You learned 4 words and unlocked your next destination.';$('celebrationReward').textContent='🏆 +30 XP · 🪙 +12 coins';$('celebration').classList.remove('hidden');say('Congratulations! '+p.name+' completed.');updateStageUI()}
$('nextStage').onclick=()=>{$('celebration').classList.add('hidden');pendingNext='';localStorage.removeItem('lw-pending-next');updateStageUI();$('missionText').textContent='Next destination unlocked! Keep exploring.'};
function regionStage(){return getStage()<7?0:getStage()<places.length?1:2}
function updateStageUI(){activeStage=getStage();stagePortal.material.opacity=regionStage()===0?.22:.9;stagePortal.material.emissiveIntensity=regionStage()===0?.25:2.2;const region=regionStage();$('stageTitle').textContent=region===0?'STAGE 1 / 2 · GREEN TOWN':region===1?'STAGE 2 / 2 · TRAVEL CITY':'ALL REGIONS COMPLETE!';$('stageProgress').textContent=region===0?'Region 1: explore the original town and complete all 7 locations. '+Math.min(activeStage,7)+'/7 locations complete.':region===1?'Region 2 unlocked! Explore the new area across the bridge. '+(activeStage-7)+'/4 locations complete.':'You completed both regions!';$('missionText').textContent=region===0?'Explore this town, learn 4 words in each location, then unlock the bridge.':region===1?'Cross the bridge to the new travel city and explore its locations.':'Amazing! Both regions completed.';}
for(let i=0;i<55;i++){let x=(Math.random()-.5)*100,z=(Math.random()-.5)*100;if(Math.abs(x)<9||Math.abs(z)<8)continue;let near=places.some(p=>Math.hypot(x-p.x,z-p.z)<7);if(near)continue;const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.15,.2,1,7),mat(0x79533a));trunk.position.set(x,.5,z);scene.add(trunk);const crown=new THREE.Mesh(new THREE.SphereGeometry(.85,9,8),mat(0x438d59));crown.position.set(x,1.5,z);scene.add(crown)}
updateStageUI();if(pendingNext){const resumePlace=places.find(p=>p.id===pendingNext);if(resumePlace)showCelebration(resumePlace)}
function person(x,z,color,isPlayer=false){
 const g=new THREE.Group();
 const skin=mat(0xd99a72),shirt=mat(color),pants=mat(isPlayer?0x182b48:0x26364a),shoes=mat(0x101827),hair=mat(0x211b1b),white=mat(0xffffff),iris=mat(0x243b5a);
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.39,.72,5,10),shirt);torso.position.y=1.15;g.add(torso);
 const neck=new THREE.Mesh(new THREE.CylinderGeometry(.12,.14,.2,10),skin);neck.position.y=1.67;g.add(neck);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.32,16,12),skin);head.position.y=1.98;g.add(head);
 const cap=new THREE.Mesh(new THREE.SphereGeometry(.325,16,10,0,Math.PI*2,0,Math.PI*.58),hair);cap.position.set(0,2.08,-.015);g.add(cap);
 const fringe=new THREE.Mesh(new THREE.BoxGeometry(.4,.12,.16),hair);fringe.position.set(0,2.12,.255);g.add(fringe);
 for(const ex of [-.115,.115]){const eye=new THREE.Mesh(new THREE.SphereGeometry(.045,8,8),white);eye.position.set(ex,2.0,.285);g.add(eye);const pupil=new THREE.Mesh(new THREE.SphereGeometry(.022,8,8),iris);pupil.position.set(ex,2,.322);g.add(pupil)}
 const armL=new THREE.Group(),armR=new THREE.Group();
 for(const [arm,side] of [[armL,-1],[armR,1]]){const upper=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.48,4,8),shirt);upper.position.y=-.28;arm.add(upper);const hand=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),skin);hand.position.y=-.61;arm.add(hand);arm.position.set(side*.48,1.42,0);g.add(arm)}
 const legL=new THREE.Group(),legR=new THREE.Group();
 for(const [leg,side] of [[legL,-1],[legR,1]]){const thigh=new THREE.Mesh(new THREE.CapsuleGeometry(.15,.48,4,8),pants);thigh.position.y=-.31;leg.add(thigh);const shoe=new THREE.Mesh(new THREE.BoxGeometry(.28,.16,.43),shoes);shoe.position.set(0,-.62,.09);leg.add(shoe);leg.position.set(side*.19,.78,0);g.add(leg)}
 if(isPlayer){const pack=new THREE.Mesh(new THREE.BoxGeometry(.48,.58,.22),mat(0xf0a52b));pack.position.set(0,1.22,-.38);g.add(pack);const stripe=new THREE.Mesh(new THREE.BoxGeometry(.5,.09,.03),mat(0xffdf83));stripe.position.set(0,1.34,-.5);g.add(stripe)}
 g.userData={armL,armR,legL,legR};g.position.set(x,0,z);scene.add(g);return g
}
const player=person(0,5,0x087cff,true),alex=person(3,1,0x20a68c),mia=person(-25,-4,0xc45d88),teacher=person(13,-8,0x8b6bc2);player.scale.setScalar(1.35);
let input={x:0,y:0},running=false,vy=0,nearPlace=null;
// Drag the screen to orbit the camera through a full 360 degrees.
let cameraYaw=0,cameraPitch=.82,draggingCamera=false,lastPointerX=0,lastPointerY=0;
renderer.domElement.addEventListener('pointerdown',e=>{draggingCamera=true;lastPointerX=e.clientX;lastPointerY=e.clientY;renderer.domElement.setPointerCapture?.(e.pointerId)});
renderer.domElement.addEventListener('pointermove',e=>{if(!draggingCamera)return;const dx=e.clientX-lastPointerX,dy=e.clientY-lastPointerY;lastPointerX=e.clientX;lastPointerY=e.clientY;cameraYaw-=dx*.006;cameraPitch=THREE.MathUtils.clamp(cameraPitch+dy*.004,-.05,1.15)});
renderer.domElement.addEventListener('pointerup',()=>draggingCamera=false);renderer.domElement.addEventListener('pointercancel',()=>draggingCamera=false);
const viewAngles={front:0,back:Math.PI,right:Math.PI/2,left:-Math.PI/2};document.querySelectorAll('[data-view]').forEach(btn=>btn.addEventListener('click',()=>{cameraYaw=viewAngles[btn.dataset.view];cameraPitch=.48}));
const joy=$('joy'),stick=$('stick');
function moveJoy(e){const r=joy.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,l=Math.hypot(dx,dy)||1,m=Math.min(34,l);input.x=dx/l*m/34;input.y=dy/l*m/34;stick.style.transform='translate('+input.x*34+'px,'+input.y*34+'px)'}
joy.onpointerdown=e=>{joy.setPointerCapture(e.pointerId);moveJoy(e)};joy.onpointermove=e=>{if(e.buttons)moveJoy(e)};joy.onpointerup=joy.onpointercancel=()=>{input={x:0,y:0};stick.style.transform='translate(0,0)'};
$('run').onpointerdown=()=>running=true;$('run').onpointerup=$('run').onpointerleave=()=>running=false;$('jump').onclick=()=>{if(player.position.y<.05)vy=6};
function say(t){if(!('speechSynthesis'in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';speechSynthesis.speak(u)}
const quests=JSON.parse(localStorage.getItem('lw-quests')||'{}');
const questDetails=[
{id:'greet-alex',name:'A Friendly Greeting',npc:'Alex',task:'Greet Alex politely in English.',reward:'15 XP + 7 coins'},
{id:'order-mia',name:'A Coffee, Please',npc:'Mia',task:'Order a coffee politely in English.',reward:'15 XP + 7 coins'},
{id:'vocab-teacher',name:'Word Explorer',npc:'Teacher',task:'Choose the English word for مغامرة.',reward:'20 XP + 10 coins'}
];
function renderQuestLog(){
 const list=$('questList');if(!list)return;list.innerHTML='';
 questDetails.forEach((q,index)=>{const done=!!quests[q.id];const card=document.createElement('article');card.className='questCard'+(done?' questDone':'');const top=document.createElement('div');top.className='questCardTop';const name=document.createElement('b');name.textContent=(done?'✓ ':'☆ ')+(index+1)+'. '+q.name;const status=document.createElement('span');status.textContent=done?'COMPLETED':'ACTIVE';top.append(name,status);const task=document.createElement('p');task.textContent=q.task;const meta=document.createElement('small');meta.textContent='Character: '+q.npc+' · Reward: '+q.reward;card.append(top,task,meta);list.append(card)});
 const count=questDetails.filter(q=>quests[q.id]).length;$('questTotal').textContent=count+' / '+questDetails.length+' character missions completed';
}
$('questLogOpen').onclick=()=>{renderQuestLog();$('questLog').classList.remove('hidden')};
$('questLogClose').onclick=()=>$('questLog').classList.add('hidden');

const dailyKey='lw-daily-missions';
const dailyGoals=[
 {id:'lesson',name:'Complete one building lesson',detail:'Finish a lesson inside any building.',reward:15},
 {id:'chat',name:'Talk to one character',detail:'Complete a conversation with an NPC.',reward:15},
 {id:'quiz',name:'Pass one vocabulary quiz',detail:'Answer a vocabulary question correctly.',reward:15}
];
function localDay(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function getDaily(){let d;try{d=JSON.parse(localStorage.getItem(dailyKey)||'null')}catch(e){d=null}if(!d||d.date!==localDay())d={date:localDay(),lesson:0,chat:0,quiz:0,claimed:{}};return d}
function renderDaily(){const list=$('dailyList');if(!list)return;const d=getDaily();list.innerHTML='';for(const g of dailyGoals){const done=!!d[g.id];const card=document.createElement('article');card.className='questCard'+(done?' questDone':'');const top=document.createElement('div');top.className='questCardTop';const name=document.createElement('b');name.textContent=(done?'✓ ':'☆ ')+g.name;const status=document.createElement('span');status.textContent=done?'COMPLETED':'IN PROGRESS';top.append(name,status);const detail=document.createElement('p');detail.textContent=g.detail;const reward=document.createElement('small');reward.textContent='Reward: +'+g.reward+' XP and +5 coins';card.append(top,detail,reward);list.append(card)}const count=dailyGoals.filter(g=>d[g.id]).length;$('dailyTotal').textContent=count+' / 3 missions completed today';localStorage.setItem(dailyKey,JSON.stringify(d))}
function trackDaily(id){const d=getDaily();if(!d[id]){d[id]=1;if(!d.claimed[id]){const g=dailyGoals.find(x=>x.id===id);if(g){xp+=g.reward;localStorage.setItem('lw-xp',xp);addCoins(5);d.claimed[id]=true;refreshXP()}}}localStorage.setItem(dailyKey,JSON.stringify(d));renderDaily()}
$('dailyOpen').onclick=()=>{renderDaily();$('dailyPanel').classList.remove('hidden')};
$('dailyClose').onclick=()=>$('dailyPanel').classList.add('hidden');


function openDialogue(who,en,ar,quest=null){
 const flows={
  'greet-alex':[
   {en:'Hello! How are you?',ar:'مرحبًا! كيف حالك؟',options:['I am fine, thank you.','I am a book.','At the airport.'],answer:'I am fine, thank you.'},
   {en:'What is your name?',ar:'ما اسمك؟',options:['My name is Alex.','I would like coffee.','It is raining.'],answer:'My name is Alex.'},
   {en:'Nice to meet you!',ar:'سعيد بمقابلتك!',options:['Nice to meet you too!','I need a ticket.','Good morning yesterday.'],answer:'Nice to meet you too!'}
  ],
  'order-mia':[
   {en:'What would you like?',ar:'ماذا تحب أن تطلب؟',options:['A coffee, please.','I am a student.','Where is the school?'],answer:'A coffee, please.'},
   {en:'Would you like sugar?',ar:'هل تريد سكرًا؟',options:['Yes, please.','My name is Mia.','I go by train.'],answer:'Yes, please.'},
   {en:'Anything else?',ar:'هل تريد شيئًا آخر؟',options:['No, thank you.','I am eleven books.','Good night, airport.'],answer:'No, thank you.'}
  ],
  'vocab-teacher':[
   {en:'Which word means مغامرة?',ar:'أي كلمة معناها مغامرة؟',options:['Adventure','Window','Classroom'],answer:'Adventure'},
   {en:'Choose the correct sentence.',ar:'اختر الجملة الصحيحة.',options:['I love adventure.','I adventure love.','Love I adventures.'],answer:'I love adventure.'},
   {en:'What does “brave” mean?',ar:'ما معنى كلمة brave؟',options:['شجاع','جائع','هادئ'],answer:'شجاع'}
  ]
 };
 const steps=quest&&flows[quest.id]?flows[quest.id]:[{en,ar,options:[quest?quest.answer:'Continue'],answer:quest?quest.answer:'Continue'}];
 let step=0,selected=false,correct=false;
 $('speaker').textContent=who;$('dialogue').classList.remove('hidden');
 function renderStep(){
  const item=steps[step];selected=false;correct=false;
  $('english').textContent=item.en;$('arabic').textContent=item.ar;
  $('feedback').textContent='Conversation '+(step+1)+' / '+steps.length;
  $('dialogueChoices').innerHTML='';$('dialogueNext').disabled=true;
  $('dialogueNext').textContent='CHECK ➜';
  const mic=$('speakAnswer');
  mic.textContent='🎤 Speak your answer';
  mic.disabled=false;
  mic.onclick=()=>{
   const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
   if(!SpeechRecognition){$('feedback').textContent='Voice recognition is not supported in this browser. Try Chrome.';return}
   const recognition=new SpeechRecognition();
   recognition.lang=/[\u0600-\u06FF]/.test(item.answer)?'ar-EG':'en-US';
   recognition.interimResults=false;recognition.maxAlternatives=1;
   mic.disabled=true;mic.textContent='🎙️ Listening…';
   $('feedback').textContent='Speak now…';
   recognition.onresult=event=>{
    const spoken=event.results[0][0].transcript;
    const clean=value=>value.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N} ]/gu,'').replace(/\s+/g,' ').trim();
    const matched=clean(spoken)===clean(item.answer);
    $('feedback').textContent='You said: “'+spoken+'” — '+(matched?'Excellent! Correct pronunciation practice.':'Not quite. Listen and try again.');
    if(matched){selected=true;correct=true;$('dialogueNext').disabled=false;$('dialogueNext').textContent='NEXT ➜'}
    mic.disabled=false;mic.textContent='🎤 Try speaking again';
   };
   recognition.onerror=event=>{$('feedback').textContent=event.error==='not-allowed'?'Microphone permission was blocked. Allow microphone access in browser settings.':'Could not hear clearly. Please try again.';mic.disabled=false;mic.textContent='🎤 Try speaking again'};
   recognition.onend=()=>{if(mic.textContent==='🎙️ Listening…'){mic.disabled=false;mic.textContent='🎤 Try speaking again'}};
   recognition.start();
  };
  for(const option of item.options){
   const btn=document.createElement('button');btn.className='quizChoice';btn.textContent=option;
   btn.onclick=()=>{if(selected)return;selected=true;correct=option===item.answer;
    for(const q of $('dialogueChoices').children){q.disabled=true;if(q.textContent===item.answer)q.classList.add('correctChoice');else if(q===btn&&!correct)q.classList.add('wrongChoice')}
    $('feedback').textContent=correct?'Correct! إجابة صحيحة.':'Try again next time. الإجابة الصحيحة: '+item.answer;
    $('dialogueNext').disabled=false;
   };$('dialogueChoices').append(btn);
  }
 }
 $('listen').onclick=()=>say(steps[step].en);
 $('dialogueNext').onclick=()=>{
  if(!selected)return;
  if(!correct){$('dialogueNext').textContent='TRY AGAIN';$('dialogueNext').onclick=()=>renderStep();return}
  if(step<steps.length-1){step++;renderStep();$('listen').onclick=()=>say(steps[step].en);return}
  trackDaily('chat');
  if(quest&&!quests[quest.id]){
   quests[quest.id]=true;localStorage.setItem('lw-quests',JSON.stringify(quests));renderQuestLog();
   xp+=quest.reward;addCoins(Math.max(5,Math.round(quest.reward/2)));localStorage.setItem('lw-xp',xp);refreshXP();
   $('missionText').textContent=quest.success;say(quest.success);
   $('feedback').textContent='Conversation complete! +'+quest.reward+' XP';
  }else $('feedback').textContent='Conversation complete! Great practice.';
  $('dialogueNext').textContent='CLOSE';$('dialogueNext').onclick=()=>$('dialogue').classList.add('hidden');
 };
 renderStep();
}
$('close').onclick=()=>$('dialogue').classList.add('hidden');
function openPlace(p){$('dialogue').classList.add('hidden');$('placeTitle').textContent=p.name+' · '+p.ar;$('placeIntro').textContent=p.intro;$('placeTask').textContent=p.task;$('placeFeedback').textContent=completed[p.id]?'Lesson completed before — practise again!':'';$('wordGrid').innerHTML='';for(const [en,ar] of p.words){const card=document.createElement('div');card.className='wordCard';const b=document.createElement('b');b.textContent=en;const s=document.createElement('span');s.textContent=ar;const btn=document.createElement('button');btn.textContent='🔊 Hear it';btn.onclick=()=>say(en);card.append(b,s,btn);$('wordGrid').append(card)}$('speakPlace').onclick=()=>say(p.words.map(w=>w[0]).join('. '));$('completePlace').onclick=()=>{if(!completed[p.id]){completed[p.id]=true;trackDaily('lesson');xp+=20;addCoins(8);localStorage.setItem('lw-xp',xp);localStorage.setItem('lw-places',JSON.stringify(completed));refreshXP();$('placeFeedback').textContent='Great work! +20 XP and +8 coins earned.';$('missionText').textContent='Lesson completed: '+p.name+'! Explore another building.'}else $('placeFeedback').textContent='You already earned XP for this lesson. Practise the words again!'};$('placePanel').classList.remove('hidden')}
$('placeClose').onclick=()=>$('placePanel').classList.add('hidden');
let activeQuiz=null,quizAnswered=false,quizCorrect=false;
function openQuiz(obj){
 const p=obj.place;
 const pool=p.words.map(w=>w[0]).filter(w=>w.toLowerCase()!==obj.en.toLowerCase());
 const choices=[obj.en,...pool.sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
 activeQuiz={place:p,word:obj.en,correct:obj.ar};quizAnswered=false;quizCorrect=false;
 $('quizTitle').textContent=p.name+' · English Quiz';
 $('quizQuestion').textContent='Which English word means: '+obj.ar+'?';
 $('quizProgress').textContent='Choose A, B, C or D';
 $('quizChoices').innerHTML='';
 choices.forEach((choice,index)=>{
  const btn=document.createElement('button');btn.className='quizChoice';btn.innerHTML='<span class="choiceLetter">'+String.fromCharCode(65+index)+'.</span> '+choice;
  btn.onclick=()=>{
   if(quizAnswered)return;quizAnswered=true;quizCorrect=choice.toLowerCase()===obj.en.toLowerCase();
   for(const q of $('quizChoices').children){q.disabled=true;if(q.dataset.answer==='correct')q.classList.add('correctChoice');else if(q===btn&&!quizCorrect)q.classList.add('wrongChoice')}
   const status=quizCorrect?'Correct answer! أحسنت.':'Your answer is not correct. الإجابة الصحيحة هي:';
   const analysis=status+'\n\n'+obj.en+' = '+obj.ar+'\n\nExample: “I learned a new word: '+obj.en+'.”\nالترجمة: تعلمت كلمة جديدة: '+obj.ar+'.\n\nRemember the word and its meaning.';
   $('quizFeedback').textContent=analysis;$('quizNext').disabled=false;$('quizNext').textContent='NEXT ➜';
  };
  btn.dataset.answer=choice.toLowerCase()===obj.en.toLowerCase()?'correct':'option';$('quizChoices').append(btn);
 });
 $('quizFeedback').textContent='';$('quizNext').disabled=true;$('quizNext').textContent='NEXT ➜';$('quizPanel').classList.remove('hidden');
}
$('quizNext').onclick=()=>{if(!activeQuiz||!quizAnswered)return;const p=activeQuiz.place;if(quizCorrect){trackDaily('quiz');learned[p.id]=learned[p.id]||[];if(!learned[p.id].includes(activeQuiz.word)){learned[p.id].push(activeQuiz.word);localStorage.setItem('lw-stage-words',JSON.stringify(learned));$('missionText').textContent='Correct! '+learned[p.id].length+'/4 words learned in '+p.name+'.';}}
 $('quizPanel').classList.add('hidden');if(quizCorrect&&learned[p.id].length>=4){if(!completed[p.id]){completed[p.id]=true;xp+=30;addCoins(12);localStorage.setItem('lw-xp',xp);localStorage.setItem('lw-places',JSON.stringify(completed));refreshXP();}buildingMeshes.find(b=>b.place.id===p.id).roof.visible=true;currentPlace=null;setInteriorMode(null);showCelebration(p);return}
};
$('quizClose').onclick=()=>{$('quizPanel').classList.add('hidden');activeQuiz=null};
$('interact').onclick=()=>{if(nearObject){openQuiz(nearObject);return}if(currentPlace){const exitDist=Math.hypot(player.position.x-currentPlace.x,player.position.z-(currentPlace.z+4.1));if(exitDist<2.2){buildingMeshes.find(b=>b.place.id===currentPlace.id).roof.visible=true;currentPlace=null;setInteriorMode(null);$('missionText').textContent='You are outside. Explore another building!'}else $('missionText').textContent='Walk closer to an object to learn its English name.';return}if(nearPlace){currentPlace=nearPlace;setInteriorMode(nearPlace);buildingMeshes.find(b=>b.place.id===nearPlace.id).roof.visible=false;player.position.set(nearPlace.x,0,nearPlace.z+2.1);$('missionText').textContent='Inside '+nearPlace.name+'! Explore the room and interact with objects.';return}const d=(a,b)=>Math.hypot(a.position.x-b.position.x,a.position.z-b.position.z);if(d(player,alex)<4)openDialogue('ALEX','Can you greet me in English?','هل تستطيع إلقاء التحية عليّ بالإنجليزية؟',{id:'greet-alex',answer:'Hello! How are you?',reward:15,success:'You greeted Alex in English!'});else if(d(player,mia)<4)openDialogue('MIA','What would you say when asking for coffee politely?','ماذا تقول عندما تطلب قهوة بأدب؟',{id:'order-mia',answer:'A coffee, please.',reward:15,success:'You made a polite order at the cafe!'});else if(d(player,teacher)<4)openDialogue('TEACHER','Which word means مغامرة: Adventure or Window?','أي كلمة معناها مغامرة؟ Adventure أم Window؟',{id:'vocab-teacher',answer:'Adventure',reward:20,success:'Great! You learned a new vocabulary word.'});else $('missionText').textContent='Walk closer to a building or a person.'};
$('nearby').onclick=(event)=>{event.preventDefault();event.stopPropagation();if(nearPlace||nearObject||currentPlace)$('interact').click()};

// Mini-map: shows all unlocked destinations and the player's live position.
const mini=$('miniMap'),miniCtx=mini.getContext('2d');
function drawMiniMap(){
 const w=mini.width,h=mini.height,pad=12;
 miniCtx.clearRect(0,0,w,h);
 miniCtx.fillStyle='rgba(10,22,43,.88)';miniCtx.fillRect(0,0,w,h);
 miniCtx.strokeStyle='rgba(255,255,255,.16)';miniCtx.lineWidth=1;
 for(let i=1;i<4;i++){miniCtx.beginPath();miniCtx.moveTo(pad+i*(w-2*pad)/4,pad);miniCtx.lineTo(pad+i*(w-2*pad)/4,h-pad);miniCtx.stroke()}
 const px=x=>pad+(x+52)/174*(w-2*pad),py=z=>pad+(z+52)/104*(h-2*pad);
 miniCtx.strokeStyle='#aab8c8';miniCtx.lineWidth=5;miniCtx.beginPath();miniCtx.moveTo(px(0),py(-48));miniCtx.lineTo(px(0),py(48));miniCtx.moveTo(px(-48),py(0));miniCtx.lineTo(px(48),py(0));miniCtx.stroke();
 for(const p of places){miniCtx.fillStyle=completed[p.id]?'#57d69a':'#f4c65e';miniCtx.beginPath();miniCtx.arc(px(p.x),py(p.z),3.5,0,Math.PI*2);miniCtx.fill()}
 miniCtx.fillStyle='#69c5ff';miniCtx.beginPath();miniCtx.arc(px(player.position.x),py(player.position.z),5,0,Math.PI*2);miniCtx.fill();miniCtx.strokeStyle='#fff';miniCtx.lineWidth=1.5;miniCtx.stroke();
 miniCtx.fillStyle='#fff';miniCtx.font='bold 9px Arial';miniCtx.fillText('YOU',Math.min(w-32,px(player.position.x)+7),Math.max(10,py(player.position.z)-7));
}

let last=performance.now();
function animate(now){requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.04);last=now;const speed=$('celebration').classList.contains('hidden')?(running?8:5):0;const forwardX=-Math.sin(cameraYaw),forwardZ=-Math.cos(cameraYaw),rightX=Math.cos(cameraYaw),rightZ=-Math.sin(cameraYaw);const moveX=(rightX*input.x+forwardX*(-input.y))*speed*dt,moveZ=(rightZ*input.x+forwardZ*(-input.y))*speed*dt;player.position.x=THREE.MathUtils.clamp(player.position.x+moveX,-52,122);if(regionStage()===0&&player.position.x>51.5)player.position.x=51.5;player.position.z=THREE.MathUtils.clamp(player.position.z+moveZ,-52,52);if(currentPlace){const rx=player.position.x-currentPlace.x,rz=player.position.z-currentPlace.z;player.position.x=currentPlace.x+THREE.MathUtils.clamp(rx,-3.25,3.25);if(rz>3.3){if(Math.abs(player.position.x-currentPlace.x)>1.12)player.position.z=currentPlace.z+3.28;else player.position.z=Math.min(player.position.z,currentPlace.z+4.65)}else player.position.z=Math.max(player.position.z,currentPlace.z-2.95)}const walking=Math.abs(input.x)+Math.abs(input.y)>.05;if(walking){player.rotation.y=Math.atan2(moveX,moveZ);const swing=Math.sin(now*.012)*(running?.72:.42);player.userData.armL.rotation.x=swing;player.userData.armR.rotation.x=-swing;player.userData.legL.rotation.x=-swing;player.userData.legR.rotation.x=swing}else{for(const part of Object.values(player.userData))part.rotation.x=THREE.MathUtils.lerp(part.rotation.x,0,.18)}vy-=15*dt;player.position.y=Math.max(0,player.position.y+vy*dt);if(player.position.y===0)vy=0;nearPlace=null;nearObject=null;if(!currentPlace){let best=5.8;for(const item of buildingMeshes){const idx=places.findIndex(p=>p.id===item.place.id);const unlocked=idx<=getStage()&&(idx<7||regionStage()>=1);const d=Math.hypot(player.position.x-item.place.x,player.position.z-(item.place.z+4.2));if(d<best&&unlocked){best=d;nearPlace=item.place}}}else{let bestObj=2.5;for(const obj of roomObjects){if(obj.place.id!==currentPlace.id)continue;const d=Math.hypot(player.position.x-obj.mesh.position.x,player.position.z-obj.mesh.position.z);if(d<bestObj){bestObj=d;nearObject=obj}}$('nearby').classList.add('hidden')}if(nearPlace){$('nearby').innerHTML='<span>OPEN</span><small>'+nearPlace.name+'</small>';$('nearby').setAttribute('aria-label','Open '+nearPlace.name);$('nearby').classList.remove('hidden');$('interact').innerHTML='🚪<small>OPEN</small>'}else if(currentPlace){$('interact').innerHTML='🚪<small>EXIT</small>'}else{$('interact').innerHTML='✦<small>INTERACT</small>';const locked=buildingMeshes.find(item=>{const idx=places.findIndex(p=>p.id===item.place.id);return idx>getStage()&&Math.hypot(player.position.x-item.place.x,player.position.z-(item.place.z+4.2))<5.8});if(locked){$('nearby').textContent='🔒 Finish the previous stage first';$('nearby').classList.remove('hidden')}else{$('nearby').classList.add('hidden')}}const radius=currentPlace?5.4:22,horizontal=Math.cos(cameraPitch)*radius,vertical=Math.sin(cameraPitch)*radius;const camOffset=currentPlace?new THREE.Vector3(Math.sin(cameraYaw)*horizontal,vertical,-Math.cos(cameraYaw)*horizontal):new THREE.Vector3(Math.sin(cameraYaw)*horizontal,vertical,Math.cos(cameraYaw)*horizontal);const desiredCamera=new THREE.Vector3(player.position.x+camOffset.x,player.position.y+camOffset.y+(currentPlace?1.4:0),player.position.z+camOffset.z);if(!camera.userData.initialized){camera.position.copy(desiredCamera);camera.userData.initialized=true}else camera.position.lerp(desiredCamera,.18);camera.lookAt(player.position.x,player.position.y+1.15,player.position.z);drawMiniMap();renderer.render(scene,camera)}
// Enable soft shadows on the full world after every mesh has been created.
scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
renderQuestLog();requestAnimationFrame(animate);addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
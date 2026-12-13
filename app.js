import {initIdentity,identityState,positionIdentity,exportIdentity,resetIdentity} from './identity.js?v=20261213-identity1';
import {mapSceneActive,updateMapScene} from './map-scene.js?v=20261213-identity1';
import {initMobileControls} from './mobile-controls.js?v=20261020-number20';
import {initDisplay,drawAura,auraActive,resetDisplay,worldAuraSettings} from './display.js?v=20261213-identity1';
import Catalogue from './niktout-items.js?v=20261020-bow16';
const Hats=Catalogue.hats,Robes=Catalogue.robes,itemsById=new Map(Catalogue.items.map(item=>[item.id,item]));
import SPR from './vendor/Sprite.js';
import ACT from './vendor/Action.js';
import Jobs from './vendor/JobNameTable.js';
import Palettes from './vendor/PalNameTable.js';
import Hair from './vendor/HairIndexTable.js';
const $=id=>document.getElementById(id), endpoint='https://classicweb.niktoutro.com/client/';
const jobs=[[0,'Novice'],[1,'Swordsman'],[2,'Mage'],[3,'Archer'],[4,'Acolyte'],[5,'Merchant'],[6,'Thief'],[7,'Knight'],[8,'Priest'],[9,'Wizard'],[10,'Blacksmith'],[11,'Hunter'],[12,'Assassin'],[14,'Crusader'],[15,'Monk'],[16,'Sage'],[17,'Rogue'],[18,'Alchemist'],[19,'Bard'],[20,'Dancer'],[23,'Super Novice']];
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
// Ordinary headgear ACT frames follow body poses; only verified idle effects loop independently.
const animatedHeadpieces=new Set([31395,31568]);
const equipment=['upper','middle','lower','costumeUpper','costumeMiddle','costumeLower','garment'];
const fields=['gender','job','hair','hairColor','costumeColor',...equipment];
const initial={gender:1,job:3,hair:1,hairColor:0,costumeColor:0,...Object.fromEntries(equipment.map(k=>[k,0]))};let state={...initial},direction=0,zoom=3,current=null,revision=0;
try{const saved=JSON.parse(localStorage.getItem('nusantara-studio-items-v2')||'null');if(saved)for(const key of fields)if(Number.isInteger(saved[key]))state[key]=saved[key];}catch{}
const options=(id,rows)=>$(id).replaceChildren(...rows.map(([value,label])=>new Option(label,value)));
options('job',jobs);options('hair',Array.from({length:30},(_,i)=>[i+1,'Style '+String(i+1).padStart(2,'0')]));options('hairColor',Array.from({length:264},(_,i)=>[i,i?'Palette '+i:'Original color']));options('costumeColor',Array.from({length:700},(_,i)=>[i,i?'Palette '+i:'Original color']));

function choicesFor(key){const costume=key.startsWith('costume')||key==='garment';const slot=key==='garment'?'garment':key.replace('costume','').toLowerCase();return Catalogue.items.filter(item=>item.costume===costume&&item.slots.includes(slot));}
function populateEquipment(){for(const key of equipment){options(key,[[0,'None'],...choicesFor(key).map(item=>[item.id,item.name+' · #'+item.id])]);$(key).value=state[key];}}
function clearConflicts(key){const selected=itemsById.get(state[key]);if(!selected)return;for(const other of equipment){if(other===key)continue;const existing=itemsById.get(state[other]);if(existing&&existing.costume===selected.costume&&existing.slots.some(slot=>selected.slots.includes(slot)))state[other]=0;}}
populateEquipment();for(const key of equipment)if(!choicesFor(key).length)$(key).closest('label').hidden=true;

for(const key of fields){$(key).value=state[key];if($(key).selectedIndex<0)state[key]=initial[key],$(key).value=state[key];$(key).addEventListener('change',()=>{state[key]=Number($(key).value);if(equipment.includes(key))clearConflicts(key);if(key==='job'&&state.job===19)state.gender=1;if(key==='job'&&state.job===20)state.gender=0;if(key==='gender'&&state.job===19&&state.gender===0)state.job=20;if(key==='gender'&&state.job===20&&state.gender===1)state.job=19;sync();if(key==='hairColor'||key==='costumeColor')updatePalette(key);else load();});}
function sync(){for(const key of fields)$(key).value=state[key];try{localStorage.setItem('nusantara-studio-items-v2',JSON.stringify(state));}catch{}document.dispatchEvent(new Event('studio-look-change'));}
const cache=new Map();async function file(path){if(!cache.has(path)){const promise=fetch((path.startsWith('data/palette/')?'https://classicweb.niktoutro.com/client/':endpoint)+path.split('/').map(encodeURIComponent).join('/'),{signal:AbortSignal.timeout(20000)}).then(async r=>{if(!r.ok)throw Error('Asset not available');const data=await r.arrayBuffer();if(data.byteLength<4||r.headers.get('content-type')?.includes('text/html'))throw Error('Asset not available');return data;}).catch(e=>{cache.delete(path);throw e;});cache.set(path,promise);}return cache.get(path);}
const spriteCache=new Map();
async function part(path){if(!spriteCache.has(path))spriteCache.set(path,Promise.all([file(path+'.spr'),file(path+'.act')]).then(([spr,act])=>({spr:new SPR(spr),act:new ACT(act)})).catch(error=>{spriteCache.delete(path);throw error;}));return {...await spriteCache.get(path)};}
// Palette swaps retain loaded SPR/ACT data, equipment, pose and the last visible frame.
async function readPalette(key,look){
 const color=look[key];if(!color)return {palette:null,warning:''};
 const sex=look.gender?'\xb3\xb2':'\xbf\xa9',head=Hair[look.gender][look.hair]||look.hair;
 const path=key==='hairColor'?'data/palette/\xb8\xd3\xb8\xae/\xb8\xd3\xb8\xae'+head+'_'+sex+'_'+color+'.pal':'data/palette/\xb8\xf6/'+Palettes[look.job]+'_'+sex+'_'+color+'.pal';
 try{const data=await file(path);if(data.byteLength!==1024)throw Error('Invalid palette');return {palette:new Uint8Array(data),warning:''};}
 catch{return {palette:null,warning:(key==='hairColor'?'Hair':'Costume')+' palette '+color+' unavailable; showing original.'};}
}
function paletteStatus(){if(!current)return;const warnings=[...current.warnings,...Object.values(current.paletteWarnings)].filter(Boolean);$('status').textContent=warnings.join(' ');$('export').disabled=current.pendingPalettes.size>0||warnings.length>0;}
async function updatePalette(key){
 if(!current||fields.some(field=>field!=='hairColor'&&field!=='costumeColor'&&current.look[field]!==state[field]))return load();
 const generation=revision,target=current,look={...state},version=(target.paletteVersions[key]||0)+1;
 target.paletteVersions[key]=version;target.pendingPalettes.add(key);paletteStatus();
 const result=await readPalette(key,look);
 // Ignore outdated colors and results belonging to an earlier character/job.
 if(revision!==generation||current!==target||target.paletteVersions[key]!==version)return;
 const part=key==='hairColor'?target.hair:target.body;
 part.palette=result.palette;part.images.clear();target.look[key]=look[key];
 target.paletteWarnings[key]=result.warning;target.pendingPalettes.delete(key);paletteStatus();draw();
}
async function load(){const id=++revision;$('export').disabled=true;if(!current)$('status').textContent='Loading your character…';draw();const look={...state};const sex=look.gender?'\xb3\xb2':'\xbf\xa9',head=Hair[look.gender][look.hair]||look.hair;const root='data/sprite/\xc0\xce\xb0\xa3\xc1\xb7/';try{const [body,hair]=await Promise.all([part(root+'\xb8\xf6\xc5\xeb/'+sex+'/'+Jobs[look.job]+'_'+sex),part(root+'\xb8\xd3\xb8\xae\xc5\xeb/'+sex+'/'+head+'_'+sex)]);const warnings=[],paletteWarnings={};for(const [key,p] of [['costumeColor',body],['hairColor',hair]]){const result=await readPalette(key,look);p.palette=result.palette;p.images=new Map();paletteWarnings[key]=result.warning;}
const hats=[],seen=new Set();
const selected=equipment.filter(key=>key!=='garment').map(key=>itemsById.get(look[key])).filter(Boolean);
const covered=new Set(selected.filter(item=>item.costume).flatMap(item=>item.slots));
const visible=selected.filter(item=>item.costume||!item.slots.some(slot=>covered.has(slot))).sort((a,b)=>Math.max(...a.slots.map(slot=>['middle','upper','lower'].indexOf(slot)))-Math.max(...b.slots.map(slot=>['middle','upper','lower'].indexOf(slot))));
for(const item of visible){const visual=item.view;if(seen.has(visual))continue;seen.add(visual);try{const p=await part('data/sprite/\xbe\xc7\xbc\xbc\xbb\xe7\xb8\xae/'+sex+'/'+sex+Hats[visual]);p.images=new Map();p.animated=item.costume&&animatedHeadpieces.has(item.id);hats.push(p);}catch{warnings.push(item.name+' unavailable for this look.');}}
let robe=null;if(look.garment){const item=itemsById.get(look.garment),name=Robes[item.view],base='data/sprite/\xb7\xce\xba\xea/'+name+'/';try{try{robe=await part(base+sex+'/'+Jobs[look.job]+'_'+sex);}catch{robe=await part(base+name);}robe.images=new Map();robe.animated=true;}catch{warnings.push(item.name+' unavailable for this look.');}}
if(id!==revision)return;current={started:performance.now(),body,hair,hats,robe,look,warnings,paletteWarnings,paletteVersions:{},pendingPalettes:new Set()};$('look-name').textContent=jobs.find(j=>j[0]===look.job)[1]+' · '+(look.gender?'Male':'Female');paletteStatus();draw();}catch(e){if(id===revision){$('status').textContent=current?'This look could not load; keeping the previous look.':'This look could not load. Try another style or check your connection.';$('export').disabled=true;draw();}}}
function frameImage(part,index){if(part.images.has(index))return part.images.get(index);const f=part.spr.frames[index];if(!f||!f.width||!f.height)return null;const c=document.createElement('canvas');c.width=f.width;c.height=f.height;const ctx=c.getContext('2d'),image=ctx.createImageData(f.width,f.height),pal=part.palette||part.spr.palette;for(let y=0;y<f.height;y++)for(let x=0;x<f.width;x++){const i=y*f.width+x,j=i*4;if(f.type===0){const n=f.data[i];image.data[j]=pal[n*4];image.data[j+1]=pal[n*4+1];image.data[j+2]=pal[n*4+2];image.data[j+3]=n?255:0;}else{const k=((f.height-1-y)*f.width+x)*4;image.data[j]=f.data[k+3];image.data[j+1]=f.data[k+2];image.data[j+2]=f.data[k+1];image.data[j+3]=f.data[k];}}ctx.putImageData(image,0,0);part.images.set(index,c);return c;}
function layers(animate=true){
 if(!current)return [];
 const anim=p=>{const action=p.act.actions[direction%p.act.actions.length];if(!action)return null;const index=animate&&p.animated&&!reducedMotion.matches?Math.floor((performance.now()-current.started)/Math.max(1,action.delay||150))%action.animations.length:0;return action.animations[index];};
 const body=anim(current.body),hair=anim(current.hair);if(!body||!hair)return [];
 const anchor=body.pos[0]||{x:0,y:0};
 const attached=p=>{const a=anim(p);if(!a)return null;const h=a.pos[0];return [p,a,h?anchor.x-h.x:0,h?anchor.y-h.y:0];};
 const parts=[[current.body,body,0,0],attached(current.hair),...current.hats.map(attached)].filter(Boolean);
 if(current.robe){const a=anim(current.robe);if(a){const row=[current.robe,a,0,0];if(direction>2&&direction<6)parts.push(row);else parts.unshift(row);}}
 return parts.flatMap(([part,a,ox,oy])=>a.layers.filter(l=>l.index>=0).map(l=>({part,l,x:l.pos[0]+ox,y:l.pos[1]+oy})));
}
function render(ctx,scale,cx,cy,anchored=false){const list=layers();if(!list.length)return;for(const row of list)row.im=frameImage(row.part,row.l.index+(row.l.spr_type?row.part.spr.rgba_index:0));let minY=Infinity,maxY=-Infinity,minX=Infinity,maxX=-Infinity;for(const row of layers(false)){const im=frameImage(row.part,row.l.index+(row.l.spr_type?row.part.spr.rgba_index:0));if(!im)continue;row.im=im;minY=Math.min(minY,row.y-im.height*Math.abs(row.l.scale[1])/2);maxY=Math.max(maxY,row.y+im.height*Math.abs(row.l.scale[1])/2);minX=Math.min(minX,row.x-im.width*Math.abs(row.l.scale[0])/2);maxX=Math.max(maxX,row.x+im.width*Math.abs(row.l.scale[0])/2);}
ctx.save();ctx.translate(cx,cy);ctx.scale(scale,scale);if(!anchored)ctx.translate(-(minX+maxX)/2,-(minY+maxY)/2);if(!anchored)drawAura(ctx,0,0,1);ctx.imageSmoothingEnabled=false;for(const {im,l,x,y} of list){if(!im)continue;ctx.save();ctx.translate(x,y);ctx.rotate(l.angle*Math.PI/180);ctx.scale(l.scale[0]*(l.is_mirror?-1:1),l.scale[1]);ctx.globalAlpha=l.color[3];ctx.drawImage(im,-im.width/2,-im.height/2);ctx.restore();}ctx.restore();return {x:cx,y:cy+(anchored?maxY:(maxY-minY)/2)*scale};}
const worldSprite=document.createElement('canvas');worldSprite.width=800;worldSprite.height=640;
function draw(){const c=$('character'),ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height);positionIdentity(render(ctx,zoom,400,295));if(mapSceneActive()){const world=worldSprite.getContext('2d');world.clearRect(0,0,800,640);render(world,1,400,320,true);updateMapScene(worldSprite,direction,zoom,worldAuraSettings(),identityState());}$('direction').textContent=['South','Southwest','West','Northwest','North','Northeast','East','Southeast'][direction];$('zoom').value=zoom;$('zoom-label').value=zoom+'×';}
function rotate(delta){direction=(direction+delta+8)%8;draw();}
$('left').onclick=()=>rotate(-1);$('right').onclick=()=>rotate(1);let wheelAt=0;$('stage').addEventListener('wheel',e=>{e.preventDefault();if(Date.now()-wheelAt<110)return;wheelAt=Date.now();rotate(e.deltaY>0?1:-1);},{passive:false});$('stage').onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();rotate(e.key==='ArrowLeft'?-1:1);}};
const setZoom=z=>{zoom=Math.max(1,Math.min(8,Math.round(z*4)/4));draw();};$('zoom').oninput=e=>setZoom(Number(e.target.value));$('plus').onclick=()=>setZoom(zoom+.5);$('minus').onclick=()=>setZoom(zoom-.5);$('reset').onclick=()=>{resetIdentity();resetDisplay();state={...initial};populateEquipment();direction=0;zoom=3;sync();load();};$('export').onclick=()=>{if(!current)return;const c=document.createElement('canvas');c.width=800;c.height=640;exportIdentity(c.getContext('2d'),render(c.getContext('2d'),zoom,400,320));c.toBlob(blob=>{const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='nusantara-look-'+state.job+'-'+state.hair+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});};initIdentity(draw);sync();load();

initDisplay(draw);let lastAuraFrame=0;function animateAura(t){if((auraActive()||(!reducedMotion.matches&&current&&[...current.hats,current.robe].some(p=>p?.animated&&p.act.actions[direction%p.act.actions.length]?.animations.length>1)))&&t-lastAuraFrame>16&&!document.hidden){draw();lastAuraFrame=t;}requestAnimationFrame(animateAura);}requestAnimationFrame(animateAura);reducedMotion.addEventListener('change',draw);

let swipe=null;
const touches=new Set();
$('stage').addEventListener('pointerdown',e=>{
 if(e.pointerType==='mouse'||e.target.closest('button,input,.zoom'))return;
 touches.add(e.pointerId);if(touches.size!==1){swipe=null;return;}
 swipe={id:e.pointerId,x:e.clientX,y:e.clientY,zoom,axis:null,steps:0};
 $('stage').setPointerCapture(e.pointerId);
});
$('stage').addEventListener('pointermove',e=>{
 if(!swipe||swipe.id!==e.pointerId)return;
 const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;
 if(!swipe.axis){if(Math.max(Math.abs(dx),Math.abs(dy))<8)return;swipe.axis=Math.abs(dy)>Math.abs(dx)?'zoom':'rotate';}
 if(swipe.axis==='zoom')setZoom(swipe.zoom-dy/45);
 else{const steps=Math.trunc(dx/36),delta=steps-swipe.steps;if(delta){rotate(delta);swipe.steps=steps;}}
});
for(const name of ['pointerup','pointercancel','lostpointercapture'])$('stage').addEventListener(name,e=>{touches.delete(e.pointerId);if(swipe?.id===e.pointerId)swipe=null;});

initMobileControls();

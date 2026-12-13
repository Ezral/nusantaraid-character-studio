import {createNameplate} from './nameplate/native.js?v=20261213-identity1';
const $=id=>document.getElementById(id),key='nusantara-identity-v1';
const display=createNameplate(),canvas=display.canvas;canvas.id='studio-nameplate';canvas.setAttribute('role','img');
let state={name:'',party:'',guild:'',emblem:''},emblem=null,revision=0,upload=0,refresh=()=>{},anchor=null;
const fields={name:'character-name',party:'party-name',guild:'guild-name'};
const clean=value=>typeof value==='string'?value.replace(/[\x00-\x1f\x7f]/g,'').slice(0,24):'';
function save(){try{localStorage.setItem(key,JSON.stringify(state));}catch{$('identity-status').textContent='Preview updated; browser storage is unavailable.';}}
function update(){
 display.name=state.name;display.party_name=state.party;display.guild_name=state.guild;display.setEmblem(emblem,null);display.update();revision++;
 canvas.hidden=![state.name,state.party,state.guild,emblem].some(Boolean);canvas.setAttribute('aria-label',[state.name,state.party&&'Party: '+state.party,state.guild&&'Guild: '+state.guild,emblem&&'Guild emblem'].filter(Boolean).join('. '));
 const preview=$('emblem-preview');preview.hidden=!emblem;if(emblem)preview.src=state.emblem;else preview.removeAttribute('src');$('remove-emblem').disabled=!emblem;
 refresh();
}
function imageFrom(url){return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(Error('This image could not be opened. Try a PNG or BMP file.'));im.src=url;});}
export function initIdentity(draw){
 refresh=draw;$('stage').append(canvas);
 try{const saved=JSON.parse(localStorage.getItem(key)||'null');if(saved){for(const field of Object.keys(fields))state[field]=clean(saved[field]);if(typeof saved.emblem==='string'&&saved.emblem.length<20000&&saved.emblem.startsWith('data:image/png;base64,'))state.emblem=saved.emblem;}}catch{}
 for(const [field,id]of Object.entries(fields)){$(id).value=state[field];$(id).addEventListener('input',()=>{state[field]=clean($(id).value);save();update();});}
 $('guild-emblem').addEventListener('change',async()=>{
  const file=$('guild-emblem').files[0],token=++upload;if(!file)return;$('identity-status').textContent='';
  if(!/\.(bmp|png|jpe?g|webp)$/i.test(file.name)||file.size>2*1024*1024){$('identity-status').textContent='Choose a BMP, PNG, JPG or WebP image under 2 MB.';$('guild-emblem').value='';return;}
  const url=URL.createObjectURL(file);
  try{const im=await imageFrom(url);if(token!==upload)return;if(im.width>4096||im.height>4096)throw Error('Use an image no larger than 4096 × 4096 pixels.');const out=document.createElement('canvas');out.width=out.height=24;const ctx=out.getContext('2d');ctx.imageSmoothingEnabled=false;const scale=Math.min(24/im.width,24/im.height);ctx.drawImage(im,Math.floor((24-im.width*scale)/2),Math.floor((24-im.height*scale)/2),Math.round(im.width*scale),Math.round(im.height*scale));
   // RO BMP emblems use pure magenta as the transparent color.
   if(/\.bmp$/i.test(file.name)){const pixels=ctx.getImageData(0,0,24,24);for(let i=0;i<pixels.data.length;i+=4)if(pixels.data[i]===255&&pixels.data[i+1]===0&&pixels.data[i+2]===255)pixels.data[i+3]=0;ctx.putImageData(pixels,0,0);}
   emblem=out;state.emblem=out.toDataURL('image/png');save();update();
  }catch(e){if(token===upload)$('identity-status').textContent=e.message;}finally{URL.revokeObjectURL(url);if(token===upload)$('guild-emblem').value='';}
 });
 $('remove-emblem').onclick=()=>{upload++;emblem=null;state.emblem='';$('guild-emblem').value='';$('identity-status').textContent='';save();update();};
 if(state.emblem){const token=upload;imageFrom(state.emblem).then(im=>{if(token!==upload)return;emblem=im;update();}).catch(()=>{if(token!==upload)return;state.emblem='';save();update();});}
 update();new ResizeObserver(()=>positionIdentity(anchor)).observe($('stage'));
}
export function identityState(){return {name:state.name,party:state.party,guild:state.guild,emblem,revision};}
export function positionIdentity(value){anchor=value;if(!value){canvas.style.visibility='hidden';return;}canvas.style.visibility='';const stage=$('stage'),scale=Math.min(stage.clientWidth/800,stage.clientHeight/640),left=(stage.clientWidth-800*scale)/2,top=(stage.clientHeight-640*scale)/2,dpr=devicePixelRatio||1;canvas.style.width=canvas.width/dpr+'px';canvas.style.height=canvas.height/dpr+'px';canvas.style.left=Math.round(left+value.x*scale-canvas.width/dpr/2)+'px';canvas.style.top=Math.round(top+value.y*scale+13)+'px';}
export function exportIdentity(ctx,value){if(canvas.hidden||!value)return;const dpr=devicePixelRatio||1;ctx.drawImage(canvas,value.x-canvas.width/dpr/2,value.y+13,canvas.width/dpr,canvas.height/dpr);}
export function resetIdentity(){upload++;state={name:'',party:'',guild:'',emblem:''};emblem=null;for(const id of Object.values(fields))$(id).value='';$('guild-emblem').value='';$('identity-status').textContent='';save();update();}

const fs=require('fs'),path=require('path'),http=require('http'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const server=http.createServer((req,res)=>{const p=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]==='/'?'/index.html':req.url.split('?')[0]));if(!p.startsWith(root+path.sep))return res.writeHead(403).end();try{res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.ttf':'font/ttf'})[path.extname(p)]||'application/octet-stream');res.end(fs.readFileSync(p));}catch{res.writeHead(404).end();}});
(async()=>{await new Promise(r=>server.listen(8876,'127.0.0.1',r));const browser=await chromium.launch({headless:true,channel:'chrome'});try{
 for(const mobile of [false,true]){
 const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1280,height:900},deviceScaleFactor:mobile?2:1,isMobile:mobile,hasTouch:mobile});const errors=[];page.on('pageerror',e=>errors.push(e.message));let requests=0;page.on('request',r=>{if(/\.(spr|act)(?:$|\?)/.test(r.url()))requests++;});
 await page.goto('http://127.0.0.1:8876');await page.waitForFunction(()=>!document.getElementById('export').disabled,null,{timeout:60000});const before=requests;
 await page.locator('#character-name').fill('Pemburu');await page.locator('#party-name').fill('Nusantara');await page.locator('#guild-name').fill('NusantaraID');
 assert.equal(await page.locator('#studio-nameplate').getAttribute('aria-label'),'Pemburu. Party: Nusantara. Guild: NusantaraID');
 const png=await page.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=24;const x=c.getContext('2d');x.fillStyle='#228855';x.fillRect(0,0,24,24);x.fillStyle='white';x.fillRect(8,4,8,16);return c.toDataURL().split(',')[1];});
 await page.locator('#guild-emblem').setInputFiles({name:'emblem.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});await page.waitForFunction(()=>!document.getElementById('remove-emblem').disabled);assert(await page.locator('#emblem-preview').isVisible());
 const bmp=Buffer.alloc(70);bmp.write('BM');bmp.writeUInt32LE(70,2);bmp.writeUInt32LE(54,10);bmp.writeUInt32LE(40,14);bmp.writeInt32LE(2,18);bmp.writeInt32LE(2,22);bmp.writeUInt16LE(1,26);bmp.writeUInt16LE(24,28);for(const row of [54,62]){bmp.set([255,0,255,0,128,0,0,0],row);}
 await page.locator('#guild-emblem').setInputFiles({name:'emblem.bmp',mimeType:'image/bmp',buffer:bmp});await page.waitForFunction(()=>document.getElementById('guild-emblem').value==='');
 assert.equal(await page.evaluate(async()=>{const im=new Image();im.src=JSON.parse(localStorage.getItem('nusantara-identity-v1')).emblem;await im.decode();const c=document.createElement('canvas');c.width=c.height=24;const x=c.getContext('2d');x.drawImage(im,0,0);return x.getImageData(2,2,1,1).data[3];}),0,'Native BMP magenta becomes transparent');
 await page.locator('#guild-emblem').setInputFiles({name:'emblem.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});await page.waitForFunction(()=>document.getElementById('guild-emblem').value==='');
 await page.locator('#guild-emblem').setInputFiles({name:'broken.png',mimeType:'image/png',buffer:Buffer.from('broken')});await page.waitForFunction(()=>document.getElementById('identity-status').textContent.includes('could not'));assert(await page.locator('#emblem-preview').isVisible());
 assert.equal(requests,before,'Typing and uploads must not reload sprites');
 await page.locator('#right').click();await page.locator('#plus').click();assert.equal(requests,before);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'No horizontal overflow');
 await page.screenshot({path:path.join(root,'..',mobile?'studio-identity-mobile.png':'studio-identity-desktop.png')});
 const download=page.waitForEvent('download');await page.locator('#export').click();const file=await download;assert.match(file.suggestedFilename(),/\.png$/);assert((await file.path()));
 await page.reload();await page.waitForFunction(()=>!document.getElementById('export').disabled);assert.equal(await page.locator('#character-name').inputValue(),'Pemburu');await page.waitForFunction(()=>!document.getElementById('remove-emblem').disabled);
 await page.locator('#remove-emblem').click();assert(await page.locator('#emblem-preview').isHidden());
 for(const id of ['character-name','party-name','guild-name'])await page.locator('#'+id).fill('');assert(await page.locator('#studio-nameplate').isHidden());
 await page.locator('#character-name').fill('<b>Test</b>');assert.equal(await page.locator('#studio-nameplate').getAttribute('aria-label'),'<b>Test</b>');assert.equal(await page.locator('#stage b').count(),0);
 await page.locator('#reset').click();assert.equal(await page.locator('#character-name').inputValue(),'');assert(await page.locator('#studio-nameplate').isHidden());assert.deepEqual(errors,[]);
 console.log('PASS',mobile?'mobile':'desktop','native nameplate, fields, local emblem, invalid image, persistence, remove/reset, PNG export, no sprite reload or overflow');await page.close();
 }
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});

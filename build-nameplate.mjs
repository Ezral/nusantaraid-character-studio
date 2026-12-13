import {build} from 'vite';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
await build({configFile:false,root,logLevel:'error',plugins:[{name:'preview-preferences',resolveId(id){if(id==='Preferences/Map.js')return '\0preview-preferences';},load(id){if(id==='\0preview-preferences')return 'export default {showname:true};';}}],resolve:{alias:{Vendors:path.join(root,'scene-src/robrowser/Vendors'),Utils:path.join(root,'scene-src/robrowser/Utils'),Renderer:path.join(root,'scene-src/robrowser/Renderer')}},build:{outDir:'nameplate',emptyOutDir:true,lib:{entry:path.join(root,'nameplate-src/entry.js'),formats:['es'],fileName:()=> 'native.js'},minify:true}});

// Use the original roBrowser EntityDisplay canvas renderer (GPL-3.0).
import InitDisplay from '../scene-src/robrowser/Renderer/Entity/EntityDisplay.js';
export function createNameplate(){const owner={};InitDisplay.call(owner);return owner.display;}

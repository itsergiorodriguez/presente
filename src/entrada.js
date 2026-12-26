import {S,ptr} from './estado.js';
import {QUI,AYER,MANANA,enViaje,enFrases,ULT} from './escena/escenas.js';
import {mover,pasaje,PASAJES} from './apartados/quietud.js';
import {verAuto,terminar} from './apartados/viaje.js';
import {$} from './util.js';
import {mover1} from './apartados/frases.js';
import {ir} from './apartados/navegacion.js';
/* ---------- ENTRADA ---------- */
export const abajo=e=>{if(e.button)return;if(S.esc==QUI){mover(.6);return}if(S.esc==AYER)S.pt=Math.max(S.pt,2.7);if(S.esc==MANANA)S.pt=Math.max(S.pt,3);if(!enViaje(S.esc))return;if(S.auto){S.auto=false;verAuto()}if(!S.libre)S.aprieta=true;try{e.currentTarget.setPointerCapture(e.pointerId)}catch(_){}};
export const suelta=()=>{if(!S.libre&&!S.auto)S.aprieta=false};
for(const el of[$('lienzo'),$('soplo')]){el.addEventListener('pointerdown',abajo);for(const n of['pointerup','pointercancel','lostpointercapture'])el.addEventListener(n,suelta)}
addEventListener('blur',suelta);
addEventListener('wheel',()=>mover(.3),{passive:true});
addEventListener('contextmenu',e=>{if(!e.target.closest('dialog,input,a'))e.preventDefault()});
addEventListener('pointermove',e=>{const mv=Math.hypot(e.movementX||0,e.movementY||0);if(mv>2)mover(Math.min(.3,mv*.008));ptr[0]=e.clientX/innerWidth*2-1;ptr[1]=1-e.clientY/innerHeight*2});
document.addEventListener('pointerleave',()=>{ptr[0]=ptr[1]=9});
export const tecla=e=>(e.code=='Space'||e.code=='Enter')&&!$('creditos').open&&(e.target==document.body||e.target==$('soplo'));
addEventListener('keydown',e=>{
 if(tecla(e)){e.preventDefault();if(S.esc==QUI)mover(.4);else if(enViaje(S.esc)&&!e.repeat){if(S.auto){S.auto=false;verAuto()}if(!S.libre)S.aprieta=true}return}
 if(e.target.tagName=='INPUT'||$('creditos').open)return;const d={ArrowRight:1,ArrowLeft:-1}[e.key];
 if(e.key=='Escape'){if(S.libre)terminar();else if(S.esc==QUI)$('salir').click()}
 if(!d)return;if(enFrases(S.esc))mover1(d);else if(S.esc==QUI)pasaje(Math.min(PASAJES.length-1,Math.max(0,S.pas+d)));else if(enViaje(S.esc)&&S.esc+d>0&&S.esc+d<=ULT)ir(S.esc+d)});
addEventListener('keyup',e=>{if(tecla(e))suelta()});
$('abrir').onclick=()=>$('creditos').showModal();
$('cerrar').onclick=()=>$('creditos').close();
$('creditos').onclick=e=>{if(e.target==$('creditos'))$('creditos').close()};

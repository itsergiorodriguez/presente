import {S} from '../estado.js';
import {$,TAU,raiz} from '../util.js';
import {ir} from '../apartados/navegacion.js';
import {TIE} from '../escena/escenas.js';
import {correr,terminarPractica} from '../apartados/practicas.js';
/* ---------- LA BIENVENIDA: cuatro alientos con la flor ---------- */
export const APOYO=['La flor se abre con vos.','Soltá los hombros.','No hay apuro.','Ya estás acá.'];
export function empezar4(){S.guiado=1;S.tg=-1.2;$('texto').hidden=true;$('compas').hidden=false;$('palabra').textContent='';$('apoyo').textContent=''}
export function abierta(){S.guiado=0;S.abre=1;$('compas').hidden=true;$('texto').hidden=false;$('texto').className='';$('abierta').hidden=false;
 $('titulo').textContent='Vos también te abrís así';$('parrafo').textContent='Despacio, de adentro hacia afuera. Si querés seguir, te esperan las palabras de quienes buscaron despertar antes que nosotros.'}
$('saltear').onclick=()=>S.guiado==2?terminarPractica():abierta();
$('repetir').onclick=empezar4;
$('aFrases').onclick=()=>ir(TIE);
export function flor(dt){
 if(S.guiado==2)return correr(dt);
 if(!S.guiado){const c=.5-.5*Math.cos(S.T/10*TAU);if(!$('abierta').hidden)S.abre+=(1-.07*c-S.abre)*Math.min(1,dt*1.5);else S.abre+=(.3+.12*c-S.abre)*Math.min(1,dt);return}
 S.tg+=dt;if(S.tg<0)return;const k=Math.floor(S.tg/10),c=S.tg%10;if(k>=4){abierta();return}
 const b=c<4?.5-.5*Math.cos(c/4*Math.PI):.5+.5*Math.cos((c-4)/6*Math.PI);
 const meta=.12+k*.2+b*(.28+k*.03);S.abre+=(meta-S.abre)*Math.min(1,dt*3);
 const w=c<4?'Inhalá':'Exhalá';if($('palabra').textContent!=w)$('palabra').textContent=w;if($('apoyo').textContent!=APOYO[k])$('apoyo').textContent=APOYO[k];
 raiz.style.setProperty('--v',b.toFixed(3))}

import QUIETUD from '../contenido/quietud.json';
import {S} from '../estado.js';
import {$} from '../util.js';
import {QUI,FLOR} from '../escena/escenas.js';
import {ir} from '../apartados/navegacion.js';
/* ---------- QUIETUD: el lago avanza solo si nadie se mueve ---------- */
export const PASAJES=QUIETUD.map(p=>[p.titulo,p.texto,p.silencio]);
export function pasaje(i){S.pas=i;S.tp=0;const[t,x]=PASAJES[i],fin=i==PASAJES.length-1;$('titulo').textContent=t;$('parrafo').textContent='';
 x.split(' ').forEach((w,k)=>{const s=document.createElement('span');s.textContent=w;s.style.animationDelay=(.9+k*.3)+'s';$('parrafo').append(s,' ')});
 $('anclas').hidden=!fin;$('denuevo').hidden=!fin;$('firma').hidden=!fin}
export function mover(f){if(S.esc!=QUI||S.destino!=null||S.pas==PASAJES.length-1)return;if(S.agita<.3&&f>.2)S.veces++;S.agita=Math.min(1,S.agita+f);S.quieto=0}
export function lago(dt){
 if(S.v>0){S.verQ=0;return}
 S.quieto+=dt;if(S.quieto>.7)S.agita=Math.max(0,S.agita-dt/(S.agita>.4?3.5:5));
 const[,x,sil]=PASAJES[S.pas],fin=S.pas==PASAJES.length-1,dur=sil||6+x.split(' ').length*.62;
 if(S.agita<.35||S.tp<1.2)S.tp+=dt;
 S.verQ=Math.min(1,S.tp/1.2,fin?1:Math.max(0,(dur+1.4-S.tp)/1.4))*(1-.6*S.agita);
 if(!fin&&S.tp>dur+1.4)pasaje(S.pas+1);
 const m=fin?(S.veces?'El agua se movió '+(S.veces==1?'una vez':S.veces+' veces')+'. Darse cuenta ya es la práctica.':'El agua no se movió ni una vez.'):S.agita>.35?(S.veces?'Se movió el agua. No pasa nada: volvé.':'El agua está revuelta'):sil?(S.tp<dur?'Un minuto sin palabras':''):'';
 if($('estado').textContent!=m)$('estado').textContent=m}
$('salir').onclick=()=>ir(FLOR,'respirar');
$('denuevo').onclick=()=>{S.veces=0;S.agita=.6;pasaje(PASAJES.length-2)};

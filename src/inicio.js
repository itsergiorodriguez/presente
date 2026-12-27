import {gl,dibujar,medir,armar,lienzo,subir} from './escena/motor.js';
import {S,ptrS,ptr} from './estado.js';
import {QUI,enViaje,ULT,FLOR,AYER,MUS,enFrases,TIE,REGALO,UMB} from './escena/escenas.js';
import {$,calma} from './util.js';
import {contar,respirar,terminar} from './apartados/viaje.js';
import {lago} from './apartados/quietud.js';
import {flor} from './apartados/bienvenida.js';
import {umbral} from './apartados/umbral.js';
import {portada,cuadroPortada} from './apartados/portada.js';
import {musica} from './sonido.js';
import {FRASES} from './datos.js';
import {pintarTexto,ir,destinoDe} from './apartados/navegacion.js';
import {calentar} from './escena/formas.js';
/* Los apartados se registran solos al importarse. Para sumar uno nuevo: crear su módulo e importarlo acá. */
import './apartados/navegacion.js';
import './apartados/portada.js';
import './apartados/bienvenida.js';
import './apartados/frases.js';
import './apartados/umbral.js';
import './apartados/practicas.js';
import './apartados/lecturas.js';
import './apartados/quietud.js';
import './apartados/viaje.js';
import './entrada.js';
/* ---------- LATIDO ---------- */
export const MODOS=[[3,5,1],[2,7,-1],[4,6,1],[3,8,-1],[5,7,1],[1,6,1],[4,9,-1],[6,8,1]];
export let guiaPrev='';
export function interfaz(){
 let op=S.cambio?Math.min(1,Math.max(0,(.62-S.v)/.4)):Math.max(0,1-Math.max(0,S.v-.06)*2.6);if(S.esc==QUI)op*=S.verQ;
 $('texto').style.opacity=op;$('texto').style.visibility=op<.02?'hidden':'';$('compas').style.opacity=op;$('lectura').style.opacity=op;$('lectura').style.visibility=op<.02?'hidden':'';
 if(!enViaje(S.esc))return;
 $('arco').setAttribute('stroke-dasharray',(S.v*100).toFixed(1)+' 100');$('arco').style.opacity=S.v>0?1:0;$('bola').setAttribute('r',(11+S.v*20).toFixed(1));
 const activo=S.aprieta||S.destino!=null&&!S.cambio;
 let g=S.v<=0?(S.libre?'':S.esc==1?'Mantené para inhalar':S.esc==ULT?'Seguí respirando':'Inhalá de nuevo'):activo?(S.v<.93||S.auto||S.libre?'Inhalá':'Soltá'):S.cambio?'Exhalá':'Casi: mantené un poco más';
 if(S.libre){const s=Math.ceil(S.libre);g=(g||'Pausa')+' · '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
 if(g!=guiaPrev)$('guia').textContent=guiaPrev=g;contar()}
export let prev=0,lento=0;
export function cuadro(t){
 requestAnimationFrame(cuadro);const real=(t-prev)/1000;prev=t;if(document.hidden)return;const dt=Math.max(0,Math.min(.05,real));
 S.T+=dt*(calma?.25:1);S.giro+=dt*(calma?.25:1);S.mezcla=Math.min(1,S.mezcla+dt/2.6*(S.rapido>1?2:1));
 const c=S.T%10;S.pulso=c<4?.5-.5*Math.cos(c/4*Math.PI):.5+.5*Math.cos((c-4)/6*Math.PI);
 for(const i of[0,1])ptrS[i]=ptr[i]>5||ptrS[i]>5?ptr[i]:ptrS[i]+(ptr[i]-ptrS[i])*.12;
 respirar(dt);if(S.esc==QUI)lago(dt);if(S.esc==FLOR)flor(dt);if(S.esc<AYER&&S.dis>0)S.dis=Math.max(0,S.dis-dt/1.9);if(S.esc==UMB)umbral(dt);else if(S.esc>=AYER)portada(dt);
 if(S.esc==MUS){const n=musica.nivel(S.T);S.nivel+=(n-S.nivel)*Math.min(1,dt*(n>S.nivel?14:4));const o=MODOS[(Math.floor(S.T/14)+musica.actual()*3)%MODOS.length];S.modo=S.modo.map((x,i)=>x+(o[i]-x)*Math.min(1,dt*.8))}
 interfaz();if(gl){dibujar();
  /* si el equipo va justo, baja la cantidad de partículas sin cambiar la forma */
  if(real>.028&&real<.5)lento++;else lento=Math.max(0,lento-.5);if(lento>45&&S.cuantos>28000){S.cuantos=Math.floor(S.cuantos*.75);lento=0}}}
medir();
export const entradaDirecta=destinoDe(location.hash);
export const conPortada=!entradaDirecta;
if(gl){armar();lienzo.addEventListener('webglcontextlost',e=>e.preventDefault());lienzo.addEventListener('webglcontextrestored',()=>{armar();subir(S.esc)})}
else document.body.style.background='linear-gradient(#a9e0ea,#ffe6cf)';
/* las palabras de la portada se dibujan con Alegreya: se espera la letra, como mucho 2 segundos */
if(conPortada&&gl)await Promise.race([document.fonts.load('700 100px Alegreya','Ayer Mañana'),new Promise(r=>setTimeout(r,2000))]).catch(()=>{});
{const d=entradaDirecta||{i:UMB,vista:'inicio'};S.esc=S.de=d.i;S.vista=d.vista;S.lectura=d.lectura||''}
if(S.vista=='frases'&&enFrases(S.esc))S.cual=FRASES.findIndex(f=>f.e==S.esc-TIE);
if(conPortada&&gl){S.esc=S.de=calma?REGALO:AYER;cuadroPortada(S.esc);S.de=S.esc}else{subir(S.esc);pintarTexto()}
/* el botón Atrás del navegador vuelve al apartado anterior */
addEventListener('popstate',()=>{if(S.libre)terminar();const d=destinoDe(location.hash)||{i:UMB,vista:'inicio'};ir(d.i,d.vista,d.lectura)});
if(gl)calentar();
requestAnimationFrame(t=>{prev=t;cuadro(t)});

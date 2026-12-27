import {ESCENAS,ULT,QUI,enViaje,enFrases,MUS,FLOR,AYER,TIE,UMB} from '../escena/escenas.js';
import {S} from '../estado.js';
import {$,raiz,secc,calma} from '../util.js';
import {alientos} from '../escena/formas.js';
import {mostrarFrase} from '../apartados/frases.js';
import {mostrarLectura,LECTURAS} from '../apartados/lecturas.js';
import {pasaje} from '../apartados/quietud.js';
import {llegar} from '../apartados/umbral.js';
import {practica,mostrarPractica} from '../apartados/practicas.js';
import {empezar4} from '../apartados/bienvenida.js';
import {subir} from '../escena/motor.js';
import {verAuto} from '../apartados/viaje.js';
import {FRASES} from '../datos.js';
/* La página tiene tres puertas. Cada una abre un índice y, adentro, sus prácticas:
     Respirar    → la flor, prácticas, el viaje del aire, la quietud
     Reflexionar → frases, lecturas, preguntas
     Escuchar    → la música
   Una "vista" es lo que se lee; una "escena" es el paisaje de atrás. Varias vistas pueden compartir escena. */
const PUERTA={respirar:0,practicas:0,practica:0,flor:0,viaje:0,quietud:0,reflexionar:1,frases:1,lecturas:1,lectura:1,musica:2};
const ARRIBA={respirar:[UMB,'inicio'],practicas:[FLOR,'respirar'],practica:[FLOR,'practicas'],flor:[FLOR,'respirar'],viaje:[FLOR,'respirar'],quietud:[FLOR,'respirar'],reflexionar:[UMB,'inicio'],frases:[TIE,'reflexionar'],lecturas:[TIE,'reflexionar'],lectura:[TIE,'lecturas'],musica:[UMB,'inicio']};
const INDICES={
 inicio:['¿Qué necesitás ahora?','Elegí una puerta y entrá.'],
 respirar:['Respirar','«Todo respira, todo fluye y refluye.» Samael Aun Weor'],
 practicas:['Prácticas','Ejercicios guiados. La flor te marca el ritmo.'],
 reflexionar:['Reflexionar','Palabras para leer despacio y quedarse pensando.'],
 lecturas:['Lecturas','']};
/* vista que le corresponde a cada escena si no se pide otra */
export const vistaDe=i=>i==UMB?'inicio':i>=AYER?'portada':i==FLOR?'respirar':enViaje(i)?'viaje':i==QUI?'quietud':i==MUS?'musica':'frases';
const FIJAS={respirar:FLOR,practicas:FLOR,flor:FLOR,reflexionar:TIE,lecturas:TIE};
export function destinoDe(hash){
 const h=hash.replace(/^#/,'');if(!h)return null;
 if(h in FIJAS)return{i:FIJAS[h],vista:h};
 const l=LECTURAS[h.replace(/^lectura-/,'')];if(l&&h.startsWith('lectura-'))return{i:TIE+l.e,vista:'lectura',lectura:l.id};
 const p=h.startsWith('practica-')&&practica(h.slice(9));if(p)return{i:FLOR,vista:'practica',lectura:p.id};
 const i=ESCENAS.findIndex(e=>e.id==h);return i>0&&i<AYER?{i,vista:vistaDe(i)}:null}
const rutaDe=()=>S.vista=='inicio'||S.vista=='portada'?'':S.vista=='lectura'||S.vista=='practica'?'#'+S.vista+'-'+S.lectura:S.vista in FIJAS?'#'+S.vista:'#'+ESCENAS[S.esc].id;
let vistaPrev='';
export function pintarTexto(){
 const e=ESCENAS[S.esc],v=S.vista,fin=S.esc==ULT,cl=document.body.classList,indice=INDICES[v];
 cl.toggle('lago',v=='quietud');cl.toggle('viaje',v=='viaje');cl.toggle('leyendo',v=='lectura');cl.toggle('hojeando',v=='lecturas');cl.toggle('portada',v=='portada');
 $('lago').hidden=v!='quietud';$('pie').hidden=$('riel').hidden=v!='viaje';$('cita').hidden=v!='frases';$('disco').hidden=v!='musica';$('portada').hidden=v!='portada';
 $('umbral').hidden=v!='inicio';$('ejercicios').hidden=v!='practicas';$('ficha').hidden=v!='practica';$('practicas').hidden=v!='respirar';$('caminos').hidden=v!='reflexionar';$('estante').hidden=v!='lecturas';$('lectura').hidden=v!='lectura';
 $('final').hidden=!fin;$('firma').hidden=!fin;$('anclas').hidden=$('original').hidden=$('compas').hidden=$('abierta').hidden=true;$('texto').hidden=v=='lectura';
 
 $('texto').className=v=='frases'?'frase':v=='inicio'?'inicio':'';
 $('titulo').textContent=indice?indice[0]:fin&&!alientos.length?'Así florece la calma':e.h;
 $('parrafo').textContent=indice?indice[1]:fin?(alientos.length?'Cada pétalo es un aliento tuyo en esta página, con su ritmo. ':'Así se ve una respiración tranquila: cada pétalo, un aliento. ')+'Podés volver a hacerlo donde estés.':e.x;
 $('parrafo').hidden=!$('parrafo').textContent&&v!='quietud'&&v!='frases';
 raiz.style.setProperty('--ink',e.tinta);raiz.style.setProperty('--bg',e.cielo[e.luz&&S.esc!=QUI&&S.esc!=TIE+1?1:0]);
 document.querySelector('meta[name=theme-color]').content=e.cielo[0];
 secc.forEach((b,i)=>i==PUERTA[v]?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 [...$('riel').children].forEach((b,i)=>i+1==S.esc?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
 const h=rutaDe(),clave=v+S.lectura;
 /* cambiar de apartado suma un paso al historial; avanzar dentro de uno, no */
 try{if(h!=location.hash)history[vistaPrev&&clave!=vistaPrev&&v!='portada'?'pushState':'replaceState'](null,'',h||location.pathname+location.search)}catch(_){}
 vistaPrev=clave;
 S.guiado=0;
 if(v=='frases')mostrarFrase();
 if(v=='lectura')mostrarLectura(S.lectura);
 if(v=='quietud'){S.agita=1;S.veces=0;pasaje(0)}
 if(v=='practica')mostrarPractica(S.lectura);
 if(v=='inicio')llegar();
 if(v=='flor')empezar4();
}
/* entrada suave cuando cambia el texto pero no el paisaje */
function aparecer(){if(calma)return;const c=S.vista=='lectura'?[$('lectura')]:[...$('texto').children].filter(x=>!x.hidden);
 c.forEach((x,i)=>x.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:520,delay:i*70,easing:'ease-out',fill:'backwards'}))}
export function poner(i){S.dis=0;S.de=S.esc;S.esc=i;S.mezcla=0;S.vista=S.sigVista||vistaDe(i);S.sigVista=null;subir(i);pintarTexto()}
export function ir(i,vista=vistaDe(i),lectura=''){
 if(i<0||i>MUS&&i!=UMB||S.libre)return;
 const conId=vista=='lectura'||vista=='practica';if(conId||i!=S.esc)S.lectura=lectura;
 if(i==S.esc&&S.destino==null){if(vista==S.vista&&!conId)return;S.lectura=lectura;S.vista=vista;pintarTexto();aparecer();return}
 S.sigVista=vista;S.destino=i;S.rapido=4.2;S.cambio=false;S.auto=false;verAuto()}
export function subirNivel(){const a=ARRIBA[S.vista];if(a)ir(...a)}
secc.forEach((b,i)=>b.onclick=()=>ir(...[[FLOR,'respirar'],[TIE,'reflexionar'],[MUS]][i]));
$('marca').onclick=()=>ir(UMB);
/* las tres listas comparten el mismo mecanismo: data-ir dice adónde lleva cada renglón */
const LLEVA={practicas:()=>ir(FLOR,'practicas'),
 flor:()=>ir(FLOR,'flor'),viaje:()=>ir(1),quietud:()=>ir(QUI),
 frases:()=>{if(FRASES[S.cual].pregunta)S.cual=0;ir(TIE+FRASES[S.cual].e)},lecturas:()=>ir(TIE,'lecturas'),
 pregunta:()=>{const p=FRASES.flatMap((f,k)=>f.pregunta&&k!=S.cual?[k]:[]);S.cual=p[Math.floor(Math.random()*p.length)];ir(TIE+FRASES[S.cual].e)}};
for(const b of document.querySelectorAll('[data-ir]'))b.onclick=()=>LLEVA[b.dataset.ir]();
$('riel').innerHTML=ESCENAS.slice(1,QUI).map(e=>`<button aria-label="${e.n}"><span>${e.n}</span><i></i></button>`).join('');
[...$('riel').children].forEach((b,i)=>b.onclick=()=>ir(i+1));

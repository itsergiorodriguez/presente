import {ESCENAS,ULT,QUI,enViaje,enFrases,MUS,FLOR,AYER,TIE} from '../escena/escenas.js';
import {S} from '../estado.js';
import {$,raiz,secc} from '../util.js';
import {alientos} from '../escena/formas.js';
import {mostrarFrase} from '../apartados/frases.js';
import {pasaje} from '../apartados/quietud.js';
import {subir} from '../escena/motor.js';
import {verAuto} from '../apartados/viaje.js';
import {FRASES} from '../datos.js';
export function pintarTexto(){
 const e=ESCENAS[S.esc],fin=S.esc==ULT,cl=document.body.classList;
 cl.toggle('lago',S.esc==QUI);cl.toggle('viaje',enViaje(S.esc));
 $('lago').hidden=S.esc!=QUI;$('pie').hidden=!enViaje(S.esc);$('riel').hidden=!enViaje(S.esc);$('cita').hidden=!enFrases(S.esc);$('disco').hidden=S.esc!=MUS;
 $('final').hidden=!fin;$('firma').hidden=!fin;$('anclas').hidden=true;$('original').hidden=true;$('compas').hidden=true;$('texto').hidden=false;$('abierta').hidden=true;$('llegada').hidden=S.esc!=FLOR;
 cl.toggle('portada',S.esc>=AYER);$('portada').hidden=S.esc<AYER;
 $('marca').style.visibility=S.esc==FLOR?'hidden':'';
 $('texto').className=enFrases(S.esc)?'frase':S.esc==FLOR?'inicio':'';
 $('titulo').textContent=fin&&!alientos.length?'Así florece la calma':e.h;
 $('parrafo').textContent=fin?(alientos.length?'Cada pétalo es un aliento tuyo en esta página, con su ritmo. ':'Así se ve una respiración tranquila: cada pétalo, un aliento. ')+'Podés volver a hacerlo donde estés.':e.x;
 raiz.style.setProperty('--ink',e.tinta);raiz.style.setProperty('--bg',e.cielo[e.luz&&S.esc!=QUI&&S.esc!=TIE+1?1:0]);
 document.querySelector('meta[name=theme-color]').content=e.cielo[0];
 const s=S.esc==FLOR?0:enFrases(S.esc)?1:S.esc==MUS?2:S.esc==QUI?3:4;
 secc.forEach((b,i)=>i==s?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 [...$('riel').children].forEach((b,i)=>i+1==S.esc?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
 try{history.replaceState(null,'',S.esc&&S.esc<AYER?'#'+e.id:location.pathname+location.search)}catch(_){}
 if(enFrases(S.esc))mostrarFrase();
 if(S.esc==QUI){S.agita=1;S.veces=0;pasaje(0)}
 if(S.esc==FLOR){S.guiado=0;S.abre=.3}
}
export function poner(i){S.dis=0;S.de=S.esc;S.esc=i;S.mezcla=0;subir(i);pintarTexto()}
export function ir(i){if(i==S.esc||i<0||i>MUS||S.libre)return;S.destino=i;S.rapido=3.2;S.cambio=false;S.auto=false;verAuto()}
secc.forEach((b,i)=>b.onclick=()=>i==1?(enFrases(S.esc)||ir(TIE+FRASES[S.cual].e)):i==4?(enViaje(S.esc)||ir(1)):ir([FLOR,,MUS,QUI][i]));
$('marca').onclick=()=>ir(FLOR);
$('riel').innerHTML=ESCENAS.slice(1,QUI).map(e=>`<button aria-label="${e.n}"><span>${e.n}</span><i></i></button>`).join('');
[...$('riel').children].forEach((b,i)=>b.onclick=()=>ir(i+1));

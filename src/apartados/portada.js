import {$,calma,rampa} from '../util.js';
import {poner} from '../apartados/navegacion.js';
import {S} from '../estado.js';
import {REGALO,AYER,MANANA,FLOR} from '../escena/escenas.js';
/* ---------- PORTADA: ayer, mañana y el regalo ---------- */
export function decir(oculto,visible,chico){const t=$('ptexto');t.textContent='';if(oculto){const s=document.createElement('span');s.className='oculto';s.textContent=oculto+' ';t.append(s)}t.append(visible);if(chico){const m=document.createElement('small');m.textContent=chico;t.append(m)}
 if(!calma)t.animate([{opacity:0},{opacity:1}],{duration:1400,fill:'backwards',delay:500})}
export function cuadroPortada(i){poner(i);S.dis=1;S.pt=0;S.abre=0;S.abriendo=false;$('abrirlo').hidden=i!=REGALO;$('saltar').hidden=false;
 i==AYER?decir('Ayer','ya pasó'):i==MANANA?decir('Mañana','todavía no llegó'):decir('','Hoy está en tus manos','Por eso se llama presente')}
export function portada(dt){
 S.pt+=dt;
 if(S.esc==AYER){S.dis=S.pt<2.7?1-rampa(0,1.3,S.pt):rampa(2.7,4.7,S.pt);if(S.pt>4.7)cuadroPortada(MANANA)}
 else if(S.esc==MANANA){S.dis=S.pt<3?1-.94*rampa(0,2,S.pt):.06+.94*rampa(3,4.8,S.pt);if(S.pt>4.8)cuadroPortada(REGALO)}
 else if(!S.abriendo)S.dis=1-rampa(0,1.7,S.pt);
 else{S.dis=0;S.abre=Math.min(1,S.pt/2.1);if(S.pt>2.2)aLaFlor()}}
export function aLaFlor(){poner(FLOR);S.dis=1;S.abre=.3}
$('abrirlo').onclick=()=>{if(S.abriendo)return;S.abriendo=true;S.pt=0;$('abrirlo').hidden=$('saltar').hidden=true;$('ptexto').textContent='';try{navigator.vibrate&&navigator.vibrate(24)}catch(_){}};
$('saltar').onclick=aLaFlor;

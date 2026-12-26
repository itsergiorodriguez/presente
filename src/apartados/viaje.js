import {alientos} from '../escena/formas.js';
import {$} from '../util.js';
import {S} from '../estado.js';
import {ir,poner} from '../apartados/navegacion.js';
import {FLOR,ULT,ESCENAS} from '../escena/escenas.js';
/* ---------- VIAJE: respirar para avanzar ---------- */
export const guardar=a=>{if(a.length>4)alientos.push({d:a.length,w:Array.from({length:80},(_,i)=>+a[Math.floor(i/80*a.length)].toFixed(3))})};
export function verAuto(){$('solo').setAttribute('aria-pressed',S.auto||!!S.libre);$('solo').textContent=S.libre?'Terminar':S.auto?'Respirar yo':'Que respire sola'}
$('solo').onclick=()=>{if(S.libre)return terminar();S.auto=!S.auto;S.espera=0;verAuto()};
$('cinco').onclick=()=>{S.libre=300;S.espera=1.5;document.body.classList.add('quieto');verAuto()};
$('otra').onclick=()=>{alientos.length=0;ir(FLOR,'respirar')};
export function terminar(){S.libre=0;S.aprieta=false;document.body.classList.remove('quieto');verAuto();if(S.esc!=ULT)ir(ULT)}
export function respirar(dt){
 const antes=S.v;let sube=S.aprieta;
 if(S.libre){S.libre=Math.max(0,S.libre-dt);if(!S.libre&&S.v<.02)return terminar();if(!S.libre)S.libre=.001}
 if(S.destino!=null)sube=!S.cambio;
 else if(S.auto||S.libre){if(S.v<=0&&!S.aprieta){S.espera-=dt;if(S.auto&&S.esc==ULT){S.auto=false;verAuto()}else if(S.espera<=0&&S.libre!=.001)S.aprieta=true}if(S.v>=1){S.aprieta=false;S.espera=S.libre?.6:ESCENAS[S.esc].x.length/22}sube=S.aprieta}
 S.v=Math.min(1,Math.max(0,S.v+(sube?dt/4:-dt/6)*S.rapido));
 if(S.v>0&&S.destino==null&&!S.libre)S.actual.push(S.v);
 if(S.v>=.93&&!S.cambio){S.cambio=true;
  if(S.destino!=null)poner(S.destino);
  else{try{navigator.vibrate&&navigator.vibrate(18)}catch(_){}
   if(S.libre)poner(1+S.esc%(ULT-1));
   else if(S.esc<ULT){if(S.esc==ULT-1){const n=Math.round(S.actual.length*1.5);guardar([...S.actual,...Array.from({length:n},(_,i)=>1-i/n)])}poner(S.esc+1);if(S.esc==ULT)S.actual.ya=true}}}
 if(S.v<=0&&antes>0){if(S.cambio&&S.destino==null&&!S.libre&&!S.actual.ya)guardar(S.actual);S.actual=[];S.cambio=false;if(S.destino!=null){S.destino=null;S.rapido=1}}
}
export const nf=new Intl.NumberFormat('es-AR');
export let anio=0;
$('anio').oninput=()=>{const d=$('anio').value.replace(/\D/g,'');if(d!=$('anio').value)$('anio').value=d;const h=new Date().getFullYear();anio=+d>=h-120&&+d<=h?+d:0;$('caja').hidden=!anio};
export function contar(){if(anio&&S.esc==ULT){const s=nf.format(Math.floor((Date.now()-new Date(anio,0,1))/864e5*20000));if($('cuenta').textContent!=s)$('cuenta').textContent=s}}

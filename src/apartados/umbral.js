import {S} from '../estado.js';
import {$,calma,rampa} from '../util.js';
import {UMB,FLOR,TIE,MUS} from '../escena/escenas.js';
import {lugar} from '../escena/motor.js';
import {poner,ir} from '../apartados/navegacion.js';
/* ---------- EL UMBRAL: tres puertas ----------
   Se entreabren cuando alguien se acerca. Al elegir una, se abre del todo y la cámara la atraviesa.
   Las que ya se visitaron quedan entornadas, con luz. */
const DESTINO=[[FLOR,'respirar'],[TIE,'reflexionar'],[MUS,'musica']];
const hojas=[...$('umbral').querySelectorAll('[data-puerta]')];
let cerca=-1,entra=-1,t=0,vistas=[];
try{vistas=JSON.parse(sessionStorage.getItem('puertas'))||[]}catch(_){}
const marcar=()=>hojas.forEach((b,k)=>b.classList.toggle('vista',vistas.includes(k)));marcar();
export const separa=()=>S.vert?.76:.95;
/* cada botón se apoya justo sobre su puerta dibujada */
export function ubicar(){
 const W=innerWidth,H=innerHeight,asp=W/H,[oy,ev]=S.vert?lugar(UMB):[-.06,1],m=S.vert?Math.min(1,asp*1.35):1,f=2.75/3.6*m*ev*.93,alto=S.vert?1.35:1;
 hojas.forEach((b,k)=>{const x=(k-1)*separa()*f/asp,w=Math.min(.74*f/asp,separa()*f/asp),h=1.52*alto*f;
  b.style.left=((x-w/2+1)/2*W)+'px';b.style.width=(w/2*W)+'px';b.style.top=((1-oy-h/2)/2*H)+'px';b.style.setProperty('--alto',(h/2*H)+'px')})}
addEventListener('resize',ubicar);
hojas.forEach((b,k)=>{
 b.onpointerenter=b.onfocus=()=>{cerca=k};b.onpointerleave=b.onblur=()=>{if(cerca==k)cerca=-1};
 b.onclick=()=>{if(entra>=0||S.destino!=null)return;if(!vistas.includes(k))vistas.push(k);try{sessionStorage.setItem('puertas',JSON.stringify(vistas));navigator.vibrate&&navigator.vibrate(20)}catch(_){}
  marcar();if(calma)return ir(...DESTINO[k]);entra=k;t=0;document.body.classList.add('entrando')}});
export function llegar(){entra=-1;t=0;S.ent=0;document.body.classList.remove('entrando');ubicar()}
export function umbral(dt){
 S.pu=S.pu.map((v,k)=>{const reposo=(vistas.includes(k)?.26:.07)+.045*Math.sin(S.T*.7+k*2.1),meta=entra==k?1:entra>=0?0:cerca==k?.55:reposo;return v+(meta-v)*Math.min(1,dt*(entra==k?3.4:2.6))});
 if(S.dis>0)S.dis=Math.max(0,S.dis-dt/2);
 if(entra<0)return;
 t+=dt;S.entX=(entra-1)*separa();S.ent=rampa(.45,2.15,t);
 if(t>1.95){const[i,v]=DESTINO[entra];S.sigVista=v;poner(i);S.ent=0;S.dis=1;llegar()}}

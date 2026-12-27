import PRACTICAS from '../contenido/practicas.json';
import {S} from '../estado.js';
import {$,raiz} from '../util.js';
import {FLOR} from '../escena/escenas.js';
import {ir} from '../apartados/navegacion.js';
/* ---------- PRÁCTICAS GUIADAS: se definen en src/contenido/practicas.json ---------- */
export const practica=id=>PRACTICAS.find(p=>p.id==id);
let actual=null,serie=[],paso=0,seg=0;
$('practicasLista').onclick=e=>{const b=e.target.closest('[data-id]');if(b)ir(FLOR,'practica',b.dataset.id)};
export function mostrarPractica(id,fin){
 actual=practica(id);$('titulo').textContent=fin?'Quedate un momento así':actual.nombre;
 $('parrafo').textContent=fin?'No hagas nada todavía. Notá qué cambió en el cuerpo.':actual.como;
 $('pCita').textContent='«'+actual.cita+'»';$('pFuente').textContent=actual.autor+'. '+actual.fuente;
 $('pNota').textContent=(actual.nota?actual.nota+' ':'')+'Sin forzar: si te mareás, pará.';$('pNota').hidden=!!fin;
 $('pEmpezar').textContent=fin?'Otra vez':'Empezar'}
$('pEmpezar').onclick=()=>{serie=Array.from({length:actual.vueltas},()=>actual.pasos).flat();paso=0;seg=-1.5;S.guiado=2;
 $('texto').hidden=true;$('compas').hidden=false;$('palabra').textContent='';$('apoyo').textContent='Preparate'};
$('pOtras').onclick=()=>ir(FLOR,'practicas');
export function terminarPractica(){S.guiado=0;$('compas').hidden=true;$('texto').hidden=false;mostrarPractica(actual.id,true)}
export function correr(dt){
 seg+=dt;if(seg<0){S.abre+=(.14-S.abre)*Math.min(1,dt*3);return}
 let p=serie[paso];if(seg>=p.segundos){seg-=p.segundos;paso++;if(paso>=serie.length)return terminarPractica();p=serie[paso]}
 const c=.5-.5*Math.cos(seg/p.segundos*Math.PI),b=p.aire=='entra'?c:1-c;
 S.abre+=(.14+.84*b-S.abre)*Math.min(1,dt*4);
 if($('palabra').textContent!=p.palabra)$('palabra').textContent=p.palabra;if($('apoyo').textContent!=p.apoyo)$('apoyo').textContent=p.apoyo;
 raiz.style.setProperty('--v',b.toFixed(3))}

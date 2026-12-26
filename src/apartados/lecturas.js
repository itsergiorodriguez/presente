import {$} from '../util.js';
import {S} from '../estado.js';
import {TIE} from '../escena/escenas.js';
import {ir} from '../apartados/navegacion.js';
/* ---------- LECTURAS: los textos ya vienen armados en el HTML, desde src/contenido/lecturas ---------- */
const ELEM=['tierra','agua','fuego','aire'];
const hojas=[...document.querySelectorAll('#lectura article')];
export const LECTURAS=Object.fromEntries(hojas.map(a=>[a.dataset.id,{id:a.dataset.id,e:ELEM.indexOf(a.dataset.elemento)}]));
const abrir=id=>ir(TIE+LECTURAS[id].e,'lectura',id);
export function mostrarLectura(id){
 hojas.forEach(a=>a.hidden=a.dataset.id!=id);$('lectura').scrollTop=0;$('lectura').focus({preventScroll:true});$('compartir').textContent='Compartir';
 const k=hojas.findIndex(a=>a.dataset.id==id),s=hojas[(k+1)%hojas.length];$('otraLectura').textContent='Seguir con «'+s.dataset.titulo+'»';$('otraLectura').onclick=()=>abrir(s.dataset.id)}
$('estanteLista').onclick=e=>{const b=e.target.closest('[data-id]');if(b)abrir(b.dataset.id)};
$('temas').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 for(const x of $('temas').children)x.setAttribute('aria-pressed',x==b);
 for(const x of $('estanteLista').children)x.hidden=!!b.dataset.t&&x.dataset.t!=b.dataset.t;$('estanteLista').scrollTop=0};
$('volverLecturas').onclick=()=>ir(TIE,'lecturas');
$('compartir').onclick=async()=>{
 const a=hojas.find(x=>x.dataset.id==S.lectura),url=location.origin+'/#lectura-'+S.lectura;
 try{if(navigator.share)await navigator.share({title:a.dataset.titulo,url});else{await navigator.clipboard.writeText(url);$('compartir').textContent='Enlace copiado'}}catch(_){}};

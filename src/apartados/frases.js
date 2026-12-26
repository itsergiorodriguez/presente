import {$,calma} from '../util.js';
import {ELEMENTOS,FRASES} from '../datos.js';
import {S,leidas} from '../estado.js';
import {TIE,QUI} from '../escena/escenas.js';
import {ir} from '../apartados/navegacion.js';
/* ---------- FRASES ---------- */
$('elementos').innerHTML=ELEMENTOS.map(([n])=>`<button>${n}</button>`).join('');
[...$('elementos').children].forEach((b,i)=>b.onclick=()=>{S.cual=FRASES.findIndex(f=>f.e==i);TIE+i==S.esc?mostrarFrase():ir(TIE+i)});
$('florcita').innerHTML=FRASES.map((_,i)=>`<path d="M0-13C-6-24-5-40 0-47 5-40 6-24 0-13Z" transform="rotate(${i*360/FRASES.length})" fill="currentColor" opacity=".22"/>`).join('')+'<circle r="8" fill="currentColor"/>';
export function mostrarFrase(){
 const f=FRASES[S.cual];leidas.add(S.cual);
 $('titulo').textContent=f.t;$('original').hidden=!f.o;$('original').textContent=f.o||'';$('original').lang=f.l||'es';
 const p=$('parrafo');p.textContent='';$('texto').classList.toggle('pregunta',!!f.pregunta);
 if(f.pregunta)p.textContent='Una pregunta para vos. No hace falta contestarla ahora: llevátela.';
 else{const b=document.createElement('b'),a=document.createElement('a');b.textContent=f.q+'. ';a.textContent=f.d;a.href=f.u;a.target='_blank';a.rel='noopener';p.append(b,a)}
 [...$('elementos').children].forEach((c,k)=>c.setAttribute('aria-pressed',k==f.e));
 $('previa').disabled=!S.cual;$('previa').style.opacity=S.cual?1:.35;$('sigue').textContent=S.cual==FRASES.length-1?'Ir a la quietud':'Siguiente';
 [...$('florcita').querySelectorAll('path')].forEach((x,i)=>x.setAttribute('opacity',leidas.has(i)?1:.22));$('florcita').setAttribute('aria-label',leidas.size+' de '+FRASES.length+' pétalos');
 if(!calma)[$('titulo'),$('original'),p].forEach((x,i)=>x.animate([{opacity:0,transform:'translateY(10px)'},{opacity:x==$('original')?.82:1,transform:'none'}],{duration:1100,delay:i*260,easing:'ease-out',fill:'backwards'}))}
export function mover1(d){const n=S.cual+d;if(n<0)return;if(n>=FRASES.length){ir(QUI);return}S.cual=n;const s=TIE+FRASES[n].e;s==S.esc?mostrarFrase():ir(s)}
$('sigue').onclick=()=>mover1(1);
$('previa').onclick=()=>mover1(-1);
$('refs').innerHTML=FRASES.filter(f=>!f.pregunta).map(f=>`<p>«${f.t}» <b>${f.q}.</b> <a href="${f.u}" target="_blank" rel="noopener">${f.d}</a>.</p>`).join('');

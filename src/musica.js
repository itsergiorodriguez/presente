/* Reproductor de grabaciones reales. La lista está en contenido/musica.json. */
import PIEZAS from './contenido/musica.json';
const GRUPOS=[['piano','Piano'],['cuerdas','Cuerdas'],['orquesta','Orquesta'],['oriente','Oriente']];
const PAUSA='M7 5h4v14H7zM13 5h4v14h-4z',PLAY='M7 4l13 8-13 8z';
export function crearMusica($){
 const audio=new Audio();audio.crossOrigin='anonymous';audio.preload='none';
 const lista=PIEZAS;let i=-1,grupo='piano',ac,oido,nivelador,datos,fallos=0;
 const min=s=>Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');
 /* En iPhone y iPad el audio va directo, para que siga con la pantalla apagada; ahí la arena se mueve sola. */
 const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1;
 function escuchar(){if(ios||ac)return;try{ac=new(window.AudioContext||webkitAudioContext)();oido=ac.createAnalyser();oido.fftSize=1024;datos=new Float32Array(1024);nivelador=ac.createGain();const tope=ac.createDynamicsCompressor();tope.threshold.value=-10;tope.ratio.value=6;ac.createMediaElementSource(audio).connect(nivelador).connect(tope).connect(oido);oido.connect(ac.destination)}catch(_){oido=null}}
 function dibujar(){
  $('grupos').innerHTML=GRUPOS.map(([g,n])=>`<button data-g="${g}" aria-pressed="${g==grupo}">${n}</button>`).join('');
  $('lista').innerHTML=lista.map((p,k)=>p.grupo==grupo?`<button class="tema" data-i="${k}" aria-pressed="${k==i}"><b>${p.titulo}</b><i>${min(p.segundos)}</i><span>${p.autor}. ${p.interprete}</span></button>`:'').join('')}
 function estado(){const s=!audio.paused&&i>=0;$('icono').setAttribute('d',s?PAUSA:PLAY);$('toca').setAttribute('aria-label',s?'Pausar':'Reproducir');$('sonar').textContent=s?'Pausar música':'Poner música';$('sonar').setAttribute('aria-pressed',s)}
 function tocar(k){
  escuchar();if(ac&&ac.state=='suspended')ac.resume();
  if(k==i){audio.paused?audio.play().catch(()=>{}):audio.pause();return}
  i=(k+lista.length)%lista.length;const p=lista[i];audio.src=p.src;const g=p.ganancia||1;/* empareja el volumen entre grabaciones */if(nivelador){nivelador.gain.value=g;audio.volume=1}else audio.volume=Math.min(1,.7*g);audio.play().catch(e=>{if(e.name=='NotAllowedError')estado()});
  $('barra').hidden=false;document.body.classList.add('conbarra');$('sTitulo').textContent=p.titulo;$('sQuien').textContent=p.autor+'. '+p.interprete;$('avance').value=0;dibujar();
  if('mediaSession'in navigator)try{navigator.mediaSession.metadata=new MediaMetadata({title:p.titulo,artist:p.interprete,album:'Presente'})}catch(_){}}
 const sig=()=>tocar(i+1);
 audio.onplay=audio.onpause=estado;audio.onplaying=()=>{fallos=0};audio.onended=sig;
 audio.ontimeupdate=()=>{if(audio.duration)$('avance').value=audio.currentTime/audio.duration*1000};
 audio.onerror=()=>{if(i<0)return;if(/claude/.test(location.hostname+document.referrer)){$('sQuien').textContent='La música suena en la página publicada, no en esta vista previa.';estado();return}
  $('sQuien').textContent='Esta grabación no cargó.';if(++fallos<3)setTimeout(sig,1500);else estado()};
 $('avance').oninput=()=>{if(audio.duration)audio.currentTime=$('avance').value/1000*audio.duration};
 $('toca').onclick=()=>tocar(i<0?0:i);$('proxima').onclick=sig;$('sonar').onclick=()=>tocar(i<0?0:i);
 $('grupos').onclick=e=>{const b=e.target.closest('button');if(b){grupo=b.dataset.g;dibujar();$('lista').scrollTop=0}};
 $('lista').onclick=e=>{const b=e.target.closest('.tema');if(!b)return;const y=$('lista').scrollTop,k=+b.dataset.i;tocar(k);$('lista').scrollTop=y;$('lista').querySelector(`[data-i="${k}"]`)?.focus({preventScroll:true})};
 if('mediaSession'in navigator)try{navigator.mediaSession.setActionHandler('nexttrack',sig);navigator.mediaSession.setActionHandler('previoustrack',()=>tocar(i-1))}catch(_){}
 dibujar();
 $('discos').innerHTML=lista.map(p=>`<p><b>${p.titulo}</b>. ${p.autor}. ${p.interprete}. <a href="${p.archivo}" target="_blank" rel="noopener">${p.licencia}</a>.</p>`).join('');
 return{empezar(){if(i<0)tocar(0);else if(audio.paused)tocar(i)},actual:()=>Math.max(0,i),
  nivel(T){if(audio.paused||i<0)return 0;if(!oido)return .3+.2*Math.sin(T*1.7)*Math.sin(T*.6);oido.getFloatTimeDomainData(datos);let s=0;for(const x of datos)s+=x*x;return Math.min(1,Math.sqrt(s/1024)*6)}}}

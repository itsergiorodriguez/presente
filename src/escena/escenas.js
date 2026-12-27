import {$} from '../util.js';
import VIAJE from '../contenido/viaje.json';
const viaje=id=>{const v=VIAJE.find(x=>x.id==id);return[v.nombre,v.titulo,v.texto]};
/* ---------- ESCENAS ----------
 cielo: [arriba, abajo] · tinta: letra · p: rampa de 3 colores de partículas · luz: 0 suman luz, 1 pintan
 m: movimiento (ver sombreadores.js) · giro, vaiven, inc: rotación · dx: lugar · esc: escala · t: tamaño · a: opacidad */
export const E=(id,n,h,x,cielo,tinta,p,luz,m,giro,vaiven,inc,dx,esc,t,a)=>({id,n,h,x,cielo,tinta,p,luz,m,giro,vaiven,inc,dx,esc,t,a});
export const ESCENAS=[
 E('flor','Flor','Presente',$('parrafo').textContent,['#a9e0ea','#ffe6cf'],'#2b2350',['#ffb42e','#f4577c','#7b57df'],1,10,.05,.1,-.72,.44,1,.9,.62),
 E('pulmones',...viaje('pulmones'),['#2a0f2e','#7a2740'],'#fff0e6',['#fff1dc','#ff9d7a','#ff5a6e'],0,0,0,.45,0,.36,1,.85,.5),
 E('alveolos',...viaje('alveolos'),['#5c1838','#c8475a'],'#fff3ea',['#ffd9c4','#ff8fa0','#8d6bff'],0,0,.1,0,.2,.36,1,.8,.42),
 E('sangre',...viaje('sangre'),['#3d0614','#8f1020'],'#ffeee6',['#ff2f3f','#ff6a55','#ffc7a8'],0,2,0,.08,.08,0,1,.95,.6),
 E('arbol',...viaje('arbol'),['#ffd9a8','#fdf0cf'],'#23301f',['#4a2c1c','#3f7a35','#8fb31f'],1,0,.07,0,.06,.36,1,.95,.6),
 E('oceano',...viaje('oceano'),['#02344a','#00141f'],'#e8fbf4',['#1fa7b8','#5cf0c4','#e6ff9a'],0,3,0,.06,.2,0,1,.85,.5),
 E('planeta',...viaje('planeta'),['#04060f','#0b1f4a'],'#eef4ff',['#1d4fb8','#ffe9b8','#8fe3ff'],0,4,.12,0,.32,.36,.94,.85,.75),
 E('todos',...viaje('todos'),['#ffb59a','#ffe3cf'],'#3a1230',['#5a1846','#c22f5b','#f06a2a'],1,6,0,.12,0,.42,.68,.85,.6),
 E('hoy',...viaje('hoy'),['#b58a4a','#5d4a3c'],'#fff6e2',['#1d1714','#2e2521','#4a3a30'],1,5,0,.1,.04,0,1,1.1,.5),
 E('vos',...viaje('vos'),['#8fd0f5','#fff3d6'],'#14264a',['#ff8a3c','#ec3f74','#4a3fc4'],1,0,0,.25,0,.38,1,.85,.55),
 E('quietud','Quietud','','',['#0c2a30','#b1553d'],'#fff3df',['#071a1f','#27494a','#ffdf9e'],1,7,0,.03,0,.36,1,.95,.72),
 E('tierra','Tierra','','',['#f6e3c3','#e0a96b'],'#3b1c0e',['#7d4423','#d49a5c','#fff2d6'],1,11,0,.05,-.62,.42,.86,.95,.75),
 E('agua','Agua','','',['#0b5a78','#2f9fa6'],'#f1fffb',['#c9fbf1','#ff8fbd','#fff4d8'],1,12,.04,.08,-.5,.42,1,1,.95),
 E('fuego','Fuego','','',['#2c0a1a','#8e2618'],'#fff0da',['#e8371c','#ff9d2a','#fff3c4'],0,13,.15,0,.05,.42,.98,.95,.4),
 E('aire','Aire','','',['#4aa0e2','#c9eaf8'],'#0c2446',['#2f6f3c','#ffffff','#fffdf0'],1,14,.05,.1,.05,.36,1,.95,.8),
 E('musica','Música','Música para volver','',['#f6c64f','#ea9436'],'#2c0d18',['#3b0f1f','#8a1f2c','#fff4d2'],1,9,0,.12,.92,.5,.86,.8,.75),
 E('ayer','','','',['#dca58c','#f8dfc4'],'#4a2118',['#6b2f22','#9c4f33','#c97d4e'],1,15,0,.04,0,0,1.5,.95,.8),
 E('manana','','','',['#a9b6e6','#eee6f7'],'#2a2560',['#4b4fa8','#7a78c9','#ffffff'],1,15,0,.04,0,0,1.5,.95,.7),
 E('regalo','','','',['#a9e0ea','#ffe6cf'],'#2b2350',['#ffb42e','#f4577c','#7b57df'],1,16,0,.1,-.38,0,.84,.9,.72),
 E('umbral','','','',['#a9e0ea','#ffe6cf'],'#2b2350',['#4a3aa8','#f4577c','#ffab2e'],1,17,0,.04,0,0,.93,.85,.72)
];
export const AYER=16,MANANA=17,REGALO=18,UMB=19;
/* portada: dispersión, reloj y apertura */
export const FLOR=0,ULT=9,QUI=10,TIE=11,MUS=15;
export const enFrases=i=>i>=TIE&&i<MUS, enViaje=i=>i>0&&i<=ULT;
export const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
for(const e of ESCENAS){e.C=e.cielo.map(rgb);e.P=e.p.map(rgb)}

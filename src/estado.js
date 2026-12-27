import {N} from './escena/formas.js';
/* Estado compartido. Cada módulo lee y escribe acá, nunca en variables sueltas. */
export const S={
 cuantos:N,
 dis:0,
 pt:0,
 abriendo:false,
 esc:0,
 de:0,
 mezcla:1,
 v:0,
 aprieta:false,
 auto:false,
 cambio:false,
 destino:null,
 rapido:1,
 espera:0,
 actual:[],
 libre:0,
 T:0,
 giro:0,
 vert:false,
 dpr:1,
 abre:.3,
 agita:1,
 pulso:0,
 pas:0,
 tp:0,
 quieto:0,
 veces:0,
 verQ:0,
 nivel:0,
 modo:[3,5,1],
 guiado:0,
 tg:0,
 cual:0,
 vista:'portada',
 sigVista:null,
 lectura:'',
 pu:[0,0,0],
 ent:0,
 entX:0
};
/* ---------- ESTADO ---------- */

/* vista: qué apartado se está mostrando sobre la escena · sigVista: el que sigue al terminar el cambio */
/* guiado: segundos de la bienvenida · cual: frase actual */
export const ptr=[9,9],ptrS=[9,9],leidas=new Set();

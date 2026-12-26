/* Junta los contenidos de src/contenido en el orden en que se recorren.
   Al terminar cada elemento aparece su pregunta. */
import elementos from './contenido/elementos.json';
import frases from './contenido/frases.json';
export const ELEMENTOS=elementos.map(e=>[e.nombre,e.sentido]);
export const FRASES=elementos.flatMap((el,e)=>[
 ...frases.filter(f=>f.elemento==el.id).map(f=>({e,t:f.texto,o:f.original,l:f.idioma,q:f.autor,d:f.fuente,u:f.enlace})),
 {e,t:el.pregunta,pregunta:true}]);

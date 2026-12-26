// Opcional: guarda las grabaciones dentro del proyecto (public/musica) y actualiza la lista.
// Así la página no depende de Wikimedia. Uso: npm run musica
import {readFile,writeFile,mkdir,access} from 'node:fs/promises';
const dir=new URL('../public/',import.meta.url),lista=new URL('../src/contenido/musica.json',import.meta.url);
const d=JSON.parse(await readFile(lista,'utf8'));await mkdir(new URL('musica/',dir),{recursive:true});
let mal=0;
for(const p of d){
 if(!p.src.startsWith('http')){console.log('ya está  ',p.titulo);continue}
 const nombre=`musica/${p.id}.mp3`,destino=new URL(nombre,dir);
 try{await access(destino)}catch{
  try{
   const r=await fetch(p.src,{headers:{'User-Agent':'Presente/1.0'}});
   if(!r.ok)throw new Error('HTTP '+r.status);
   const b=Buffer.from(await r.arrayBuffer());
   if(b.length>25*1024*1024){console.log('muy grande para Cloudflare, queda en línea:',p.titulo);continue}
   await writeFile(destino,b);await new Promise(s=>setTimeout(s,1200));
  }catch(e){mal++;console.log('NO se pudo',p.titulo,e.message);continue}}
 p.src='/'+nombre;console.log('listo    ',p.titulo)}
await writeFile(lista,JSON.stringify(d,null,1));
console.log(mal?`Faltaron ${mal}. Volvé a correr el comando en un rato.`:'Toda la música quedó en el proyecto.');

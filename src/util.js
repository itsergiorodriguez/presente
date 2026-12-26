export const $=id=>document.getElementById(id), TAU=Math.PI*2;
export const calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- NAVEGACIÓN ---------- */
export const raiz=document.documentElement,secc=[...$('secc').children];
export const rampa=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
export const mix=(a,b,k)=>a+(b-a)*k,mix3=(a,b,k)=>a.map((x,i)=>mix(x,b[i],k));

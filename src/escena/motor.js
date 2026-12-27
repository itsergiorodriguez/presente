import {$,mix,mix3} from '../util.js';
import {N,forma,chico} from '../escena/formas.js';
import {VS,FS,VB,FB} from '../escena/sombreadores.js';
import {S,ptrS} from '../estado.js';
import {FLOR,ULT,MUS,TIE,AYER,MANANA,REGALO,UMB,ESCENAS} from '../escena/escenas.js';
/* ---------- WEBGL2 ---------- */
export const lienzo=$('lienzo'),gl=lienzo.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
export let P1,P2,U1,U2,buf;
export function prog(vs,fs){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return[p,u]}
export function armar(){
 [P1,U1]=prog(VS,FS);[P2,U2]=prog(VB,FB);
 const r=new Float32Array(N*4);for(let i=0;i<N*4;i++)r[i]=Math.random();
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,r,gl.STATIC_DRAW);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,0,0);
 buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,N*16,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0)}
export const subir=i=>{if(!gl)return;gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferSubData(gl.ARRAY_BUFFER,0,forma(i))};
export function medir(){S.dpr=Math.min(devicePixelRatio||1,chico?2:1.6);lienzo.width=Math.round(innerWidth*S.dpr);lienzo.height=Math.round(innerHeight*S.dpr);S.vert=innerWidth<=820||innerWidth<innerHeight}
addEventListener('resize',medir);
/* lugar y tamaño de cada escena en pantallas verticales: [altura, escala] */
export const lugar=i=>i==FLOR?[.3,.92]:i==ULT?[.48,.44]:i==MUS?[.5,.72]:i==TIE?[.42,.7]:i==TIE+1?[.42,.78]:i==TIE+2?[.4,.66]:i==TIE+3?[.4,.72]:i==AYER?[.24,.84]:i==MANANA?[.24,.66]:i==REGALO?[.24,.98]:i==UMB?[-.05,.79]:[.36,.86];
export function dibujar(){
 const A=ESCENAS[S.de],B=ESCENAS[S.esc],k=S.mezcla*S.mezcla*(3-2*S.mezcla),W=lienzo.width,H=lienzo.height,L=mix(A.luz,B.luz,k),oy=e=>e.m==7?.2:e.m==15?.22:e.m==16?.36:e.m==17?-.06:.05;
 const off=S.vert?[0,mix(lugar(S.de)[0],lugar(S.esc)[0],k)]:[S.esc>=AYER?0:mix(A.dx,B.dx,k),mix(oy(A),oy(B),k)];
 gl.viewport(0,0,W,H);gl.disable(gl.BLEND);gl.useProgram(P2);
 gl.uniform2f(U2.uR,W,H);gl.uniform2f(U2.uOff,...off);gl.uniform1f(U2.uT,S.T);gl.uniform1f(U2.uV,S.v);gl.uniform1f(U2.uL,L);gl.uniform1f(U2.uEsp,mix(A.m==7?1:0,B.m==7?1:0,k));
 gl.uniform3fv(U2.uA0,mix3(A.C[0],B.C[0],k));gl.uniform3fv(U2.uA1,mix3(A.C[1],B.C[1],k));const luzA=e=>e.luz?[1,.97,.88]:e.P[1];gl.uniform3fv(U2.uG,mix3(luzA(A),luzA(B),k));
 gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(P1);
 gl.uniform1f(U1.uT,S.T);gl.uniform1f(U1.uDis,S.dis);gl.uniform3f(U1.uPu,...S.pu);gl.uniform2f(U1.uEnt,S.ent,S.entX);gl.uniform1f(U1.uDir,S.esc==AYER?-1:S.esc==MANANA?1:0);gl.uniform1f(U1.uAb,B.m==12?.86+.1*S.pulso:S.abre);gl.uniform1f(U1.uAg,S.agita);gl.uniform1f(U1.uPul,S.pulso);gl.uniform1f(U1.uNiv,S.nivel);gl.uniform3f(U1.uMo,S.modo[0]*Math.PI/2,S.modo[1]*Math.PI/2,S.modo[2]);
 gl.uniform1f(U1.uV,S.v*S.v*(3-2*S.v));gl.uniform1f(U1.uAsp,W/H);gl.uniform1f(U1.uPx,H/900*(chico?1.25:1)*Math.sqrt(N/S.cuantos));gl.uniform1f(U1.uVer,S.vert?1:0);gl.uniform1i(U1.uM,B.m);
 gl.uniform1f(U1.uEsc,B.esc*(S.vert?lugar(S.esc)[1]:1));gl.uniform1f(U1.uTam,B.t);gl.uniform1f(U1.uA,mix(A.a,B.a,k)*(chico?(B.m==13?.55:B.m==14?.8:1.2):1));gl.uniform2f(U1.uOff,...off);gl.uniform2f(U1.uPtr,...ptrS);
 gl.uniform3f(U1.uRot,B.inc,S.giro*B.giro+Math.sin(S.T*.35)*B.vaiven+(ptrS[0]<2?ptrS[0]*.12:0)+(B.m==4?1:0),0);
 gl.uniform3fv(U1.uC0,mix3(A.P[0],B.P[0],k));gl.uniform3fv(U1.uC1,mix3(A.P[1],B.P[1],k));gl.uniform3fv(U1.uC2,mix3(A.P[2],B.P[2],k));gl.uniform1f(U1.uL,L);
 gl.drawArrays(gl.POINTS,0,S.cuantos)}

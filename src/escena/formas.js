/* Formas: cada función devuelve N puntos (x, y, z, color) para una escena.
   Orden: 0 flor · 1-9 viaje del aire · 10 lago · 11 tierra · 12 agua · 13 fuego · 14 aire · 15 arena de la música
   16 ayer · 17 mañana · 18 el regalo · 19 las tres puertas */
const TAU=Math.PI*2;
const LAND="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj/z////3EAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/++f///w8AAPADgAEAAOADAAAAAAAAAAAAAAAg3N4f/v///wcAAB8AAAAAAAA4AAAAAAAAAAAAAAADAOAH/P///wcAAA4AAAAAAAAwAAAAAAAAAAAAAAC8cQwBAP///wcAAAAAAIAHAMD/DwDwAAAAAAAAAOAAAAAAAPz//wMAAAAAAGAAAPz/AQAAAAAAAAAAAOBdc/MDAPj//wEAAAAAABjAwP///z9gAAAAA4AAAED8A/P/AOAfAP7//////zjg/v///z//HwAAAPj/A0/8X4PwB/D//wAAAOA/AADh/v///////wM+/AEAAADwPGF++B8A8P///wMAnBMgAgAAAAAAAAAAyA8AAAAAAAB+gA8A/v///wEAOAAAAQAAAAAAAAAA5wEAAAAAAEAP2B/g/4H//8CBBwAAAAAAAAAAAAAAAOD//////88GH8AfAAwAwJ////////////////9/APz//////wNxDIAPAAAA8M///////////////98/APzf/////wHwAwAGAAAA+M///////////////+ADAPAB+P///wHwMwAAAAAA8A//////////////ZBgAAIACgP///wPgfwAAAAAQAAf///////////8fAA4AACAAAP///z/gfwAAAAAwYMf///////////8PAB8AAAQAAP7////5/wMAAABoQOj///////////8DAA8AAAAAgPz////5/wcAAADs+P////////////9/AAcAAAAAAPj////7/wMAAADg+f////////////9/AAEAAAAAAPj/////zwAAAAAw/v////////////+/AAAAAAAAAPD/////Gw4AAACg//////////////8fAAAAAAAAAOD/////HxAAAADA//////////////8fAAAAAAAAAOD//////wAAAACA//9P/vj///////8PAAAAAAAAAOD/////EwAAAACA//wHfPz////////HAAAAAAAAAOD/////AQAAAAD8g/EH8Pj////////gAAAAAAAAAOD/////AAAAAAD8Aebn+fH//////z8AAAAAAAAAAOD///9/AAAAAAD8AGT8//H//////xpgAAAAAAAAAMD///8/AAAAAAD8AMT8//H/////fzggAAAAAAAAAID///8fAAAAAABwdAD8/////////zE4AAAAAAAAAID///8fAAAAAACwfwBD/////////zA/AAAAAAAAAAD+//8PAAAAAAD4fwAA/////////wAHAAAAAAAAAAD8//8DAAAAAAD8/2OA/////////4EAAAAAAAAAAADo//8DAAAAAAD8/+///////////wEAAAAAAAAAAADo/wkCAAAAAAD+//////z//////wEAAAAAAAAAAADYfwACAAAAAID///8///n//////wEAAAAAAAAAAACgfwAWAAAAAMD///9//+H//////wAAAAAAAAAAAAAgfwAAAAAAAMD///9//jPg////fwAAAAAAAAAAAAAAfgAAAAAAAOD//////H/A////PwEAAAAAAAAAAAAAfAAIAAAAAOD//////f/A/+f/BwAAAAAAAAAAAAAAfDBwAAAAAOD/////+X8A/sN/AAAAAAAAAAAAAAAA+DgAAwAAAOD/////+T8A/oB/AwAAAAAAAAAAAAAA4B8AAAAAAOD/////8x8AfoB/AAMAAAAAAAAAAAAAgPwAAAAAAOD/////8wcAPoD+AAEAAAAAAAAAAAAAAPgBAAAAAOD/////7wEAHAD+AQEAAAAAAAAAAAAAAMAAAAAAAOD/////PwAAHAD8AQQAAAAAAAAAAAAAAICAAgAAAMD/////HwMAGADgAAoAAAAAAAAAAAAAAADBfgAAAID//////wMAGABAAAAAAAAAAAAAAAAAAADy/wAAAID//////wEAIAAGAAwAAAAAAAAAAAAAAADw/wEAAAD//////wEAIAAIAAgAAAAAAAAAAAAAAADw/x8AAAD8+P///wAAAAAZYAAAAAAAAAAAAAAAAADg/z8AAAAAwP///wAAAAAbMAAAAAAAAAAAAAAAAADw/z8AAAAAwP//fwAAAAAWfAAAAAAAAAAAAAAAAAD4/38AAAAAwP//HwAAAAAcficAAAAAAAAAAAAAAAD8//8BAAAAwP//DwAAAAAYPiABAAAAAAAAAAAAAAD8//8DAAAAwP//BwAAAAA4vgEaAAAAAAAAAAAAAAD8//8/AAAAgP//BwAAAABwEBL+AAAAAAAAAAAAAAD8////AAAAAP//AwAAAABgAADwAQAAAAAAAAAAAAD8////AQAAAP//AwAAAADABADyAwEAAAAAAAAAAAD4////AQAAAP7/AwAAAAAAHADwBgQAAAAAAAAAAADw////AAAAAP7/BwAAAAAAAAQADAAAAAAAAAAAAADw//9/AAAAAP7/BwAAAAAAAAAAAAAAAAAAAAAAAADg//9/AAAAAP7/BwAAAAAAAICHAAAAAAAAAAAAAADg//8/AAAAAP//BwEAAAAAANDHAAAAAAAAAAAAAADA//8/AAAAAP//hwMAAAAAAPjHAQAAAAAAAAAAAAAA//8/AAAAAP//4QEAAAAAAPzfAQAAAAAAAAAAAAAA/v8/AAAAAP//4AEAAAAAAP7/AwAAAAAAAAAAAAAA/v8fAAAAAP5/wAAAAAAAgP//ByAAAAAAAAAAAAAA/v8fAAAAAP7/4AAAAAAA4P//D0AAAAAAAAAAAAAA/v8HAAAAAPz/4AAAAAAA8P//HwAAAAAAAAAAAAAA/v8AAAAAAPx/YAAAAAAA8P//PwAAAAAAAAAAAAAA/v8AAAAAAPw/AAAAAAAA8P//PwAAAAAAAAAAAAAA/v8AAAAAAPw/AAAAAAAA8P//PwAAAAAAAAAAAAAA/38AAAAAAPgfAAAAAAAA4P//PwAAAAAAAAAAAAAA/z8AAAAAAPAPAAAAAAAA4P//PwAAAAAAAAAAAAAA/x8AAAAAAPAHAAAAAAAA4B/+PwAAAAAAAAAAAAAA/w8AAAAAAPABAAAAAAAA4Af0HwAAAAAAAAAAAAAA/wMAAAAAAAAAAAAAAAAAAADwDwAIAAAAAAAAAACA/wMAAAAAAAAAAAAAAAAAAADgDwAQAAAAAAAAAACA/wEAAAAAAAAAAAAAAAAAAADAAgBwAAAAAAAAAACAfwAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAACAHwAAAAAAAAAAAAAAAAAAAAAABgAQAAAAAAAAAACAHwAAAAAAAAAAAAAAAAAAAAAABgAMAAAAAAAAAADADwAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAADABwAAAAAAAAAAAAAAAAAAAAAAAIADAAAAAAAAAADADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAgwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAADwAAAR4Pv4HAAAAAAAAAAAAAAAACAAAAAAAAAAA4P8/4P//////BwAAAAAAAAAAAAAAPwAAAAAAAADg//8//P///////wMAAAAAAAAAAACAewAAAADI/v////8///////////8BAAAAAAAAABAAeAAAAID///////////////////8DAAAAAAAe4P//fwAAAMD//////////////////38AAADA////////BwAAAPz//////////////////x8AAEDz//////8/AAAA8P///////////////////x8AABj///////8PAIAH/////////////////////38AAADA//////8/gPAD4P///////////////////wcAAAD+////////P4Dx/////////////////////w8AAAD8//////////////////////////////////8AAPz/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";/* mapa de la Tierra, 240 x 120 bits */
/* ---------- FORMAS: cada una devuelve N puntos (x,y,z,color) ---------- */
let semilla=7;
const R=()=>{semilla=semilla+0x6D2B79F5|0;let t=Math.imul(semilla^semilla>>>15,1|semilla);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const G=()=>Math.sqrt(-2*Math.log(1-R()))*Math.cos(TAU*R());
export const chico=Math.min(innerWidth,innerHeight)<600;
export const N=chico?64000:150000;
const nube=f=>{const a=new Float32Array(N*4);for(let i=0;i<N;i++){const q=f(i);a[i*4]=q[0];a[i*4+1]=q[1];a[i*4+2]=q[2];a[i*4+3]=q[3]}return a};
const esfera=()=>{const z=R()*2-1,a=R()*TAU,s=Math.sqrt(1-z*z);return[s*Math.cos(a),z,s*Math.sin(a)]};

/* Árbol bronquial: reparte un volumen de puntos en mitades y tiende ramas hacia cada una. */
function bronquios(){
 const segs=[];
 const rama=(p,pts,d,r)=>{
  if(pts.length<2||d>11)return;
  const c=[0,0,0];for(const q of pts)for(let k=0;k<3;k++)c[k]+=q[k]/pts.length;
  const f=d<2?.42:.5,e=p.map((v,k)=>v+(c[k]-v)*f);
  segs.push([p,e,r,d]);
  let dir=e.map((v,k)=>v-p[k]);const l=Math.hypot(...dir)||1;dir=dir.map(v=>v/l);
  let mejor=null,mv=-1;
  for(let k=0;k<3;k++){const ax=[0,0,0];ax[k]=1;const o=dir[k],u=ax.map((v,j)=>v-o*dir[j]);let s=0;for(const q of pts){const t=(q[0]-c[0])*u[0]+(q[1]-c[1])*u[1]+(q[2]-c[2])*u[2];s+=t*t}if(s>mv){mv=s;mejor=u}}
  const A=[],B=[];for(const q of pts)((q[0]-c[0])*mejor[0]+(q[1]-c[1])*mejor[1]+(q[2]-c[2])*mejor[2]>0?A:B).push(q);
  rama(e,A,d+1,r*.77);rama(e,B,d+1,r*.77)
 };
 segs.push([[0,1.12,0],[0,.5,0],.06,0]);
 for(const s of[-1,1]){
  const pts=[];while(pts.length<4200){
   const x=R(),y=R()*1.62-.82,z=R()*2-1,u=(y+.82)/1.62,w=Math.pow(1-Math.pow(u,2.4),.6)*(.78+.22*Math.min(1,u*4));
   const X=.1+x*.72*w, lim=.4*w*Math.sqrt(Math.max(0,1-Math.pow(x*2-1,2)*.8));
   if(R()>w||Math.abs(z*.4)>lim||y<-.82+.22*(1-x))continue;
   pts.push([s*X,y,z*.4])}
  rama([0,.5,0],pts,1,.046)}
 return segs}
let SEG,ACU;
function enRama(){
 if(!SEG){SEG=bronquios();let s=0;ACU=SEG.map(([a,b,r])=>s+=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])*Math.pow(r+.003,.75))}
 const t=R()*ACU[ACU.length-1];let lo=0,hi=ACU.length-1;while(lo<hi){const m=lo+hi>>1;ACU[m]<t?lo=m+1:hi=m}
 const[a,b,r,d]=SEG[lo],k=R(),e=esfera(),q=r*(.8+.2*R());
 return[a[0]+(b[0]-a[0])*k+e[0]*q,a[1]+(b[1]-a[1])*k+e[1]*q,a[2]+(b[2]-a[2])*k+e[2]*q,d]}

/* Perfil humano, de la frente al cuello, mirando a la derecha */
const PERFIL=[[-.38,1.0],[-.12,.96],[.07,.82],[.15,.62],[.17,.45],[.135,.34],[.19,.22],[.3,.075],[.29,.02],[.19,-.02],[.225,-.09],[.235,-.115],[.17,-.15],[.215,-.19],[.2,-.235],[.15,-.28],[.185,-.36],[.16,-.45],[.06,-.5],[-.12,-.47],[-.24,-.56],[-.27,-.8],[-.2,-1.12],[-.86,-1.12],[-.8,-.75],[-.78,-.45],[-.92,-.1],[-.98,.3],[-.88,.68],[-.66,.93]];
const suave=(P,k)=>{const o=[];for(let i=0;i<P.length;i++){const g=j=>P[(i+j+P.length)%P.length],[a,b,c,d]=[g(-1),g(0),g(1),g(2)];for(let s=0;s<k;s++){const t=s/k;o.push([0,1].map(n=>.5*(2*b[n]+(c[n]-a[n])*t+(2*a[n]-5*b[n]+4*c[n]-d[n])*t*t+(3*b[n]-a[n]-3*c[n]+d[n])*t*t*t)))}}return o};

const perfil=()=>{const O=suave(PERFIL,10),dentro=(x,y)=>{let s=false;for(let i=0,j=O.length-1;i<O.length;j=i++)if((O[i][1]>y)!=(O[j][1]>y)&&x<(O[j][0]-O[i][0])*(y-O[i][1])/(O[j][1]-O[i][1])+O[i][0])s=!s;return s};
  const largo=[];let L=0;for(let i=0;i<O.length;i++){const q=O[(i+1)%O.length];L+=Math.hypot(q[0]-O[i][0],q[1]-O[i][1]);largo.push(L)}
  const cab=()=>{if(R()<.55){for(;;){const t=R()*L;let i=largo.findIndex(v=>v>=t);const a=O[i],b=O[(i+1)%O.length],k=R(),y=a[1]+(b[1]-a[1])*k;const x=a[0]+(b[0]-a[0])*k;if(y<-1.08)continue;const h=Math.pow(R(),2.4)*.13;const px=x-h*(x>-.35?1:-1);const py=y-h*(y>.5?.8:0);if(dentro(px,py)||h<.01)return[px,py,G()*.05]}}
   for(;;){const x=R()*1.4-1,y=R()*2.15-1.12;if(dentro(x,y)&&R()<.35+.65*Math.abs(Math.sin(Math.hypot(x+.35,y-.25)*26)))return[x,y,G()*.22]}};
 return cab};

export const alientos=[];
/* guarda un aliento como 80 muestras de volumen más su duración */
const guardar=a=>{if(a.length>4)alientos.push({d:a.length,w:Array.from({length:80},(_,i)=>+a[Math.floor(i/80*a.length)].toFixed(3))})};
export const FORMAS=[
 null,/* 0: la flor, más abajo */
 ()=>nube(()=>{const p=enRama();p[3]=Math.min(1,p[3]/11);return p}),
 ()=>{const S=[];let g=0;while(S.length<46&&g++<9000){const e=esfera(),k=Math.cbrt(R()),r=.17+R()*.13,c=[e[0]*k*.86,e[1]*k*.78-.05,e[2]*k*.8];if(S.every(s=>Math.hypot(s[0]-c[0],s[1]-c[1],s[2]-c[2])>(s[3]+r)*.8))S.push([...c,r])}
  return nube(()=>{if(R()<.07){const t=R(),a=R()*TAU;return[.09*Math.cos(a)+Math.sin(t*3)*.12,.6+t*.75,.09*Math.sin(a),0]}
   for(let k=0;k<12;k++){const s=S[Math.floor(R()*S.length)],e=esfera();const red=Math.abs(Math.sin(e[0]*7+s[0]*9)+Math.sin(e[1]*8+s[1]*7)+Math.sin(e[2]*7+s[2]*5));if(red>.35&&R()>.3)continue;const p=[s[0]+e[0]*s[3],s[1]+e[1]*s[3],s[2]+e[2]*s[3]];if(S.some(o=>o!==s&&Math.hypot(o[0]-p[0],o[1]-p[1],o[2]-p[2])<o[3]*.97))continue;return[...p,red<.35?.95:.25+R()*.2]}
   const e=esfera();return[e[0]*1.3,e[1]*1.2,e[2]*1.3,.1]})},
 ()=>{const C=[];for(let i=0;i<64;i++){const a=R()*TAU,k=Math.sqrt(R())*.95,n=esfera(),h=Math.abs(n[1])>.9?[1,0,0]:[0,1,0];let u=[n[1]*h[2]-n[2]*h[1],n[2]*h[0]-n[0]*h[2],n[0]*h[1]-n[1]*h[0]];const l=Math.hypot(...u);u=u.map(v=>v/l);const w=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]];C.push([R()*8-4,Math.cos(a)*k,Math.sin(a)*k*1.1-.1,n,u,w,.24+R()*.08])}
  return nube(()=>{if(R()<.1)return[R()*8-4,G()*.6,G()*.6,1];const c=C[Math.floor(R()*64)],r=Math.sqrt(R()),a=R()*TAU,r2=r*r,h=Math.sqrt(Math.max(0,1-r2))*(.1+.95*r2-.55*r2*r2)*(R()<.5?-1:1)*.62,s=c[6];return[0,1,2].map(k=>c[k]+s*(r*Math.cos(a)*c[4][k]+r*Math.sin(a)*c[5][k]+h*c[3][k])).concat(.12+.55*Math.pow(r,3)*R())})},
 ()=>nube(()=>{const z=R();if(z<.1){const a=R()*TAU,k=Math.pow(R(),.6)*1.25;return[Math.cos(a)*k,-1.12+G()*.008,Math.sin(a)*k*.7,.45+R()*.3]}
  if(z<.15){const a=Math.floor(R()*9)/9*TAU,k=R();return[Math.cos(a+k*.5)*k*.42,-1.12+.12*Math.pow(1-k,3)+G()*.006,Math.sin(a+k*.5)*k*.42,0]}
  const p=enRama(),d=p[3];if(d==0){const f=1.7;return[p[0]*f,-p[1],p[2]*f,0]}if(d>8){return[p[0]*1.06+G()*.035,-p[1]+G()*.035,p[2]*1.15+G()*.035,.55+R()*.45]}return[p[0],-p[1],p[2],d<6?.05:.25]}),
 ()=>{const D=[];for(let i=0;i<11;i++)D.push([.05+R()*2.1-(i%3==0?1.6:0),-.42-R()*.75,.2+R()*1.3,.13+R()*.17,5+Math.floor(R()*8),R()*TAU,R()*.9-.45]);
  return nube(()=>{const z=R();if(z<.56)return[(R()*2-1)*4.2,.28,1.6-Math.pow(R(),.75)*5.6,R()*.4];
  if(z<.72)return[(R()*2-1)*2.8,-R()*1.5+.1,R()*3-1.4,.55+R()*.45];
  const d=D[Math.floor(R()*11)];let r=Math.sqrt(R()),a=R()*TAU;const u=R();if(u<.3)r=.97+R()*.04;else if(u<.45)r=.42+R()*.03;else a=Math.round(a/TAU*d[4]*3)/(d[4]*3)*TAU+G()*.02;const x=Math.cos(a)*r*d[3],y=Math.sin(a)*r*d[3],c=Math.cos(d[6]*1.6),s=Math.sin(d[6]*1.6);return[d[0]+x*c,d[1]+y,d[2]+x*s,.58+.42*r]})},
 ()=>{const b=Uint8Array.from(atob(LAND),c=>c.charCodeAt(0));return nube(()=>{const z=R();for(let k=0;k<9;k++){const e=esfera();if(z<.13){const r=1.035+Math.pow(R(),2)*.035;return[e[0]*r,e[1]*r,e[2]*r,1]}
   const la=Math.asin(e[1]),lo=Math.atan2(e[0],e[2]),i=Math.min(239,Math.floor((lo/TAU+.5)*240)),j=Math.min(119,Math.floor((.5-la/Math.PI)*120)),n=j*240+i,t=b[n>>3]>>(n&7)&1;
   if(t)return[e[0]*1.008,e[1]*1.008,e[2]*1.008,.5];if(z>.72)return[...e,.05]}const e=esfera();return[...e,.05]})},
 ()=>{const cab=perfil();
  return nube(()=>{const z=R();if(z<.18){const x=R()*2-1,e=.05+.2*(1-x*x);return[x*.5,-.13+G()*e*.5+Math.sin(x*5)*.05,G()*e*.5,.8+R()*.2]}
   const p=cab();if(z<.62)return[p[0]-.68,p[1],p[2],Math.max(0,.12+p[0]*.5)];return[.66-p[0]*.8,p[1]*.8-.04,p[2],.42+p[0]*.25]})},
 ()=>{const E=[];let x=-3.6;while(x<3.6){const w=.16+R()*.26,d=R();E.push([x,w,.35+R()*1.05*(1-Math.abs(x-.8)/6),-d*1.6+.5]);x+=w*(.55+R()*.6)}
  const CH=[[.75,.95],[1.35,1.2],[-1.9,.8]];
  return nube(()=>{const z=R();if(z<.34){const c=CH[Math.floor(R()*3)],k=R();return[c[0]+k*k*.9+G()*(.03+k*.32),-1.15+c[1]+.02+k*1.35+G()*(.02+k*.12),.55+G()*(.03+k*.25),.7+.3*k]}
   if(z<.4){const c=CH[Math.floor(R()*3)],a=R()*TAU,h=R(),r=.05+.03*(1-h);return[c[0]+Math.cos(a)*r,-1.15+h*c[1],.55+Math.sin(a)*r,.05]}
   const e=E[Math.floor(R()*E.length)];let u=R(),v=R();const nx=Math.max(3,Math.round(e[1]/.05)),ny=Math.round(e[2]/.075);for(let k=0;k<4;k++){const fx=u*nx%1,fy=v*ny%1;if(fx>.3&&fx<.75&&fy>.3&&fy<.72){u=R();v=R()}else break}
   return[e[0]+u*e[1],-1.2+v*e[2],e[3]+G()*.01,.02+.4*(.5-e[3])/1.6]})},
 ()=>{const A=alientos.length?alientos.slice(-24):Array.from({length:9},()=>({d:1,w:Array.from({length:80},(_,i)=>i<32?i/32:1-(i-32)/48)}));
  const an0=a=>Math.sqrt(a.d),tot=A.reduce((s,a)=>s+an0(a),0);let s=0;const B=A.map(a=>{const o=[s/tot,an0(a)/tot,a.w];s+=an0(a);return o});
  return nube(()=>{const z=R();if(z<.1){const a=R()*TAU,k=Math.sqrt(R())*.17;return[Math.cos(a)*k,Math.sin(a)*k,.1+G()*.02,0]}
   const q=B[Math.floor(R()*B.length)],k=R(),w=q[2],v=w[Math.min(w.length-1,Math.floor(k*w.length))],capa=z<.4?.62:1,u=R()<.4?1-Math.pow(R(),3)*.12:Math.pow(R(),.55),an=TAU*(q[0]+k*q[1])+(capa<1?.35:0),r=.17+(.1+.78*Math.sin(v*Math.PI/2))*u*capa;
   return[Math.cos(an)*r,Math.sin(an)*r,(capa<1?.16:0)-.25*u*u+G()*.012,Math.min(1,u*(capa<1?.55:.95)+R()*.06)]})}
];
/* Lago: sol, cerros y una persona sentada; la mitad de los puntos es el reflejo (y negativa) */
FORMAS[10]=()=>{
 const el=(x,y,a,b,c,d)=>((x-a)/c)**2+((y-b)/d)**2<1;
 const persona=(x,y)=>{x=Math.abs(x);if(y<.012)return false;
  if(el(x,y,0,.585,.062,.076)||el(x,y,0,.665,.03,.028)||(x<.03&&y>.47&&y<.54))return true;
  const w=y>.42?.155*Math.sqrt(Math.max(0,1-((y-.42)/.085)**2)):y>.12?.1+.055*((y-.12)/.3):.12;if(y>.05&&y<.505&&x<w)return true;
  const bx=.15+.075*Math.sin(Math.min(1,Math.max(0,(.42-y)/.3))*Math.PI*.62);if(y>.14&&y<.43&&Math.abs(x-bx)<.03)return true;
  return el(x,y,.13,.078,.2,.068)||el(x,y,.05,.1,.16,.06)};
 const cerro=(x,k)=>{const f=[1.1,1.7,2.6][k],d=Math.min(1,Math.abs(x)/1.5);return[.5,.33,.17][k]*(.34+.66*d)*(.62+.38*Math.sin(x*f+k*2.1))+.035*Math.sin(x*f*4.3+k)*d+.02};
 return nube(()=>{const z=R(),e=R()<.5?-1:1;
  if(z<.22)for(;;){const x=R()*.7-.35,y=R()*.7;if(persona(x,y))return[x,y*e,.02+G()*.004,.02]}
  if(z<.44)for(;;){const a=R()*TAU,q=Math.sqrt(R())*.36,x=Math.cos(a)*q,y=.43+Math.sin(a)*q;if(persona(x,y))continue;return[x,y*e,-.02,.92+.08*(1-q/.36)]}
  if(z<.46)return[R()*9-4.5,(.5+R()*1.3)*e,-1.4,.9+R()*.1];
  if(z<.5)return[(R()*2-1)*(.3+R()*.35),-.006-Math.pow(R(),2)*.03,.1,.03];
  const k=Math.floor(R()*3),x=R()*9-4.5,h=cerro(x,k);return[x,h*(1-Math.pow(R(),2.2))*e,[-1.5,-.9,-.35][k],[.46,.3,.14][k]]})};
/* Música: arena sobre una placa; el sombreador la lleva a las líneas quietas */
FORMAS[15]=()=>nube(()=>{const a=R()*TAU,q=Math.sqrt(R())*1.12;return[Math.cos(a)*q,Math.sin(a)*q,0,Math.pow(R(),2.2)]});

/* ---------- LA FLOR ----------
 Cada punto guarda: ángulo del pétalo, distancia a lo largo, posición a lo ancho
 y (capa + color). El sombreador abre y cierra los pétalos con la respiración. */
const petalos=(n,capas)=>{const L=Math.min(capas-1,Math.floor(Math.pow(R(),1.25)*capas)),q=n-L,k=Math.floor(R()*q),
 borde=R()<.24,nervio=R()<.1,u=borde?Math.pow(R(),.8):Math.pow(R(),.62),s=borde?(R()<.5?-1:1)*(.94+R()*.06):nervio?G()*.03:R()*2-1;
 return[(k+(L%2)*.5)/q*TAU+L*.21,u,s,L+Math.min(.98,Math.max(.02,(.3+.6*u-.09*L)+(borde?.1:0)+G()*.04))]};
const corazon=()=>{const a=R()*TAU,k=Math.sqrt(R());return[a,k,R(),4+R()*.3]};
FORMAS[0]=()=>nube(()=>{const z=R();if(z<.09)return corazon();if(z<.13)return[R()*8-4,R()*4-2,R()*3-2,5+.5+R()*.48];return petalos(9,4)});
/* Tierra: arena rastrillada en forma de flor, con piedras */
FORMAS[11]=()=>{const P=[[-.95,.1,.2],[1.05,-.55,.26],[.75,.75,.13]];return nube(()=>{const z=R();
 if(z<.09){const p=P[Math.floor(R()*3)],e=esfera();return[p[0]+e[0]*p[2]*1.25,Math.abs(e[1])*p[2]*.8,p[1]+e[2]*p[2],1+Math.max(0,.1+.3*e[1]-.25*e[0])*.6]}
 if(z<.17){const a=Math.floor(R()*6)/6*TAU,u=Math.sqrt(R()),s=(R()*2-1)*Math.sin(Math.PI*Math.pow(u,.8))*.075,r=u*.24;return[Math.cos(a)*r-Math.sin(a)*s,.05+u*u*.09,Math.sin(a)*r+Math.cos(a)*s,2+Math.min(.98,.35+u*.6)]}
 const a=R()*TAU,k=Math.sqrt(R())*2.5;return[Math.cos(a)*k*1.25,0,Math.sin(a)*k,0]})};
/* Agua: un loto sobre el agua */
FORMAS[12]=()=>nube(()=>{const z=R();if(z<.42){const k=Math.pow(R(),.6)*4,a=R()*TAU;return[Math.cos(a)*k,Math.sin(a)*k,0,6]}
 if(z<.5){const h=Math.floor(R()*4),a=[.4,2.3,3.9,5.3][h],d=[1.15,1.3,1.05,1.4][h],t=R()*(TAU-.5)+.25+a,k=Math.sqrt(R())*.34;return[Math.cos(a)*d+Math.cos(t)*k,Math.sin(a)*d+Math.sin(t)*k,0,7+.2*R()]}
 if(z<.55)return corazon();return petalos(8,4)});
/* Fuego: ángulo, altura, distancia al centro */
FORMAS[13]=()=>nube(()=>[R()*TAU,R(),Math.sqrt(R()),R()]);
/* Aire: un panadero que suelta sus semillas; el color > 1 guarda el turno de vuelo de cada una */
FORMAS[14]=()=>{const S=[];for(let i=0;i<150;i++){const y=1-(i+.5)/150*2,r=Math.sqrt(1-y*y),a=i*2.39996,n=[r*Math.cos(a),y,r*Math.sin(a)],h=Math.abs(y)>.9?[1,0,0]:[0,1,0];let u=[n[1]*h[2]-n[2]*h[1],n[2]*h[0]-n[0]*h[2],n[0]*h[1]-n[1]*h[0]];const l=Math.hypot(...u);u=u.map(v=>v/l);S.push([n,u,[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]],R()])}
 const pasto=Array.from({length:46},()=>[R()*7-3.5,R()*1.6-1.1,.25+R()*.5,G()*.18]);
 return nube(()=>{const z=R();if(z<.06){const t=R();return[Math.sin(t*2.2)*.09+G()*.008,.35-t*1.75,G()*.008,.12]}
 if(z<.17){const p=pasto[Math.floor(R()*46)],t=R();return[p[0]+p[3]*t*t+G()*.012*(1-t),-1.35+t*p[2],p[1],.02+t*.2]}
 if(z<.2){const e=esfera();return[e[0]*.07,.35+e[1]*.07,e[2]*.07,.3]}
 const[n,u,v,f]=S[Math.floor(R()*150)];let q;if(z<.36){const t=.07+R()*.5;q=n.map(c=>c*t)}else{const k=Math.floor(R()*16)/16*TAU,t=R();q=n.map((c,i)=>c*(.57+t*.1)+(u[i]*Math.cos(k)+v[i]*Math.sin(k))*t*.135)}
 return[q[0],q[1]+.35,q[2],1+f]})};

/* ---------- PORTADA ---------- */
/* una palabra escrita con partículas: se dibuja en un lienzo oculto y se copian sus puntos */
const palabra=(t,ancho)=>()=>{const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});c.width=1200;c.height=480;
 x.font='700 300px Alegreya, Georgia, serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,600,240);const w=x.measureText(t).width,d=x.getImageData(0,0,1200,480).data,P=[];
 for(let j=0;j<480;j+=2)for(let i=0;i<1200;i+=2)if(d[(j*1200+i)*4+3]>128)P.push([i,j]);
 const k=ancho/w;return nube(()=>{const p=P[Math.floor(R()*P.length)]||[600,240];return[(p[0]-600+R()*2)*k,(240-p[1]+R()*2)*k,G()*.035,R()]})};
FORMAS[16]=palabra('Ayer',1.35);FORMAS[17]=palabra('Mañana',1.8);
/* el regalo: la parte entera del color dice qué pieza es (0 caja, 1 tapa, 2 cinta, 3 luz) */
FORMAS[18]=()=>{const co=Math.cos(.62),si=Math.sin(.62),g=(x,y,z,w)=>[x*co-z*si,y,x*si+z*co,w];
 const cara=(m,y0,y1,L,ton)=>{const lado=R()<.5,q=R()*2-1,y=y0+R()*(y1-y0),borde=R()<.16;const a=borde?(R()<.5?-1:1):q,yy=borde&&R()<.5?(R()<.5?y0:y1):y;return lado?g(a*m,yy,m,L+ton):g(m,yy,a*m,L+ton+.26)};
 return nube(()=>{const z=R();
  if(z<.34)return cara(.5,-.62,.2,0,.42);
  if(z<.44)return cara(.56,.16,.36,1,.46);
  if(z<.56){const b=R()<.2;return g((b?(R()<.5?-1:1):R()*2-1)*.56,.36,(R()*2-1)*.56,1.36)}
  if(z<.66){const s=(R()*2-1)*.085,y=-.62+R()*.98,m=y>.16?.567:.507;return R()<.5?g(s,y,m,2.02):g(m,y,s,2.14)}
  if(z<.71){const s=(R()*2-1)*.085,q=(R()*2-1)*.56;return R()<.5?g(s,.367,q,2.04):g(q,.367,s,2.04)}
  if(z<.92){const k=Math.floor(R()*7),a=k/7*TAU+.2,t=R()*Math.PI,s=(R()*2-1)*.075,r=.44*Math.sin(t),y=.38+.2*Math.sin(2*t)*.55+.16*Math.sin(t)+(k%2)*.05;return g(Math.cos(a)*r-Math.sin(a)*s,y,Math.sin(a)*r+Math.cos(a)*s,2+.02+.2*Math.abs(s)/.075*R())}
  return[R()*TAU,R(),R(),3+R()*.5]})};

/* ---------- EL UMBRAL ----------
   La parte entera del color dice qué es: 0-2 marco, 3-5 hoja, 6-8 lo que hay adentro, 9 el aire de alrededor. */
FORMAS[19]=()=>{const A=.31,Y=.4,B=-.75;
 const arco=(r,g)=>{const lado=Y-B,L=2*lado+Math.PI*r,t=R()*L,q=(R()-.5)*g;if(t<lado)return[-r+q,B+t];if(t<2*lado)return[r+q,B+t-lado];const a=(t-2*lado)/r;return[Math.cos(a)*(r+q),Y+Math.sin(a)*(r+q)]};
 const hoja=()=>{for(;;){const x=(R()*2-1)*.285,y=B+R()*(Y+.285-B);if(y<Y||x*x+(y-Y)*(y-Y)<.081)return[x,y]}};
 const signo=[()=>{const a=R()*TAU,r=.2*Math.abs(Math.cos(a*3));return[Math.cos(a+TAU/4)*r,.12+Math.sin(a+TAU/4)*r]},
  ()=>{const u=R(),a=u*TAU*2.6,r=.02+.17*u;return[Math.cos(a)*r,.12+Math.sin(a)*r]},
  ()=>{const a=R()*TAU,r=[.06,.12,.18][Math.floor(R()*3)];return[Math.cos(a)*r,.12+Math.sin(a)*r]}];
 const ton=[.5,.03,.97],tinta=[.96,.62,.5];
 return nube(()=>{const z=R(),k=Math.floor(R()*3);
  if(z<.2){const p=arco(A+.03,.05);return[p[0],p[1],G()*.035,k+.02+R()*.14]}
  if(z<.32){const s=signo[k]();return[s[0]+G()*.004,s[1]+G()*.004,.012,3+k+tinta[k]]}
  if(z<.38){const p=arco(.255,.012);return p[1]<B+.03?[p[0],B+.04,.01,3+k+tinta[k]]:[p[0],p[1],.01,3+k+tinta[k]]}
  if(z<.62){const p=hoja();return[p[0],p[1],0,3+k+Math.min(.99,Math.max(0,ton[k]+(R()-.5)*.12))]}
  if(z<.92){if(k==0){const c=Math.floor(R()*3);return[(Math.floor(R()*(8-c))+c*.5)/(8-c)*TAU,R(),R()*2-1,6+(c+.98*R())/4]}
   if(k==1)return[R()*TAU,R(),Math.sqrt(R()),7+R()*.99];
   return[R()*2-1,Math.floor(R()*7)/6,G()*.006,8+R()*.99]}
  return[(R()*2-1)*2.6,(R()*2-1)*1.4,(R()*2-1)*1.2,9+R()*.99]})};

const cache=[];
/* la escena 9 se arma con la respiración de cada persona: nunca se guarda */
export const forma=i=>i==9?FORMAS[i]():cache[i]||(cache[i]=FORMAS[i]());
/* prepara las demás escenas de a una, sin trabar la página */
export const calentar=()=>{const orden=[19,17,18,0,11,12,13,14,15,10,1,2,3,4,5,6,7,8];const paso=()=>{const i=orden.shift();if(i==null)return;forma(i);setTimeout(paso,140)};setTimeout(paso,1500)};

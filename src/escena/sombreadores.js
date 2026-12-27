/* Sombreadores WebGL2. VS mueve las partículas; FB pinta el cielo. */
export const VS=`#version 300 es
precision highp float;
layout(location=0) in vec4 a;layout(location=1) in vec4 r;
uniform vec3 uMo,uPu;uniform vec2 uEnt;uniform float uDis,uDir,uAb,uNiv,uAg,uPul,uL,uT,uV,uAsp,uPx,uSp,uEsc,uTam,uA,uVer;uniform int uM;uniform vec2 uOff,uPtr;uniform vec3 uRot,uC0,uC1,uC2;
out vec4 vC;out float vS;
mat2 g(float t){float c=cos(t),s=sin(t);return mat2(c,s,-s,c);}
float ola(vec2 p){return sin(p.x*1.7+uT*.8)*.07+sin(p.y*2.6-uT*1.05+p.x*.9)*.06+sin(p.x*4.3-p.y*3.1+uT*1.7)*.022;}
/* figuras de Chladni: cada grano baja por la pendiente hasta donde la placa no vibra */
vec2 grano(vec2 q){for(int i=0;i<6;i++){vec2 A=uMo.x*q,B=uMo.y*q;float f=cos(A.x)*cos(B.y)+uMo.z*cos(B.x)*cos(A.y);
 vec2 d=vec2(-uMo.x*sin(A.x)*cos(B.y)-uMo.z*uMo.y*sin(B.x)*cos(A.y),-uMo.y*cos(A.x)*sin(B.y)-uMo.z*uMo.x*cos(B.x)*sin(A.y));
 vec2 s=d*f/(dot(d,d)+3.);q-=s*min(1.,.07/(length(s)+1e-4));}return q;}
/* un pétalo: an=ángulo, u=largo, s=ancho, L=capa, ab=apertura de 0 (capullo) a 1 */
vec3 petalo(float an,float u,float s,float L,float ab){
 float k=smoothstep(0.,1.,clamp(ab*1.35-L*.1,0.,1.)),len=1.-.17*L;
 float fi=mix(1.42,.1+.34*L,k)-mix(-.42,.62,k)*(u-.25)+.02*sin(uT*.9+an*3.);
 float an2=.31*len*sin(3.1416*pow(u,.74))*mix(.62,1.,k),lat=s*an2;
 float rr=len*u*cos(fi),y=len*u*sin(fi)+s*s*an2*.34;
 rr+=.05;float c=cos(an),q=sin(an);return vec3(c*rr-q*lat,y,q*rr+c*lat);}
void main(){
 vec3 p=a.xyz;float al=uA,w=a.w,big=step(.985,r.w);
 if(uM==1){p.x=mod(p.x+uT*.16+3.5,7.)-3.5;p.y+=sin(p.x*1.15+uT*.35+p.z*2.)*.3+sin(p.x*2.7-uT*.5+p.z*5.)*.07;p.z+=cos(p.x*.9+uT*.25)*.3;}
 else if(uM==2){p.x=mod(p.x+uT*.42+.09*sin(uT*6.)+4.,8.)-4.;p.y+=sin(p.x*.8)*.12;}
 else if(uM==3){if(w<.45){float o=ola(p.xz);p.y+=o;w=clamp(.12+o*3.4,0.,.62);al*=smoothstep(-4.2,-1.5,p.z)*1.1;}else p+=vec3(sin(uT*.4+r.x*6.),sin(uT*.5+r.y*6.),0.)*(.02+.05*step(.72,r.z)*0.)+vec3(0.,sin(uT*.6+p.x*2.)*.03,0.);}
 else if(uM==5&&w>.65){float k=(w-.7)/.3;p+=vec3(sin(uT*.5+k*7.+r.x*2.)*.12*k,sin(uT*.35+r.y*6.)*.05*k,0.);al*=.62*(1.-k*.55);}
 else if(uM==6&&w>.78){p.x=.5*sin(uT*(.35+r.x*.3)+r.y*6.283);p.y+=sin(uT+p.x*6.)*.03;al*=.8;}
 else if(uM==10||uM==12){float L=floor(w);w=fract(w);
  if(L<4.){p=petalo(a.x,a.y,a.z,L,uAb);al*=.9;}
  else if(L<5.){float k=a.y*.13;p=vec3(cos(a.x)*k,.05+a.z*.13*(1.-a.y*a.y*.6),sin(a.x)*k);w=uM==12?.93:.02+w*.4;al*=smoothstep(.1,.5,uAb);}
  else if(L<6.){p.y=mod(a.y+uT*(.03+r.x*.05)+2.,4.)-2.;p.x+=sin(uT*.3+r.y*6.)*.2;al*=.4;}
  else if(L<7.){float d=length(a.xy);p=vec3(a.x,-.1+sin(d*11.-uT*1.5)*.028*smoothstep(3.6,.4,d),a.y);w=.02+.2*smoothstep(.1,1.,sin(d*11.-uT*1.5+.8));al*=.4*smoothstep(4.,1.2,d);}
  else{p=vec3(a.x,-.07+.012*sin(uT+a.x*3.),a.y);w=.03;al*=.75;}
  p.y-=.12;}
 else if(uM==15){p.y+=.05+.012*sin(uT*1.3+p.x*4.);}
 else if(uM==16){float L=floor(w);w=fract(w);float o=smoothstep(0.,1.,uAb);
  if(L<1.)al*=1.-smoothstep(.45,1.,uAb);
  else if(L<2.){p.xy*=g(-o*.8);p+=vec3(o*.75,o*1.15,0.);al*=1.-smoothstep(.35,.95,uAb);}
  else if(L<3.){p.xz*=1.+o*1.9;p.y+=o*(.35+r.x*.5)+sin(uT*3.+a.x*9.)*.05*o;al*=1.-smoothstep(.3,.95,uAb);}
  else{float h=fract(a.z+uT*.35);p=vec3(cos(a.x+h*2.)*(.12+h*.9)*a.y,-.1+h*1.9,sin(a.x+h*2.)*(.12+h*.9)*a.y);w=.02+w;al*=smoothstep(0.,.35,uAb)*(1.-h)*1.2;}
  p.y+=.06+.03*sin(uT*1.1);}
 else if(uM==11){float L=floor(w);w=fract(w);
  if(L<1.){float d=length(p.xz*vec2(1.,1.15)),q=atan(p.z,p.x),ro=d/(1.+.17*cos(q*6.)),f=ro*21.-uT*.22;float k=smoothstep(.22,.4,ro);p.y=.036*sin(f)*k;w=.5+.42*cos(f+.5*sin(q))*k+(r.x-.5)*.18;al*=smoothstep(3.1,1.9,d);}
  else if(L<2.){w*=.6;}else{w=.62+w*.38;}
  p.y-=.1;}
 else if(uM==13){float ch=step(.965,r.w*.5+r.z*.5);float h=fract(a.y+uT*(.16+r.x*.14));float s5=1.+.2*cos(a.x*5.+h*3.-uT*.6);
  float R=.6*sin(3.1416*pow(h,.5))*(1.-h*.5)*s5*a.z;p=vec3(cos(a.x)*R,-1.02+h*2.05,sin(a.x)*R);
  p.x+=(sin(h*4.6-uT*2.3)*.11+sin(h*9.-uT*3.7)*.035)*h;p.z+=cos(h*4.-uT*1.9)*.08*h;
  w=clamp(1.05-a.z*.75-h*.5,0.,1.);al*=pow(1.-h,.7)*smoothstep(0.,.06,h);
  if(r.w>.965){p.x=(r.x-.5)*2.6*h+sin(uT+r.y*9.)*.1;p.y=-1.+h*2.9;w=.6;al=uA*(1.-h);}}
 else if(uM==14){if(w>=1.){float f=w-1.;w=.8;
   if(f<.42){float k=fract(f*9.7+uT*.035);float t=smoothstep(.3,1.,k);p+=vec3(t*3.4,t*t*.9+sin(k*16.+f*30.)*.13*t,sin(f*50.)*t*1.2);al*=smoothstep(1.,.86,k)*smoothstep(0.,.04,k);}
   p.x+=sin(uT*.8+p.y)*.02;}
  else{p.x+=sin(uT*.8+p.y*1.5+p.x)*.03*smoothstep(-1.4,.3,p.y);al*=mix(.9,.3,uVer*step(p.y,-.35));}}
 else if(uM==9){vec2 q=grano(a.xy);al*=smoothstep(1.16,1.06,length(q));
  p=vec3(q+(r.xy-.5)*(.018+uNiv*.05),uNiv*.34*r.z*r.z*abs(sin(uT*9.+r.w*40.)));}
 else if(uM==7){
  if(w>.91&&abs(p.x)<.4&&p.z>-.1){vec2 c=vec2(0.,.43*sign(p.y));vec2 q=p.xy-c;p.xy=c+q*(1.+.12*uPul*smoothstep(.2,.36,length(q)));}
  else if(w>.89)al*=.35+.65*sin(uT*(.5+r.x)+r.y*40.)*sin(uT*(.5+r.x)+r.y*40.);
  if(a.y<0.){float f=-p.y,k=.18+uAg*4.5;p.x+=(sin(f*34.+uT*1.7)*.016+sin(f*15.-uT*1.1)*.02)*k*smoothstep(0.,.25,f);p.xy+=(r.xy-.5)*uAg*vec2(.5,.16);al*=mix(.62,.34,uAg);}
 }
 else if(uM==17){float L=floor(w);w=fract(w);
  if(L<9.){float k=mod(L,3.),o=k<.5?uPu.x:k<1.5?uPu.y:uPu.z;
   if(L<3.)al*=1.;
   else if(L<6.){float t=o*1.9,l=p.x+.29;p.x=-.29+l*cos(t);p.z+=l*sin(t);al*=.92-.4*o;}
   else{
    if(k<.5){float c=floor(w*4.);w=fract(w*4.);w=mix(.95,.42,a.y);p=petalo(a.x,a.y,a.z,c,.5+.4*o);p.yz*=g(-.45);p=p*.33+vec3(0.,-.3,-.12);}
    else if(k<1.5){float h=fract(a.y+uT*(.12+r.x*.1)),R=.17*sin(3.1416*pow(h,.5))*(1.-h*.5)*a.z;p=vec3(cos(a.x)*R+sin(h*4.6-uT*2.)*.035*h,-.6+h*.95,sin(a.x)*R-.12);w=clamp(1.-a.z*.5-h*.3,.5,1.);al*=pow(1.-h,.6)*smoothstep(0.,.08,h);}
    else{float e=1.-a.x*a.x;p=vec3(a.x*.27,-.5+a.y*.95+sin(a.x*(5.+a.y*9.)+uT*(2.+a.y*3.))*.045*e*(.4+o),-.12+a.z);w=.25+a.y*.7;}
    al*=.1+1.05*smoothstep(.03,.7,o);}
   p.y*=mix(1.,1.35,uVer);p.x+=(k-1.)*mix(.95,.76,uVer);}
  else{p.y=mod(p.y+uT*(.02+r.x*.04)+1.4,2.8)-1.4;p.x+=sin(uT*.3+r.y*6.)*.12;al*=.32;}}
 if(uDis>0.){float e=clamp(uDis*1.5-r.x*.5,0.,1.);e*=e;
  p+=uDir==0.?(r.xyz-.5)*vec3(3.4,2.6,2.)*e:vec3(uDir*(.5+r.y*2.6),(r.z-.4)*1.5+sin(r.y*9.+uT)*.2,(r.w-.5)*1.2)*e;al*=1.-e;}
 p+=(r.xyz-.5)*.012*sin(uT*1.3+r.w*40.);
 p.xz*=g(uRot.y);
 float cara=1.;if(uM==4){vec3 q=p;q.yz*=g(uRot.x);cara=w>.9?smoothstep(-.35,.1,q.z)*(.35+1.4*pow(1.-abs(q.z),3.)):smoothstep(-.02,.3,q.z);}
 al*=cara;
 p.yz*=g(uRot.x);p*=uEsc;
 p.x-=uEnt.y*uEnt.x*uEsc;p.z+=uEnt.x*3.75;
 /* el aliento: todas las partículas se juntan en una esfera viva */
 float q=smoothstep(r.x*.4,.6+r.x*.4,uV);
 vec3 n=normalize(r.yzw-.5+1e-4);float veta=sin(n.x*6.+sin(n.y*5.+uT)*1.4+n.z*4.-uT*1.3);float rad=.44+.05*veta+.34*pow(r.x,9.)-.3*step(.8,r.y)*r.x;
 vec3 co=n*rad;co.xz*=g(uT*.5);
 float cam=q*(1.-q)*4.;
 p.xy*=g(cam*(.5+r.y*.5));p=mix(p,co,q);p.z+=cam*.35*(r.z-.3);
 float z=3.6-p.z;if(z<.15){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vC=vec4(0.);vS=0.;return;}
 vec2 s=p.xy*uEsc*0.+p.xy*2.75/z;
 s=vec2(s.x/uAsp,s.y)*min(1.,mix(1.,uAsp*1.35,uVer))+uOff;
 vec2 d=(s-uPtr)*vec2(uAsp,1.);s+=normalize(d+1e-5)/vec2(uAsp,1.)*exp(-dot(d,d)*14.)*.07*(1.-q)*(uM==7||uM==9||uM==11||uM==17?0.:1.);
 gl_Position=vec4(s,0.,1.);
 float tam=uTam*(1.+r.z*1.1)*min(4.,3.6/z)*(1.+q*.25);
 gl_PointSize=max(1.,tam*uPx*(big>0.?7.:1.6));
 float lee=mix(smoothstep(-.42,.12,s.x),smoothstep(-.38,.12,s.y),uVer);
 al*=mix(.16,1.,uM>=15?1.:max(lee,q));
 al*=big>0.?.1:.85;al*=mix(1.,mix(.035,.16,uL)+mix(.2,.5,uL)*pow(max(0.,veta),3.),1.-pow(1.-q,3.));
 vec3 c=w<.5?mix(uC0,uC1,w*2.):mix(uC1,uC2,w*2.-1.);
 vC=vec4(c,al);vS=big;}`;
export const FS=`#version 300 es
precision highp float;in vec4 vC;in float vS;uniform float uL;out vec4 o;
void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);if(d>1.)discard;float k=(vS>0.?(1.-d)*(1.-d):1.-d*d)*vC.a;o=vec4(vC.rgb*k,k*uL);}`;
export const VB=`#version 300 es
void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}`;
export const FB=`#version 300 es
precision highp float;uniform vec2 uR,uOff;uniform float uEsp,uT,uV,uL;uniform vec3 uA0,uA1,uG;out vec4 o;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
void main(){vec2 u=gl_FragCoord.xy/uR,p=(u*2.-1.)*vec2(uR.x/uR.y,1.);
 vec2 q=vec2(fb(p*.8+uT*.03),fb(p*.8+5.-uT*.025));float f=fb(p*.9+q*2.2+vec2(uT*.05,0.));
 vec3 c=mix(uA1,uA0,smoothstep(0.,1.,mix(u.y+(f-.5)*.5,abs(u.y*2.-1.-uOff.y)*1.25+(f-.5)*.12,uEsp)));
 c*=1.+(f-.5)*mix(.55,.13,uL);
 float d=length(p-uOff*vec2(uR.x/uR.y,1.));
 c=mix(c,uG,exp(-d*d*mix(1.6,2.6,uV))*(.1+.34*uV));
 c+=(h(gl_FragCoord.xy+fract(uT))-.5)*.014;o=vec4(c,1.);}`;

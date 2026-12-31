// Animación del loto, el fondo y el agua
const cv=document.getElementById('c'),g=cv.getContext('2d');
const angosto=()=>W<H;
const off=document.createElement('canvas'),o=off.getContext('2d');
let W,H,D,S,cx,wy;
const rnd=(a,b)=>a+Math.random()*(b-a);
const stars=Array.from({length:130},()=>[Math.random(),Math.random(),rnd(.4,1.6),rnd(0,6.3)]);
const flies=Array.from({length:28},()=>[Math.random(),rnd(.25,.95),rnd(0,6.3),rnd(.15,.5)]);
function size(){
  D=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;
  cv.width=off.width=W*D;cv.height=off.height=H*D;
  S=Math.min(W*.4,H*.28);cx=W/2;wy=H*.63;
}
addEventListener('resize',size);size();

let target=1,open=0,flash=0,ripples=[],giro=0;
const VELOCIDAD=.12; // qué tan rápido gira (más grande = más rápido; 0 = quieto)

// posición del fondo cuando la cámara da la vuelta (pasa al otro lado al salirse)
const fondo=x=>((x-giro*.25)%1+1)%1;
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const mix=(a,b,t)=>a+(b-a)*t;
const PITCH=.34,CP=Math.cos(PITCH),SP=Math.sin(PITCH);
// capas: número, largo, ancho, ángulo cerrado, ángulo abierto, giro, retraso, colores
const layers=[
 [10,1.00,.27,1.36,.26,0,0,'#a3286f','#ff9fcd'],
 [9,.92,.25,1.42,.58,.33,.08,'#bb3581','#ffb6da'],
 [8,.80,.22,1.48,.82,.1,.16,'#d9569a','#ffd0e8'],
 [6,.62,.17,1.54,1.13,.5,.24,'#f08cba','#fff0f7']
];
function petal(layer,az,p){
  const [,len,wid,closed,opened]=layer;
  const elev=mix(closed,opened,p),curl=mix(.25,.55,p),N=22,V=6;
  const sa=Math.sin(az),ca=Math.cos(az);
  let r=.07,y=0,depth=0;const rows=[];
  for(let i=0;i<=N;i++){
    const u=i/N;
    const e=elev+mix((u-.35)*.85,(u*u-.3)*curl,p);
    if(i){r+=Math.cos(e)*len/N;y+=Math.sin(e)*len/N}
    const w=wid*Math.pow(Math.sin(Math.PI*Math.pow(u,.82)*.999),.85)*mix(.85,1,p);
    const row=[];
    for(let j=-V;j<=V;j++){
      const v=j/V,lift=w*.5*v*v,side=v*w;
      const rr=r-Math.sin(e)*lift,yy=y+Math.cos(e)*lift;
      const x=sa*rr+ca*side,z=ca*rr-sa*side;
      row.push([cx+x*S,wy-S*.15-(yy*CP-z*SP)*S,z*CP+yy*SP]);
    }
    rows.push(row);depth+=row[V][2];
  }
  return {rows,V,depth:depth/(N+1)};
}
function linea2(c,pts){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]))}
function drawPetal(q,t,n){
  const {rows,V}=q,izq=rows.map(f=>f[0]),der=rows.map(f=>f[2*V]);
  // velo oscuro para que los pétalos de adelante tapen un poco a los de atrás
  o.globalCompositeOperation='source-over';
  linea2(o,izq.concat(der.slice().reverse()));o.fillStyle='rgba(70,8,48,.34)';o.fill();
  o.globalCompositeOperation='lighter';
  // contorno y venas
  o.lineWidth=1;o.strokeStyle='rgba(255,120,190,.75)';
  linea2(o,izq);o.stroke();linea2(o,der);o.stroke();
  o.strokeStyle='rgba(255,90,170,.3)';
  for(const j of [V-4,V-2,V,V+2,V+4]){linea2(o,rows.map(f=>f[j]));o.stroke()}
  // puntos
  const d=Math.max(1,S*.0075);
  o.fillStyle='rgba(255,110,180,.75)';o.beginPath();
  const chispas=[];
  rows.forEach((f,i)=>f.forEach((p,j)=>{
    const borde=j===0||j===2*V;
    const m=borde?d*1.5:d;
    o.rect(p[0]-m/2,p[1]-m/2,m,m);
    if((borde||(i*7+j*3+n)%11===0)&&Math.sin(t*2.5+i*1.7+j*2.3+n)>.75)chispas.push(p);
  }));
  o.fill();
  o.fillStyle='#ffe3f1';o.beginPath();
  chispas.forEach(p=>o.rect(p[0]-d,p[1]-d,d*2,d*2));o.fill();
}
function heart(t,p){
  if(p<.3)return;
  const a=(p-.3)/.7,y=wy-S*.38;
  o.save();o.globalAlpha=a;
  o.fillStyle='#f7c64a';o.beginPath();o.ellipse(cx,y,S*.14,S*.065,0,0,7);o.fill();
  o.strokeStyle='#ffd966';o.lineWidth=1.5;o.fillStyle='#fff3b0';
  for(let i=0;i<34;i++){
    const an=i/34*6.283,x=cx+Math.cos(an)*S*.16,yy=y+Math.sin(an)*S*.06-S*.07+Math.sin(t*2+i)*S*.006;
    o.beginPath();o.moveTo(cx+Math.cos(an)*S*.1,y+Math.sin(an)*S*.04);o.quadraticCurveTo(x,y,x,yy);o.stroke();
    o.beginPath();o.arc(x,yy,S*.01,0,7);o.fill();
  }
  o.restore();
}
function flower(t){
  o.setTransform(D,0,0,D,0,0);o.clearRect(0,0,W,H);
  const all=[];
  layers.forEach(l=>{
    const p=ease(Math.min(1,Math.max(0,(open-l[6])/.76)));
    for(let i=0;i<l[0];i++)all.push(petal(l,(i/l[0]+l[5]/l[0])*6.283+giro,p));
  });
  all.sort((a,b)=>a.depth-b.depth);
  // el centro va entre los pétalos de atrás y los de adelante
  let done=false;
  all.forEach((q,n)=>{if(!done&&q.depth>.12){o.globalCompositeOperation='source-over';heart(t,open);done=true}drawPetal(q,t,n)});
  o.globalCompositeOperation='source-over';
  if(!done)heart(t,open);
}
function glow(x,y,r,color,a){
  const gr=g.createRadialGradient(x,y,0,x,y,r);
  gr.addColorStop(0,`rgba(${color},${a})`);gr.addColorStop(1,`rgba(${color},0)`);
  g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);
}
function sky(t){
  const gr=g.createLinearGradient(0,0,0,H),h=wy/H;
  gr.addColorStop(0,'#08040f');gr.addColorStop(h*.65,'#1a0a22');gr.addColorStop(h,'#2e1036');
  gr.addColorStop(h+(1-h)*.35,'#12071c');gr.addColorStop(1,'#05030a');
  g.fillStyle=gr;g.fillRect(0,0,W,H);
  stars.forEach(([x,y,r,f])=>{g.fillStyle=`rgba(255,255,255,${.45+.4*Math.sin(t*1.3+f)})`;g.beginPath();g.arc(fondo(x)*W,y*wy*.85,r,0,7);g.fill()});
  // destellos suaves en el agua
  for(let y=wy+10;y<H;y+=16){
    const k=(y-wy)/(H-wy),w=W*(.12+.2*k);
    g.fillStyle=`rgba(255,190,230,${.09*(1-k)})`;
    g.fillRect(cx-w/2+Math.sin(t*.8+y*.13)*W*.05,y,w,1.5);
  }
}
function reflection(t){
  const top=wy-S*.07,depth=Math.min(H-wy,S*1.5),step=2;
  for(let d=0;d<depth;d+=step){
    const k=d/depth,sy=top-d;
    if(sy<0)break;
    const dx=(Math.sin(d*.11-t*2.4)*1.2+Math.sin(d*.037+t*1.3))*(1+k*7);
    g.globalAlpha=.55*(1-k);
    g.drawImage(off,0,sy*D,W*D,step*D,dx,top+d,W,step);
  }
  g.globalAlpha=1;
}
function pad(x,y,r,a,t){
  // sombra y borde grueso: así se ve que la hoja flota encima del agua
  g.save();g.translate(x,y+Math.max(3,r*.07));g.scale(1,.3);g.rotate(a);
  g.fillStyle='rgba(2,14,16,.85)';g.beginPath();g.moveTo(0,0);g.arc(0,0,r*1.02,.25,6.1);g.closePath();g.fill();
  g.restore();
  g.save();g.translate(x,y);g.scale(1,.3);g.rotate(a);
  const gr=g.createRadialGradient(0,0,0,0,0,r);
  gr.addColorStop(0,'#2a8a76');gr.addColorStop(1,'#10423f'); // color sólido: no se ve el agua a través
  g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.arc(0,0,r,.25,6.1);g.closePath();g.fill();
  g.globalCompositeOperation='lighter';
  g.strokeStyle='rgba(110,255,215,.8)';g.lineWidth=1.6;g.stroke();
  g.strokeStyle='rgba(110,255,215,.3)';g.lineWidth=1;
  for(let i=1;i<12;i++){
    const an=.25+i*5.85/12;
    g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(Math.cos(an+.18)*r*.55,Math.sin(an+.18)*r*.55,Math.cos(an)*r,Math.sin(an)*r);g.stroke();
  }
  g.fillStyle='rgba(140,255,220,.55)';g.beginPath();
  const brillos=[];
  for(let i=1;i<=9;i++){
    const rr=r*i/9,n=Math.round((10+i*7)*Math.min(1,r/120));
    for(let k=0;k<=n;k++){
      const an=.25+k*5.85/n,px=Math.cos(an)*rr,py=Math.sin(an)*rr;
      g.rect(px-1,py-2,2,4);
      if(Math.sin(t*2+i*3.1+k*1.9)>.96)brillos.push([px,py]);
    }
  }
  g.fill();
  g.fillStyle='#e8fff8';g.beginPath();
  brillos.forEach(([px,py])=>g.rect(px-2,py-4,4,8));g.fill();
  g.restore();
}
function ring(r,a){
  g.strokeStyle=`rgba(255,210,240,${a})`;g.lineWidth=1.2;
  g.beginPath();g.ellipse(cx,wy+S*.02,r,r*.22,0,0,7);g.stroke();
}
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(calm)open=1;
let last=0;
function frame(ms){
  const t=ms/1000,dt=Math.min(.05,t-last);last=t;
  const prev=open;
  giro=calm?0:t*VELOCIDAD;
  // el loto se mueve solo: cada 18 s se recoge un poco y vuelve a abrirse
  const antes=target;
  target=calm||t%18<13?1:.45;
  if(target>antes)ripples.push(0);
  open=target>open?Math.min(target,open+dt/4.5):Math.max(target,open-dt/4.5);
  const moving=open>prev?Math.sin(open*Math.PI):0;
  flash+=(moving-flash)*Math.min(1,dt*3);
  const shine=ease(open),pulse=1+.06*Math.sin(t*1.8),fy=wy-S*.48;
  g.setTransform(D,0,0,D,0,0);
  sky(t);
  // brillo detrás del loto
  g.globalCompositeOperation='lighter';
  glow(cx,fy,S*(1.2+.8*shine)*pulse,'255,60,150',.08+.16*shine+.14*flash);
  glow(cx,fy,S*.8*pulse,'255,120,190',.14*shine+.16*flash);
  g.save();g.translate(cx,fy);g.rotate(-giro*.6);
  for(let i=0;i<14;i++){
    g.rotate(6.283/14);
    const gr=g.createLinearGradient(0,0,S*2,0);
    gr.addColorStop(0,`rgba(255,215,190,${.04*shine+.14*flash})`);gr.addColorStop(1,'rgba(255,215,190,0)');
    g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.lineTo(S*2,-S*.11);g.lineTo(S*2,S*.11);g.fill();
  }
  g.restore();
  g.globalCompositeOperation='source-over';
  flower(t);
  reflection(t);
  for(let i=0;i<4;i++){const k=(t*.18+i/4)%1;ring(S*(.5+k*1.6),.3*(1-k))}
  ripples=ripples.map(r=>r+dt*.5).filter(r=>r<1);
  ripples.forEach(r=>ring(S*(.3+r*2.4),.7*(1-r)));
  // en celular las hojas van más juntas para que no se corten
  const h=angosto()?.72:1,m=angosto()?.7:1;
  // hojas a la altura del loto: las de atrás se dibujan antes que la flor y las de adelante después
  const hojas=[[2.95,.46,.5],[6.1,.37,2.6],[1.1,.3,4.2]].map(([inicio,tam,rot],i)=>{
    const an=inicio-giro;
    return {atras:Math.sin(an)<0,x:cx+Math.cos(an)*S*1.3*h,y:wy-S*.1+Math.sin(an)*S*.25+Math.sin(t+i*2)*1.5,r:S*tam*m,rot:rot-giro};
  });
  hojas.filter(q=>q.atras).forEach(q=>pad(q.x,q.y,q.r,q.rot,t));
  // el loto queda quieto en su sitio: lo que se mueve es la cámara
  g.drawImage(off,0,0,W,H);
  hojas.filter(q=>!q.atras).forEach(q=>pad(q.x,q.y,q.r,q.rot,t));
  g.globalCompositeOperation='lighter';
  glow(cx,wy-S*.34,S*.5,'255,220,150',(.04*shine+.1*flash)*pulse);
  flies.forEach(([x,y,f,s])=>{
    const px=fondo(x+Math.sin(t*s+f)*.04)*W,py=y*H+Math.cos(t*s*1.7+f)*18,a=.35+.35*Math.sin(t*2+f);
    glow(px,py,9,'255,225,150',a);
  });
  // destellos que suben al abrirse
  for(let i=0;i<26;i++){
    const k=(t*.22+i*.137)%1,x=cx+Math.sin(i*7.3+k*3)*S*(.3+.8*k),y=fy-k*S*1.2;
    glow(x,y,4+3*Math.sin(i),'255,240,210',shine*(1-k)*.9);
  }
  g.globalCompositeOperation='source-over';
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
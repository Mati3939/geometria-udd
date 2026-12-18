/* Laboratorio de Física: tiro parabólico, plano inclinado con roce y choque en 1D.
   montarLaboratorio(mount, {modo:'tiro'|'plano'|'choque', ...valores, compacto}) */
const G=9.8;
const fmtF=(v,d=2)=>{ if(!isFinite(v)) return '—'; const p=10**d, r=Math.round(v*p)/p; return String(Object.is(r,-0)?0:r).replace('-','−').replace('.',','); };

function labTiro(sec,op){
  let v0=op.v0!=null?op.v0:15, th=op.th!=null?op.th:45, h0=op.h0||0, t=null;
  const c=el('div',{class:'card'});
  c.append(el('h3',{},'Tiro parabólico'));
  if(!op.compacto) c.append(el('p',{},'Arrastra la punta de la flecha para cambiar la rapidez y el ángulo de lanzamiento. Con g = 9,8 m/s² y sin roce del aire.'));
  const caja=el('div',{class:'plot'}); c.append(caja);
  let P=null, kFlecha=1;
  const L=lectura(c);
  const cV=controlValor(c,{label:'v₀',min:1,max:40,paso:.5,valor:v0,unidad:'m/s',onChange:x=>{v0=x;dib();}});
  const cT=controlValor(c,{label:'θ',min:-60,max:90,paso:1,valor:th,unidad:'°',onChange:x=>{th=x;dib();}});
  const cH=controlValor(c,{label:'h₀',min:0,max:60,paso:.5,valor:h0,unidad:'m',onChange:x=>{h0=x;dib();}});
  const cTi=controlValor(c,{label:'t',min:0,max:10,paso:.05,valor:0,unidad:'s',onChange:x=>{t=x;dib();}});
  c.append(el('div',{class:'controls'},el('button',{class:'btn',type:'button',onclick:()=>{ armar(); }},'Ajustar la vista')));
  pistaArrastre(c,'Arrastra la punta de la flecha roja. El punto azul es la posición en el instante t.');
  sec.append(c);
  const datos=()=>{
    const r=th*Math.PI/180, vx=v0*Math.cos(r), vy=v0*Math.sin(r);
    const tv=(vy+Math.sqrt(vy*vy+2*G*h0))/G;
    const ts=vy>0?vy/G:0, hmax=h0+(vy>0?vy*vy/(2*G):0);
    return {vx,vy,tv,ts,hmax,alc:vx*tv,vimp:Math.hypot(vx,vy-G*tv)};
  };
  function armar(){
    caja.textContent='';
    const D=datos(), X=Math.max(10,D.alc*1.12), Y=Math.max(6,D.hmax*1.25);
    kFlecha=0.22*X/Math.max(v0,5);
    P=Plano(caja,{xMin:-0.06*X,xMax:X,yMin:-0.08*Y,yMax:Y,alto:op.compacto?300:380,iso:true});
    P.dibujar(Q=>{
      Q.ejes();
      const D=datos(), W=Q.ventana(), cx=Q.ctx;
      const paso=W.xMax>60?20:W.xMax>25?10:W.xMax>12?5:2;
      for(let k=paso;k<W.xMax;k+=paso) Q.texto(k,0,String(k),{color:'--muted',tam:11,dx:-6,dy:14});
      for(let k=paso;k<W.yMax;k+=paso) Q.texto(0,k,String(k),{color:'--muted',tam:11,dx:4,dy:4});
      const pos=s=>[D.vx*s,h0+D.vy*s-G*s*s/2];
      Q.parametrica(pos,0,D.tv,{color:'--s1',grosor:2.6,n:200});
      if(D.vy>0){ const p=pos(D.ts); Q.punto(p[0],p[1],{color:'--s4',r:4.5}); cx.save(); cx.strokeStyle=colorVar('--s4'); cx.setLineDash([4,4]); cx.beginPath(); cx.moveTo(Q.X(p[0]),Q.Y(p[1])); cx.lineTo(Q.X(p[0]),Q.Y(0)); cx.stroke(); cx.restore(); }
      Q.punto(D.alc,0,{color:'--s2',r:4.5});
      const k=kFlecha;
      const tipx=D.vx*k, tipy=h0+D.vy*k;
      Q.vector(0,h0,tipx,tipy,{color:'--s8',etiqueta:'v₀'});
      Q.manija(tipx,tipy,(x,y)=>{ const vx=x/k, vy=(y-h0)/k; cV.fijar(aPaso(Math.min(40,Math.max(1,Math.hypot(vx,vy))),.5)); cT.fijar(Math.round(Math.max(-60,Math.min(90,Math.atan2(vy,vx)*180/Math.PI)))); },{color:'--s8'});
      if(t!=null&&t>0){ const s=Math.min(t,D.tv), p=pos(s); Q.punto(p[0],p[1],{color:'--s1',r:6}); Q.vector(p[0],p[1],p[0]+D.vx*k,p[1]+(D.vy-G*s)*k,{color:'--s7'}); }
    });
    leer();
  }
  function leer(){
    const D=datos(), s=t!=null?Math.min(t,D.tv):0;
    L.set([['vₓ (constante)',fmtF(D.vx)+' m/s'],['v_y inicial',fmtF(D.vy)+' m/s'],['tiempo de vuelo',fmtF(D.tv)+' s'],['alcance',fmtF(D.alc)+' m'],
      ['altura máxima',fmtF(D.hmax)+' m'],['llega arriba en',D.vy>0?fmtF(D.ts)+' s':'sale bajando'],['rapidez al llegar al suelo',fmtF(D.vimp)+' m/s'],
      ['en t: posición','('+fmtF(D.vx*s)+'; '+fmtF(h0+D.vy*s-G*s*s/2)+') m'],['en t: v_y',fmtF(D.vy-G*s)+' m/s']]);
  }
  function dib(){ if(!P) return armar(); P.redibujar(); leer(); }
  armar();
}

function labPlano(sec,op){
  let m=op.m!=null?op.m:5, al=op.al!=null?op.al:30, mu=op.mu!=null?op.mu:0.2;
  const c=el('div',{class:'card'});
  c.append(el('h3',{},'Plano inclinado con roce'));
  if(!op.compacto) c.append(el('p',{},'Un bloque sobre un plano inclinado, con su diagrama de cuerpo libre. El roce estático y el cinético se toman iguales.'));
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:-1,xMax:11,yMin:-1,yMax:9.5,alto:op.compacto?300:360,iso:true});
  const L=lectura(c);
  controlValor(c,{label:'m',min:.5,max:20,paso:.5,valor:m,unidad:'kg',onChange:x=>{m=x;dib();}});
  const cA=controlValor(c,{label:'α',min:0,max:60,paso:1,valor:al,unidad:'°',onChange:x=>{al=x;dib();}});
  controlValor(c,{label:'μ',min:0,max:1,paso:.05,valor:mu,unidad:'',onChange:x=>{mu=x;dib();}});
  pistaArrastre(c,'Arrastra la punta del plano para cambiar el ángulo.');
  sec.append(c);
  const dat=()=>{ const r=al*Math.PI/180, Wp=m*G*Math.sin(r), N=m*G*Math.cos(r), frMax=mu*N, mueve=Wp>frMax+1e-9;
    return {r,Wp,N,frMax,mueve,fr:mueve?frMax:Wp,a:mueve?(Wp-frMax)/m:0}; };
  P.dibujar(Q=>{
    Q.ejes();
    const D=dat(), H=10, cx=Q.ctx, h=H*Math.sin(D.r), base=H*Math.cos(D.r);
    const A=[0,0], B=[base,0], C=[0,h];
    /* plano: sube hacia la izquierda */
    cx.save(); cx.fillStyle=colorVar('--s1'); cx.globalAlpha=.12; cx.beginPath(); [A,B,C].forEach((p,i)=>i?cx.lineTo(Q.X(p[0]),Q.Y(p[1])):cx.moveTo(Q.X(p[0]),Q.Y(p[1]))); cx.closePath(); cx.fill();
    cx.globalAlpha=1; cx.strokeStyle=colorVar('--ink2'); cx.lineWidth=1.6; cx.stroke(); cx.restore();
    /* bloque en la mitad de la hipotenusa */
    const u=[Math.cos(D.r),-Math.sin(D.r)], n=[Math.sin(D.r),Math.cos(D.r)], hip=Math.hypot(base,h);
    const s0=hip*0.45, Pm=[C[0]+u[0]*s0, C[1]+u[1]*s0], lado=0.9;
    const cen=[Pm[0]+n[0]*lado/2, Pm[1]+n[1]*lado/2];
    const esq=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[cen[0]+u[0]*a*lado/2+n[0]*b*lado/2, cen[1]+u[1]*a*lado/2+n[1]*b*lado/2]);
    cx.save(); cx.fillStyle=colorVar('--s4'); cx.globalAlpha=.55; cx.beginPath(); esq.forEach((p,i)=>i?cx.lineTo(Q.X(p[0]),Q.Y(p[1])):cx.moveTo(Q.X(p[0]),Q.Y(p[1]))); cx.closePath(); cx.fill(); cx.restore();
    const esc=2.6/(m*G);
    Q.vector(cen[0],cen[1],cen[0],cen[1]-m*G*esc,{color:'--s8',etiqueta:'mg'});
    Q.vector(cen[0],cen[1],cen[0]+n[0]*D.N*esc,cen[1]+n[1]*D.N*esc,{color:'--s2',etiqueta:'N'});
    if(D.fr>1e-9) Q.vector(cen[0],cen[1],cen[0]-u[0]*D.fr*esc,cen[1]-u[1]*D.fr*esc,{color:'--s7',etiqueta:'f'});
    Q.vector(cen[0],cen[1],cen[0]+u[0]*D.Wp*esc,cen[1]+u[1]*D.Wp*esc,{color:'--s6',etiqueta:'mg sen α',grosor:1.4});
    Q.texto(base,0,'α',{color:'--ink2',tam:13,dx:-34,dy:-6});
    Q.manija(C[0],C[1],(x,y)=>{ cA.fijar(Math.round(Math.max(0,Math.min(60,Math.asin(Math.max(0,Math.min(1,y/H)))*180/Math.PI)))); },{color:'--s1'});
  });
  function dib(){ P.redibujar(); const D=dat();
    L.set([['peso mg',fmtF(m*G)+' N'],['mg sen α (a lo largo)',fmtF(D.Wp)+' N'],['normal N = mg cos α',fmtF(D.N)+' N'],['roce máximo μN',fmtF(D.frMax)+' N'],
      ['¿se mueve?',D.mueve?'sí, baja':'no, el roce lo sostiene'],['aceleración',fmtF(D.a)+' m/s²'],['ángulo límite tan α = μ',fmtF(Math.atan(mu)*180/Math.PI,1)+'°']]); }
  dib();
}

function labChoque(sec,op){
  let m1=op.m1||2, v1=op.v1!=null?op.v1:4, m2=op.m2||1, v2=op.v2!=null?op.v2:0, e=op.e!=null?op.e:1;
  const c=el('div',{class:'card'});
  c.append(el('h3',{},'Choque en una dimensión'));
  if(!op.compacto) c.append(el('p',{},'Dos carros chocan de frente. El coeficiente de restitución e va de 0 (quedan pegados) a 1 (elástico). El momentum siempre se conserva.'));
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:-10,xMax:10,yMin:-3,yMax:3,alto:op.compacto?220:240,iso:false});
  const L=lectura(c);
  controlValor(c,{label:'m₁',min:.5,max:10,paso:.5,valor:m1,unidad:'kg',onChange:x=>{m1=x;dib();}});
  controlValor(c,{label:'v₁',min:-10,max:10,paso:.5,valor:v1,unidad:'m/s',onChange:x=>{v1=x;dib();}});
  controlValor(c,{label:'m₂',min:.5,max:10,paso:.5,valor:m2,unidad:'kg',onChange:x=>{m2=x;dib();}});
  controlValor(c,{label:'v₂',min:-10,max:10,paso:.5,valor:v2,unidad:'m/s',onChange:x=>{v2=x;dib();}});
  controlValor(c,{label:'e',min:0,max:1,paso:.05,valor:e,unidad:'',onChange:x=>{e=x;dib();}});
  sec.append(c);
  const res=()=>{ const M=m1+m2, p=m1*v1+m2*v2; const u1=(p-m2*e*(v1-v2))/M, u2=(p+m1*e*(v1-v2))/M;
    const K0=.5*m1*v1*v1+.5*m2*v2*v2, K1=.5*m1*u1*u1+.5*m2*u2*u2; return {p,u1,u2,K0,K1,acerca:v1>v2}; };
  P.dibujar(Q=>{
    const R=res(), cx=Q.ctx;
    Q.texto(-9.8,2.3,'antes',{color:'--ink2',tam:12}); Q.texto(-9.8,-0.7,'después',{color:'--ink2',tam:12});
    const bloque=(x,y,w,col,tx)=>{ cx.save(); cx.fillStyle=colorVar(col); cx.globalAlpha=.75; cx.fillRect(Q.X(x-w/2),Q.Y(y+.45),Q.X(x+w/2)-Q.X(x-w/2),Q.Y(y-.45)-Q.Y(y+.45)); cx.restore(); Q.texto(x,y,tx,{color:'--bg',tam:12,dx:-8,dy:4}); };
    const w1=.6+.12*m1, w2=.6+.12*m2;
    bloque(-2-w1/2,1.5,w1,'--s1','m₁'); bloque(2+w2/2,1.5,w2,'--s8','m₂');
    if(Math.abs(v1)>1e-9) Q.vector(-2-w1/2,1.5,-2-w1/2+v1*.5,1.5,{color:'--s1'});
    if(Math.abs(v2)>1e-9) Q.vector(2+w2/2,1.5,2+w2/2+v2*.5,1.5,{color:'--s8'});
    const sep=e<1e-9?0:1.2;
    bloque(-sep-w1/2,-1.5,w1,'--s1','m₁'); bloque(sep+w2/2,-1.5,w2,'--s8','m₂');
    if(R.acerca){ if(Math.abs(R.u1)>1e-9) Q.vector(-sep-w1/2,-1.5,-sep-w1/2+R.u1*.5,-1.1,{color:'--s1'}); if(Math.abs(R.u2)>1e-9) Q.vector(sep+w2/2,-1.5,sep+w2/2+R.u2*.5,-1.9,{color:'--s8'}); }
  });
  function dib(){ P.redibujar(); const R=res();
    if(!R.acerca){ L.set([['¿chocan?','no: con estas velocidades no se acercan'],['momentum',fmtF(R.p)+' kg·m/s']]); return; }
    L.set([['v₁ después',fmtF(R.u1)+' m/s'],['v₂ después',fmtF(R.u2)+' m/s'],['momentum antes',fmtF(R.p)+' kg·m/s'],['momentum después',fmtF(m1*R.u1+m2*R.u2)+' kg·m/s'],
      ['energía cinética antes',fmtF(R.K0)+' J'],['energía cinética después',fmtF(R.K1)+' J'],['energía perdida',fmtF(R.K0-R.K1)+' J ('+fmtF(R.K0>0?100*(R.K0-R.K1)/R.K0:0,0)+' %)']]); }
  dib();
}

function montarLaboratorio(sec,op){
  op=op||{};
  if(op.modo==='tiro') return labTiro(sec,op);
  if(op.modo==='plano') return labPlano(sec,op);
  if(op.modo==='choque') return labChoque(sec,op);
  labTiro(sec,op); labPlano(sec,op); labChoque(sec,op);
}
window.montarLaboratorio=montarLaboratorio;

registerModule({
  id:'laboratorio', title:'Laboratorio', unidad:'lab',
  lead:'Tres simulaciones para comprobar lo que se calcula en papel: tiro parabólico, bloque en un plano inclinado con roce y choque en una dimensión.',
  build(sec){ montarLaboratorio(sec,{}); }
});

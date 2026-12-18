/* Laboratorio de Cálculo Multivariable.
   montarLaboratorio(mount, {modo:'nivel'|'superficie'|'lagrange'|'curva'|'doble'|'campo', compacto, ...}) */
(()=>{
/* ---------- lector de funciones de x e y ---------- */
function leerF(txt){
  const s=String(txt).toLowerCase().replace(/·|×/g,'*').replace(/−/g,'-').replace(/√/g,'sqrt').replace(/π/g,'pi').replace(/²/g,'^2').replace(/\s+/g,'');
  const FN={sen:Math.sin,sin:Math.sin,cos:Math.cos,tan:Math.tan,exp:Math.exp,ln:Math.log,log:Math.log10,sqrt:Math.sqrt,raiz:Math.sqrt,abs:Math.abs,arctan:Math.atan,atan:Math.atan};
  let i=0; const err=m=>{ throw m; }, ver=()=>s[i];
  function expr(){ let a=term(); while(ver()==='+'||ver()==='-'){ const o=s[i++], b=term(), A=a; a=o==='+'?(x,y)=>A(x,y)+b(x,y):(x,y)=>A(x,y)-b(x,y); } return a; }
  function term(){ let a=unario(); for(;;){
      if(ver()==='*'||ver()==='/'){ const o=s[i++], b=unario(), A=a; a=o==='*'?(x,y)=>A(x,y)*b(x,y):(x,y)=>A(x,y)/b(x,y); continue; }
      if(ver()!==undefined&&/[a-z0-9.(]/.test(ver())){ const b=potencia(), A=a; a=(x,y)=>A(x,y)*b(x,y); continue; }
      return a; } }
  function unario(){ if(ver()==='-'){ i++; const a=unario(); return (x,y)=>-a(x,y); } if(ver()==='+'){ i++; return unario(); } return potencia(); }
  function potencia(){ const a=atomo(); if(ver()==='^'){ i++; const b=unario(); return (x,y)=>Math.pow(a(x,y),b(x,y)); } return a; }
  function atomo(){ const c=ver(); if(c===undefined) err('La función quedó incompleta.');
    if(c==='('){ i++; const a=expr(); if(s[i]!==')') err('Falta cerrar un paréntesis.'); i++; return a; }
    if(/[0-9.]/.test(c)){ const m=s.slice(i).match(/^\d*\.?\d+(e[-+]?\d+)?|^\d+\.?/); i+=m[0].length; const v=parseFloat(m[0]); return ()=>v; }
    const id=s.slice(i).match(/^[a-z]+/);
    if(id){ const w=id[0];
      for(const nom of Object.keys(FN).sort((a,b)=>b.length-a.length)) if(w.startsWith(nom)){ i+=nom.length; const g=FN[nom]; const a=ver()==='('?atomo():potencia(); return (x,y)=>g(a(x,y)); }
      if(w.startsWith('pi')){ i+=2; return ()=>Math.PI; }
      if(w[0]==='x'){ i++; return x=>x; }
      if(w[0]==='y'){ i++; return (x,y)=>y; }
      if(w[0]==='e'){ i++; return ()=>Math.E; }
      err('No conozco «'+w+'». Usa x e y.'); }
    err('No entiendo «'+c+'».'); }
  if(!s) err('Escribe una función.');
  const f=expr(); if(i<s.length) err('Sobra «'+s.slice(i)+'».'); return f;
}
window.leerF=leerF;
const h=1e-4;
const fx=(f,x,y)=>(f(x+h,y)-f(x-h,y))/(2*h), fy=(f,x,y)=>(f(x,y+h)-f(x,y-h))/(2*h);
const fmt=(v,d)=>{ if(!isFinite(v)) return '—'; const p=Math.pow(10,d==null?3:d); let r=Math.round(v*p)/p; if(Object.is(r,-0)||Math.abs(r)<.5/p) r=0; return String(r).replace('-','−').replace('.',','); };
const PI=Math.PI;

function campoF(c,etq,txt,alCambiar){
  const inp=el('input',{type:'text',value:txt,'aria-label':etq,spellcheck:'false',autocapitalize:'off',autocomplete:'off',class:'lab-funcion'});
  const msg=el('p',{class:'note'});
  const aplicar=()=>{ try{ const f=leerF(inp.value); f(0.3,0.7); msg.textContent=''; alCambiar(f,inp.value); }catch(e){ msg.textContent=String(e); } };
  inp.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); aplicar(); } });
  c.append(el('div',{class:'controls eda-campo'},el('label',{},etq),inp,el('button',{class:'btn',type:'button',onclick:aplicar},'Dibujar')),msg);
}
function botones(c,ops,actual,alElegir){
  const bs=ops.map(([k,t])=>{ const b=el('button',{class:'btn'+(k===actual?' on':''),type:'button',onclick:()=>{ bs.forEach(x=>x.classList.toggle('on',x===b)); alElegir(k); }},t); return b; });
  c.append(el('div',{class:'controls'},...bs)); return bs;
}
function numerosEjes(Q){
  const W=Q.ventana(); const paso=(a,b)=>{ const r=(b-a)/6, p=Math.pow(10,Math.floor(Math.log10(r))); return [1,2,5,10].map(m=>m*p).find(s=>s>=r); };
  const px=paso(W.xMin,W.xMax), py=paso(W.yMin,W.yMax);
  const y0=W.yMin<0&&W.yMax>0?0:W.yMin, x0=W.xMin<0&&W.xMax>0?0:W.xMin;
  for(let k=Math.ceil(W.xMin/px);k*px<W.xMax;k++) if(k) Q.texto(k*px,y0,fmt(k*px,2),{color:'--muted',tam:11,dx:-4,dy:13});
  for(let k=Math.ceil(W.yMin/py);k*py<W.yMax;k++) if(k) Q.texto(x0,k*py,fmt(k*py,2),{color:'--muted',tam:11,dx:5,dy:4});
}
/* curvas de nivel con marching squares sobre la ventana */
function nivelesDe(Q,f,niveles,op){
  op=op||{}; const W=Q.ventana(), nx=op.nx||90, ny=op.ny||70, c=Q.ctx;
  const dx=(W.xMax-W.xMin)/nx, dy=(W.yMax-W.yMin)/ny, G=[];
  for(let i=0;i<=nx;i++){ G.push([]); for(let j=0;j<=ny;j++) G[i].push(f(W.xMin+i*dx,W.yMin+j*dy)); }
  niveles.forEach((L,k)=>{
    c.save(); c.strokeStyle=colorVar(op.color?op.color(L,k):'--s1'); c.globalAlpha=op.alpha||.75; c.lineWidth=op.grosor||1.4; c.beginPath();
    for(let i=0;i<nx;i++) for(let j=0;j<ny;j++){
      const v=[G[i][j],G[i+1][j],G[i+1][j+1],G[i][j+1]]; if(v.some(z=>!isFinite(z))) continue;
      const P=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]], pts=[];
      for(let e=0;e<4;e++){ const a=v[e]-L, b=v[(e+1)%4]-L; if((a<0)!==(b<0)){ const t=a/(a-b), A=P[e], B=P[(e+1)%4]; pts.push([W.xMin+(A[0]+(B[0]-A[0])*t)*dx, W.yMin+(A[1]+(B[1]-A[1])*t)*dy]); } }
      for(let q=0;q+1<pts.length;q+=2){ c.moveTo(Q.X(pts[q][0]),Q.Y(pts[q][1])); c.lineTo(Q.X(pts[q+1][0]),Q.Y(pts[q+1][1])); }
    }
    c.stroke(); c.restore();
  });
}
function nivelesAuto(f,W,n){ let mn=Infinity,mx=-Infinity; for(let i=0;i<=40;i++) for(let j=0;j<=40;j++){ const z=f(W.xMin+(W.xMax-W.xMin)*i/40,W.yMin+(W.yMax-W.yMin)*j/40); if(isFinite(z)){ mn=Math.min(mn,z); mx=Math.max(mx,z); } }
  const r=(mx-mn)/n, p=Math.pow(10,Math.floor(Math.log10(r||1))), paso=[1,2,5,10].map(m=>m*p).find(s=>s>=r)||r;
  const out=[]; for(let v=Math.ceil(mn/paso)*paso; v<=mx; v+=paso) out.push(Math.round(v/paso)*paso); return out; }

/* ================= curvas de nivel y gradiente ================= */
function labNivel(sec,op){
  let txt=op.f||'x^2+2y^2', f=leerF(txt), x0=op.x!=null?op.x:1, y0=op.y!=null?op.y:1, ang=op.ang!=null?op.ang:0;
  const R=op.R||3;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Curvas de nivel y gradiente'));
  if(!op.compacto){ c.append(el('p',{},'Cada curva une los puntos con el mismo valor de f. El gradiente (rojo) es perpendicular a la curva de nivel y apunta hacia donde f crece más rápido. La flecha verde es la dirección u para la derivada direccional.')); campoF(c,'f(x, y) =',txt,g=>{ f=g; P.redibujar(); }); }
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:-R,xMax:R,yMin:-R,yMax:R,iso:true,alto:op.compacto?300:360});
  const L=lectura(c);
  const cx=controlValor(c,{label:'x₀',min:-R,max:R,paso:.1,valor:x0,unidad:'',onChange:v=>{x0=v;P.redibujar();}});
  const cy=controlValor(c,{label:'y₀',min:-R,max:R,paso:.1,valor:y0,unidad:'',onChange:v=>{y0=v;P.redibujar();}});
  controlValor(c,{label:'dirección u',min:0,max:360,paso:5,valor:ang,unidad:'°',onChange:v=>{ang=v;P.redibujar();}});
  if(!op.compacto) pistaArrastre(c,'Arrastra el punto para mover (x₀, y₀).');
  sec.append(c);
  P.dibujar(Q=>{
    Q.ejes(); numerosEjes(Q);
    const W=Q.ventana(), lv=nivelesAuto(f,W,12);
    nivelesDe(Q,f,lv,{color:()=>'--s1'});
    const z=f(x0,y0), gx=fx(f,x0,y0), gy=fy(f,x0,y0), gn=Math.hypot(gx,gy);
    nivelesDe(Q,f,[z],{color:()=>'--s3',grosor:2.6,alpha:1});
    const esc=gn>0?Math.min(1.2,0.9/Math.max(gn,1e-9)*Math.max(1,Math.min(gn,1.4))):0;
    if(gn>1e-9){ const k=1.1/gn; Q.vector(x0,y0,x0+gx*k,y0+gy*k,{color:'--s8',grosor:2.6,etiqueta:'∇f'}); }
    const ux=Math.cos(ang*PI/180), uy=Math.sin(ang*PI/180);
    Q.vector(x0,y0,x0+ux,y0+uy,{color:'--s2',grosor:2.2,etiqueta:'u'});
    Q.manija(x0,y0,(x,y)=>{ cx.fijar(aPaso(Math.max(-R,Math.min(R,x)),.1)); cy.fijar(aPaso(Math.max(-R,Math.min(R,y)),.1)); },{color:'--s3'});
    const du=gx*ux+gy*uy;
    L.set([['f(x₀, y₀)',fmt(z)],['∇f = (fx, fy)',`(${fmt(gx)}; ${fmt(gy)})`],['|∇f|: máxima subida',fmt(gn)],['Duf = ∇f · u',fmt(du)],
      ['plano tangente',`z = ${fmt(z)} ${gx<0?'−':'+'} ${fmt(Math.abs(gx))}(x − ${fmt(x0,2)}) ${gy<0?'−':'+'} ${fmt(Math.abs(gy))}(y − ${fmt(y0,2)})`]]);
    void esc;
  });
}

/* ================= superficie 3D con plano tangente ================= */
function labSuperficie(sec,op){
  let txt=op.f||'x^2-y^2', f=leerF(txt), x0=op.x!=null?op.x:0.5, y0=op.y!=null?op.y:0.5, plano=op.plano!==false;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Superficie z = f(x, y) y plano tangente'));
  if(!op.compacto){ c.append(el('p',{},'Arrastra el dibujo para girarlo. El plano naranjo toca la superficie en el punto y tiene sus mismas pendientes fx y fy.')); campoF(c,'f(x, y) =',txt,g=>{ f=g; E.redibujar(); dib(); }); }
  const caja=el('div',{class:'plot'}); c.append(caja);
  const E=Espacio(caja,{alto:op.compacto?300:360,escala:op.escala||48,theta:0.7,phi:0.35});
  const L=lectura(c);
  controlValor(c,{label:'x₀',min:-2,max:2,paso:.1,valor:x0,unidad:'',onChange:v=>{x0=v;E.redibujar();dib();}});
  controlValor(c,{label:'y₀',min:-2,max:2,paso:.1,valor:y0,unidad:'',onChange:v=>{y0=v;E.redibujar();dib();}});
  sec.append(c);
  const clip=z=>Math.max(-3,Math.min(3,z));
  E.dibujar(S=>{
    S.ejes3({largo:2.6});
    S.superficie((u,v)=>[u,v,clip(f(u,v))],{uMin:-2,uMax:2,vMin:-2,vMax:2,nu:18,nv:18,color:'--s1'});
    const z=f(x0,y0), a=fx(f,x0,y0), b=fy(f,x0,y0);
    if(plano) S.superficie((u,v)=>[x0+u,y0+v,clip(z+a*u+b*v)],{uMin:-.8,uMax:.8,vMin:-.8,vMax:.8,nu:6,nv:6,color:'--s6'});
    S.punto3([x0,y0,clip(z)],{color:'--s8'});
  });
  function dib(){ const z=f(x0,y0), a=fx(f,x0,y0), b=fy(f,x0,y0);
    L.set([['f(x₀, y₀)',fmt(z)],['fx · fy',`${fmt(a)} · ${fmt(b)}`],['plano tangente',`z = ${fmt(z)} ${a<0?'−':'+'} ${fmt(Math.abs(a))}(x − ${fmt(x0,2)}) ${b<0?'−':'+'} ${fmt(Math.abs(b))}(y − ${fmt(y0,2)})`]]); }
  dib();
}

/* ================= Lagrange ================= */
const RESTR={
  circ:{t:'x² + y² = 1', g:(x,y)=>x*x+y*y, r:t=>[Math.cos(t),Math.sin(t)], t0:0,t1:2*PI, tex:'x^2+y^2=1'},
  recta:{t:'x + y = 2', g:(x,y)=>x+y, r:t=>[1+t,1-t], t0:-3,t1:3, tex:'x+y=2'},
  elipse:{t:'x²/4 + y² = 1', g:(x,y)=>x*x/4+y*y, r:t=>[2*Math.cos(t),Math.sin(t)], t0:0,t1:2*PI, tex:'x^2/4+y^2=1'}
};
function labLagrange(sec,op){
  let txt=op.f||'x+y', f=leerF(txt), rk=op.restr||'circ', t=op.t!=null?op.t:0.5;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Multiplicadores de Lagrange'));
  if(!op.compacto){ c.append(el('p',{},'Se mueve un punto por la restricción g = c (verde). En un máximo o mínimo, la curva de nivel de f la toca sin cruzarla: ahí ∇f y ∇g son paralelos, ∇f = λ∇g.')); campoF(c,'f(x, y) =',txt,g=>{ f=g; buscar(); P.redibujar(); });
    botones(c,Object.entries(RESTR).map(([k,v])=>[k,v.t]),rk,k=>{ rk=k; t=(RESTR[k].t0+RESTR[k].t1)/2; buscar(); ct.fijar(t); P.redibujar(); }); }
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:-2.6,xMax:2.6,yMin:-2.6,yMax:2.6,iso:true,alto:op.compacto?300:360});
  const L=lectura(c);
  let ext=[];
  function buscar(){ const R=RESTR[rk], N=4000, vals=[]; for(let k=0;k<=N;k++){ const tt=R.t0+(R.t1-R.t0)*k/N, p=R.r(tt); vals.push([tt,f(p[0],p[1])]); }
    ext=[]; for(let k=1;k<N;k++){ const a=vals[k-1][1], b=vals[k][1], cc=vals[k+1][1]; if(b>=a&&b>cc) ext.push(['máx',vals[k][0],b]); if(b<=a&&b<cc) ext.push(['mín',vals[k][0],b]); }
    if(rk==='recta'){ /* en una recta los extremos de los bordes no cuentan */ } }
  buscar();
  const ct=controlValor(c,{label:'t',min:RESTR[rk].t0,max:RESTR[rk].t1,paso:.01,valor:t,unidad:'',onChange:v=>{t=v;P.redibujar();}});
  if(!op.compacto) pistaArrastre(c,'Arrastra el punto: se queda sobre la restricción.');
  sec.append(c);
  P.dibujar(Q=>{
    Q.ejes(); numerosEjes(Q);
    const R=RESTR[rk], W=Q.ventana();
    nivelesDe(Q,f,nivelesAuto(f,W,14),{color:()=>'--s1',alpha:.45});
    Q.parametrica(R.r,R.t0,R.t1,{color:'--s2',grosor:2.6});
    ext.forEach(([tipo,tt,v])=>{ const p=R.r(tt); nivelesDe(Q,f,[v],{color:()=>tipo==='máx'?'--s8':'--s7',grosor:1.8,alpha:.9}); Q.punto(p[0],p[1],{color:tipo==='máx'?'--s8':'--s7',r:5,etiqueta:tipo}); });
    const p=R.r(t), gfx=fx(f,p[0],p[1]), gfy=fy(f,p[0],p[1]), ggx=fx(R.g,p[0],p[1]), ggy=fy(R.g,p[0],p[1]);
    const n1=Math.hypot(gfx,gfy)||1, n2=Math.hypot(ggx,ggy)||1;
    Q.vector(p[0],p[1],p[0]+gfx/n1*.9,p[1]+gfy/n1*.9,{color:'--s8',grosor:2.4,etiqueta:'∇f'});
    Q.vector(p[0],p[1],p[0]+ggx/n2*.9,p[1]+ggy/n2*.9,{color:'--s2',grosor:2.4,etiqueta:'∇g'});
    Q.manija(p[0],p[1],(x,y)=>{ let mejor=t, dm=Infinity; for(let k=0;k<=600;k++){ const tt=R.t0+(R.t1-R.t0)*k/600, q=R.r(tt), d=Math.hypot(q[0]-x,q[1]-y); if(d<dm){dm=d;mejor=tt;} } ct.fijar(aPaso(mejor,.01)); },{color:'--s3'});
    const cruz=(gfx*ggy-gfy*ggx)/(n1*n2), ang=Math.asin(Math.max(-1,Math.min(1,Math.abs(cruz))))*180/PI;
    L.set([['punto',`(${fmt(p[0])}; ${fmt(p[1])})`],['f en el punto',fmt(f(p[0],p[1]))],['ángulo entre ∇f y ∇g',fmt(ang,1)+'°'],
      ...ext.map(([tipo,tt,v])=>{ const q=R.r(tt); return [tipo+' sobre la restricción',`${fmt(v)} en (${fmt(q[0])}; ${fmt(q[1])})`]; })]);
  });
}

/* ================= curvas en el espacio ================= */
const CURVAS={
  helice:{t:'Hélice', r:t=>[Math.cos(t),Math.sin(t),t/(2*PI)], t0:0, t1:4*PI, tex:'(\\cos t,\\ \\operatorname{sen} t,\\ t/2\\pi)'},
  circ:{t:'Circunferencia', r:t=>[1.5*Math.cos(t),1.5*Math.sin(t),0], t0:0, t1:2*PI, tex:'(1{,}5\\cos t,\\ 1{,}5\\operatorname{sen} t,\\ 0)'},
  tiro:{t:'Parábola en el espacio', r:t=>[t,0.5*t,1.8-0.45*t*t], t0:-2, t1:2, tex:'(t,\\ t/2,\\ 1{,}8-0{,}45t^2)'},
  twist:{t:'Cúbica alabeada', r:t=>[t,t*t/2,t*t*t/3], t0:-1.6, t1:1.6, tex:'(t,\\ t^2/2,\\ t^3/3)'}
};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], cruz3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], norma=a=>Math.hypot(a[0],a[1],a[2]), esc3=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
function labCurva(sec,op){
  let ck=op.curva||'helice', t=op.t!=null?op.t:1;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Curvas en el espacio y triedro de Frenet'));
  let ct;
  if(!op.compacto){ c.append(el('p',{},'T (rojo) es el tangente unitario, N (verde) apunta hacia donde la curva dobla y B = T × N (morado) completa el triedro. Arrastra el dibujo para girarlo.'));
    botones(c,Object.entries(CURVAS).map(([k,v])=>[k,v.t]),ck,k=>{ ck=k; const C=CURVAS[k]; t=(C.t0+C.t1)/2; poner(); E.redibujar(); dib(); }); }
  const caja=el('div',{class:'plot'}); c.append(caja);
  const E=Espacio(caja,{alto:op.compacto?300:360,escala:55,theta:0.6,phi:0.35});
  const L=lectura(c), zc=el('div'); c.append(zc);
  function poner(){ zc.textContent=''; const C=CURVAS[ck]; t=Math.max(C.t0,Math.min(C.t1,t)); ct=controlValor(zc,{label:'t',min:C.t0,max:C.t1,paso:.01,valor:t,unidad:'',onChange:v=>{t=v;E.redibujar();dib();}}); }
  poner(); sec.append(c);
  const d1=(r,t)=>esc3(sub(r(t+1e-4),r(t-1e-4)),1/2e-4), d2=(r,t)=>esc3(sub(sub(r(t+1e-3),r(t)),sub(r(t),r(t-1e-3))),1e6);
  function triedro(){ const C=CURVAS[ck], v=d1(C.r,t), a=d2(C.r,t), T=esc3(v,1/norma(v)), Bv=cruz3(v,a), nb=norma(Bv);
    const B=nb>1e-9?esc3(Bv,1/nb):[0,0,0], N=nb>1e-9?cruz3(B,T):[0,0,0], k=nb/Math.pow(norma(v),3); return {v,a,T,N,B,k}; }
  E.dibujar(S=>{ const C=CURVAS[ck]; S.ejes3({largo:2});
    S.curva3(C.r,C.t0,C.t1,{color:'--s1',grosor:2.4});
    const p=C.r(t), {T,N,B}=triedro();
    S.vector3(p,T,{color:'--s8',etiqueta:'T'}); S.vector3(p,N,{color:'--s2',etiqueta:'N'}); S.vector3(p,B,{color:'--s7',etiqueta:'B'});
    S.punto3(p,{color:'--s3'}); });
  function dib(){ const C=CURVAS[ck], {v,k}=triedro(); let s=0; const n=400; for(let i=0;i<n;i++){ const a=C.t0+(t-C.t0)*i/n, b=C.t0+(t-C.t0)*(i+1)/n; s+=norma(sub(C.r(b),C.r(a))); }
    L.set([['rapidez |r′(t)|',fmt(norma(v))],['curvatura κ',fmt(k)],['radio de curvatura 1/κ',k>1e-6?fmt(1/k):'∞'],['largo desde t inicial',fmt(s)]]); }
  dib();
}

/* ================= integrales dobles ================= */
const fmtR=v=>fmt(v,4);
function labDoble(sec,op){
  let txtF=op.f||'x*y', f=leerF(txtF), sis=op.sistema||'cart';
  let txt1=op.g1||'0', txt2=op.g2||'x', g1=leerF(txt1), g2=leerF(txt2), a=op.a!=null?op.a:0, b=op.b!=null?op.b:1;
  let txtR=op.R||'2', Rf=leerF(txtR), th0=op.th0!=null?op.th0:0, th1=op.th1!=null?op.th1:360;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Integral doble'));
  const zona=el('div');
  if(!op.compacto){ c.append(el('p',{},'Tipo I: y va de g₁(x) a g₂(x) y x de a a b. Polar: r va de 0 a R(θ), con R escrita usando x en lugar de θ. El resultado es numérico, para comprobar el cálculo hecho a mano.'));
    campoF(c,'f(x, y) =',txtF,g=>{ f=g; dib(); });
    botones(c,[['cart','Región tipo I'],['polar','Región polar']],sis,k=>{ sis=k; armar(); }); }
  c.append(zona);
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:-2.5,xMax:2.5,yMin:-2.5,yMax:2.5,iso:true,alto:op.compacto?280:340});
  const L=lectura(c); sec.append(c);
  function armar(){ zona.textContent=''; if(op.compacto) return;
    if(sis==='cart'){ campoF(zona,'g₁(x) =',txt1,g=>{g1=g;dib();}); campoF(zona,'g₂(x) =',txt2,g=>{g2=g;dib();});
      controlValor(zona,{label:'a',min:-2.5,max:2.5,paso:.1,valor:a,unidad:'',onChange:v=>{a=v;dib();}}); controlValor(zona,{label:'b',min:-2.5,max:2.5,paso:.1,valor:b,unidad:'',onChange:v=>{b=v;dib();}}); }
    else { campoF(zona,'R(θ) =',txtR,g=>{Rf=g;dib();}); controlValor(zona,{label:'θ₁',min:0,max:360,paso:5,valor:th0,unidad:'°',onChange:v=>{th0=v;dib();}}); controlValor(zona,{label:'θ₂',min:0,max:360,paso:5,valor:th1,unidad:'°',onChange:v=>{th1=v;dib();}}); }
    dib(); }
  function integrar(){ const N=240; let I=0, A=0;
    if(sis==='cart'){ const hx=(b-a)/N; for(let i=0;i<N;i++){ const x=a+(i+.5)*hx, y1=g1(x), y2=g2(x), M=120, hy=(y2-y1)/M; A+=(y2-y1)*hx; for(let j=0;j<M;j++){ const y=y1+(j+.5)*hy; I+=f(x,y)*hx*hy; } } }
    else { const t0=th0*PI/180, t1=th1*PI/180, ht=(t1-t0)/N; for(let i=0;i<N;i++){ const th=t0+(i+.5)*ht, R=Rf(th), M=120, hr=R/M; A+=R*R/2*ht; for(let j=0;j<M;j++){ const r=(j+.5)*hr; I+=f(r*Math.cos(th),r*Math.sin(th))*r*hr*ht; } } }
    return {I,A}; }
  P.dibujar(Q=>{ Q.ejes(); numerosEjes(Q); const cx=Q.ctx;
    cx.save(); cx.fillStyle=colorVar('--s1'); cx.globalAlpha=.22; cx.beginPath();
    if(sis==='cart'){ const n=160; for(let i=0;i<=n;i++){ const x=a+(b-a)*i/n; const y=g1(x); i?cx.lineTo(Q.X(x),Q.Y(y)):cx.moveTo(Q.X(x),Q.Y(y)); } for(let i=n;i>=0;i--){ const x=a+(b-a)*i/n; cx.lineTo(Q.X(x),Q.Y(g2(x))); } }
    else { const t0=th0*PI/180, t1=th1*PI/180, n=200; cx.moveTo(Q.X(0),Q.Y(0)); for(let i=0;i<=n;i++){ const th=t0+(t1-t0)*i/n, R=Rf(th); cx.lineTo(Q.X(R*Math.cos(th)),Q.Y(R*Math.sin(th))); } }
    cx.closePath(); cx.fill(); cx.globalAlpha=1; cx.strokeStyle=colorVar('--s1'); cx.lineWidth=2; cx.stroke(); cx.restore();
    if(sis==='cart'){ Q.curva(x=>g1(x),{color:'--s2',grosor:1.2,guiones:true}); Q.curva(x=>g2(x),{color:'--s6',grosor:1.2,guiones:true}); }
  });
  function dib(){ P.redibujar(); const {I,A}=integrar(); L.set([['∬ f dA',fmtR(I)],['área de la región',fmtR(A)],['∬ f dA ÷ π',fmtR(I/PI)],['promedio de f',A?fmtR(I/A):'—']]); }
  armar(); if(op.compacto) dib();
}

/* ================= campos vectoriales, trabajo y Green ================= */
const CAMINOS={
  circ:{t:'Circunferencia de radio 1', r:t=>[Math.cos(t),Math.sin(t)], t0:0, t1:2*PI, cerrada:true, dentro:(x,y)=>x*x+y*y<=1},
  elipse:{t:'Elipse x²/4 + y² = 1', r:t=>[2*Math.cos(t),Math.sin(t)], t0:0, t1:2*PI, cerrada:true, dentro:(x,y)=>x*x/4+y*y<=1},
  tri:{t:'Triángulo (0,0), (1,0), (0,1)', r:t=>t<1?[t,0]:t<2?[2-t,t-1]:[0,3-t], t0:0, t1:3, cerrada:true, dentro:(x,y)=>x>=0&&y>=0&&x+y<=1},
  seg:{t:'Segmento de (0,0) a (1,2)', r:t=>[t,2*t], t0:0, t1:1, cerrada:false},
  parab:{t:'Parábola y = x², de (0,0) a (1,1)', r:t=>[t,t*t], t0:0, t1:1, cerrada:false}
};
function labCampo(sec,op){
  let tP=op.P||'-y', tQ=op.Q||'x', Pf=leerF(tP), Qf=leerF(tQ), ck=op.camino||'circ', px=op.x!=null?op.x:0.5, py=op.y!=null?op.y:0.5;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Campo vectorial, trabajo y Green'));
  if(!op.compacto){ c.append(el('p',{},'F = (P, Q). El trabajo es ∫ F · dr sobre el camino, en el sentido de la flecha. Si el camino es cerrado y antihorario, Green dice que vale lo mismo que ∬ (∂Q/∂x − ∂P/∂y) dA sobre la región encerrada.'));
    campoF(c,'P(x, y) =',tP,g=>{Pf=g;dib();}); campoF(c,'Q(x, y) =',tQ,g=>{Qf=g;dib();});
    botones(c,Object.entries(CAMINOS).map(([k,v])=>[k,v.t]),ck,k=>{ck=k;dib();}); }
  const caja=el('div',{class:'plot'}); c.append(caja);
  const G=Plano(caja,{xMin:-2.5,xMax:2.5,yMin:-2.5,yMax:2.5,iso:true,alto:op.compacto?300:360});
  const L=lectura(c);
  const cx=controlValor(c,{label:'punto x',min:-2.5,max:2.5,paso:.1,valor:px,unidad:'',onChange:v=>{px=v;dib();}});
  const cy=controlValor(c,{label:'punto y',min:-2.5,max:2.5,paso:.1,valor:py,unidad:'',onChange:v=>{py=v;dib();}});
  sec.append(c);
  const F=(x,y)=>[Pf(x,y),Qf(x,y)];
  function trabajo(){ const C=CAMINOS[ck], N=6000; let W=0; for(let i=0;i<N;i++){ const a=C.t0+(C.t1-C.t0)*i/N, b=C.t0+(C.t1-C.t0)*(i+1)/N, m=C.r((a+b)/2), p=C.r(a), q=C.r(b), v=F(m[0],m[1]); W+=v[0]*(q[0]-p[0])+v[1]*(q[1]-p[1]); } return W; }
  function green(){ const C=CAMINOS[ck]; if(!C.cerrada) return NaN; const N=260; let s=0; const x0=-2.2,x1=2.2,h=(x1-x0)/N;
    for(let i=0;i<N;i++) for(let j=0;j<N;j++){ const x=x0+(i+.5)*h, y=x0+(j+.5)*h; if(C.dentro(x,y)) s+=(fx(Qf,x,y)-fy(Pf,x,y))*h*h; } return s; }
  G.dibujar(Q=>{ Q.ejes(); numerosEjes(Q);
    const W=Q.ventana(), n=12; let mx=0; const pts=[];
    for(let i=0;i<=n;i++) for(let j=0;j<=n;j++){ const x=W.xMin+(W.xMax-W.xMin)*i/n, y=W.yMin+(W.yMax-W.yMin)*j/n, v=F(x,y); if(isFinite(v[0])&&isFinite(v[1])){ pts.push([x,y,v]); mx=Math.max(mx,Math.hypot(v[0],v[1])); } }
    const k=(W.xMax-W.xMin)/n*0.8/(mx||1);
    pts.forEach(([x,y,v])=>{ if(Math.hypot(v[0],v[1])>1e-9) Q.vector(x,y,x+v[0]*k,y+v[1]*k,{color:'--muted',grosor:1.2,punta:6}); });
    const C=CAMINOS[ck]; Q.parametrica(C.r,C.t0,C.t1,{color:'--s1',grosor:2.8});
    const tm=C.t0+(C.t1-C.t0)*0.3, p=C.r(tm), p2=C.r(tm+(C.t1-C.t0)*0.02); Q.vector(p[0],p[1],p2[0],p2[1],{color:'--s1',grosor:2.8,punta:11});
    const v=F(px,py); Q.vector(px,py,px+v[0]*k*1.4,py+v[1]*k*1.4,{color:'--s8',grosor:2.4,etiqueta:'F'});
    Q.manija(px,py,(x,y)=>{ cx.fijar(aPaso(Math.max(-2.5,Math.min(2.5,x)),.1)); cy.fijar(aPaso(Math.max(-2.5,Math.min(2.5,y)),.1)); },{color:'--s8'});
  });
  function dib(){ G.redibujar(); const C=CAMINOS[ck], Wk=trabajo(), Gr=green();
    const div=fx(Pf,px,py)+fy(Qf,px,py), rot=fx(Qf,px,py)-fy(Pf,px,py);
    L.set([['trabajo ∫ F · dr',fmt(Wk,4)],[C.cerrada?'Green: ∬ (Qx − Py) dA':'Green','' + (C.cerrada?fmt(Gr,3):'el camino no es cerrado')],['div F en el punto',fmt(div)],['rot F (componente z) en el punto',fmt(rot)]]); }
  dib();
}

const MODOS={nivel:labNivel,superficie:labSuperficie,lagrange:labLagrange,curva:labCurva,doble:labDoble,campo:labCampo};
function montarLaboratorio(sec,op){
  op=op||{};
  if(MODOS[op.modo]) return MODOS[op.modo](sec,op);
  const zona=el('div');
  const nombres=[['nivel','Curvas de nivel'],['superficie','Superficie 3D'],['curva','Curvas y Frenet'],['lagrange','Lagrange'],['doble','Integral doble'],['campo','Campos y Green']];
  const bts=nombres.map(([k,t])=>{ const bb=el('button',{class:'btn'+(k==='nivel'?' on':''),type:'button',onclick:()=>{ bts.forEach(x=>x.classList.toggle('on',x===bb)); zona.textContent=''; MODOS[k](zona,{}); if(window.renderMath) renderMath(zona); if(window.relayout) requestAnimationFrame(relayout); }},t); return bb; });
  sec.append(el('div',{class:'controls lab-modos'},...bts),zona);
  MODOS.nivel(zona,{});
}
window.montarLaboratorio=montarLaboratorio;

registerModule({
  id:'laboratorio', title:'Laboratorio', unidad:'lab',
  lead:'Seis herramientas para ver lo que se calcula a mano: curvas de nivel y gradiente, superficies con su plano tangente, curvas con el triedro de Frenet, Lagrange, integrales dobles y campos vectoriales con Green.',
  build(sec){ montarLaboratorio(sec,{}); }
});
})();

/* Laboratorio de Ecuaciones Diferenciales.
   montarLaboratorio(mount, {modo:'campo'|'segundo'|'fase', compacto, ...}) */
(()=>{
const PI=Math.PI;
const fmt=(v,d)=>{ if(v==null||!isFinite(v)) return '—'; const p=Math.pow(10,d==null?3:d); let r=Math.round(v*p)/p; if(Object.is(r,-0)||Math.abs(r)<.5/p) r=0; return String(r).replace('-','−').replace('.',','); };
const ct=v=>{ const r=fmt(v); return r==='1'?'':r==='−1'?'−':r; }; /* coeficiente delante de t */
const ex=v=>fmt(v)==='0'?'':`e^(${ct(v)}t)`;

/* Lector de expresiones en x e y (también acepta t en lugar de x). */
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
  function atomo(){ const c=ver(); if(c===undefined) err('La ecuación quedó incompleta.');
    if(c==='('){ i++; const a=expr(); if(s[i]!==')') err('Falta cerrar un paréntesis.'); i++; return a; }
    if(/[0-9.]/.test(c)){ const m=s.slice(i).match(/^\d*\.?\d+(e[-+]?\d+)?|^\d+\.?/); i+=m[0].length; const v=parseFloat(m[0]); return ()=>v; }
    const id=s.slice(i).match(/^[a-z]+/);
    if(id){ const w=id[0];
      for(const nom of Object.keys(FN).sort((a,b)=>b.length-a.length)) if(w.startsWith(nom)){ i+=nom.length; const g=FN[nom]; const a=ver()==='('?atomo():potencia(); return (x,y)=>g(a(x,y)); }
      if(w.startsWith('pi')){ i+=2; return ()=>Math.PI; }
      if(w[0]==='x'||w[0]==='t'){ i++; return x=>x; }
      if(w[0]==='y'){ i++; return (x,y)=>y; }
      if(w[0]==='e'){ i++; return ()=>Math.E; }
      err('No conozco «'+w+'». Usa x e y.'); }
    err('No entiendo «'+c+'».'); }
  if(!s) err('Escribe el lado derecho de y′ = f(x, y).');
  const f=expr(); if(i<s.length) err('Sobra «'+s.slice(i)+'».'); return f;
}
window.leerF=leerF;

function campoTexto(c,etq,txt,alCambiar){
  const inp=el('input',{type:'text',value:txt,'aria-label':etq,spellcheck:'false',autocapitalize:'off',autocomplete:'off'});
  const msg=el('p',{class:'note'});
  const aplicar=()=>{ try{ const f=leerF(inp.value); f(0.3,0.7); msg.textContent=''; alCambiar(f,inp.value); }catch(e){ msg.textContent=String(e); } };
  inp.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); aplicar(); } });
  c.append(el('div',{class:'controls eda-campo'},el('label',{},etq),inp,el('button',{class:'btn',type:'button',onclick:aplicar},'Dibujar')),msg);
}
function botones(c,ops,actual,alElegir){
  const bs=ops.map(([k,t])=>{ const b=el('button',{class:'btn'+(k===actual?' on':''),type:'button',onclick:()=>{ bs.forEach(x=>x.classList.toggle('on',x===b)); alElegir(k); }},t); return b; });
  c.append(el('div',{class:'controls'},...bs)); return bs;
}
/* Pendientes cortas que respetan la escala de cada eje. */
function pendientes(Q,f,nx,ny,col){
  const W=Q.ventana(), c=Q.ctx, L=9;
  c.save(); c.strokeStyle=colorVar(col||'--muted'); c.lineWidth=1.1; c.globalAlpha=.75;
  for(let i=0;i<=nx;i++) for(let j=0;j<=ny;j++){
    const x=W.xMin+(W.xMax-W.xMin)*(i+.5)/(nx+1), y=W.yMin+(W.yMax-W.yMin)*(j+.5)/(ny+1);
    const m=f(x,y); if(!isFinite(m)) continue;
    const e=(W.xMax-W.xMin)*1e-3, dx=Q.X(x+e)-Q.X(x), dy=Q.Y(y+m*e)-Q.Y(y), n=Math.hypot(dx,dy)||1;
    c.beginPath(); c.moveTo(Q.X(x)-L*dx/n,Q.Y(y)-L*dy/n); c.lineTo(Q.X(x)+L*dx/n,Q.Y(y)+L*dy/n); c.stroke();
  }
  c.restore();
}
function trazo(Q,pts,col,grosor,dash){
  const c=Q.ctx; c.save(); c.strokeStyle=colorVar(col); c.lineWidth=grosor||2; if(dash) c.setLineDash(dash);
  c.beginPath(); let ok=false;
  for(const [x,y] of pts){ if(!isFinite(y)||Math.abs(y)>1e6){ ok=false; continue; } if(!ok){ c.moveTo(Q.X(x),Q.Y(y)); ok=true; } else c.lineTo(Q.X(x),Q.Y(y)); }
  c.stroke(); c.restore();
}
/* RK4 para y' = f(x, y), de x0 a x1 (puede ir hacia atrás). */
function rk4(f,x0,y0,x1,n){
  const h=(x1-x0)/n, pts=[[x0,y0]]; let x=x0, y=y0;
  for(let i=0;i<n;i++){ const k1=f(x,y), k2=f(x+h/2,y+h*k1/2), k3=f(x+h/2,y+h*k2/2), k4=f(x+h,y+h*k3);
    y+=h*(k1+2*k2+2*k3+k4)/6; x+=h; pts.push([x,y]); if(!isFinite(y)||Math.abs(y)>1e6) break; }
  return pts;
}

/* ================= campo de direcciones y Euler ================= */
function labCampo(sec,op){
  let txt=op.f||'x-y', f=leerF(txt), x0=op.x0!=null?op.x0:0, y0=op.y0!=null?op.y0:1, h=op.h!=null?op.h:0.5, xf=op.xf!=null?op.xf:2, euler=op.euler!=null?op.euler:true;
  const V=op.ventana||[-1,5,-2,4];
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Campo de direcciones y método de Euler'));
  if(!op.compacto){ c.append(el('p',{},'Cada rayita tiene la pendiente que da la ecuación en ese punto. La curva azul es la solución que pasa por el punto inicial. La línea naranja es el método de Euler con paso h: avanza en línea recta con la pendiente del punto donde está.'));
    campoTexto(c,"y′ =",txt,(g,t)=>{ f=g; txt=t; P.redibujar(); }); }
  else c.append(el('p',{class:'note'},'y′ = '+(op.texto||txt)));
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:V[0],xMax:V[1],yMin:V[2],yMax:V[3],alto:op.compacto?280:340});
  const L=lectura(c);
  const s0=controlValor(c,{label:'x₀',min:V[0],max:V[1],paso:.1,valor:x0,unidad:'',onChange:v=>{x0=v;P.redibujar();}});
  const s1=controlValor(c,{label:'y₀',min:V[2],max:V[3],paso:.1,valor:y0,unidad:'',onChange:v=>{y0=v;P.redibujar();}});
  controlValor(c,{label:'x final',min:V[0],max:V[1],paso:.1,valor:xf,unidad:'',onChange:v=>{xf=v;P.redibujar();}});
  controlValor(c,{label:'paso h',min:.05,max:1,paso:.05,valor:h,unidad:'',onChange:v=>{h=v;P.redibujar();}});
  if(!op.compacto){ const b=el('button',{class:'btn'+(euler?' on':''),type:'button',onclick:()=>{ euler=!euler; b.classList.toggle('on',euler); P.redibujar(); }},'Mostrar Euler'); c.append(el('div',{class:'controls'},b)); pistaArrastre(c,'Arrastra el punto inicial.'); }
  sec.append(c);
  P.dibujar(Q=>{ Q.ejes(); pendientes(Q,f,18,13);
    trazo(Q,rk4(f,x0,y0,V[1],600),'--s1',2.4); trazo(Q,rk4(f,x0,y0,V[0],600),'--s1',2.4);
    const n=Math.max(1,Math.round(Math.abs(xf-x0)/h)), hh=(xf-x0)/n;
    let x=x0, y=y0; const ep=[[x,y]];
    for(let i=0;i<n;i++){ y+=hh*f(x,y); x+=hh; ep.push([x,y]); }
    const exact=rk4(f,x0,y0,xf,800).pop()[1];
    if(euler&&xf!==x0){ trazo(Q,ep,'--s6',2); ep.forEach(([a,b])=>Q.punto(a,b,{color:'--s6',r:3})); }
    Q.manija(x0,y0,(a,b)=>{ s0.fijar(aPaso(a,.1)); s1.fijar(aPaso(b,.1)); },{id:'p',color:'--s1'});
    const fil=[['pendiente en (x₀, y₀)',fmt(f(x0,y0))],['y(x final), solución',fmt(exact,4)]];
    if(euler) fil.push(['Euler con '+n+(n===1?' paso':' pasos'),fmt(ep[ep.length-1][1],4)],['error de Euler',fmt(Math.abs(ep[ep.length-1][1]-exact),4)]);
    L.set(fil);
  });
}

/* ================= segundo orden con forzamiento ================= */
function labSegundo(sec,op){
  let a=op.a!=null?op.a:1, b=op.b!=null?op.b:0.5, k=op.c!=null?op.c:4, y0=op.y0!=null?op.y0:1, v0=op.v0!=null?op.v0:0;
  let fz=op.forz||'nada', F=op.F!=null?op.F:1, w=op.w!=null?op.w:2, t0=op.t0!=null?op.t0:3, T=op.T||16;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Segundo orden: a·y″ + b·y′ + c·y = g(t)'));
  if(!op.compacto){ c.append(el('p',{},'Es el modelo masa-resorte: a es la masa, b el amortiguador y c la rigidez. Las raíces de ar² + br + c = 0 deciden la forma de la solución. Con forzamiento puedes ver la resonancia o la respuesta a un escalón y a un impulso, como en Laplace.'));
    botones(c,[['nada','Sin forzamiento'],['cos','F·cos(ωt)'],['escalon','Escalón F·u(t − t₀)'],['impulso','Impulso F·δ(t − t₀)']],fz,x=>{ fz=x; armar(); }); }
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:0,xMax:T,yMin:-2,yMax:2,alto:op.compacto?260:300});
  const L=lectura(c), zc=el('div'); c.append(zc); sec.append(c);
  function armar(){ zc.textContent='';
    controlValor(zc,{label:'a',min:.2,max:5,paso:.1,valor:a,unidad:'',onChange:v=>{a=v;dib();}});
    controlValor(zc,{label:'b',min:-8,max:8,paso:.1,valor:b,unidad:'',onChange:v=>{b=v;dib();}});
    controlValor(zc,{label:'c',min:-10,max:60,paso:.1,valor:k,unidad:'',onChange:v=>{k=v;dib();}});
    controlValor(zc,{label:'y(0)',min:-3,max:3,paso:.1,valor:y0,unidad:'',onChange:v=>{y0=v;dib();}});
    controlValor(zc,{label:'y′(0)',min:-5,max:5,paso:.1,valor:v0,unidad:'',onChange:v=>{v0=v;dib();}});
    if(fz!=='nada') controlValor(zc,{label:'F',min:-5,max:5,paso:.1,valor:F,unidad:'',onChange:v=>{F=v;dib();}});
    if(fz==='cos') controlValor(zc,{label:'ω',min:0,max:6,paso:.05,valor:w,unidad:'',onChange:v=>{w=v;dib();}});
    if(fz==='escalon'||fz==='impulso') controlValor(zc,{label:'t₀',min:0,max:T,paso:.1,valor:t0,unidad:'',onChange:v=>{t0=v;dib();}});
    dib(); }
  let pts=[], gpts=[];
  P.dibujar(Q=>{ Q.ejes(); if(gpts.length) trazo(Q,gpts,'--s6',1.6,[5,4]);
    if(fz==='impulso'&&F) { const W=Q.ventana(); Q.vector(t0,0,t0,Math.sign(F)*(W.yMax-W.yMin)*.18,{color:'--s6',grosor:2}); }
    trazo(Q,pts,'--s1',2.4); Q.punto(0,y0,{color:'--s1'}); });
  function dib(){
    const g=t=>fz==='cos'?F*Math.cos(w*t):fz==='escalon'?(t>=t0?F:0):0;
    const N=2000, h=T/N; let t=0, y=y0, v=v0; pts=[[0,y0]]; let golpe=false;
    const acc=(t,y,v)=>(g(t)-b*v-k*y)/a;
    for(let i=0;i<N;i++){
      if(fz==='impulso'&&!golpe&&t+h>t0){ /* integra hasta t0, aplica el salto de velocidad F/a y sigue */
        const h1=t0-t; if(h1>0){ [y,v]=paso(t,y,v,h1); t=t0; pts.push([t,y]); }
        v+=F/a; golpe=true; const h2=h-h1; if(h2>0){ [y,v]=paso(t,y,v,h2); t+=h2; } pts.push([t,y]); continue; }
      [y,v]=paso(t,y,v,h); t+=h; pts.push([t,y]);
    }
    function paso(t,y,v,h){ const k1y=v, k1v=acc(t,y,v), k2y=v+h*k1v/2, k2v=acc(t+h/2,y+h*k1y/2,v+h*k1v/2), k3y=v+h*k2v/2, k3v=acc(t+h/2,y+h*k2y/2,v+h*k2v/2), k4y=v+h*k3v, k4v=acc(t+h,y+h*k3y,v+h*k3v);
      return [y+h*(k1y+2*k2y+2*k3y+k4y)/6, v+h*(k1v+2*k2v+2*k3v+k4v)/6]; }
    gpts=fz==='cos'||fz==='escalon'?Array.from({length:401},(_,i)=>{ const tt=T*i/400; return [tt,g(tt)/(Math.abs(k)>.3?Math.abs(k):1)]; }):[];
    let m=Math.max(1,...pts.map(p=>Math.abs(p[1])).filter(isFinite)); m=Math.min(m,1e4);
    P.fijarVentana(0,T,-m*1.15,m*1.15); P.redibujar();
    const D=b*b-4*a*k, fil=[];
    if(D>1e-9){ const r1=(-b+Math.sqrt(D))/(2*a), r2=(-b-Math.sqrt(D))/(2*a); fil.push(['raíces',`${fmt(r1)} y ${fmt(r2)}`],['solución homogénea',`C₁${ex(r1)||''} + C₂${ex(r2)||''}`]); }
    else if(D>=-1e-9){ const r=-b/(2*a); fil.push(['raíz doble',fmt(r)],['solución homogénea',`(C₁ + C₂t)${ex(r)}`]); }
    else { const al=-b/(2*a), be=Math.sqrt(-D)/(2*a); fil.push(['raíces',`${fmt(al)} ± ${fmt(be)}i`],['solución homogénea',`${ex(al)}${ex(al)?'(':''}C₁cos ${ct(be)}t + C₂sen ${ct(be)}t${ex(al)?')':''}`]); }
    if(k>0&&b>=0) fil.push(['régimen',b===0?'sin amortiguar':D>1e-9?'sobreamortiguado':D>=-1e-9?'amortiguamiento crítico':'subamortiguado'],['ω₀ = √(c/a)',fmt(Math.sqrt(k/a))]);
    else fil.push(['régimen',b<0?'amortiguamiento negativo: crece':'c ≤ 0: no oscila alrededor de 0']);
    if(fz==='cos'&&b===0&&k>0&&Math.abs(w-Math.sqrt(k/a))<.03) fil.push(['resonancia','ω = ω₀: la amplitud crece sin parar']);
    fil.push(['y(t final)',fmt(pts[pts.length-1][1])]);
    L.set(fil);
  }
  armar();
}

/* ================= plano de fase de x′ = Ax ================= */
function clasificar(a,b,c,d){
  const tr=a+d, det=a*d-b*c, D=tr*tr-4*det, e=1e-9;
  let tipo, ev;
  if(D>=-e){ const r=Math.sqrt(Math.max(0,D)); ev=[(tr+r)/2,(tr-r)/2]; } else ev=null;
  if(Math.abs(det)<e) tipo='un valor propio es 0: hay una recta de equilibrios';
  else if(det<0) tipo='punto silla (inestable)';
  else if(D>e) tipo=tr<0?'nodo estable':'nodo inestable';
  else if(D>=-e) tipo=tr<0?'nodo degenerado estable':'nodo degenerado inestable';
  else if(Math.abs(tr)<e) tipo='centro (órbitas cerradas)';
  else tipo=tr<0?'foco o espiral estable':'foco o espiral inestable';
  return {tr,det,D,ev,tipo,al:tr/2,be:D<0?Math.sqrt(-D)/2:0};
}
window.EDO_CLASIF=clasificar;
function labFase(sec,op){
  let A=op.A?op.A.slice():[0,1,-2,-1], px=op.x!=null?op.x:1.5, py=op.y!=null?op.y:0;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Plano de fase de x′ = Ax'));
  if(!op.compacto) c.append(el('p',{},'Las flechas muestran hacia dónde se mueve el punto (x, y). Las curvas grises son trayectorias. Los valores propios de A deciden la forma: reales del mismo signo dan un nodo, de signo distinto una silla y complejos una espiral o un centro. Las rectas verdes son las direcciones de los vectores propios reales.'));
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:-3,xMax:3,yMin:-3,yMax:3,iso:true,alto:op.compacto?300:360});
  const L=lectura(c);
  const nom=['a₁₁','a₁₂','a₂₁','a₂₂'];
  A.forEach((v,i)=>controlValor(c,{label:nom[i],min:-4,max:4,paso:.5,valor:v,unidad:'',onChange:x=>{A[i]=x;P.redibujar();}}));
  if(!op.compacto) pistaArrastre(c,'Arrastra el punto para elegir la condición inicial.');
  sec.append(c);
  const F=(x,y)=>[A[0]*x+A[1]*y,A[2]*x+A[3]*y];
  function tray(x,y,T,n){ const h=T/n, out=[[x,y]];
    for(let i=0;i<n;i++){ const k1=F(x,y), k2=F(x+h*k1[0]/2,y+h*k1[1]/2), k3=F(x+h*k2[0]/2,y+h*k2[1]/2), k4=F(x+h*k3[0],y+h*k3[1]);
      x+=h*(k1[0]+2*k2[0]+2*k3[0]+k4[0])/6; y+=h*(k1[1]+2*k2[1]+2*k3[1]+k4[1])/6; out.push([x,y]); if(Math.hypot(x,y)>50) break; }
    return out; }
  const linea=(Q,p,col,g,dash)=>{ const cx=Q.ctx; cx.save(); cx.strokeStyle=colorVar(col); cx.lineWidth=g; if(dash) cx.setLineDash(dash); cx.beginPath(); p.forEach(([x,y],i)=>i?cx.lineTo(Q.X(x),Q.Y(y)):cx.moveTo(Q.X(x),Q.Y(y))); cx.stroke(); cx.restore(); };
  P.dibujar(Q=>{ Q.ejes(); const W=Q.ventana(), cx=Q.ctx;
    /* flechas normalizadas */
    cx.save(); cx.strokeStyle=colorVar('--muted'); cx.fillStyle=colorVar('--muted'); cx.globalAlpha=.7; cx.lineWidth=1.1;
    for(let i=0;i<=14;i++) for(let j=0;j<=14;j++){ const x=W.xMin+(W.xMax-W.xMin)*(i+.5)/15, y=W.yMin+(W.yMax-W.yMin)*(j+.5)/15, [u,v]=F(x,y), n=Math.hypot(u,v); if(n<1e-9) continue;
      const dx=9*u/n, dy=-9*v/n, X=Q.X(x), Y=Q.Y(y); cx.beginPath(); cx.moveTo(X-dx,Y-dy); cx.lineTo(X+dx,Y+dy); cx.stroke();
      cx.beginPath(); cx.arc(X+dx,Y+dy,1.8,0,6.3); cx.fill(); }
    cx.restore();
    /* trayectorias de fondo */
    const sem=[]; for(let k=0;k<12;k++){ const t=2*PI*k/12; sem.push([2.6*Math.cos(t),2.6*Math.sin(t)]); } sem.push([.5,.5],[-.5,-.5],[.5,-.5],[-.5,.5]);
    sem.forEach(([x,y])=>{ linea(Q,tray(x,y,6,300),'--muted',1,null); linea(Q,tray(x,y,-6,300),'--muted',1,null); });
    const K=clasificar(...A);
    if(K.ev) for(const lam of K.ev){ /* vector propio de A − λI */
      let v=Math.abs(A[1])>1e-9?[A[1],lam-A[0]]:Math.abs(A[2])>1e-9?[lam-A[3],A[2]]:(Math.abs(A[0]-lam)<1e-9?[1,0]:[0,1]);
      const n=Math.hypot(...v); v=[v[0]/n,v[1]/n]; linea(Q,[[-5*v[0],-5*v[1]],[5*v[0],5*v[1]]],'--s2',1.6,[6,4]); }
    linea(Q,tray(px,py,8,500),'--s1',2.6,null);
    Q.manija(px,py,(x,y)=>{ px=aPaso(x,.1); py=aPaso(y,.1); },{id:'p',color:'--s1'});
    const fil=[['traza · determinante',`${fmt(K.tr)} · ${fmt(K.det)}`]];
    fil.push(['valores propios',K.ev?`${fmt(K.ev[0])} y ${fmt(K.ev[1])}`:`${fmt(K.al)} ± ${fmt(K.be)}i`]);
    fil.push(['tipo',K.tipo],['punto inicial',`(${fmt(px,1)}; ${fmt(py,1)})`]);
    L.set(fil);
  });
}

const MODOS={campo:labCampo,segundo:labSegundo,fase:labFase};
function montarLaboratorio(sec,op){
  op=op||{};
  if(MODOS[op.modo]) return MODOS[op.modo](sec,op);
  const zona=el('div');
  const nombres=[['campo','Campo y Euler'],['segundo','Segundo orden'],['fase','Plano de fase']];
  const bts=nombres.map(([k,t])=>{ const bb=el('button',{class:'btn'+(k==='campo'?' on':''),type:'button',onclick:()=>{ bts.forEach(x=>x.classList.toggle('on',x===bb)); zona.textContent=''; MODOS[k](zona,{}); if(window.relayout) requestAnimationFrame(relayout); }},t); return bb; });
  sec.append(el('div',{class:'controls lab-modos'},...bts),zona);
  MODOS.campo(zona,{});
}
window.montarLaboratorio=montarLaboratorio;

registerModule({
  id:'laboratorio', title:'Laboratorio', unidad:'lab',
  lead:'Tres herramientas: el campo de direcciones con el método de Euler, la ecuación de segundo orden con resorte y forzamiento (escalón e impulso incluidos) y el plano de fase de un sistema 2×2.',
  build(sec){ montarLaboratorio(sec,{}); }
});
})();

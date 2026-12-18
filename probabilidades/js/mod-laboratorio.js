/* Laboratorio de Probabilidades y Estadística.
   montarLaboratorio(mount, {modo:'descriptiva'|'bayes'|'discreta'|'continua'|'tcl'|'regresion', compacto, ...}) */
(()=>{
const PI=Math.PI;
const fmt=(v,d)=>{ if(v==null||!isFinite(v)) return '—'; const p=Math.pow(10,d==null?4:d); let r=Math.round(v*p)/p; if(Object.is(r,-0)) r=0; return String(r).replace('-','−').replace('.',','); };
const leerNums=t=>(String(t).match(/-?\d+(?:[.,]\d+)?/g)||[]).map(x=>parseFloat(x.replace(',','.')));
/* erf con error menor que 1,2·10⁻⁷ (Numerical Recipes, erfc de Chebyshev) */
function erfc(x){ const z=Math.abs(x), t=1/(1+0.5*z);
  const r=t*Math.exp(-z*z-1.26551223+t*(1.00002368+t*(0.37409196+t*(0.09678418+t*(-0.18628806+t*(0.27886807+t*(-1.13520398+t*(1.48851587+t*(-0.82215223+t*0.17087277)))))))));
  return x>=0?r:2-r; }
const Phi=z=>0.5*erfc(-z/Math.SQRT2);
const phi=z=>Math.exp(-z*z/2)/Math.sqrt(2*PI);
const lnFact=n=>{ let s=0; for(let i=2;i<=n;i++) s+=Math.log(i); return s; };
const comb=(n,k)=>k<0||k>n?0:Math.exp(lnFact(n)-lnFact(k)-lnFact(n-k));
window.PE={Phi,phi,comb};

function botones(c,ops,actual,alElegir){
  const bs=ops.map(([k,t])=>{ const b=el('button',{class:'btn'+(k===actual?' on':''),type:'button',onclick:()=>{ bs.forEach(x=>x.classList.toggle('on',x===b)); alElegir(k); }},t); return b; });
  c.append(el('div',{class:'controls'},...bs)); return bs;
}
function campo(c,etq,valor,alAplicar){
  const inp=el('input',{type:'text',value:valor,'aria-label':etq,spellcheck:'false',autocomplete:'off'}); inp.style.width='18rem';
  const ap=()=>alAplicar(inp.value); inp.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); ap(); } });
  c.append(el('div',{class:'controls eda-campo'},el('label',{},etq),inp,el('button',{class:'btn',type:'button',onclick:ap},'Aplicar')));
}
function rect(Q,x0,y0,x1,y1,col,alpha,borde){ const c=Q.ctx; c.save(); c.fillStyle=colorVar(col); c.globalAlpha=alpha==null?.6:alpha; const X0=Q.X(x0),X1=Q.X(x1),Y0=Q.Y(y0),Y1=Q.Y(y1); c.fillRect(Math.min(X0,X1),Math.min(Y0,Y1),Math.abs(X1-X0),Math.abs(Y1-Y0)); if(borde){ c.globalAlpha=1; c.strokeStyle=colorVar(col); c.lineWidth=1; c.strokeRect(Math.min(X0,X1),Math.min(Y0,Y1),Math.abs(X1-X0),Math.abs(Y1-Y0)); } c.restore(); }
function vline(Q,x,col,et,dash){ const W=Q.ventana(), c=Q.ctx; c.save(); c.strokeStyle=colorVar(col); c.lineWidth=2; if(dash) c.setLineDash([5,4]); c.beginPath(); c.moveTo(Q.X(x),Q.Y(W.yMin)); c.lineTo(Q.X(x),Q.Y(W.yMax)); c.stroke(); c.restore(); if(et) Q.texto(x,W.yMax-(W.yMax-W.yMin)*.06,et,{color:col,tam:12,dx:4}); }
function ticksX(Q,paso,fmtF){ const W=Q.ventana(); for(let x=Math.ceil(W.xMin/paso)*paso;x<=W.xMax;x+=paso) Q.texto(x,W.yMin,(fmtF||(v=>fmt(v,2)))(x),{color:'--muted',tam:11,dx:-6,dy:-4}); }
const pasoBonito=r=>{ const p=Math.pow(10,Math.floor(Math.log10(r||1))); return [1,2,5,10].map(m=>m*p).find(s=>s>=r)||p*10; };

/* ================= descriptiva ================= */
function cuantil(b,q){ const p=(b.length-1)*q, lo=Math.floor(p), hi=Math.ceil(p); return b[lo]+(b[hi]-b[lo])*(p-lo); }
function labDescriptiva(sec,op){
  let txt=op.datos||'4,5 5,0 5,5 5,5 6,0 6,2 5,8 4,0 6,5 5,5 3,8 6,8', k=op.bins||6;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Estadística descriptiva'));
  if(!op.compacto){ c.append(el('p',{},'Histograma con la media (rojo) y la mediana (verde). Abajo, el boxplot con los cuartiles. La varianza y la desviación son muestrales, dividiendo por n − 1. Los cuartiles se calculan interpolando, como Excel y Pandas.')); campo(c,'Datos:',txt,t=>{txt=t;dib();}); }
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:0,xMax:10,yMin:0,yMax:5,alto:op.compacto?260:300});
  const L=lectura(c);
  if(!op.compacto) controlValor(c,{label:'barras',min:2,max:20,paso:1,valor:k,unidad:'',onChange:v=>{k=Math.round(v);P.redibujar();}});
  sec.append(c);
  let st={};
  P.dibujar(Q=>{ const a=st.a; if(!a||!a.length) return; const W=Q.ventana(), mn=st.min, mx=st.max, w=(mx-mn)/k||1;
    const cnt=Array(k).fill(0); a.forEach(x=>{ let i=Math.floor((x-mn)/w); if(i>=k) i=k-1; if(i<0) i=0; cnt[i]++; });
    const H=W.yMax*0.5/Math.max(...cnt);
    cnt.forEach((n,i)=>{ if(n){ rect(Q,mn+i*w,W.yMax*0.32,mn+(i+1)*w,W.yMax*0.32+n*H,'--s1',.45,true); Q.texto(mn+(i+.5)*w,W.yMax*0.32+n*H,String(n),{color:'--ink2',tam:11,dx:-4,dy:-4}); } });
    const y0=W.yMax*0.17, bh=W.yMax*0.07, c2=Q.ctx;
    c2.save(); c2.strokeStyle=colorVar('--ink2'); c2.lineWidth=1.5;
    const ln=(x1,y1,x2,y2)=>{ c2.beginPath(); c2.moveTo(Q.X(x1),Q.Y(y1)); c2.lineTo(Q.X(x2),Q.Y(y2)); c2.stroke(); };
    ln(st.min,y0,st.q1,y0); ln(st.q3,y0,st.max,y0); ln(st.min,y0-bh/2,st.min,y0+bh/2); ln(st.max,y0-bh/2,st.max,y0+bh/2); c2.restore();
    rect(Q,st.q1,y0-bh,st.q3,y0+bh,'--s1',.15,true);
    vline(Q,st.med,'--s2',null,true); vline(Q,st.media,'--s8',null);
    const izq=st.media<=st.med;
    Q.texto(st.media,W.yMax*0.95,'media',{color:'--s8',tam:12,dx:izq?-44:5});
    Q.texto(st.med,W.yMax*0.88,'mediana',{color:'--s2',tam:12,dx:izq?5:-62});
    ticksX(Q,pasoBonito((W.xMax-W.xMin)/7)); });
  function dib(){
    const a=leerNums(txt); if(!a.length){ st={}; P.redibujar(); L.set([['datos','escribe algunos números']]); return; }
    const b=a.slice().sort((x,y)=>x-y), n=a.length, m=a.reduce((s,x)=>s+x,0)/n, s2=n>1?a.reduce((s,x)=>s+(x-m)**2,0)/(n-1):0;
    const freq={}; a.forEach(x=>freq[x]=(freq[x]||0)+1); const fmx=Math.max(...Object.values(freq)); const modas=fmx>1?Object.keys(freq).filter(x=>freq[x]===fmx).map(Number).sort((x,y)=>x-y):[];
    st={a,media:m,med:cuantil(b,.5),q1:cuantil(b,.25),q3:cuantil(b,.75),min:b[0],max:b[n-1]};
    const pad=(st.max-st.min)*.08||1; P.fijarVentana(st.min-pad,st.max+pad,0,5); P.redibujar();
    L.set([['n',String(n)],['media',fmt(m,3)],['mediana',fmt(st.med,3)],['moda',modas.length?modas.map(x=>fmt(x,3)).join(' y '):'no hay'],['varianza s²',fmt(s2,4)],['desviación s',fmt(Math.sqrt(s2),4)],['Q1 · Q3',`${fmt(st.q1,3)} · ${fmt(st.q3,3)}`],['IQR',fmt(st.q3-st.q1,3)]]);
  }
  dib();
}

/* ================= Bayes: prueba diagnóstica ================= */
function labBayes(sec,op){
  let prev=op.prev!=null?op.prev:1, sens=op.sens!=null?op.sens:99, esp=op.esp!=null?op.esp:95;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Bayes: ¿qué tan confiable es un positivo?'));
  if(!op.compacto) c.append(el('p',{},'Cada cuadrito es una persona de 1000. La prevalencia dice cuántas tienen la enfermedad; la sensibilidad, qué fracción de ellas da positivo; la especificidad, qué fracción de las sanas da negativo. La posterior es la parte de los positivos que de verdad está enferma.'));
  const vista=el('div',{class:'pe-grilla'}); c.append(vista);
  const L=lectura(c);
  controlValor(c,{label:'prevalencia',min:0.1,max:50,paso:.1,valor:prev,unidad:' %',onChange:v=>{prev=v;dib();}});
  controlValor(c,{label:'sensibilidad',min:50,max:100,paso:.5,valor:sens,unidad:' %',onChange:v=>{sens=v;dib();}});
  controlValor(c,{label:'especificidad',min:50,max:100,paso:.5,valor:esp,unidad:' %',onChange:v=>{esp=v;dib();}});
  sec.append(c);
  function dib(){
    const p=prev/100, se=sens/100, sp=esp/100, VP=p*se, FP=(1-p)*(1-sp), FN=p*(1-se), VN=(1-p)*sp, post=VP/(VP+FP);
    const N=1000, nVP=Math.round(VP*N), nFN=Math.round(FN*N), nFP=Math.round(FP*N), nVN=N-nVP-nFN-nFP;
    vista.textContent=''; const g=el('div',{class:'pe-cuadros'});
    [[nVP,'vp'],[nFN,'fn'],[nFP,'fp'],[nVN,'vn']].forEach(([n,cl])=>{ for(let i=0;i<n;i++) g.append(el('span',{class:cl})); });
    vista.append(g,el('div',{class:'pe-ley'},el('span',{class:'vp'},`enfermos con positivo: ${nVP}`),el('span',{class:'fn'},`enfermos con negativo: ${nFN}`),el('span',{class:'fp'},`sanos con positivo: ${nFP}`),el('span',{class:'vn'},`sanos con negativo: ${nVN}`)));
    L.set([['P(positivo)',fmt(VP+FP,4)],['P(enfermo | positivo)',fmt(post,4)],['P(sano | negativo)',fmt(VN/(VN+FN),4)],['en 1000 positivos',fmt(post*1000,0)+' enfermos']]);
  }
  dib();
}

/* ================= distribuciones discretas ================= */
const DISC={
  binom:{t:'Binomial', par:[['n',1,100,1,10],['p',0.01,0.99,.01,0.3]], f:(k,[n,p])=>comb(n,k)*Math.pow(p,k)*Math.pow(1-p,n-k), rango:([n])=>[0,n], media:([n,p])=>n*p, var:([n,p])=>n*p*(1-p)},
  poisson:{t:'Poisson', par:[['λ',0.2,15,.1,3]], f:(k,[l])=>Math.exp(-l+k*Math.log(l)-lnFact(k)), rango:([l])=>[0,Math.max(10,Math.ceil(l+4*Math.sqrt(l)))], media:([l])=>l, var:([l])=>l},
  geom:{t:'Geométrica', par:[['p',0.05,0.95,.01,0.25]], f:(k,[p])=>k<1?0:Math.pow(1-p,k-1)*p, rango:([p])=>[1,Math.min(40,Math.ceil(Math.log(0.002)/Math.log(1-p)))], media:([p])=>1/p, var:([p])=>(1-p)/(p*p)}
};
function labDiscreta(sec,op){
  let dk=op.dist||'binom', val={}, k=op.k!=null?op.k:3, normal=!!op.normal;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Distribuciones discretas'));
  if(!op.compacto){ c.append(el('p',{},'Las barras naranjas suman P(X ≤ k). La geométrica cuenta el número del intento en que llega el primer éxito. En la binomial puedes superponer la aproximación normal.'));
    botones(c,Object.entries(DISC).map(([k,v])=>[k,v.t]),dk,x=>{ dk=x; armar(); }); }
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:0,xMax:10,yMin:0,yMax:1,alto:op.compacto?260:300});
  const L=lectura(c), zc=el('div'); c.append(zc); sec.append(c);
  let pint=()=>{}, sk=null; P.dibujar(Q=>pint(Q));
  function armar(){
    zc.textContent=''; const D=DISC[dk]; val={}; D.par.forEach(([nom,a,b,pas,def])=>{ val[nom]=op[nom==='λ'?'lambda':nom]!=null?op[nom==='λ'?'lambda':nom]:def;
      controlValor(zc,{label:nom,min:a,max:b,paso:pas,valor:val[nom],unidad:'',onChange:v=>{ val[nom]=v; dib(); }}); });
    sk=controlValor(zc,{label:'k',min:0,max:100,paso:1,valor:k,unidad:'',onChange:v=>{k=Math.round(v);dib();}});
    if(!op.compacto) pistaArrastre(zc,'Arrastra k sobre el eje.');
    if(dk==='binom'&&!op.compacto){ const b=el('button',{class:'btn'+(normal?' on':''),type:'button',onclick:()=>{ normal=!normal; b.classList.toggle('on',normal); dib(); }},'Aproximación normal'); zc.append(el('div',{class:'controls'},b)); }
    dib();
  }
  function dib(){
    const D=DISC[dk], pr=D.par.map(([n])=>val[n]), [a,b]=D.rango(pr), ps=[]; let mx=0;
    for(let x=a;x<=b;x++){ const v=D.f(x,pr); ps.push([x,v]); mx=Math.max(mx,v); }
    P.fijarVentana(a-1,b+1,-mx*.08,mx*1.15);
    const mu=D.media(pr), sd=Math.sqrt(D.var(pr));
    pint=(Q=>{ Q.ejes();
      ps.forEach(([x,v])=>rect(Q,x-.38,0,x+.38,v,x<=k?'--s6':'--s1',.55,true));
      if(normal&&dk==='binom') Q.curva(x=>phi((x-mu)/sd)/sd,{color:'--s8',grosor:2});
      ticksX(Q,Math.max(1,Math.round(pasoBonito((b-a+2)/8))),v=>String(Math.round(v)));
      vline(Q,mu,'--s2','μ',true);
      Q.manija(Math.min(b,Math.max(a,k)),0,x=>sk.fijar(Math.round(x)),{id:'k',color:'--s6',etiqueta:'k'});
    }); P.redibujar();
    const Pk=ps.filter(([x])=>x<=k).reduce((s,[,v])=>s+v,0), pk=(ps.find(([x])=>x===k)||[0,0])[1];
    const filas=[['P(X = k)',fmt(pk,4)],['P(X ≤ k)',fmt(Pk,4)],['P(X > k)',fmt(1-Pk,4)],['media · varianza',`${fmt(mu,3)} · ${fmt(sd*sd,3)}`]];
    if(normal&&dk==='binom') filas.push(['normal con corrección, P(X ≤ k)',fmt(Phi((k+.5-mu)/sd),4)]);
    L.set(filas);
  }
  armar();
}

/* ================= distribuciones continuas ================= */
function labContinua(sec,op){
  let dk=op.dist||'normal', mu=op.mu!=null?op.mu:0, sd=op.sd!=null?op.sd:1, lam=op.lambda!=null?op.lambda:1, ua=op.ua!=null?op.ua:0, ub=op.ub!=null?op.ub:4, a=op.a!=null?op.a:-1, b=op.b!=null?op.b:1;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Distribuciones continuas: área bajo la curva'));
  if(!op.compacto){ c.append(el('p',{},'La probabilidad de caer entre a y b es el área pintada. En la normal se muestra también el valor z de cada borde.'));
    botones(c,[['normal','Normal'],['expo','Exponencial'],['unif','Uniforme']],dk,x=>{ dk=x; armar(); }); }
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:-4,xMax:4,yMin:0,yMax:1,alto:op.compacto?250:290});
  const L=lectura(c), zc=el('div'); c.append(zc); sec.append(c);
  let pint=()=>{}, sa=null, sb=null; P.dibujar(Q=>pint(Q));
  const D=()=>dk==='normal'?{f:x=>phi((x-mu)/sd)/sd,F:x=>Phi((x-mu)/sd),lo:mu-4*sd,hi:mu+4*sd,m:mu,v:sd*sd}
    :dk==='expo'?{f:x=>x<0?0:lam*Math.exp(-lam*x),F:x=>x<0?0:1-Math.exp(-lam*x),lo:-0.5/lam,hi:5/lam,m:1/lam,v:1/(lam*lam)}
    :{f:x=>x>=ua&&x<=ub?1/(ub-ua):0,F:x=>x<ua?0:x>ub?1:(x-ua)/(ub-ua),lo:ua-(ub-ua)*.3,hi:ub+(ub-ua)*.3,m:(ua+ub)/2,v:(ub-ua)**2/12};
  function armar(){ zc.textContent='';
    if(dk==='normal'){ controlValor(zc,{label:'μ',min:-50,max:200,paso:.5,valor:mu,unidad:'',onChange:v=>{mu=v;dib();}}); controlValor(zc,{label:'σ',min:.1,max:50,paso:.1,valor:sd,unidad:'',onChange:v=>{sd=v;dib();}}); }
    else if(dk==='expo') controlValor(zc,{label:'λ',min:.05,max:5,paso:.05,valor:lam,unidad:'',onChange:v=>{lam=v;dib();}});
    else { controlValor(zc,{label:'desde',min:-10,max:10,paso:.5,valor:ua,unidad:'',onChange:v=>{ua=Math.min(v,ub-.5);dib();}}); controlValor(zc,{label:'hasta',min:-10,max:20,paso:.5,valor:ub,unidad:'',onChange:v=>{ub=Math.max(v,ua+.5);dib();}}); }
    sa=controlValor(zc,{label:'a',min:-250,max:250,paso:.05,valor:a,unidad:'',onChange:v=>{a=v;dib();}});
    sb=controlValor(zc,{label:'b',min:-250,max:250,paso:.05,valor:b,unidad:'',onChange:v=>{b=v;dib();}});
    if(!op.compacto) pistaArrastre(zc,'Arrastra a y b sobre el eje para mover el área.');
    dib(); }
  function dib(){
    const d=D(); let mx=0; for(let i=0;i<=200;i++) mx=Math.max(mx,d.f(d.lo+(d.hi-d.lo)*i/200));
    P.fijarVentana(d.lo,d.hi,-mx*.08,mx*1.18);
    const lo=Math.max(Math.min(a,b),d.lo), hi=Math.min(Math.max(a,b),d.hi);
    pint=(Q=>{ Q.ejes(); const cx=Q.ctx;
      if(hi>lo){ cx.save(); cx.fillStyle=colorVar('--s6'); cx.globalAlpha=.4; cx.beginPath(); cx.moveTo(Q.X(lo),Q.Y(0)); for(let i=0;i<=160;i++){ const x=lo+(hi-lo)*i/160; cx.lineTo(Q.X(x),Q.Y(d.f(x))); } cx.lineTo(Q.X(hi),Q.Y(0)); cx.closePath(); cx.fill(); cx.restore(); }
      Q.curva(d.f,{color:'--s1',grosor:2.4}); vline(Q,d.m,'--s2','media',true);
      ticksX(Q,pasoBonito((d.hi-d.lo)/7));
      const W=Q.ventana(), cl=x=>Math.min(W.xMax,Math.max(W.xMin,x));
      Q.manija(cl(a),0,x=>sa.fijar(aPaso(x,.05)),{id:'a',color:'--s6',etiqueta:'a'});
      Q.manija(cl(b),0,x=>sb.fijar(aPaso(x,.05)),{id:'b',color:'--s6',etiqueta:'b'}); }); P.redibujar();
    const pr=d.F(Math.max(a,b))-d.F(Math.min(a,b));
    const filas=[['P(a < X < b)',fmt(pr,4)],['P(X < a)',fmt(d.F(a),4)],['P(X > b)',fmt(1-d.F(b),4)],['media · desviación',`${fmt(d.m,3)} · ${fmt(Math.sqrt(d.v),3)}`]];
    if(dk==='normal') filas.push(['z de a · z de b',`${fmt((a-mu)/sd,3)} · ${fmt((b-mu)/sd,3)}`]);
    L.set(filas);
  }
  armar();
}

/* ================= Teorema Central del Límite ================= */
function rng(seed){ let s=seed>>>0||1; return ()=>{ s^=s<<13; s>>>=0; s^=s>>17; s^=s<<5; s>>>=0; return s/4294967296; }; }
const POB={
  unif:{t:'Uniforme (0, 1)', m:.5, v:1/12, g:r=>r()},
  expo:{t:'Exponencial (media 1)', m:1, v:1, g:r=>-Math.log(1-r())},
  dado:{t:'Un dado', m:3.5, v:35/12, g:r=>1+Math.floor(r()*6)},
  bimod:{t:'Dos montañas', m:0, v:1.0625, g:r=>(r()<.5?-1:1)+(r()-.5)*.5}
};
function labTCL(sec,op){
  let pk=op.pob||'expo', n=op.n||5, sem=7;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Teorema Central del Límite'));
  if(!op.compacto){ c.append(el('p',{},'Se toman 3000 muestras de tamaño n y se grafica el promedio de cada una. Aunque la población no sea normal, al crecer n el histograma de promedios se acerca a la normal roja, con media μ y desviación σ/√n.'));
    botones(c,Object.entries(POB).map(([k,v])=>[k,v.t]),pk,k=>{pk=k;dib();}); }
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:0,xMax:1,yMin:0,yMax:1,alto:op.compacto?250:290});
  let pint=()=>{}; P.dibujar(Q=>pint(Q));
  const L=lectura(c);
  controlValor(c,{label:'n',min:1,max:50,paso:1,valor:n,unidad:'',onChange:v=>{n=Math.round(v);dib();}});
  if(!op.compacto) c.append(el('div',{class:'controls'},el('button',{class:'btn',type:'button',onclick:()=>{sem++;dib();}},'Otra simulación')));
  sec.append(c);
  function dib(){
    const Pb=POB[pk], r=rng(1000+sem*97+n), M=3000, xs=[];
    for(let i=0;i<M;i++){ let s=0; for(let j=0;j<n;j++) s+=Pb.g(r); xs.push(s/n); }
    const se=Math.sqrt(Pb.v/n), lo=Pb.m-4.2*Math.sqrt(Pb.v)/Math.sqrt(Math.max(1,n)), hi=Pb.m+4.2*Math.sqrt(Pb.v)/Math.sqrt(Math.max(1,n));
    const a=Math.min(lo,Math.min(...xs)), b=Math.max(hi,Math.max(...xs)), K=40, w=(b-a)/K, cnt=Array(K).fill(0);
    xs.forEach(x=>{ let i=Math.floor((x-a)/w); if(i>=K) i=K-1; cnt[i]++; });
    const dens=cnt.map(v=>v/(M*w)), mx=Math.max(...dens,phi(0)/se);
    P.fijarVentana(a,b,-mx*.06,mx*1.12);
    pint=(Q=>{ Q.ejes(); dens.forEach((d,i)=>{ if(d) rect(Q,a+i*w,0,a+(i+1)*w,d,'--s1',.45,true); }); Q.curva(x=>phi((x-Pb.m)/se)/se,{color:'--s8',grosor:2.4}); ticksX(Q,pasoBonito((b-a)/7)); }); P.redibujar();
    const m=xs.reduce((s,x)=>s+x,0)/M, s=Math.sqrt(xs.reduce((t,x)=>t+(x-m)**2,0)/(M-1));
    L.set([['μ de la población',fmt(Pb.m,3)],['σ/√n (teórica)',fmt(se,4)],['media de los promedios',fmt(m,3)],['desviación de los promedios',fmt(s,4)]]);
  }
  dib();
}

/* ================= regresión ================= */
function labRegresion(sec,op){
  let txt=op.datos||'1 30; 2 34; 3 39; 4 41; 5 47; 6 50; 8 58; 10 64';
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Recta de mínimos cuadrados'));
  if(!op.compacto){ c.append(el('p',{},'Escribe pares x y separados por punto y coma. La recta minimiza la suma de los cuadrados de los residuos (las líneas punteadas).')); campo(c,'Pares:',txt,t=>{txt=t;dib();}); }
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:0,xMax:1,yMin:0,yMax:1,alto:op.compacto?260:300});
  let pint=()=>{}; P.dibujar(Q=>pint(Q));
  const L=lectura(c); sec.append(c);
  function dib(){
    const pts=String(txt).split(/[;\n]/).map(s=>leerNums(s)).filter(p=>p.length>=2).map(p=>[p[0],p[1]]);
    if(pts.length<2){ pint=()=>{}; P.redibujar(); L.set([['datos','escribe al menos 2 pares']]); return; }
    const n=pts.length, mx=pts.reduce((s,p)=>s+p[0],0)/n, my=pts.reduce((s,p)=>s+p[1],0)/n;
    const Sxy=pts.reduce((s,p)=>s+(p[0]-mx)*(p[1]-my),0), Sxx=pts.reduce((s,p)=>s+(p[0]-mx)**2,0), Syy=pts.reduce((s,p)=>s+(p[1]-my)**2,0);
    const b1=Sxy/Sxx, b0=my-b1*mx, r=Sxy/Math.sqrt(Sxx*Syy);
    const xs=pts.map(p=>p[0]), ys=pts.map(p=>p[1]), ax=Math.min(...xs), bx=Math.max(...xs), ay=Math.min(...ys), by=Math.max(...ys), px=(bx-ax)*.12||1, py=(by-ay)*.15||1;
    P.fijarVentana(ax-px,bx+px,ay-py,by+py);
    pint=(Q=>{ Q.ejes();
      pts.forEach(([x,y])=>{ const c2=Q.ctx; c2.save(); c2.strokeStyle=colorVar('--s6'); c2.setLineDash([3,3]); c2.beginPath(); c2.moveTo(Q.X(x),Q.Y(y)); c2.lineTo(Q.X(x),Q.Y(b0+b1*x)); c2.stroke(); c2.restore(); Q.punto(x,y,{color:'--s1',r:4.5}); });
      Q.curva(x=>b0+b1*x,{color:'--s8',grosor:2.4});
      const W=Q.ventana(); ticksX(Q,pasoBonito((W.xMax-W.xMin)/7));
      for(let y=Math.ceil(W.yMin/pasoBonito((W.yMax-W.yMin)/6))*pasoBonito((W.yMax-W.yMin)/6);y<W.yMax;y+=pasoBonito((W.yMax-W.yMin)/6)) Q.texto(W.xMin,y,fmt(y,2),{color:'--muted',tam:11,dx:3,dy:4});
    }); P.redibujar();
    L.set([['recta',`ŷ = ${fmt(b0,3)} ${b1<0?'−':'+'} ${fmt(Math.abs(b1),3)} x`],['pendiente b₁ = Sxy/Sxx',fmt(b1,4)],['correlación r',fmt(r,4)],['R² = r²',fmt(r*r,4)],['n',String(n)]]);
  }
  dib();
}

const MODOS={descriptiva:labDescriptiva,bayes:labBayes,discreta:labDiscreta,continua:labContinua,tcl:labTCL,regresion:labRegresion};
function montarLaboratorio(sec,op){
  op=op||{};
  if(MODOS[op.modo]) return MODOS[op.modo](sec,op);
  const zona=el('div');
  const nombres=[['descriptiva','Descriptiva'],['bayes','Bayes'],['discreta','Discretas'],['continua','Continuas'],['tcl','TCL'],['regresion','Regresión']];
  const bts=nombres.map(([k,t])=>{ const bb=el('button',{class:'btn'+(k==='descriptiva'?' on':''),type:'button',onclick:()=>{ bts.forEach(x=>x.classList.toggle('on',x===bb)); zona.textContent=''; MODOS[k](zona,{}); if(window.relayout) requestAnimationFrame(relayout); }},t); return bb; });
  sec.append(el('div',{class:'controls lab-modos'},...bts),zona);
  MODOS.descriptiva(zona,{});
}
window.montarLaboratorio=montarLaboratorio;

registerModule({
  id:'laboratorio', title:'Laboratorio', unidad:'lab',
  lead:'Seis herramientas: estadística descriptiva, Bayes con una prueba diagnóstica, distribuciones discretas y continuas, el Teorema Central del Límite simulado y la recta de mínimos cuadrados.',
  build(sec){ montarLaboratorio(sec,{}); }
});
})();

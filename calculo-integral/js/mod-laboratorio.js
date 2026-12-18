/* Laboratorio de Cálculo Integral: sumas de Riemann, área entre curvas, volumen de
   revolución, series y polinomios de Taylor.
   montarLaboratorio(mount, {modo:'riemann'|'area'|'volumen'|'serie'|'taylor', ...}) */
/* Lector de expresiones: + − * / ^, paréntesis, multiplicación implícita
   (2x, 3(x+1), x sen x no: hay que escribir x*sen(x) o x sen(x)), x, e, π,
   y sen, cos, tan, exp, ln, log, raiz/sqrt, abs, arctan. Sin eval. */
function leerFuncion(txt){
  const s=txt.toLowerCase().replace(/·|×/g,'*').replace(/−/g,'-').replace(/√/g,'sqrt').replace(/π/g,'pi').replace(/\s+/g,'');
  const FN={sen:Math.sin,sin:Math.sin,cos:Math.cos,tan:Math.tan,tg:Math.tan,exp:Math.exp,ln:Math.log,log:Math.log10,sqrt:Math.sqrt,raiz:Math.sqrt,abs:Math.abs,arctan:Math.atan,arcsen:Math.asin,arcsin:Math.asin,arccos:Math.acos};
  let i=0;
  const err=m=>{ throw m; };
  const ver=()=>s[i];
  function expr(){ let a=term(); while(ver()==='+'||ver()==='-'){ const o=s[i++], b=term(), A=a; a=o==='+'?x=>A(x)+b(x):x=>A(x)-b(x); } return a; }
  function term(){
    let a=unario();
    for(;;){
      if(ver()==='*'||ver()==='/'){ const o=s[i++], b=unario(), A=a; a=o==='*'?x=>A(x)*b(x):x=>A(x)/b(x); continue; }
      /* multiplicación implícita: 2x, 2(…), x(…), )( */
      if(ver()!==undefined&&/[a-z0-9.(]/.test(ver())){ const b=potencia(), A=a; a=x=>A(x)*b(x); continue; }
      return a;
    }
  }
  function unario(){ if(ver()==='-'){ i++; const a=unario(); return x=>-a(x); } if(ver()==='+'){ i++; return unario(); } return potencia(); }
  function potencia(){ const a=atomo(); if(ver()==='^'){ i++; const b=unario(); return x=>Math.pow(a(x),b(x)); } return a; }
  function atomo(){
    const c=ver();
    if(c===undefined) err('La función quedó incompleta.');
    if(c==='('){ i++; const a=expr(); if(s[i]!==')') err('Falta cerrar un paréntesis.'); i++; return a; }
    if(/[0-9.]/.test(c)){ const m=s.slice(i).match(/^\d*\.?\d+(e[-+]?\d+)?|^\d+\.?/); i+=m[0].length; const v=parseFloat(m[0]); return ()=>v; }
    const id=s.slice(i).match(/^[a-z]+/);
    if(id){
      const w=id[0];
      for(const nom of Object.keys(FN).sort((a,b)=>b.length-a.length)) if(w.startsWith(nom)){ i+=nom.length; const g=FN[nom]; const a=atomoArg(); return x=>g(a(x)); }
      if(w.startsWith('pi')){ i+=2; return ()=>Math.PI; }
      if(w[0]==='x'){ i++; return x=>x; }
      if(w[0]==='e'){ i++; return ()=>Math.E; }
      err('No conozco «'+w+'».');
    }
    err('No entiendo «'+c+'».');
  }
  /* sen x, sen(x), sen^2 x no: se escribe sen(x)^2 */
  function atomoArg(){ if(ver()==='(') return atomo(); return potencia(); }
  if(!s) err('Escribe una función.');
  const f=expr(); if(i<s.length) err('Sobra «'+s.slice(i)+'».');
  return f;
}
window.leerFuncion=leerFuncion;
function pasoBonito(r){ const p=Math.pow(10,Math.floor(Math.log10(r))), m=r/p; return (m<1.5?1:m<3.5?2:m<7.5?5:10)*p; }

const fmtI=(v,d=4)=>{ if(!isFinite(v)) return '—'; const p=10**d, r=Math.round(v*p)/p; return String(Object.is(r,-0)?0:r).replace('-','−').replace('.',','); };
function simpson(f,a,b,n=2000){ if(a===b) return 0; const h=(b-a)/n; let s=f(a)+f(b); for(let i=1;i<n;i++) s+=(i%2?4:2)*f(a+i*h); return s*h/3; }
/* campo de texto para una función, con su mensaje de error */
function campoFuncion(c,etq,valor,alCambiar){
  const inp=el('input',{type:'text',value:valor,autocomplete:'off',spellcheck:'false','aria-label':etq});
  const msg=el('p',{class:'msg'});
  const probar=()=>{ try{ const f=leerFuncion(inp.value); msg.textContent=''; alCambiar(f,inp.value); }catch(e){ msg.className='msg err'; msg.textContent=typeof e==='string'?e:'No pude leer la función.'; } };
  const form=el('form',{class:'lab-ec'},el('span',{class:'unid'},etq),inp,el('button',{class:'btn primary',type:'submit'},'Dibujar'));
  form.addEventListener('submit',e=>{ e.preventDefault(); probar(); });
  c.append(form,msg);
  return {probar};
}
function ejesConNumeros(Q){
  Q.ejes(); const W=Q.ventana();
  const px=pasoBonito((W.xMax-W.xMin)/5), py=pasoBonito((W.yMax-W.yMin)/5), mx=(W.xMax-W.xMin)*.04, my=(W.yMax-W.yMin)*.04;
  const x0=W.xMin<0&&W.xMax>0?0:W.xMin, y0=W.yMin<0&&W.yMax>0?0:W.yMin;
  for(let k=Math.ceil((W.xMin+mx)/px);k*px<=W.xMax-mx;k++) if(k) Q.texto(k*px,y0,fmtI(k*px,3),{color:'--muted',tam:11,dx:-4,dy:13});
  for(let k=Math.ceil((W.yMin+my)/py);k*py<=W.yMax-my;k++) if(k) Q.texto(x0,k*py,fmtI(k*py,3),{color:'--muted',tam:11,dx:5,dy:4});
}
function poligono(Q,pts,col,alpha){ const cx=Q.ctx; cx.save(); cx.fillStyle=colorVar(col); cx.globalAlpha=alpha; cx.beginPath(); pts.forEach((p,i)=>i?cx.lineTo(Q.X(p[0]),Q.Y(p[1])):cx.moveTo(Q.X(p[0]),Q.Y(p[1]))); cx.closePath(); cx.fill(); cx.restore(); }
const ventana=op=>({xMin:op.xMin!=null?op.xMin:-1,xMax:op.xMax!=null?op.xMax:5,yMin:op.yMin!=null?op.yMin:-1,yMax:op.yMax!=null?op.yMax:5});

/* ---------- sumas de Riemann ---------- */
function labRiemann(sec,op){
  let txt=op.f||'x^2', f=leerFuncion(txt), a=op.a!=null?op.a:0, b=op.b!=null?op.b:2, n=op.n||6, tipo=op.tipo||'der';
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Sumas de Riemann'));
  if(!op.compacto) c.append(el('p',{},'Los rectángulos aproximan el área bajo la curva. Con más rectángulos la suma se acerca a la integral.'));
  if(!op.compacto) campoFuncion(c,'f(x) =',txt,(g)=>{ f=g; dib(); });
  const tipos=[['izq','Izquierda'],['der','Derecha'],['med','Punto medio'],['trap','Trapecios']];
  const bts=tipos.map(([k,t])=>{ const bb=el('button',{class:'btn'+(k===tipo?' on':''),type:'button',onclick:()=>{ tipo=k; bts.forEach(x=>x.classList.toggle('on',x===bb)); dib(); }},t); return bb; });
  c.append(el('div',{class:'controls'},...bts));
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,Object.assign(ventana(op),{alto:op.compacto?300:360}));
  const L=lectura(c);
  controlValor(c,{label:'n',min:1,max:100,paso:1,valor:n,unidad:'',onChange:v=>{n=v;dib();}});
  controlValor(c,{label:'a',min:-10,max:10,paso:.5,valor:a,unidad:'',onChange:v=>{a=v;dib();}});
  controlValor(c,{label:'b',min:-10,max:10,paso:.5,valor:b,unidad:'',onChange:v=>{b=v;dib();}});
  sec.append(c);
  const suma=()=>{ const h=(b-a)/n; let s=0; for(let i=0;i<n;i++){ const x0=a+i*h, x1=x0+h; s+= tipo==='trap'?(f(x0)+f(x1))/2*h : f(tipo==='izq'?x0:tipo==='der'?x1:(x0+x1)/2)*h; } return s; };
  P.dibujar(Q=>{
    ejesConNumeros(Q);
    const h=(b-a)/n;
    for(let i=0;i<n;i++){ const x0=a+i*h, x1=x0+h;
      if(tipo==='trap') poligono(Q,[[x0,0],[x0,f(x0)],[x1,f(x1)],[x1,0]],'--s4',.35);
      else { const y=f(tipo==='izq'?x0:tipo==='der'?x1:(x0+x1)/2); poligono(Q,[[x0,0],[x0,y],[x1,y],[x1,0]],y>=0?'--s4':'--s8',.35); }
    }
    Q.curva(x=>{ const y=f(x); return isFinite(y)?y:NaN; },{color:'--s1',grosor:2.6});
  });
  function dib(){ P.redibujar(); const S=suma(), I=simpson(f,a,b);
    L.set([['suma con n = '+n,fmtI(S)],['integral',fmtI(I)],['diferencia',fmtI(S-I)],['ancho de cada rectángulo',fmtI((b-a)/n)]]); }
  dib();
}

/* ---------- área entre curvas ---------- */
function labArea(sec,op){
  let tf=op.f||'x', tg=op.g||'x^2', f=leerFuncion(tf), g=leerFuncion(tg), a=op.a!=null?op.a:0, b=op.b!=null?op.b:1;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Área entre curvas'));
  if(!op.compacto){ c.append(el('p',{},'Azul donde f queda arriba, naranjo donde queda g. El área es la integral de la de arriba menos la de abajo, tramo por tramo.')); campoFuncion(c,'f(x) =',tf,(h)=>{ f=h; dib(); }); campoFuncion(c,'g(x) =',tg,(h)=>{ g=h; dib(); }); }
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,Object.assign(ventana(op),{alto:op.compacto?300:360}));
  const L=lectura(c);
  controlValor(c,{label:'a',min:-10,max:10,paso:.25,valor:a,unidad:'',onChange:v=>{a=v;dib();}});
  controlValor(c,{label:'b',min:-10,max:10,paso:.25,valor:b,unidad:'',onChange:v=>{b=v;dib();}});
  sec.append(c);
  const cortes=()=>{ const out=[], N=2000, d=x=>f(x)-g(x), W=P.ventana(); let xa=W.xMin, ya=d(xa);
    for(let k=1;k<=N;k++){ const xb=W.xMin+(W.xMax-W.xMin)*(k+.37)/N, yb=d(xb); if(isFinite(ya)&&isFinite(yb)&&ya*yb<0){ let l=xa,r=xb; for(let j=0;j<50;j++){ const m=(l+r)/2; if(d(l)*d(m)<=0) r=m; else l=m; } out.push((l+r)/2); } xa=xb; ya=yb; }
    return out; };
  P.dibujar(Q=>{
    ejesConNumeros(Q);
    const N=200, h=(b-a)/N;
    for(let i=0;i<N;i++){ const x0=a+i*h, x1=x0+h, xm=(x0+x1)/2; poligono(Q,[[x0,g(x0)],[x0,f(x0)],[x1,f(x1)],[x1,g(x1)]],f(xm)>=g(xm)?'--s1':'--s6',.25); }
    Q.curva(x=>f(x),{color:'--s1',grosor:2.4}); Q.curva(x=>g(x),{color:'--s6',grosor:2.4});
    cortes().forEach(x=>Q.punto(x,f(x),{color:'--s2',r:4.5}));
  });
  function dib(){ P.redibujar(); const I=simpson(x=>f(x)-g(x),a,b), A=simpson(x=>Math.abs(f(x)-g(x)),a,b,4000);
    L.set([['área',fmtI(A)],['∫(f − g) con signo',fmtI(I)],['cortes en la vista (verde)',cortes().map(x=>fmtI(x,3)).join('; ')||'ninguno']]); }
  dib();
}

/* ---------- volumen de revolución ---------- */
function labVolumen(sec,op){
  let tf=op.f||'sqrt(x)', tg=op.g||'0', f=leerFuncion(tf), g=leerFuncion(tg), a=op.a!=null?op.a:0, b=op.b!=null?op.b:4, eje=op.eje||'x';
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Volumen de revolución'));
  if(!op.compacto){ c.append(el('p',{},'La región entre f y g (g = 0 si es solo bajo la curva) gira en torno a un eje. La parte clara es su reflejo: el perfil del sólido.')); campoFuncion(c,'f(x) =',tf,(h)=>{ f=h; dib(); }); campoFuncion(c,'g(x) =',tg,(h)=>{ g=h; dib(); }); }
  const bx=el('button',{class:'btn'+(eje==='x'?' on':''),type:'button',onclick:()=>{ eje='x'; bx.classList.add('on'); by.classList.remove('on'); dib(); }},'Gira en torno al eje x');
  const by=el('button',{class:'btn'+(eje==='y'?' on':''),type:'button',onclick:()=>{ eje='y'; by.classList.add('on'); bx.classList.remove('on'); dib(); }},'Gira en torno al eje y');
  c.append(el('div',{class:'controls'},bx,by));
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,Object.assign({xMin:-5,xMax:5,yMin:-3,yMax:3},ventana(op),{alto:op.compacto?300:360,iso:true}));
  const L=lectura(c);
  controlValor(c,{label:'a',min:-10,max:10,paso:.25,valor:a,unidad:'',onChange:v=>{a=v;dib();}});
  controlValor(c,{label:'b',min:-10,max:10,paso:.25,valor:b,unidad:'',onChange:v=>{b=v;dib();}});
  sec.append(c);
  P.dibujar(Q=>{
    ejesConNumeros(Q);
    const N=160, h=(b-a)/N;
    for(let i=0;i<N;i++){ const x0=a+i*h, x1=x0+h, q=[[x0,g(x0)],[x0,f(x0)],[x1,f(x1)],[x1,g(x1)]];
      poligono(Q,q,'--s1',.32);
      poligono(Q,q.map(([x,y])=>eje==='x'?[x,-y]:[-x,y]),'--s1',.12); }
    Q.curva(x=>x>=Math.min(a,b)-1e-9&&x<=Math.max(a,b)+1e-9?f(x):NaN,{color:'--s1',grosor:2.4});
    const cx=Q.ctx; cx.save(); cx.strokeStyle=colorVar('--s8'); cx.setLineDash([7,5]); cx.lineWidth=2; const W=Q.ventana(); cx.beginPath();
    if(eje==='x'){ cx.moveTo(Q.X(W.xMin),Q.Y(0)); cx.lineTo(Q.X(W.xMax),Q.Y(0)); } else { cx.moveTo(Q.X(0),Q.Y(W.yMin)); cx.lineTo(Q.X(0),Q.Y(W.yMax)); } cx.stroke(); cx.restore();
  });
  function dib(){ P.redibujar();
    const V= eje==='x'? Math.PI*simpson(x=>f(x)*f(x)-g(x)*g(x),a,b) : 2*Math.PI*simpson(x=>Math.abs(x)*(f(x)-g(x)),a,b);
    L.set([['volumen',fmtI(V)],['en múltiplos de π',fmtI(V/Math.PI)+' π'],['método',eje==='x'?'discos o arandelas: π∫(f² − g²)dx':'cascarones: 2π∫x(f − g)dx'],['área de la región',fmtI(simpson(x=>Math.abs(f(x)-g(x)),a,b))]]); }
  dib();
}

/* ---------- series ---------- */
function labSerie(sec,op){
  let txt=op.a||'1/n^2', N=op.N||30, term=n=>NaN;
  const leer=t=>{ const f=leerFuncion(t.replace(/(^|[^a-z])n(?![a-z])/gi,'$1x')); return n=>f(n); };
  term=leer(txt);
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Sumas parciales de una serie'));
  if(!op.compacto){ c.append(el('p',{},'Escribe el término general con n (n parte en 1). Los puntos son las sumas parciales Sₙ: si se estabilizan, la serie parece converger. Mirar puntos no demuestra nada; para eso están los criterios.')); 
    const inp=el('input',{type:'text',value:txt,autocomplete:'off','aria-label':'Término'}), msg=el('p',{class:'msg'});
    const form=el('form',{class:'lab-ec'},el('span',{class:'unid'},'aₙ ='),inp,el('button',{class:'btn primary',type:'submit'},'Sumar'));
    form.addEventListener('submit',e=>{ e.preventDefault(); try{ term=leer(inp.value); msg.textContent=''; dib(); }catch(m){ msg.className='msg err'; msg.textContent=typeof m==='string'?m:'No pude leer el término.'; } });
    c.append(form,msg,el('p',{class:'note'},'Ejemplos: 1/n^2 · 1/n · (-1)^(n+1)/n · (1/2)^n · n/(n+1)'));
  }
  const caja=el('div',{class:'plot'}); c.append(caja);
  let P=null; const L=lectura(c);
  controlValor(c,{label:'N',min:5,max:200,paso:1,valor:N,unidad:'',onChange:v=>{N=v;dib();}});
  sec.append(c);
  function dib(){
    const S=[]; let s=0; for(let n=1;n<=N;n++){ s+=term(n); S.push(s); }
    const fin=S.filter(isFinite), lo=Math.min(0,...fin), hi=Math.max(...fin,0.5), pad=(hi-lo)*.12||1;
    caja.textContent=''; P=Plano(caja,{xMin:0,xMax:N+1,yMin:lo-pad,yMax:hi+pad,alto:op.compacto?260:320});
    P.dibujar(Q=>{ ejesConNumeros(Q); S.forEach((v,i)=>{ if(isFinite(v)) Q.punto(i+1,v,{color:'--s1',r:N>80?2:3}); }); });
    L.set([['S con N = '+N,fmtI(S[N-1])],['último término a_N',fmtI(term(N),6)],['S a la mitad (N/2)',fmtI(S[Math.floor(N/2)-1])],['cambio entre las dos',fmtI(S[N-1]-S[Math.floor(N/2)-1],5)]]);
  }
  dib();
}

/* ---------- polinomios de Taylor ---------- */
const TAYLOR={
  exp:{t:'eˣ', f:Math.exp, c:k=>1/fact(k), tex:'e^x'},
  sen:{t:'sen x', f:Math.sin, c:k=>k%2?((k-1)/2%2?-1:1)/fact(k):0, tex:'\\operatorname{sen}x'},
  cos:{t:'cos x', f:Math.cos, c:k=>k%2?0:((k/2)%2?-1:1)/fact(k), tex:'\\cos x'},
  ln1:{t:'ln(1 + x)', f:x=>Math.log(1+x), c:k=>k===0?0:(k%2?1:-1)/k, tex:'\\ln(1+x)'},
  geo:{t:'1/(1 − x)', f:x=>1/(1-x), c:k=>1, tex:'\\frac{1}{1-x}'},
  atan:{t:'arctan x', f:Math.atan, c:k=>k%2?((k-1)/2%2?-1:1)/k:0, tex:'\\arctan x'}
};
function fact(k){ let r=1; for(let i=2;i<=k;i++) r*=i; return r; }
function texCoef(cf,k){ /* coeficiente como fracción exacta cuando se puede */
  if(cf===0) return null; const s=cf<0?'-':'+'; let a=Math.abs(cf);
  const inv=1/a; if(Math.abs(inv-Math.round(inv))<1e-6*Math.max(1,inv)){ const m=Math.round(inv); const x=k===0?'':k===1?'x':'x^{'+k+'}'; return s+(m===1?(k>0?'':'1'):'\\tfrac{1}{'+m+'}')+x; }
  for(let d=1;d<=720;d++){ const nn=a*d; if(Math.abs(nn-Math.round(nn))<1e-9){ const n=Math.round(nn); const x=k===0?'':k===1?'x':'x^{'+k+'}'; const fr=d===1?(n===1&&k>0?'':String(n)):'\\tfrac{'+n+'}{'+d+'}'; return s+fr+x; } }
  return s+fmtI(a)+'x^{'+k+'}';
}
function labTaylor(sec,op){
  let fn=op.fn||'sen', n=op.n!=null?op.n:3, x0=op.x0!=null?op.x0:1;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Polinomios de Taylor en a = 0'));
  if(!op.compacto) c.append(el('p',{},'Cada grado más agrega un término de la serie y el polinomio (rojo) se pega a la función (azul) en un tramo más largo.'));
  const bts=Object.entries(TAYLOR).map(([k,v])=>{ const bb=el('button',{class:'btn'+(k===fn?' on':''),type:'button',onclick:()=>{ fn=k; bts.forEach(x=>x.classList.toggle('on',x===bb)); dib(); }},v.t); return bb; });
  if(!op.compacto) c.append(el('div',{class:'controls'},...bts));
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:-5,xMax:5,yMin:-3,yMax:3,alto:op.compacto?280:340});
  const F=el('div',{class:'formula'}); c.append(F);
  const L=lectura(c);
  controlValor(c,{label:'grado',min:0,max:15,paso:1,valor:n,unidad:'',onChange:v=>{n=v;dib();}});
  const cx0=controlValor(c,{label:'x',min:-4,max:4,paso:.1,valor:x0,unidad:'',onChange:v=>{x0=v;dib();}});
  sec.append(c);
  const Pn=x=>{ const T=TAYLOR[fn]; let s=0; for(let k=0;k<=n;k++) s+=T.c(k)*Math.pow(x,k); return s; };
  P.dibujar(Q=>{ ejesConNumeros(Q); const T=TAYLOR[fn];
    Q.curva(x=>{ const y=T.f(x); return isFinite(y)&&Math.abs(y)<50?y:NaN; },{color:'--s1',grosor:2.6});
    Q.curva(x=>{ const y=Pn(x); return Math.abs(y)<50?y:NaN; },{color:'--s8',grosor:2});
    Q.manija(x0,isFinite(Pn(x0))?Math.max(-2.9,Math.min(2.9,Pn(x0))):0,(x)=>cx0.fijar(aPaso(Math.max(-4,Math.min(4,x)),.1)),{color:'--s8'}); });
  function dib(){ P.redibujar(); const T=TAYLOR[fn];
    let terms=[]; for(let k=0;k<=n;k++){ const t=texCoef(T.c(k),k); if(t) terms.push(t); }
    let s=terms.join('').replace(/^\+/,''); if(!s) s='0';
    F.innerHTML='$$P_{'+n+'}(x)='+s+'$$'; renderMath(F);
    const fx=T.f(x0), px=Pn(x0);
    L.set([['f(x)',fmtI(fx)],['Pₙ(x)',fmtI(px)],['error |f − Pₙ|',fmtI(Math.abs(fx-px),6)]]); }
  dib();
}

function montarLaboratorio(sec,op){
  op=op||{};
  const M={riemann:labRiemann,area:labArea,volumen:labVolumen,serie:labSerie,taylor:labTaylor};
  if(M[op.modo]) return M[op.modo](sec,op);
  const zona=el('div');
  const nombres=[['riemann','Sumas de Riemann'],['area','Área entre curvas'],['volumen','Volumen'],['serie','Series'],['taylor','Taylor']];
  const bts=nombres.map(([k,t])=>{ const bb=el('button',{class:'btn'+(k==='riemann'?' on':''),type:'button',onclick:()=>{ bts.forEach(x=>x.classList.toggle('on',x===bb)); zona.textContent=''; M[k](zona,{}); renderMath(zona); requestAnimationFrame(relayout); }},t); return bb; });
  sec.append(el('div',{class:'controls lab-modos'},...bts),zona);
  M.riemann(zona,{});
}
window.montarLaboratorio=montarLaboratorio;

registerModule({
  id:'laboratorio', title:'Laboratorio', unidad:'lab',
  lead:'Cinco herramientas para comprobar lo que se calcula en papel: sumas de Riemann, área entre curvas, volumen de revolución, sumas parciales de series y polinomios de Taylor.',
  build(sec){ montarLaboratorio(sec,{}); }
});

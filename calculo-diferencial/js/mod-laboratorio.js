/* Laboratorio de Cálculo Diferencial.
   Se escribe una función; la app la dibuja con su recta tangente en un punto
   que se arrastra por la curva, y opcionalmente la gráfica de f'. Muestra
   f(a), f'(a), la ecuación de la tangente, los puntos críticos, los de
   inflexión y dónde crece, decrece y cambia la concavidad. Con «Acercarse a a»
   muestra los valores de f a la izquierda y a la derecha de a (límites).

   montarLaboratorio(mount, {f, a, derivada, limite, compacto}) */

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
function montarLaboratorio(sec, op){
  op=op||{};
  let txt=op.f||'x^3 - 3x', a=op.a!=null?op.a:1.5, verD=!!op.derivada, verL=!!op.limite, f=leerFuncion(txt);
  const r2=v=>{ if(Math.abs(v)<5e-9)v=0; const r=Math.round(v*100)/100; return Object.is(r,-0)?0:r; };
  const fmt=v=>!isFinite(v)?'no existe':String(r2(v)).replace('-','−').replace('.',',');
  const d1=x=>{ const h=1e-5; return (f(x+h)-f(x-h))/(2*h); };
  const d2=x=>{ const h=1e-3; return (f(x+h)-2*f(x)+f(x-h))/(h*h); };

  const c=el('div',{class:'card'});
  c.append(el('h3',{},'Función, tangente y derivada'));
  if(!op.compacto){
    const inp=el('input',{type:'text',value:txt,'aria-label':'Función',autocomplete:'off',spellcheck:'false'});
    const form=el('form',{class:'lab-ec'},el('span',{class:'unid'},'f(x) ='),inp,el('button',{class:'btn primary',type:'submit'},'Dibujar'));
    const msg=el('p',{class:'msg'});
    form.addEventListener('submit',e=>{ e.preventDefault(); try{ f=leerFuncion(inp.value); txt=inp.value; msg.textContent=''; dib(); }catch(m){ msg.className='msg err'; msg.textContent=typeof m==='string'?m:'No pude leer la función.'; } });
    const ej=el('p',{class:'lab-ej'},'Ejemplos: ');
    ['x^3 - 3x','x^2 e^(-x)','sen(x) + x/2','(x^2 - 1)/(x - 2)','x ln(x)','sqrt(x+4)'].forEach((e,k)=>{ if(k) ej.append(' · '); ej.append(el('button',{type:'button',onclick:()=>{ inp.value=e; form.requestSubmit?form.requestSubmit():form.dispatchEvent(new Event('submit')); }},e)); });
    c.append(form,ej,msg);
    c.append(el('p',{class:'note'},'Se escribe con x, + − * / ^ y paréntesis; funciones: sen, cos, tan, exp, ln, log, sqrt, abs, arctan; constantes e y pi. Ejemplo: 2x^2 - sen(3x).'));
  }
  const opciones=el('div',{class:'controls'});
  const bD=el('button',{class:'btn'+(verD?' on':''),type:'button',onclick:()=>{ verD=!verD; bD.classList.toggle('on',verD); dib(); }},"Mostrar f′");
  const bL=el('button',{class:'btn'+(verL?' on':''),type:'button',onclick:()=>{ verL=!verL; bL.classList.toggle('on',verL); dib(); }},'Acercarse a a');
  opciones.append(bD,bL); c.append(opciones);
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:op.xMin!=null?op.xMin:-5,xMax:op.xMax!=null?op.xMax:5,yMin:op.yMin!=null?op.yMin:-5,yMax:op.yMax!=null?op.yMax:5,alto:op.compacto?320:400,iso:false});
  const tan=el('div',{class:'formula'}); c.append(tan);
  const L=lectura(c);
  const lim=el('div',{class:'tabla-lim'}); c.append(lim);
  const vx0=op.xMin!=null?op.xMin:-5, vx1=op.xMax!=null?op.xMax:5, pasoA=pasoBonito((vx1-vx0)/8)/10;
  const aCtl=controlValor(c,{label:'a',min:vx0,max:vx1,paso:pasoA,valor:a,unidad:'',onChange:v=>{ a=v; dib(); }});
  pistaArrastre(c,'Arrastra el punto por la curva: la recta roja es la tangente y su pendiente es f′(a).');
  sec.append(c);

  /* Muestras desplazadas una fracción irracional del paso: así ningún cero
     cae justo sobre una muestra (x = 0, x = 30…) y se pierde el cambio de signo. */
  const N=1200, muestras=(x0,x1)=>{ const xs=[]; for(let k=0;k<=N;k++) xs.push(x0+(x1-x0)*(k+0.3819)/(N+1)); return xs; };
  /* Polos: donde f no existe o se dispara entre dos muestras. */
  function polos(x0,x1){
    const xs=muestras(x0,x1), out=[], salto=(W=>Math.max(1,W))(Math.abs(x1-x0));
    for(let k=1;k<xs.length;k++){
      const xa=xs[k-1], xb=xs[k], fa=f(xa), fb=f(xb);
      if(!isFinite(fa)&&!isFinite(fb)) continue;
      if(isFinite(fa)&&isFinite(fb)&&Math.abs(fb-fa)<50*salto) continue;
      if(isFinite(fa)!==isFinite(fb)){
        /* borde del dominio: se busca dónde empieza a existir f */
        let l=xa, r=xb; const okL=isFinite(fa);
        for(let j=0;j<50;j++){ const m=(l+r)/2; if(isFinite(f(m))===okL) l=m; else r=m; }
        out.push(okL?l:r); continue;
      }
      /* se busca el x donde |f| es mayor dentro del intervalo */
      let l=xa, r=xb;
      for(let j=0;j<60;j++){ const m1=l+(r-l)/3, m2=r-(r-l)/3, g1=Math.abs(f(m1)), g2=Math.abs(f(m2));
        if(!isFinite(g1)){ r=m2; continue; } if(!isFinite(g2)){ l=m1; continue; } if(g1>g2) r=m2; else l=m1; }
      const xm=(l+r)/2, v=f(xm);
      if(!isFinite(v)||Math.abs(v)>1e6) out.push(xm);
    }
    return out;
  }
  /* Ceros de g donde cambia de signo (sin contar los polos de f). */
  function cambios(g,x0,x1,pol){
    const xs=muestras(x0,x1), out=[], cerca=4*(x1-x0)/N+2e-3;
    for(let k=1;k<xs.length;k++){
      const xa=xs[k-1], xb=xs[k], ya=g(xa), yb=g(xb);
      if(!(isFinite(ya)&&isFinite(yb)&&ya*yb<0)) continue;
      if(pol.some(p=>p>=xa-cerca&&p<=xb+cerca)) continue;
      let l=xa,r=xb,gl=ya; for(let j=0;j<50;j++){ const m=(l+r)/2, gm=g(m); if(!isFinite(gm))break; if(gl*gm<=0) r=m; else {l=m;gl=gm;} }
      out.push({x:(l+r)/2, antes:Math.sign(ya)});
    }
    return out;
  }
  /* Intervalos de signo de g, cortados en sus ceros y en los polos de f. */
  function tramos(g,x0,x1,ceros,pol,pos,neg){
    const cortes=[x0,...ceros.map(c=>c.x),...pol,x1].sort((p,q)=>p-q), res=[];
    for(let k=1;k<cortes.length;k++){
      const a0=cortes[k-1], b0=cortes[k]; if(b0-a0<1e-9) continue;
      /* signo de la mayoría de cinco puntos interiores (un salto aislado no manda) */
      let pos=0, neg=0;
      for(const t of [.13,.31,.5,.69,.87]){ const v=g(a0+(b0-a0)*t); if(isFinite(v)){ if(v>1e-7)pos++; else if(v<-1e-7)neg++; } }
      const sg=pos>=3?1:neg>=3?-1:0;
      const ult=res[res.length-1];
      if(ult&&ult[2]===sg&&!pol.some(p=>Math.abs(p-a0)<1e-9)) ult[1]=b0; else res.push([a0,b0,sg]);
    }
    const fx=v=>fmt(v), txt=sg=>res.filter(t=>t[2]===sg).map(t=>'('+fx(t[0])+'; '+fx(t[1])+')').join(' ∪ ')||'—';
    return [[pos,txt(1)],[neg,txt(-1)]];
  }
  let ult={pol:[],c1:[],c2:[]};
  function analizar(W){
    const pol=polos(W.xMin,W.xMax);
    ult={pol, c1:cambios(d1,W.xMin,W.xMax,pol), c2:cambios(d2,W.xMin,W.xMax,pol)};
    return ult;
  }
  P.dibujar(Q=>{
    Q.ejes();
    const W=Q.ventana();
    const px=pasoBonito((W.xMax-W.xMin)/5), py=pasoBonito((W.yMax-W.yMin)/5), et=v=>fmt(parseFloat(v.toFixed(6)));
    const x0=W.xMin<0&&W.xMax>0?0:W.xMin, y0=W.yMin<0&&W.yMax>0?0:W.yMin;
    const mx=(W.xMax-W.xMin)*.04, my=(W.yMax-W.yMin)*.04;
    for(let k=Math.ceil((W.xMin+mx)/px);k*px<=W.xMax-mx;k++) if(k) Q.texto(k*px,y0,et(k*px),{color:'--muted',tam:11,dx:-4,dy:13});
    for(let k=Math.ceil((W.yMin+my)/py);k*py<=W.yMax-my;k++) if(k) Q.texto(x0,k*py,et(k*py),{color:'--muted',tam:11,dx:5,dy:4});
    const g=x=>{ const y=f(x); return isFinite(y)&&Math.abs(y)<1e4?y:NaN; };
    /* curva cortada en saltos grandes (asíntotas) */
    const cx=Q.ctx; cx.save(); cx.strokeStyle=colorVar('--s1'); cx.lineWidth=2.8; cx.beginPath(); let ab=false, yAnt=null;
    for(let k=0;k<=900;k++){ const x=W.xMin+(W.xMax-W.xMin)*k/900, y=g(x); if(!isFinite(y)){ab=false;continue;} if(ab&&Math.abs(y-yAnt)>(W.yMax-W.yMin)) ab=false; if(ab)cx.lineTo(Q.X(x),Q.Y(y)); else cx.moveTo(Q.X(x),Q.Y(y)); ab=true; yAnt=y; }
    cx.stroke(); cx.restore();
    if(verD) Q.curva(x=>{ const v=d1(x); return isFinite(v)&&Math.abs(v)<1e4?v:NaN; },{color:'--s7',grosor:2,guiones:true});
    const A=analizar(W);
    A.c1.forEach(c=>{ const y=f(c.x); if(isFinite(y)) Q.punto(c.x,y,{color:'--s2',r:4.5}); });
    A.c2.forEach(c=>{ const y=f(c.x); if(isFinite(y)) Q.punto(c.x,y,{color:'--s4',r:4}); });
    const fa=f(a), m=d1(a);
    if(isFinite(fa)){
      if(isFinite(m)) Q.curva(x=>fa+m*(x-a),{color:'--s8',grosor:1.8});
      Q.manija(a,fa,(x)=>aCtl.fijar(aPaso(x,pasoA)),{color:'--s8'});
    }else{
      const cx2=Q.ctx; cx2.save(); cx2.strokeStyle=colorVar('--s8'); cx2.setLineDash([5,4]); cx2.beginPath(); cx2.moveTo(Q.X(a),Q.Y(W.yMin)); cx2.lineTo(Q.X(a),Q.Y(W.yMax)); cx2.stroke(); cx2.restore();
      Q.manija(a,0,(x)=>aCtl.fijar(aPaso(x,pasoA)),{color:'--s8'});
    }
  });
  function dib(){
    P.redibujar();
    const W=P.ventana(), fa=f(a), m=d1(a);
    if(isFinite(fa)&&isFinite(m)&&Math.abs(m)<1e6){
      const n=fa-m*a, t=v=>String(r2(v)).replace('.','{,}');
      const M=r2(m), N=r2(n);
      let rhs=M===0?'':(M===1?'x':M===-1?'-x':t(M)+'x');
      if(N!==0||M===0) rhs+=(N>=0&&M!==0?'+':'')+t(N);
      tan.innerHTML='$$y='+rhs+'\\qquad\\text{(tangente en }x='+t(a)+')$$';
    }else tan.innerHTML='$$\\text{En }x='+String(r2(a)).replace('.','{,}')+'\\text{ la función o su derivada no existe}$$';
    renderMath(tan);
    const A=ult, nada='—', lst=v=>v.map(c=>fmt(c.x)).join('; ')||nada;
    const ex=isFinite(fa);
    L.set([['f(a)',fmt(fa)],["f′(a)",ex?fmt(m):'no existe'],["f″(a)",ex?fmt(d2(a)):'no existe'],
      ['máx. local en x =',lst(A.c1.filter(c=>c.antes>0))],['mín. local en x =',lst(A.c1.filter(c=>c.antes<0))],['inflexión en x =',lst(A.c2)],
      ...tramos(d1,W.xMin,W.xMax,A.c1,A.pol,'crece en','decrece en'),...tramos(d2,W.xMin,W.xMax,A.c2,A.pol,'cóncava hacia arriba en','cóncava hacia abajo en')]);
    lim.textContent='';
    if(verL){
      const hs=[.1,.01,.001];
      const t=el('table',{},el('thead',{},el('tr',{},el('th',{},'x'),...hs.map(h=>el('th',{},fmtL(a-h))),el('th',{},'→ a ←'),...hs.slice().reverse().map(h=>el('th',{},fmtL(a+h))))),
        el('tbody',{},el('tr',{},el('td',{},'f(x)'),...hs.map(h=>el('td',{},fmtL(f(a-h)))),el('td',{},isFinite(fa)?fmtL(fa):'—'),...hs.slice().reverse().map(h=>el('td',{},fmtL(f(a+h)))))));
      lim.append(el('p',{class:'note'},'Valores de f a la izquierda y a la derecha de a. Si se acercan al mismo número, ese es el límite.'),el('div',{class:'scroll'},t));
    }
  }
  const fmtL=v=>!isFinite(v)?'—':String(Math.round(v*10000)/10000).replace('-','−').replace('.',',');
  dib();
}
window.montarLaboratorio=montarLaboratorio;

registerModule({
  id:'laboratorio', title:'Laboratorio', unidad:'lab',
  lead:'Escribe una función y mira su recta tangente, su derivada, sus puntos críticos y de inflexión, y los valores de f cerca de un punto.',
  build(sec){ montarLaboratorio(sec,{}); }
});

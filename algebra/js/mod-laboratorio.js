/* Laboratorio de Álgebra: dos herramientas.
   · Plano complejo: z y w se arrastran; la app muestra sus formas binomial y
     polar, la operación elegida y las raíces n-ésimas de z.
   · Tabla de verdad: se escribe una fórmula con p, q, r y conectivos, y la app
     arma la tabla columna por columna y la clasifica.

   montarLaboratorio(mount, {modo, z, w, op, n, formula, compacto})
   - modo: 'complejo' o 'tabla' (dentro de un ejercicio se muestra solo esa).
   - z, w: [parte real, parte imaginaria]; op: 'suma'|'resta'|'producto'|'cociente'|'raices'. */
function montarLaboratorio(sec, op){
  op=op||{};
  const mostrar=m=>!op.compacto||!op.modo||op.modo===m;
  if(mostrar('complejo')) planoComplejo(sec,op);
  if(mostrar('tabla')) tablaVerdad(sec,op);
}
window.montarLaboratorio=montarLaboratorio;

const redC=v=>{ if(Math.abs(v)<5e-9)v=0; const r=Math.round(v*100)/100; return Object.is(r,-0)?0:r; };
const fC=v=>String(redC(v)).replace('-','−').replace('.',',');
const tC=v=>String(redC(v)).replace('.','{,}');
/* a+bi en LaTeX */
function binomial(a,b){
  a=redC(a); b=redC(b);
  if(b===0) return tC(a);
  const bi=(Math.abs(b)===1?'':tC(Math.abs(b)))+'i';
  if(a===0) return (b<0?'-':'')+bi;
  return tC(a)+(b<0?'-':'+')+bi;
}
const argGrados=(a,b)=>{ let t=Math.atan2(b,a)*180/Math.PI; if(t<0)t+=360; return t; };

function planoComplejo(sec,op){
  let z=(op.z||[2,1]).slice(), w=(op.w||[1,2]).slice(), oper=op.op||'suma', n=op.n||3;
  const c=el('div',{class:'card'});
  c.append(el('h3',{},'Plano complejo'));
  if(!op.compacto) c.append(el('p',{},'Arrastra $z$ y $w$. La operación elegida se dibuja en rojo, y con «Raíces de $z$» aparecen las $n$ raíces $n$-ésimas de $z$, repartidas en una circunferencia.'));
  const OPS=[['suma','z + w'],['resta','z − w'],['producto','z · w'],['cociente','z / w'],['raices','Raíces de z']];
  const btns=btnGroup(c,OPS.map(([v,l])=>({label:l,value:v})),v=>{ oper=v; dib(); },false);
  btns.forEach((b,i)=>{ if(OPS[i][0]===oper) b.classList.add('on'); });
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:-6,xMax:6,yMin:-5,yMax:5,alto:op.compacto?320:380,iso:true});
  const fz=el('div',{class:'formula'}), fr=el('div',{class:'formula'});
  c.append(fz,fr);
  const L=lectura(c);
  const nCtl=controlValor(c,{label:'n',min:2,max:8,paso:1,valor:n,unidad:'',onChange:v=>{ n=v; dib(); }});
  pistaArrastre(c,'Arrastra z (azul) y w (morado). El punto rojo es el resultado.');
  sec.append(c);

  function resultado(){
    const [a,b]=z, [c2,d]=w;
    switch(oper){
      case 'suma': return [[a+c2,b+d]];
      case 'resta': return [[a-c2,b-d]];
      case 'producto': return [[a*c2-b*d,a*d+b*c2]];
      case 'cociente': { const m=c2*c2+d*d; return m<1e-12?[]:[[(a*c2+b*d)/m,(b*c2-a*d)/m]]; }
      case 'raices': { const r=Math.pow(Math.hypot(a,b),1/n), t=Math.atan2(b,a); return Array.from({length:n},(_,k)=>[r*Math.cos((t+2*Math.PI*k)/n),r*Math.sin((t+2*Math.PI*k)/n)]); }
    }
  }
  P.dibujar(Q=>{
    Q.ejes();
    const W=Q.ventana();
    Q.texto(W.xMax-.6,0,'Re',{color:'--muted',dy:-6}); Q.texto(0,W.yMax-.4,'Im',{color:'--muted',dx:6});
    const R=resultado();
    if(oper==='raices'&&R.length){
      const r=Math.hypot(R[0][0],R[0][1]);
      Q.parametrica(t=>[r*Math.cos(t),r*Math.sin(t)],0,2*Math.PI,{color:'--muted',grosor:1});
      Q.parametrica(s=>{ const k=Math.floor(s*n)%n, f=s*n-Math.floor(s*n), A=R[k], B=R[(k+1)%n]; return [A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f]; },0,1,{color:'--s8',grosor:1.5,n:n*20});
      R.forEach((p,k)=>{ Q.punto(p[0],p[1],{color:'--s8',r:5}); Q.texto(p[0],p[1],'w'+k,{color:'--s8',dx:7,dy:-7}); });
    }else{
      if(oper==='suma'){ Q.vector(z[0],z[1],z[0]+w[0],z[1]+w[1],{color:'--muted',grosor:1.2,punta:7}); }
      Q.vector(0,0,w[0],w[1],{color:'--s7',grosor:2.4});
      R.forEach(p=>{ Q.vector(0,0,p[0],p[1],{color:'--s8',grosor:2.4}); Q.texto(p[0],p[1],{suma:'z+w',resta:'z−w',producto:'z·w',cociente:'z/w'}[oper],{color:'--s8',dx:7,dy:-7}); });
      Q.manija(w[0],w[1],(x,y)=>{ w=[aPaso(x,.5),aPaso(y,.5)]; dib(); },{color:'--s7',id:'w'});
      Q.texto(w[0],w[1],'w',{color:'--s7',dx:9,dy:14});
    }
    Q.vector(0,0,z[0],z[1],{color:'--s1',grosor:2.6});
    Q.manija(z[0],z[1],(x,y)=>{ z=[aPaso(x,.5),aPaso(y,.5)]; dib(); },{color:'--s1',id:'z'});
    Q.texto(z[0],z[1],'z',{color:'--s1',dx:9,dy:14});
  });
  function polar(a,b){ const r=Math.hypot(a,b); if(r<1e-12) return '0'; return tC(r)+'\\,(\\cos '+tC(argGrados(a,b))+'^\\circ+i\\operatorname{sen} '+tC(argGrados(a,b))+'^\\circ)'; }
  function dib(){
    P.redibujar();
    const [a,b]=z, R=resultado();
    fz.innerHTML='$$z='+binomial(a,b)+'\\qquad w='+binomial(w[0],w[1])+'$$';
    const etq={suma:'z+w',resta:'z-w',producto:'z\\cdot w',cociente:'\\dfrac zw'}[oper];
    fr.innerHTML=oper==='raices'
      ? '$$\\sqrt['+n+']{z}:\\ '+R.map((p,k)=>'w_'+k+'='+binomial(p[0],p[1])).join(',\\ ')+'$$'
      : '$$'+etq+'='+(R.length?binomial(R[0][0],R[0][1]):'\\text{no existe}')+'$$';
    renderMath(fz); renderMath(fr);
    L.set([['|z|',fC(Math.hypot(a,b))],['arg z',fC(argGrados(a,b))+'°'],['z̄',(r2=>{ const re=fC(a), m=Math.abs(b), im=(Math.abs(m-1)<5e-3?'':fC(m))+'i'; return Math.abs(b)<5e-3?re:(Math.abs(a)<5e-3?(b>0?'−':'')+im:re+(b<=0?' + ':' − ')+im); })()],['|w|',fC(Math.hypot(w[0],w[1]))]]);
    const fp=c.querySelector('.formula-polar')||el('div',{class:'formula formula-polar'});
    if(!fp.parentNode) fr.after(fp);
    fp.innerHTML='$$z='+polar(a,b)+'$$'; renderMath(fp);
  }
  dib();
}

/* ---------- tabla de verdad ---------- */
function leerFormula(txt){
  const s=txt.replace(/<->|<=>/g,'↔').replace(/->|=>/g,'→').replace(/[~!]/g,'¬').replace(/&/g,'∧').replace(/\|/g,'∨').replace(/\s+/g,'');
  let i=0;
  const err=m=>{ throw m; };
  /* precedencia: ¬ > ∧ > ∨, ⊻ > → > ↔ */
  function bicond(){ let a=cond(); while(s[i]==='↔'){ i++; a={op:'↔',a,b:cond()}; } return a; }
  function cond(){ const a=disy(); if(s[i]==='→'){ i++; return {op:'→',a,b:cond()}; } return a; }
  function disy(){ let a=conj(); while(s[i]==='∨'||s[i]==='⊻'){ const o=s[i++]; a={op:o,a,b:conj()}; } return a; }
  function conj(){ let a=neg(); while(s[i]==='∧'){ i++; a={op:'∧',a,b:neg()}; } return a; }
  function neg(){
    if(s[i]==='¬'){ i++; return {op:'¬',a:neg()}; }
    if(s[i]==='('){ i++; const a=bicond(); if(s[i]!==')') err('Falta cerrar un paréntesis.'); i++; return a; }
    if(/[pqrs]/.test(s[i]||'')) return {v:s[i++]};
    err(i>=s.length?'La fórmula quedó incompleta.':'No entiendo «'+s[i]+'» en la posición '+(i+1)+'.');
  }
  if(!s) err('Escribe una fórmula.');
  const t=bicond(); if(i<s.length) err('Sobra «'+s.slice(i)+'».');
  return t;
}
function texto(t,raiz){
  if(t.v) return t.v;
  if(t.op==='¬') return '¬'+texto(t.a);
  const r=texto(t.a)+' '+t.op+' '+texto(t.b);
  return raiz?r:'('+r+')';
}
function valor(t,e){
  if(t.v) return e[t.v];
  const a=valor(t.a,e); if(t.op==='¬') return !a;
  const b=valor(t.b,e);
  return {'∧':a&&b,'∨':a||b,'⊻':a!==b,'→':!a||b,'↔':a===b}[t.op];
}
function tablaVerdad(sec,op){
  const c=el('div',{class:'card'});
  c.append(el('h3',{},'Tabla de verdad'));
  if(!op.compacto) c.append(el('p',{},'Escribe una fórmula con $p$, $q$, $r$ y los conectivos. La tabla muestra cada paso y dice si es tautología, contradicción o contingencia.'));
  const inp=el('input',{type:'text',value:op.formula||'(p → q) ↔ (¬q → ¬p)','aria-label':'Fórmula',autocomplete:'off',spellcheck:'false'});
  const teclas=el('div',{class:'controls'});
  ['p','q','r','¬','∧','∨','⊻','→','↔','(',')','⌫'].forEach(k=>teclas.append(el('button',{class:'btn',type:'button',onclick:()=>{
    if(k==='⌫') inp.value=inp.value.replace(/\s*.\s*$/,''); else inp.value+=(/[∧∨⊻→↔]/.test(k)?' '+k+' ':k);
    armar();
  }},k)));
  const form=el('form',{class:'lab-ec'},inp,el('button',{class:'btn primary',type:'submit'},'Armar tabla'));
  form.addEventListener('submit',e=>{ e.preventDefault(); armar(); });
  c.append(form,teclas);
  const msg=el('p',{class:'msg'}), zona=el('div',{class:'tabla-verdad'});
  c.append(msg,zona);
  if(!op.compacto) c.append(el('p',{class:'note'},'También se puede escribir con el teclado: ',el('code',{},'~'),' o ',el('code',{},'!'),' para ¬, ',el('code',{},'&'),' para ∧, ',el('code',{},'|'),' para ∨, ',el('code',{},'->'),' para → y ',el('code',{},'<->'),' para ↔.'));
  sec.append(c);
  function armar(){
    zona.textContent='';
    let t;
    try{ t=leerFormula(inp.value); }catch(m){ msg.className='msg err'; msg.textContent=typeof m==='string'?m:'No pude leer la fórmula.'; return; }
    const vars=[...new Set(inp.value.match(/[pqrs]/g))].sort();
    const cols=[], vistos=new Set();
    (function rec(n){ if(n.v) return; rec(n.a); if(n.b) rec(n.b); const k=texto(n); if(!vistos.has(k)){ vistos.add(k); cols.push(n); } })(t);
    const filas=[];
    for(let m=0;m<(1<<vars.length);m++){
      const e={}; vars.forEach((v,j)=>e[v]=!((m>>(vars.length-1-j))&1));
      filas.push({e,vals:cols.map(n=>valor(n,e))});
    }
    const fin=filas.map(f=>f.vals[f.vals.length-1]);
    const tipo=fin.every(Boolean)?'tautología':fin.every(x=>!x)?'contradicción':'contingencia';
    msg.className='msg okc'; msg.textContent='Es una '+tipo+(tipo==='contingencia'?': '+fin.filter(Boolean).length+' de '+fin.length+' filas son V.':'.');
    const tab=el('table',{});
    tab.append(el('thead',{},el('tr',{},...vars.map(v=>el('th',{},v)),...cols.map((n,j)=>el('th',{class:j===cols.length-1?'final':''},texto(n,j===cols.length-1))))));
    const tb=el('tbody',{});
    filas.forEach(f=>tb.append(el('tr',{},...vars.map(v=>el('td',{class:f.e[v]?'v':'f'},f.e[v]?'V':'F')),
      ...f.vals.map((x,j)=>el('td',{class:(x?'v':'f')+(j===cols.length-1?' final':'')},x?'V':'F')))));
    tab.append(tb);
    zona.append(el('div',{class:'scroll'},tab));
  }
  armar();
}

registerModule({
  id:'laboratorio', title:'Laboratorio', unidad:'lab',
  lead:'Dos herramientas para comprobar a mano lo que se calcula en papel: el plano complejo, con operaciones y raíces, y una tabla de verdad para cualquier fórmula.',
  build(sec){ montarLaboratorio(sec,{}); }
});

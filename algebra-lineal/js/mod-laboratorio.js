/* Laboratorio de Álgebra Lineal.
   · Plano: una matriz 2×2 transforma el plano. Se arrastran las imágenes de
     e₁ y e₂ (las columnas de A) y un vector v; se ven Av, el cuadrado unitario
     deformado, el determinante como área, y los autovectores si son reales.
   · Gauss-Jordan: se escribe una matriz (o un sistema aumentado) y la app hace
     las operaciones elementales una por una, con fracciones exactas, hasta la
     forma escalonada reducida. Sirve para comprobar sistemas, rango, inversa y
     determinante.

   montarLaboratorio(mount, {modo:'plano'|'gauss', A, v, M, tarea, compacto}) */

/* ---------- fracciones exactas ---------- */
const gcd=(a,b)=>{ a=Math.abs(a); b=Math.abs(b); while(b){ [a,b]=[b,a%b]; } return a||1; };
function Fr(n,d=1){ if(d<0){n=-n;d=-d;} const g=gcd(n,d); return {n:n/g,d:d/g}; }
const fr={
  sum:(a,b)=>Fr(a.n*b.d+b.n*a.d,a.d*b.d), res:(a,b)=>Fr(a.n*b.d-b.n*a.d,a.d*b.d),
  mul:(a,b)=>Fr(a.n*b.n,a.d*b.d), div:(a,b)=>Fr(a.n*b.d,a.d*b.n),
  cero:a=>a.n===0, uno:a=>a.n===a.d,
  tex:a=>a.d===1?String(a.n):(a.n<0?'-':'')+'\\tfrac{'+Math.abs(a.n)+'}{'+a.d+'}',
  txt:a=>a.d===1?String(a.n):a.n+'/'+a.d
};
function leerNumero(t){
  t=t.trim().replace(',','.').replace('−','-');
  if(/^[-+]?\d+\/\d+$/.test(t)){ const [n,d]=t.split('/').map(Number); if(!d) throw 'No se puede dividir por cero.'; return Fr(n,d); }
  if(/^[-+]?\d*\.?\d+$/.test(t)){ const dec=(t.split('.')[1]||'').length; return Fr(Math.round(parseFloat(t)*10**dec),10**dec); }
  throw 'No entiendo «'+t+'».';
}
/* filas separadas por salto de línea o «;», columnas por espacios; una «|» separa la parte aumentada */
function leerMatriz(txt){
  const filas=txt.split(/\n|;/).map(f=>f.trim()).filter(Boolean);
  if(!filas.length) throw 'Escribe la matriz.';
  let corte=null;
  const M=filas.map(f=>{
    const partes=f.split('|');
    if(partes.length>2) throw 'Usa una sola «|» por fila.';
    const izq=partes[0].trim().split(/[\s,]+/).filter(Boolean), der=partes[1]?partes[1].trim().split(/[\s,]+/).filter(Boolean):[];
    const c=partes.length===2?izq.length:null;
    if(corte===null) corte=c; else if(corte!==c) throw 'La «|» tiene que estar en el mismo lugar en todas las filas.';
    return izq.concat(der).map(leerNumero);
  });
  const n=M[0].length;
  if(M.some(f=>f.length!==n)) throw 'Todas las filas deben tener la misma cantidad de números.';
  if(M.length>6||n>8) throw 'Hasta 6 filas y 8 columnas.';
  return {M, corte};
}
function texMatriz(M,corte,piv){
  const n=M[0].length, cols=corte!=null?'c'.repeat(corte)+'|'+'c'.repeat(n-corte):'c'.repeat(n);
  return '\\left[\\begin{array}{'+cols+'}'+M.map((f,i)=>f.map((x,j)=>piv&&piv[0]===i&&piv[1]===j?'\\boxed{'+fr.tex(x)+'}':fr.tex(x)).join('&')).join('\\\\')+'\\end{array}\\right]';
}
/* Gauss-Jordan con registro de pasos */
function gaussJordan(M0,corte){
  const M=M0.map(f=>f.slice()), m=M.length, n=M[0].length, lim=corte!=null?corte:n, pasos=[];
  let r=0, signo=1, detProd=Fr(1); const pivotes=[];
  for(let c=0;c<lim&&r<m;c++){
    let p=-1; for(let i=r;i<m;i++) if(!fr.cero(M[i][c])){ p=i; break; }
    if(p<0) continue;
    if(p!==r){ [M[p],M[r]]=[M[r],M[p]]; signo=-signo; pasos.push({op:`F_{${r+1}}\\leftrightarrow F_{${p+1}}`, M:M.map(f=>f.slice()), piv:[r,c]}); }
    const a=M[r][c];
    if(!fr.uno(a)){ detProd=fr.mul(detProd,a); M[r]=M[r].map(x=>fr.div(x,a)); const inv=Fr(a.d,a.n); pasos.push({op:`F_{${r+1}}\\to ${inv.n===-1&&inv.d===1?'-':fr.tex(inv)}F_{${r+1}}`, M:M.map(f=>f.slice()), piv:[r,c]}); }
    const ops=[];
    for(let i=0;i<m;i++){
      if(i===r||fr.cero(M[i][c])) continue;
      const k=M[i][c];
      M[i]=M[i].map((x,j)=>fr.res(x,fr.mul(k,M[r][j])));
      const kk=fr.uno(k)?'':fr.uno(Fr(-k.n,k.d))?'':fr.tex(Fr(Math.abs(k.n),k.d));
      ops.push(`F_{${i+1}}\\to F_{${i+1}}${k.n>0?'-':'+'}${kk}F_{${r+1}}`);
    }
    if(ops.length) pasos.push({op:ops.join(',\\ '), M:M.map(f=>f.slice()), piv:[r,c]});
    pivotes.push(c); r++;
  }
  return {R:M, pasos, rango:r, pivotes, signo, detProd};
}

function labGauss(sec,op){
  const c=el('div',{class:'card'});
  c.append(el('h3',{},'Gauss-Jordan paso a paso'));
  if(!op.compacto) c.append(el('p',{},'Escribe una fila por línea, con los números separados por espacios. Para un sistema, separa los términos libres con «|». Se aceptan fracciones como 1/2.'));
  const ta=el('textarea',{rows:'4',spellcheck:'false','aria-label':'Matriz',class:'lab-matriz'});
  ta.value=op.M||'1 1 1 | 6\n2 -1 1 | 3\n1 2 -1 | 2';
  const tareas=[['ferf','Escalonar'],['sistema','Resolver sistema'],['inversa','Inversa'],['det','Determinante']];
  let tarea=op.tarea||'sistema';
  const botones=el('div',{class:'controls'});
  const bts=tareas.map(([k,t])=>{ const b=el('button',{class:'btn'+(k===tarea?' on':''),type:'button',onclick:()=>{ tarea=k; bts.forEach(x=>x.classList.toggle('on',x===b)); correr(); }},t); return b; });
  botones.append(...bts);
  const msg=el('p',{class:'msg'}), out=el('div',{class:'gauss-pasos'}), concl=el('p',{class:'veredicto'});
  if(!op.compacto) c.append(ta,el('div',{class:'controls'},el('button',{class:'btn primary',type:'button',onclick:()=>correr()},'Calcular')));
  c.append(botones,msg,out,concl);
  sec.append(c);
  function correr(){
    out.textContent=''; concl.textContent=''; msg.textContent=''; msg.className='msg';
    let L; try{ L=leerMatriz(ta.value); }catch(e){ msg.className='msg err'; msg.textContent=typeof e==='string'?e:'No pude leer la matriz.'; return; }
    let {M,corte}=L; const m=M.length, n=M[0].length;
    if(tarea==='inversa'){
      if(corte!=null){ M=M.map(f=>f.slice(0,corte)); }
      if(M.length!==M[0].length){ msg.className='msg err'; msg.textContent='La inversa solo existe para matrices cuadradas.'; return; }
      corte=M.length; M=M.map((f,i)=>f.concat(M.map((_,j)=>Fr(i===j?1:0))));
    }
    if(tarea==='det'){
      if(corte!=null) M=M.map(f=>f.slice(0,corte)); corte=null;
      if(M.length!==M[0].length){ msg.className='msg err'; msg.textContent='El determinante solo existe para matrices cuadradas.'; return; }
    }
    if(tarea==='sistema'&&corte==null){ corte=n-1; }
    const G=gaussJordan(M,corte);
    const lin=(tex,nota)=>{ const d=el('div',{class:'gauss-linea'}); d.append(el('div',{class:'formula',html:'$$'+escTex(tex)+'$$'})); if(nota) d.append(el('p',{class:'note',html:escMathEn(nota)})); out.append(d); };
    lin(texMatriz(M,corte),'Matriz inicial.');
    G.pasos.forEach(p=>lin((p.op?'\\xrightarrow{'+p.op+'}\\ ':'')+texMatriz(p.M,corte,p.piv)));
    const nl=corte!=null?corte:n;
    if(tarea==='sistema'){
      const incons=G.R.some(f=>f.slice(0,nl).every(fr.cero)&&f.slice(nl).some(x=>!fr.cero(x)));
      if(incons){ concl.className='veredicto mal'; concl.textContent='Sistema incompatible: aparece una fila 0 = algo distinto de 0. No tiene solución.'; }
      else if(G.rango===nl){ const sol=G.pivotes.map((cc,i)=>'x'+(cc+1)+' = '+fr.txt(G.R[i][nl])); concl.className='veredicto bien'; concl.textContent='Compatible determinado (rango '+G.rango+' = '+nl+' incógnitas): '+sol.join(', ')+'.'; }
      else { concl.className='veredicto'; concl.textContent='Compatible indeterminado: rango '+G.rango+' < '+nl+' incógnitas, quedan '+(nl-G.rango)+' variable(s) libre(s).'; }
    }else if(tarea==='inversa'){
      const k=M.length;
      if(G.rango<k||G.pivotes.some((p,i)=>p!==i)){ concl.className='veredicto mal'; concl.textContent='No es invertible: el lado izquierdo no llega a la identidad (determinante 0).'; }
      else { concl.className='veredicto bien'; concl.innerHTML=''; concl.append('La inversa es el lado derecho:'); const f=el('div',{class:'formula',html:'$$A^{-1}='+escTex(texMatriz(G.R.map(r=>r.slice(k)),null))+'$$'}); concl.append(f); }
    }else if(tarea==='det'){
      const k=M.length;
      if(G.rango<k){ concl.className='veredicto'; concl.textContent='Determinante = 0 (rango '+G.rango+' < '+k+').'; }
      else { const d=fr.mul(G.detProd,Fr(G.signo)); concl.className='veredicto bien'; concl.textContent='Determinante = '+fr.txt(d)+' (producto de los pivotes'+(G.signo<0?', con signo cambiado por un número impar de intercambios':'')+').'; }
    }else { concl.className='veredicto'; concl.textContent='Rango = '+G.rango+'.'; }
    renderMath(out); renderMath(concl);
  }
  correr();
}

function labPlano(sec,op){
  let A=(op.A||[[2,1],[1,2]]).map(f=>f.slice()), v=(op.v||[1,0.5]).slice();
  const c=el('div',{class:'card'});
  c.append(el('h3',{},'Transformación lineal del plano'));
  if(!op.compacto) c.append(el('p',{},'Las columnas de A son las imágenes de e₁ y e₂. Arrástralas (rojo y verde) y mira cómo se deforma la cuadrícula. El vector azul es v y el morado es Av.'));
  const ins=[[0,0],[0,1],[1,0],[1,1]].map(([i,j])=>{ const x=el('input',{type:'number',step:'0.5',value:String(A[i][j]),class:'num','aria-label':'a'+(i+1)+(j+1)}); x.addEventListener('input',()=>{ const t=parseFloat(x.value); if(isFinite(t)){ A[i][j]=t; dib(); } }); return x; });
  const g=el('div',{class:'matriz-2x2'},el('span',{class:'k'},'A ='),el('div',{class:'mat'},...ins));
  c.append(g);
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:-5,xMax:5,yMin:-5,yMax:5,alto:op.compacto?320:400,iso:true});
  const F=el('div',{class:'formula'}); c.append(F);
  const L=lectura(c);
  pistaArrastre(c,'Arrastra los extremos de las flechas. Los cuadros quedan en enteros y medios.');
  sec.append(c);
  const r5=x=>aPaso(x,.5);
  const fmt=x=>{ const r=Math.round(x*100)/100; return String(Object.is(r,-0)?0:r).replace('-','−').replace('.',','); };
  function propios(){
    const [[a,b],[cc,d]]=A, tr=a+d, det=a*d-b*cc, disc=tr*tr-4*det;
    if(disc<-1e-9){ const re=tr/2, im=Math.sqrt(-disc)/2, it=(Math.abs(im-1)<1e-9?'':fmt(im))+'i'; return {re:false, txt:(Math.abs(re)<1e-9?'± '+it:fmt(re)+' ± '+it)}; }
    const l1=(tr+Math.sqrt(Math.max(0,disc)))/2, l2=(tr-Math.sqrt(Math.max(0,disc)))/2;
    const vec=l=>{ if(Math.abs(b)>1e-9) return [b,l-a]; if(Math.abs(cc)>1e-9) return [l-d,cc]; return Math.abs(l-a)<1e-9?[1,0]:[0,1]; };
    return {re:true, l:[l1,l2], v:[vec(l1),vec(l2)], txt:Math.abs(l1-l2)<1e-9?fmt(l1)+' (doble)':fmt(l1)+' y '+fmt(l2)};
  }
  P.dibujar(Q=>{
    Q.ejes();
    const [[a,b],[cc,d]]=A, T=(x,y)=>[a*x+b*y,cc*x+d*y], cx=Q.ctx;
    /* cuadrícula transformada */
    cx.save(); cx.strokeStyle=colorVar('--s1'); cx.globalAlpha=.25; cx.lineWidth=1;
    for(let k=-6;k<=6;k++){
      let p=T(k,-6), q=T(k,6); cx.beginPath(); cx.moveTo(Q.X(p[0]),Q.Y(p[1])); cx.lineTo(Q.X(q[0]),Q.Y(q[1])); cx.stroke();
      p=T(-6,k); q=T(6,k); cx.beginPath(); cx.moveTo(Q.X(p[0]),Q.Y(p[1])); cx.lineTo(Q.X(q[0]),Q.Y(q[1])); cx.stroke();
    }
    cx.restore();
    /* cuadrado unitario y su imagen */
    const sq=[[0,0],[1,0],[1,1],[0,1]].map(([x,y])=>T(x,y));
    cx.save(); cx.fillStyle=colorVar('--s4'); cx.globalAlpha=.22; cx.beginPath(); sq.forEach((p,i)=>i?cx.lineTo(Q.X(p[0]),Q.Y(p[1])):cx.moveTo(Q.X(p[0]),Q.Y(p[1]))); cx.closePath(); cx.fill(); cx.restore();
    /* autovectores */
    const E=propios();
    if(E.re) E.v.forEach(w=>{ const n=Math.hypot(w[0],w[1]); if(n<1e-9) return; const u=[w[0]/n,w[1]/n];
      cx.save(); cx.strokeStyle=colorVar('--s5'); cx.setLineDash([6,5]); cx.lineWidth=1.5; cx.beginPath(); cx.moveTo(Q.X(-8*u[0]),Q.Y(-8*u[1])); cx.lineTo(Q.X(8*u[0]),Q.Y(8*u[1])); cx.stroke(); cx.restore(); });
    Q.vector(0,0,a,cc,{color:'--s8',etiqueta:'Ae₁'});
    Q.vector(0,0,b,d,{color:'--s2',etiqueta:'Ae₂'});
    const Av=T(v[0],v[1]);
    Q.vector(0,0,v[0],v[1],{color:'--s1',etiqueta:'v'});
    Q.vector(0,0,Av[0],Av[1],{color:'--s7',etiqueta:'Av'});
    Q.manija(a,cc,(x,y)=>{ A[0][0]=r5(x); A[1][0]=r5(y); sinc(); },{color:'--s8',id:'e1'});
    Q.manija(b,d,(x,y)=>{ A[0][1]=r5(x); A[1][1]=r5(y); sinc(); },{color:'--s2',id:'e2'});
    Q.manija(v[0],v[1],(x,y)=>{ v=[r5(x),r5(y)]; leer(); },{color:'--s1',id:'v'});
  });
  function sinc(){ ins[0].value=A[0][0]; ins[1].value=A[0][1]; ins[2].value=A[1][0]; ins[3].value=A[1][1]; leer(); }
  function leer(){
    const [[a,b],[cc,d]]=A, det=a*d-b*cc, E=propios(), Av=[a*v[0]+b*v[1],cc*v[0]+d*v[1]];
    const t=x=>fmt(x).replace('−','-').replace(',','{,}');
    F.innerHTML='$$A=\\begin{bmatrix}'+t(a)+'&'+t(b)+'\\\\'+t(cc)+'&'+t(d)+'\\end{bmatrix}\\qquad Av=\\begin{bmatrix}'+t(Av[0])+'\\\\'+t(Av[1])+'\\end{bmatrix}$$';
    renderMath(F);
    L.set([['det A',fmt(det)],['traza',fmt(a+d)],['autovalores',E.txt],['¿invertible?',Math.abs(det)<1e-9?'no (det 0)':'sí'],
      ['área del cuadrado','×'+fmt(Math.abs(det))+(det<0?' (se da vuelta)':'')],['autovectores (líneas punteadas)',E.re?'sí, reales':'no hay reales']]);
  }
  /* las manijas mueven datos y repintan solas (instalarManijas llama a redibujar) */
  const red=P.redibujar; P.redibujar=function(){ red(); leer(); };
  leer();
}

function montarLaboratorio(sec,op){
  op=op||{};
  if(op.modo==='gauss') return labGauss(sec,op);
  if(op.modo==='plano') return labPlano(sec,op);
  labPlano(sec,op); labGauss(sec,op);
}
window.montarLaboratorio=montarLaboratorio;

registerModule({
  id:'laboratorio', title:'Laboratorio', unidad:'lab',
  lead:'Una matriz 2×2 que se arrastra para ver qué le hace al plano, y Gauss-Jordan paso a paso con fracciones exactas para comprobar sistemas, inversas y determinantes.',
  build(sec){ montarLaboratorio(sec,{}); }
});

/* Metadatos del ramo. Los nombres de unidad son cortos porque son la etiqueta
   de cada grupo en Practicar y en Repaso. */
window.CURSO={
  slug:'algebra-lineal',
  titulo:'Álgebra Lineal',
  emoji:'🧊',
  unidades:{ inicio:'', I:'Matrices y sistemas', II:'Espacios vectoriales', III:'Producto interior', IV:'Transformaciones lineales', V:'Autovalores' }
};

/* Ayudas para escribir las tarjetas de repaso sin repetir código.
   tarjeta(sec,'Título',[ 'párrafo con $\\LaTeX$', {f:'fórmula en bloque'},
     {nota:'texto chico'}, {fig:mount=>{…}} ]) */
function tarjeta(sec,titulo,partes){
  const c=el('div',{class:'card'});
  c.append(el('h3',{html:titulo}));
  for(const p of partes){
    if(typeof p==='string') c.append(el('p',{html:escMathEn(p)}));
    else if(p.f) c.append(el('div',{class:'formula',html:'$$'+escTex(p.f)+'$$'}));
    else if(p.nota) c.append(el('p',{class:'note',html:escMathEn(p.nota)}));
    else if(p.lista) c.append(el('ul',{},...p.lista.map(x=>el('li',{html:escMathEn(x)}))));
    else if(p.fig) p.fig(c);
  }
  sec.append(c);
  return c;
}
const fmtN=v=>{ if(Math.abs(v)<5e-9)v=0; const r=Math.round(v*100)/100; return String(Object.is(r,-0)?0:r).replace('-','−').replace('.',','); };

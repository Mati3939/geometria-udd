/* Metadatos del ramo. Los nombres de unidad son cortos porque son la etiqueta
   de cada grupo en Practicar y en Repaso. */
window.CURSO={
  slug:'base-datos',
  labTexto:'Laboratorio: la consulta ya está escrita. Cámbiala y vuelve a ejecutarla para ver qué pasa.',
  titulo:'Base de Datos',
  emoji:'🗃️',
  unidades:{ inicio:'', I:'Introducción', II:'Modelamiento', III:'SQL nivel I', IV:'SQL nivel II' }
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
    else if(p.cod) c.append(el('pre',{class:'code'},p.cod));
    else if(p.tabla) c.append(tablaTeoria(p.tabla));
    else if(p.fig) p.fig(c);
  }
  sec.append(c);
  return c;
}
const fmtN=v=>{ if(Math.abs(v)<5e-9)v=0; const r=Math.round(v*100)/100; return String(Object.is(r,-0)?0:r).replace('-','−').replace('.',','); };

/* Tabla simple: {h:['', 'col'], f:[['fila', 'a'], …]} */
function tablaTeoria(t){
  const tb=el('table',{class:'tabla-teoria'});
  tb.append(el('thead',{},el('tr',{},...t.h.map(x=>el('th',{html:escMathEn(x)})))));
  tb.append(el('tbody',{},...t.f.map(f=>el('tr',{},...f.map((x,i)=>el(i?'td':'th',{html:escMathEn(x)}))))));
  return el('div',{class:'tabla-scroll'},tb);
}

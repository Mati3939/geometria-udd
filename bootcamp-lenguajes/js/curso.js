/* Metadatos del ramo. Los nombres de unidad son cortos porque son la etiqueta
   de cada grupo en Practicar y en Repaso. */
window.CURSO={
  slug:'bootcamp-lenguajes',
  titulo:'Bootcamp de Lenguajes',
  emoji:'🧩',
  unidades:{ inicio:'', I:'C++', II:'Java', III:'C#', IV:'Comparar los tres' },
  /* ramo de teoría: sin Practicar ni Laboratorio, una pestaña por lenguaje */
  teoria:true,
  pestanas:{ I:'⚙️ C++', II:'☕ Java', III:'🟣 C#', IV:'⚖️ Comparar' }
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
    else if(p.comp) c.append(comparador(p.comp));
    else if(p.tabla) c.append(tablaTeoria(p.tabla));
    else if(p.idea) c.append(el('p',{class:'idea',html:escMathEn(p.idea)}));
    else if(p.fig) p.fig(c);
  }
  sec.append(c);
  return c;
}
const fmtN=v=>{ if(Math.abs(v)<5e-9)v=0; const r=Math.round(v*100)/100; return String(Object.is(r,-0)?0:r).replace('-','−').replace('.',','); };

/* El mismo programa en varios lenguajes: botones para cambiar de uno a otro,
   y «Ver juntos» los apila para comparar línea a línea. */
function comparador(versiones){
  const caja=el('div',{class:'comp'}), zona=el('div');
  let actual=0, juntos=false;
  const bs=versiones.map(([nom],i)=>el('button',{class:'btn'+(i===0?' on':''),type:'button',onclick:()=>{ actual=i; juntos=false; pintar(); }},nom));
  const bj=el('button',{class:'btn',type:'button',onclick:()=>{ juntos=!juntos; pintar(); }},'Ver juntos');
  if(versiones.length>1) caja.append(el('div',{class:'controls comp-bts'},...bs,bj));
  caja.append(zona);
  function pintar(){
    bs.forEach((b,i)=>b.classList.toggle('on',!juntos&&i===actual)); bj.classList.toggle('on',juntos);
    zona.textContent='';
    versiones.forEach(([nom,cod],i)=>{ if(juntos||i===actual){ if(juntos) zona.append(el('p',{class:'comp-nom'},nom)); zona.append(el('pre',{class:'code'},cod)); } });
  }
  pintar(); return caja;
}
/* Tabla simple: {h:['', 'C++', 'Java'], f:[['fila', 'a', 'b'], …]} */
function tablaTeoria(t){
  const tb=el('table',{class:'tabla-teoria'});
  tb.append(el('thead',{},el('tr',{},...t.h.map(x=>el('th',{html:escMathEn(x)})))));
  tb.append(el('tbody',{},...t.f.map(f=>el('tr',{},...f.map((x,i)=>el(i?'td':'th',{html:escMathEn(x)}))))));
  return el('div',{class:'tabla-scroll'},tb);
}

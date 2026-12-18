/* Laboratorio de Taller de Programación: un trazador.
   Cada programa de js/trazas.js se ejecutó de verdad en Python (herramientas/
   trazar.py) y quedó guardado paso a paso. Aquí se recorre: la línea que viene,
   las variables de cada función activa y lo que va saliendo por pantalla.

   montarLaboratorio(mount, {traza:'clave', compacto}) */
function montarLaboratorio(sec,op){
  op=op||{};
  const T=window.TRAZAS||{}, claves=Object.keys(T);
  let clave=op.traza&&T[op.traza]?op.traza:claves[0], k=0;
  const c=el('div',{class:'card'});
  c.append(el('h3',{},'Trazador de Python'));
  if(!op.compacto){
    c.append(el('p',{},'Elige un programa y avanza de a una línea. A la derecha ves las variables de cada función que está corriendo (la de más abajo es la actual) y lo que el programa imprimió hasta ese momento.'));
    const sel=el('select',{'aria-label':'Programa'});
    claves.forEach(x=>sel.append(el('option',{value:x},T[x].t)));
    sel.value=clave;
    sel.addEventListener('change',()=>{ clave=sel.value; k=0; armar(); });
    c.append(el('div',{class:'controls'},el('label',{},'Programa:'),sel));
  }
  const estado=el('p',{class:'traza-estado'});
  const cod=el('pre',{class:'code traza-cod'});
  const vars=el('div',{class:'traza-vars'});
  const out=el('pre',{class:'code traza-out'});
  const grid=el('div',{class:'traza-grid'},
    el('div',{},el('p',{class:'traza-tit'},'Código'),cod),
    el('div',{},el('p',{class:'traza-tit'},'Variables'),vars,el('p',{class:'traza-tit'},'Salida'),out));
  const bAnt=el('button',{class:'btn',type:'button',onclick:()=>ir(k-1)},'◀ Retroceder');
  const bSig=el('button',{class:'btn primary',type:'button',onclick:()=>ir(k+1)},'Avanzar ▶');
  const bIni=el('button',{class:'btn',type:'button',onclick:()=>ir(0)},'⟲ Inicio');
  const bFin=el('button',{class:'btn',type:'button',onclick:()=>ir(1e9)},'Al final');
  const rango=el('input',{type:'range',min:'0',max:'1',step:'1',value:'0','aria-label':'Paso'});
  rango.addEventListener('input',()=>ir(parseInt(rango.value,10)));
  c.append(estado,grid,el('div',{class:'controls'},bIni,bAnt,bSig,bFin),el('div',{class:'controls'},rango));
  sec.append(c);
  let lineas=[];
  function armar(){
    const tr=T[clave]; cod.textContent=''; lineas=[];
    tr.c.split('\n').forEach((t,i)=>{ const ln=el('span',{class:'traza-l'},el('span',{class:'n'},String(i+1)),t||' '); cod.append(ln,'\n'); lineas.push(ln); });
    rango.max=String(tr.pasos.length-1);
    ir(k);
  }
  function ir(n){
    const tr=T[clave], P=tr.pasos; k=Math.max(0,Math.min(P.length-1,n)); const p=P[k];
    rango.value=String(k);
    lineas.forEach((ln,i)=>{ ln.classList.toggle('act',!p.fin&&!p.ret&&i+1===p.l); ln.classList.toggle('ret',!!p.ret&&i+1===p.l); });
    const act=lineas[p.l-1]; if(act&&act.scrollIntoView&&cod.scrollHeight>cod.clientHeight) cod.scrollTop=Math.max(0,act.offsetTop-cod.clientHeight/2);
    estado.textContent=p.fin?`Terminó (${P.length-1} pasos).`:p.ret?`Paso ${k+1} de ${P.length}: la función ${p.p[p.p.length-1].f} devuelve ${p.p[p.p.length-1].r}.`:`Paso ${k+1} de ${P.length}: va a ejecutar la línea ${p.l}.`;
    vars.textContent='';
    p.p.forEach((fr,i)=>{
      const caja=el('div',{class:'traza-frame'+(i===p.p.length-1?' actual':'')});
      caja.append(el('div',{class:'traza-fn'},fr.f==='programa'?'Programa principal':fr.f+'( )'));
      if(!fr.v.length) caja.append(el('div',{class:'traza-vacio'},'sin variables todavía'));
      fr.v.forEach(([n,v])=>caja.append(el('div',{class:'traza-var'},el('span',{class:'k'},n),el('span',{class:'v'},v))));
      if(fr.r!=null) caja.append(el('div',{class:'traza-var ret'},el('span',{class:'k'},'devuelve'),el('span',{class:'v'},fr.r)));
      vars.append(caja);
    });
    out.textContent=p.s||' ';
    bAnt.disabled=k===0; bSig.disabled=k===P.length-1;
  }
  armar();
}
window.montarLaboratorio=montarLaboratorio;

registerModule({
  id:'laboratorio', title:'Laboratorio', unidad:'lab',
  lead:'Un trazador: programas reales de Python que se recorren línea a línea, mirando cómo cambian las variables y qué se imprime.',
  build(sec){ montarLaboratorio(sec,{}); }
});

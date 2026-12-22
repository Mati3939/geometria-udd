/* Laboratorio de Base de Datos: un editor de SQL que corre consultas sobre la
   base de ejemplo (biblioteca.js) con sql.js, que es SQLite compilado para el
   navegador. montarLaboratorio(mount, {modo:'sql', consulta, compacto}) */
(()=>{
let motor=null, cargando=null;
function iniciarMotor(){
  if(motor) return Promise.resolve(motor);
  if(cargando) return cargando;
  if(typeof window.initSqlJs!=='function') return Promise.reject('No se pudo cargar el motor de SQL.');
  cargando=window.initSqlJs({locateFile:f=>'assets/vendor/sqljs/'+f}).then(S=>{ motor=S; return S; });
  return cargando;
}
function baseNueva(S){ const db=new S.Database(); db.run('PRAGMA foreign_keys = ON;'); db.exec(window.BD_SQL); return db; }

const ESQUEMA=[
  ['autor',[['id_autor','pk'],['nombre'],['pais']]],
  ['libro',[['id_libro','pk'],['titulo'],['id_autor','fk'],['anio'],['genero'],['precio']]],
  ['socio',[['id_socio','pk'],['nombre'],['comuna'],['fecha_alta']]],
  ['prestamo',[['id_prestamo','pk'],['id_socio','fk'],['id_libro','fk'],['fecha_prestamo'],['fecha_devolucion']]]
];
const EJEMPLOS=[
  ['Todos los libros','SELECT * FROM libro;'],
  ['Filtrar y ordenar',"SELECT titulo, anio, precio\nFROM libro\nWHERE genero = 'Novela' AND precio > 14000\nORDER BY precio DESC;"],
  ['JOIN','SELECT l.titulo, a.nombre AS autor\nFROM libro l\nJOIN autor a ON a.id_autor = l.id_autor;'],
  ['LEFT JOIN','SELECT l.titulo, a.nombre AS autor\nFROM libro l\nLEFT JOIN autor a ON a.id_autor = l.id_autor;'],
  ['GROUP BY','SELECT genero, COUNT(*) AS libros, AVG(precio) AS precio_medio\nFROM libro\nGROUP BY genero\nORDER BY libros DESC;'],
  ['HAVING','SELECT s.nombre, COUNT(*) AS prestamos\nFROM prestamo p\nJOIN socio s ON s.id_socio = p.id_socio\nGROUP BY s.id_socio, s.nombre\nHAVING COUNT(*) >= 3;'],
  ['Subconsulta','SELECT titulo, precio\nFROM libro\nWHERE precio > (SELECT AVG(precio) FROM libro);'],
  ['Sin préstamos','SELECT nombre\nFROM socio\nWHERE id_socio NOT IN (SELECT id_socio FROM prestamo);'],
  ['Vista',"CREATE VIEW pendientes AS\nSELECT s.nombre, l.titulo, p.fecha_prestamo\nFROM prestamo p\nJOIN socio s ON s.id_socio = p.id_socio\nJOIN libro l ON l.id_libro = p.id_libro\nWHERE p.fecha_devolucion IS NULL;\n\nSELECT * FROM pendientes;"]
];

function tablaResultado(r){
  const t=el('table'); t.append(el('thead',{},el('tr',{},...r.columns.map(c=>el('th',{},c)))));
  const tb=el('tbody');
  r.values.forEach(f=>tb.append(el('tr',{},...f.map(v=>v===null?el('td',{class:'nulo'},'NULL'):el('td',{},String(v))))));
  t.append(tb); return t;
}

function labSQL(sec,op){
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Consola SQL: la biblioteca'));
  if(!op.compacto) c.append(el('p',{},'Escribe una consulta y tócala con Ejecutar. La base tiene cuatro tablas: autores, libros, socios y préstamos. Puedes crear, insertar o borrar sin miedo: Reiniciar la deja como estaba.'));
  const esq=el('div',{class:'sql-esquema'});
  ESQUEMA.forEach(([t,cols])=>esq.append(el('div',{class:'t'},el('b',{},t),...cols.map(([n,k],i)=>el('span',{class:k||''},(i?', ':'')+n)))));
  c.append(esq);
  if(!op.compacto) c.append(el('p',{class:'note'},'Subrayado: clave primaria. Naranjo: clave foránea. El motor es SQLite: usa LIMIT en vez de TOP y no tiene procedimientos almacenados.'));
  const ta=el('textarea',{class:'sql-editor',spellcheck:'false',autocapitalize:'off',autocomplete:'off','aria-label':'Consulta SQL'});
  ta.value=op.consulta||EJEMPLOS[1][1];
  c.append(ta);
  const msg=el('p',{class:'sql-msg'},'Cargando el motor de SQL…'), res=el('div',{class:'sql-res'});
  let db=null;
  const ejecutar=()=>{
    if(!db) return;
    res.textContent=''; msg.classList.remove('error');
    try{
      const rs=db.exec(ta.value);
      if(!rs.length){ const n=db.getRowsModified(); msg.textContent=n?`Listo: ${n} ${n===1?'fila modificada':'filas modificadas'}.`:'Listo. La instrucción no devuelve filas.'; return; }
      const r=rs[rs.length-1];
      msg.textContent=`${r.values.length} ${r.values.length===1?'fila':'filas'}`+(rs.length>1?' (resultado de la última consulta)':'')+'.';
      res.append(tablaResultado(r));
    }catch(e){ msg.classList.add('error'); msg.textContent='Error: '+String(e.message||e).replace(/^.*?: /,''); }
  };
  const bEj=el('button',{class:'btn primary',type:'button',onclick:ejecutar},'▶ Ejecutar');
  const bRe=el('button',{class:'btn',type:'button',onclick:()=>{ if(motor){ db=baseNueva(motor); msg.classList.remove('error'); msg.textContent='Base reiniciada.'; res.textContent=''; } }},'⟲ Reiniciar base');
  c.append(el('div',{class:'controls'},bEj,bRe));
  ta.addEventListener('keydown',e=>{ if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){ e.preventDefault(); ejecutar(); } });
  if(!op.compacto){
    const sel=el('select',{'aria-label':'Ejemplos'},el('option',{value:''},'Cargar un ejemplo…'),...EJEMPLOS.map(([t],i)=>el('option',{value:String(i)},t)));
    sel.addEventListener('change',()=>{ if(sel.value!==''){ ta.value=EJEMPLOS[+sel.value][1]; ejecutar(); sel.value=''; } });
    c.append(el('div',{class:'controls'},el('label',{},'Ejemplos:'),sel));
  }
  c.append(msg,res);
  sec.append(c);
  iniciarMotor().then(S=>{ db=baseNueva(S); ejecutar(); }).catch(e=>{ msg.classList.add('error'); msg.textContent=String(e); });
}

/* JOIN visual: dos tablas chicas y qué filas sobreviven a cada tipo de unión. */
function labJoin(sec,op){
  let tipo=op.tipo||'inner';
  const L=[[1,'Desolación',1],[7,'Cien años de soledad',4],[15,'Manual de lectura',null]];
  const A=[[1,'Gabriela Mistral'],[4,'G. García Márquez'],[8,'Roberto Bolaño']];
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Tipos de JOIN'));
  if(!op.compacto) c.append(el('p',{},'Tres libros y tres autores. Un libro no tiene autor y un autor no tiene libros en la lista. Cada tipo de JOIN decide qué pasa con los que no encuentran pareja.'));
  const zona=el('div');
  const bs=[['inner','INNER JOIN'],['left','LEFT JOIN'],['right','RIGHT JOIN'],['full','FULL JOIN']].map(([k,t])=>{ const b=el('button',{class:'btn'+(k===tipo?' on':''),type:'button',onclick:()=>{ tipo=k; bs.forEach(x=>x.classList.toggle('on',x===b)); dib(); }},t); return b; });
  c.append(el('div',{class:'controls'},...bs),zona); sec.append(c);
  function dib(){
    zona.textContent='';
    const filas=[];
    L.forEach(l=>{ const a=A.find(x=>x[0]===l[2]); if(a) filas.push([l[1],a[1]]); else if(tipo==='left'||tipo==='full') filas.push([l[1],null]); });
    if(tipo==='right'||tipo==='full') A.forEach(a=>{ if(!L.some(l=>l[2]===a[0])) filas.push([null,a[1]]); });
    zona.append(el('pre',{class:'code'},`SELECT l.titulo, a.nombre\nFROM libro l\n${tipo.toUpperCase()} JOIN autor a ON a.id_autor = l.id_autor;`));
    zona.append(el('div',{class:'sql-res'},tablaResultado({columns:['titulo','nombre'],values:filas})));
    const exp={inner:'Solo quedan los pares que calzan. El libro sin autor y el autor sin libros desaparecen.',left:'Quedan todos los libros. El que no tiene autor sale con NULL a la derecha.',right:'Quedan todos los autores. El que no tiene libros sale con NULL a la izquierda.',full:'Quedan todos, de los dos lados, con NULL donde falta pareja.'};
    zona.append(el('p',{class:'note'},exp[tipo]));
  }
  dib();
}

const MODOS={sql:labSQL,join:labJoin};
function montarLaboratorio(sec,op){
  op=op||{};
  if(MODOS[op.modo]) return MODOS[op.modo](sec,op);
  const zona=el('div');
  const bts=[['sql','Consola SQL'],['join','Tipos de JOIN']].map(([k,t],i)=>{ const bb=el('button',{class:'btn'+(i===0?' on':''),type:'button',onclick:()=>{ bts.forEach(x=>x.classList.toggle('on',x===bb)); zona.textContent=''; MODOS[k](zona,{}); }},t); return bb; });
  sec.append(el('div',{class:'controls lab-modos'},...bts),zona);
  MODOS.sql(zona,{});
}
window.montarLaboratorio=montarLaboratorio;

registerModule({
  id:'laboratorio', title:'Laboratorio', unidad:'lab',
  lead:'Una consola donde corres SQL de verdad sobre una base de biblioteca, y una figura para ver qué hace cada tipo de JOIN.',
  build(sec){ montarLaboratorio(sec,{}); }
});
})();

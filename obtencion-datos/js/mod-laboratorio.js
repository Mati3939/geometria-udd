/* Laboratorio de Obtención y Preparación de Datos.
   Las operaciones se calculan aquí igual que en NumPy y Pandas (cuantiles con
   interpolación lineal, como Series.quantile) y se muestran como tablas.

   montarLaboratorio(mount, {modo:'axis'|'nulos'|'outliers'|'cut'|'groupby'|'merge', compacto, ...}) */
(()=>{
const NS='http://www.w3.org/2000/svg';
function S(tag,at,...h){ const e=document.createElementNS(NS,tag); for(const k in at||{}) e.setAttribute(k,at[k]); h.forEach(x=>e.append(typeof x==='string'||typeof x==='number'?document.createTextNode(String(x)):x)); return e; }
/* números como los muestra Python: punto decimal, NaN */
const py=v=>{ if(v==null||Number.isNaN(v)) return 'NaN'; if(typeof v!=='number') return String(v); if(Number.isInteger(v)) return String(v); const r=Math.round(v*100)/100; return String(r); };
const pyF=v=>{ if(v==null||Number.isNaN(v)) return 'NaN'; const s=py(v); return /[.e]/.test(s)||s==='NaN'?s:s+'.0'; };
const leerNums=t=>(String(t).match(/nan|none|null|-?\d+(?:\.\d+)?/gi)||[]).map(x=>/^(nan|none|null)$/i.test(x)?NaN:parseFloat(x));
const media=a=>{ const b=a.filter(x=>!Number.isNaN(x)); return b.length?b.reduce((s,x)=>s+x,0)/b.length:NaN; };
const cuantil=(a,q)=>{ const b=a.filter(x=>!Number.isNaN(x)).sort((x,y)=>x-y); if(!b.length) return NaN; const p=(b.length-1)*q, lo=Math.floor(p), hi=Math.ceil(p); return b[lo]+(b[hi]-b[lo])*(p-lo); };
const mediana=a=>cuantil(a,.5);
const desvPob=a=>{ const m=media(a), b=a.filter(x=>!Number.isNaN(x)); return Math.sqrt(b.reduce((s,x)=>s+(x-m)**2,0)/b.length); };

function campo(c,etiqueta,valor,alAplicar,ancho){
  const inp=el('input',{type:'text',value:valor,'aria-label':etiqueta,spellcheck:'false',autocapitalize:'off',autocomplete:'off'});
  if(ancho) inp.style.width=ancho;
  const b=el('button',{class:'btn',type:'button',onclick:()=>alAplicar(inp.value)},'Aplicar');
  inp.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); alAplicar(inp.value); } });
  c.append(el('div',{class:'controls eda-campo'},el('label',{},etiqueta),inp,b));
  return inp;
}
function botones(c,ops,actual,alElegir){
  const bs=ops.map(([k,t])=>{ const b=el('button',{class:'btn'+(k===actual?' on':''),type:'button',onclick:()=>{ bs.forEach(x=>x.classList.toggle('on',x===b)); alElegir(k); }},t); return b; });
  c.append(el('div',{class:'controls'},...bs));
}
/* tabla: cabeceras, filas de celdas; una celda puede ser {v, c:'clase'} */
function tabla(cab,filas,clase){
  const t=el('table',{class:'od-tabla'+(clase?' '+clase:'')});
  if(cab){ const tr=el('tr'); cab.forEach(h=>tr.append(el('th',{},h))); t.append(el('thead',{},tr)); }
  const tb=el('tbody'); filas.forEach(f=>{ const tr=el('tr',f.clase?{class:f.clase}:{}); (f.celdas||f).forEach(x=>{ const o=(x&&typeof x==='object'&&'v' in x)?x:{v:x}; tr.append(el(o.th?'th':'td',o.c?{class:o.c}:{},o.v==null?'':String(o.v))); }); tb.append(tr); });
  t.append(tb); return el('div',{class:'od-tabla-caja'},t);
}
const codigo=(c,txt)=>{ const p=el('pre',{class:'code od-cod'},txt); c.append(p); return p; };
function filas(info,pares){ pares.forEach(([a,b])=>info.append(el('div',{class:'eda-fila'},el('span',{class:'k'},a),el('span',{class:'v'},b)))); }

/* ---------- recorrido de pasos (groupby) ---------- */
function pasos(c){
  const msg=el('p',{class:'traza-estado'}), vista=el('div',{class:'od-vista'});
  let F=[],k=0,dib=()=>{};
  const bIni=el('button',{class:'btn',type:'button',onclick:()=>ir(0)},'⟲ Inicio');
  const bAnt=el('button',{class:'btn',type:'button',onclick:()=>ir(k-1)},'◀ Retroceder');
  const bSig=el('button',{class:'btn primary',type:'button',onclick:()=>ir(k+1)},'Avanzar ▶');
  const bFin=el('button',{class:'btn',type:'button',onclick:()=>ir(1e9)},'Al final');
  c.append(msg,vista,el('div',{class:'controls'},bIni,bAnt,bSig,bFin));
  function ir(n){ if(!F.length) return; k=Math.max(0,Math.min(F.length-1,n)); msg.textContent=`Paso ${k+1} de ${F.length}: ${F[k].msg}`; vista.textContent=''; dib(F[k],vista);
    bAnt.disabled=bIni.disabled=k===0; bSig.disabled=bFin.disabled=k===F.length-1; }
  return { poner(fr,d,alFinal){ F=fr; dib=d; ir(alFinal?1e9:0); } };
}

/* ================= axis en NumPy ================= */
function labAxis(sec,op){
  let txt=op.matriz||'0 1 2; 3 4 5', ax=op.axis!=null?String(op.axis):'0', fn=op.fn||'sum';
  const c=el('div',{class:'card'}); c.append(el('h3',{},'axis en NumPy'));
  if(!op.compacto){
    c.append(el('p',{},'axis=0 recorre el eje de las filas: las colapsa y deja un resultado por columna. axis=1 colapsa las columnas y deja uno por fila. Sin axis, se usa todo el arreglo.'));
    campo(c,'Matriz:',txt,t=>{txt=t;dib();},'12rem');
    botones(c,[['0','axis=0'],['1','axis=1'],['n','sin axis']],ax,k=>{ax=k;dib();});
    botones(c,[['sum','sum'],['mean','mean'],['max','max'],['min','min']],fn,k=>{fn=k;dib();});
  }
  const zona=el('div'); c.append(zona); sec.append(c);
  const F={sum:a=>a.reduce((s,x)=>s+x,0),mean:a=>a.reduce((s,x)=>s+x,0)/a.length,max:a=>Math.max(...a),min:a=>Math.min(...a)};
  const col=['--s1','--s6','--s2','--s7','--s5','--s3','--s4','--s8'];
  function dib(){
    zona.textContent='';
    const M=String(txt).split(/[;\n]/).map(f=>leerNums(f)).filter(f=>f.length);
    if(!M.length||M.some(f=>f.length!==M[0].length)){ zona.append(el('p',{class:'note'},'Todas las filas tienen que tener la misma cantidad de números. Separa las filas con punto y coma.')); return; }
    const nf=M.length, nc=M[0].length;
    const g=el('div',{class:'od-matriz',style:`grid-template-columns:repeat(${nc+(ax==='1'?1:0)},auto)`});
    let res;
    if(ax==='0') res=[...Array(nc).keys()].map(j=>F[fn](M.map(f=>f[j])));
    else if(ax==='1') res=M.map(f=>F[fn](f));
    else res=F[fn](M.flat());
    M.forEach((f,i)=>{ f.forEach((x,j)=>{ const cc=ax==='0'?col[j%8]:ax==='1'?col[i%8]:'--s1'; g.append(el('div',{class:'cel',style:`border-color:var(${cc});background:color-mix(in srgb,var(${cc}) 16%,transparent)`},py(x))); });
      if(ax==='1') g.append(el('div',{class:'cel res',style:`background:var(${col[i%8]})`},'→ '+py(res[i]))); });
    if(ax==='0') res.forEach((x,j)=>g.append(el('div',{class:'cel res',style:`background:var(${col[j%8]})`},'↓ '+py(x))));
    zona.append(g);
    const npF=v=>Number.isInteger(v)?v+'.':py(v); const arr=v=>Array.isArray(v)?'array(['+v.map(fn==='mean'?npF:py).join(', ')+'])':(fn==='mean'?pyF(v):py(v));
    codigo(zona,`c.shape        # (${nf}, ${nc})\nc.${fn}(${ax==='n'?'':'axis='+ax})   # ${arr(res)}`);
  }
  dib();
}

/* ================= nulos ================= */
function labNulos(sec,op){
  let txt=op.datos||'45000 48000 NaN 50000 47000 300000 NaN 46000', est=op.estrategia||'media';
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Imputar nulos'));
  const NOM={media:'media',mediana:'mediana',ffill:'ffill',bfill:'bfill',interp:'interpolar',drop:'dropna'};
  if(!op.compacto){
    c.append(el('p',{},'La misma columna con nulos y seis maneras de tratarlos. Mira cómo cambia el valor puesto y cómo se mueve la media de la columna. Escribe NaN donde falte un dato.'));
    campo(c,'Columna:',txt,t=>{txt=t;dib();},'16rem');
    botones(c,Object.entries(NOM),est,k=>{est=k;dib();});
  }
  const zona=el('div'); c.append(zona); sec.append(c);
  function imputar(a){
    const r=a.slice();
    if(est==='media'){ const m=media(a); return r.map(x=>Number.isNaN(x)?m:x); }
    if(est==='mediana'){ const m=mediana(a); return r.map(x=>Number.isNaN(x)?m:x); }
    if(est==='ffill'){ for(let i=1;i<r.length;i++) if(Number.isNaN(r[i])) r[i]=r[i-1]; return r; }
    if(est==='bfill'){ for(let i=r.length-2;i>=0;i--) if(Number.isNaN(r[i])) r[i]=r[i+1]; return r; }
    if(est==='interp'){ for(let i=0;i<r.length;i++) if(Number.isNaN(r[i])){ let a0=i-1; while(a0>=0&&Number.isNaN(a[a0])) a0--; let b0=i+1; while(b0<r.length&&Number.isNaN(a[b0])) b0++;
        if(a0>=0&&b0<r.length) r[i]=a[a0]+(a[b0]-a[a0])*(i-a0)/(b0-a0); else if(a0>=0) r[i]=a[a0]; } return r; }
    return r;
  }
  function dib(){
    zona.textContent=''; const a=leerNums(txt).slice(0,30); if(!a.length){ zona.append(el('p',{class:'note'},'Escribe algunos números.')); return; }
    const r=imputar(a), mx=Math.max(...a.concat(r).filter(x=>!Number.isNaN(x)),1);
    const fil=a.map((x,i)=>{ const nul=Number.isNaN(x), drop=est==='drop'&&nul, y=r[i];
      const barra=el('span',{class:'od-barra'+(nul?' imp':'')}); barra.style.width=(Number.isNaN(y)?0:Math.max(2,y/mx*100))+'%';
      return {clase:drop?'tachada':'',celdas:[{v:i,th:true},{v:py(x),c:nul?'nan':''},{v:drop?'(se elimina la fila)':py(y),c:nul&&!drop?(Number.isNaN(y)?'nan':'imp'):''}]};
    });
    zona.append(tabla(['índice','original',est==='drop'?'dropna()':'después'],fil));
    const desp=est==='drop'?a.filter(x=>!Number.isNaN(x)):r;
    const L=el('div',{class:'eda-info'}); zona.append(L);
    const nn=a.filter(x=>Number.isNaN(x)).length;
    filas(L,[['nulos',`${nn} de ${a.length} (${py(Math.round(nn/a.length*1000)/10)} %)`],['media antes → después',`${py(media(a))} → ${py(media(desp))}`],['mediana antes → después',`${py(mediana(a))} → ${py(mediana(desp))}`],['nulos que quedan',String(desp.filter(x=>Number.isNaN(x)).length)]]);
    const cod={media:"s.fillna(s.mean())",mediana:"s.fillna(s.median())",ffill:"s.ffill()",bfill:"s.bfill()",interp:"s.interpolate()",drop:"s.dropna()"}[est];
    codigo(zona,cod);
  }
  dib();
}

/* ================= outliers ================= */
function labOutliers(sec,op){
  let txt=op.datos||'41 45 47 48 49 50 50 51 52 53 54 55 56 58 60 62 65 70 95 130', met=op.metodo||'iqr';
  const DEF={iqr:1.5,z:3,mad:3.5}; let k=op.k!=null?op.k:DEF[met];
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Detectar outliers'));
  let ctl=null;
  if(!op.compacto){
    c.append(el('p',{},'Los puntos naranjos quedan fuera de los límites con el método y el factor elegidos. IQR usa cuartiles; Z-score usa media y desviación (poblacional, como scipy.stats.zscore); MAD usa la mediana y el Z modificado.'));
    campo(c,'Datos:',txt,t=>{txt=t;dib();},'18rem');
    botones(c,[['iqr','IQR'],['z','Z-score'],['mad','MAD']],met,m=>{ met=m; k=DEF[m]; ponerCtl(); dib(); });
  }
  const zonaCtl=el('div'); c.append(zonaCtl);
  const caja=el('div',{class:'od-vista'}); c.append(caja);
  const L=lectura(c); sec.append(c);
  function ponerCtl(){ zonaCtl.textContent=''; const R={iqr:[.5,3,.1],z:[1,4,.1],mad:[2,5,.1]}[met];
    ctl=controlValor(zonaCtl,{label:met==='iqr'?'factor':'umbral',min:R[0],max:R[1],paso:R[2],valor:k,unidad:'',onChange:v=>{k=v;dib();}}); }
  function dib(){
    caja.textContent=''; const a=leerNums(txt).filter(x=>!Number.isNaN(x)).slice(0,60); if(a.length<3){ L.set([['datos','escribe al menos 3 números']]); return; }
    let lo,hi,pares;
    const q1=cuantil(a,.25), q2=mediana(a), q3=cuantil(a,.75), iqr=q3-q1;
    if(met==='iqr'){ lo=q1-k*iqr; hi=q3+k*iqr; pares=[['Q1 · mediana · Q3',`${py(q1)} · ${py(q2)} · ${py(q3)}`],['IQR = Q3 − Q1',py(iqr)]]; }
    else if(met==='z'){ const m=media(a), s=desvPob(a); lo=m-k*s; hi=m+k*s; pares=[['media',py(m)],['desviación (poblacional)',py(s)]]; }
    else { const mad=mediana(a.map(x=>Math.abs(x-q2))); const d=mad?k*mad/0.6745:0; lo=q2-d; hi=q2+d; pares=[['mediana',py(q2)],['MAD',py(mad)]]; }
    const fuera=a.filter(x=>x<lo||x>hi);
    pares.push(['límites',`[${py(lo)}, ${py(hi)}]`],['outliers',fuera.length?`${fuera.length}: ${fuera.map(py).join(', ')}`:'ninguno']);
    L.set(pares);
    const W=640,H=150, mn=Math.min(...a,lo), mxx=Math.max(...a,hi), pad=(mxx-mn)*.04||1, X=v=>20+(v-mn+pad)/(mxx-mn+2*pad)*(W-40);
    const svg=S('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,class:'eda-svg'});
    svg.append(S('rect',{x:X(lo),y:14,width:Math.max(0,X(hi)-X(lo)),height:86,style:'fill:var(--s2);opacity:.08'}));
    [lo,hi].forEach(v=>svg.append(S('line',{x1:X(v),x2:X(v),y1:10,y2:104,style:'stroke:var(--s2);stroke-width:1.5;stroke-dasharray:5 4'})));
    if(met==='iqr'){ const dentro=a.filter(x=>x>=lo&&x<=hi), wl=Math.min(...dentro), wh=Math.max(...dentro);
      svg.append(S('line',{x1:X(wl),x2:X(q1),y1:80,y2:80,style:'stroke:var(--ink2);stroke-width:1.5'})); svg.append(S('line',{x1:X(q3),x2:X(wh),y1:80,y2:80,style:'stroke:var(--ink2);stroke-width:1.5'}));
      [wl,wh].forEach(v=>svg.append(S('line',{x1:X(v),x2:X(v),y1:72,y2:88,style:'stroke:var(--ink2);stroke-width:1.5'})));
      svg.append(S('rect',{x:X(q1),y:66,width:Math.max(1,X(q3)-X(q1)),height:28,rx:3,style:'fill:var(--surface);stroke:var(--s1);stroke-width:2'}));
      svg.append(S('line',{x1:X(q2),x2:X(q2),y1:66,y2:94,style:'stroke:var(--s1);stroke-width:2.5'})); }
    else { const cen=met==='z'?media(a):q2; svg.append(S('line',{x1:X(cen),x2:X(cen),y1:60,y2:100,style:'stroke:var(--s1);stroke-width:2.5'})); svg.append(S('text',{x:X(cen),y:114,'text-anchor':'middle',style:'fill:var(--s1);font-size:11px'},met==='z'?'media':'mediana')); }
    const cuenta={}; a.slice().sort((x,y)=>x-y).forEach(v=>{ const key=Math.round(X(v)/6); cuenta[key]=(cuenta[key]||0)+1; const yy=42-(cuenta[key]-1)*9;
      const out=v<lo||v>hi; svg.append(S('circle',{cx:X(v),cy:yy,r:4.5,style:`fill:${out?'var(--s6)':'var(--s1)'};opacity:${out?1:.8}`})); });
    svg.append(S('line',{x1:20,x2:W-20,y1:120,y2:120,style:'stroke:var(--axis)'}));
    const paso=Math.pow(10,Math.floor(Math.log10((mxx-mn)/4||1))); const pp=[1,2,5,10].map(m=>m*paso).find(s=>(mxx-mn)/s<=6)||paso*10;
    for(let t=Math.ceil((mn-pad)/pp)*pp;t<=mxx+pad;t+=pp){ svg.append(S('line',{x1:X(t),x2:X(t),y1:117,y2:123,style:'stroke:var(--axis)'})); svg.append(S('text',{x:X(t),y:138,'text-anchor':'middle',style:'fill:var(--muted);font-size:11px'},py(t))); }
    caja.append(svg);
  }
  ponerCtl(); dib();
}

/* ================= pd.cut ================= */
function labCut(sec,op){
  let txt=op.datos||'0 12 17 18 25 30 31 44 45 59 60 72', bt=op.bins||'0 18 30 45 60 100', der=op.right!==false, incl=op.include_lowest!==false;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Discretizar con pd.cut'));
  if(!op.compacto){
    c.append(el('p',{},'Cada valor cae en un tramo. Por defecto los tramos son (a, b]: abiertos a la izquierda y cerrados a la derecha, así que el borde de la derecha pertenece al tramo. include_lowest incluye el primer borde.'));
    campo(c,'Valores:',txt,t=>{txt=t;dib();},'16rem'); campo(c,'bins:',bt,t=>{bt=t;dib();},'12rem');
    botones(c,[['d','right=True'],['i','right=False']],der?'d':'i',k=>{der=k==='d';dib();});
  }
  const zona=el('div'); c.append(zona); sec.append(c);
  function dib(){
    zona.textContent=''; const v=leerNums(txt).filter(x=>!Number.isNaN(x)).slice(0,30), b=leerNums(bt).filter(x=>!Number.isNaN(x)).sort((x,y)=>x-y);
    if(b.length<2){ zona.append(el('p',{class:'note'},'Necesitas al menos dos bordes.')); return; }
    const tramos=b.slice(0,-1).map((x,i)=>[x,b[i+1]]);
    const nombre=([x,y],i)=>der?((i===0&&incl?'[':'(')+py(x)+', '+py(y)+']'):('['+py(x)+', '+py(y)+')');
    const donde=x=>tramos.findIndex(([p,q],i)=>der?((x>p||(i===0&&incl&&x===p))&&x<=q):(x>=p&&x<q));
    const cols=['--s1','--s6','--s2','--s7','--s5','--s3','--s4','--s8'];
    const fil=v.map(x=>{ const i=donde(x); return [py(x),i<0?{v:'NaN',c:'nan'}:{v:nombre(tramos[i],i),c:'t'+(i%8)}]; });
    zona.append(tabla(['valor','tramo'],fil,'od-cut'));
    const cnt=tramos.map((t,i)=>[nombre(t,i),String(v.filter(x=>donde(x)===i).length)]);
    const L=el('div',{class:'eda-info'}); zona.append(L); filas(L,cnt.map(([a,n])=>['en '+a,n]));
    codigo(zona,`pd.cut(s, bins=[${b.map(py).join(', ')}]${der?'':', right=False'}${der&&incl?', include_lowest=True':''})`);
  }
  dib();
}

/* ================= groupby ================= */
const VENTAS=[['Electro',100],['Ropa',50],['Electro',300],['Hogar',80],['Ropa',70],['Electro',200],['Hogar',40],['Ropa',90]];
function labGroupby(sec,op){
  let fn=op.fn||'sum', modo=op.transform?'transform':'agg';
  const c=el('div',{class:'card'}); c.append(el('h3',{},'groupby: separar, aplicar, combinar'));
  if(!op.compacto){
    c.append(el('p',{},'Cada fila va al grupo de su categoría. Después se aplica la función a cada grupo y se combinan los resultados. agg deja una fila por grupo; transform devuelve un valor por cada fila original.'));
    botones(c,[['sum','sum'],['mean','mean'],['count','count'],['max','max'],['min','min']],fn,k=>{fn=k;armar();});
    botones(c,[['agg','agg'],['transform','transform']],modo,k=>{modo=k;armar();});
  }
  const T=pasos(c); sec.append(c);
  const F={sum:a=>a.reduce((s,x)=>s+x,0),mean:a=>a.reduce((s,x)=>s+x,0)/a.length,count:a=>a.length,max:a=>Math.max(...a),min:a=>Math.min(...a)};
  const COL={Electro:'--s1',Ropa:'--s6',Hogar:'--s2'};
  function armar(){
    const grupos={}; const fr=[{n:0,msg:'Tabla original: una fila por venta.'}];
    VENTAS.forEach(([cat,m],i)=>{ fr.push({n:i+1,msg:`Fila ${i}: categoría ${cat}, va al grupo ${cat}.`}); });
    fr.push({n:VENTAS.length,ap:true,msg:`Se aplica ${fn} al monto de cada grupo.`});
    fr.push({n:VENTAS.length,ap:true,fin:true,msg:modo==='agg'?'Se combinan: una fila por grupo, ordenadas por categoría.':'transform pega el resultado de su grupo en cada fila original.'});
    T.poner(fr,(f,v)=>{
      const izq=tabla(['','categoria','monto'],VENTAS.map(([cat,m],i)=>({clase:i<f.n?'usada':'',celdas:[{v:i,th:true},{v:cat,c:'cat '+cat},m]})));
      const der=el('div',{class:'od-baldes'});
      const cats=Object.keys(COL).sort();
      cats.forEach(cat=>{ const filasG=VENTAS.map((x,i)=>[x,i]).filter(([x,i])=>x[0]===cat&&i<f.n);
        const b=el('div',{class:'od-balde',style:`border-color:var(${COL[cat]})`},el('div',{class:'tit',style:`color:var(${COL[cat]})`},cat));
        filasG.forEach(([x,i])=>b.append(el('div',{class:'it'},`${i}: ${x[1]}`)));
        if(f.ap){ const val=F[fn](filasG.map(([x])=>x[1])); b.append(el('div',{class:'res',style:`background:var(${COL[cat]})`},`${fn} = ${fn==='mean'?pyF(val):py(val)}`)); }
        der.append(b); });
      v.append(el('div',{class:'od-gb'},izq,der));
      if(f.fin){
        if(modo==='agg') v.append(tabla(['categoria','monto'],cats.map(cat=>[{v:cat,th:true},(fn==='mean'?pyF:py)(F[fn](VENTAS.filter(x=>x[0]===cat).map(x=>x[1])))])));
        else v.append(tabla(['','categoria','monto','monto_'+fn],VENTAS.map(([cat,m],i)=>[{v:i,th:true},cat,m,{v:(fn==='mean'?pyF:py)(F[fn](VENTAS.filter(x=>x[0]===cat).map(x=>x[1]))),c:'imp'}])));
        const cod=modo==='agg'?`df.groupby('categoria')['monto'].${fn==='sum'||fn==='mean'||fn==='count'||fn==='max'||fn==='min'?fn+'()':"agg('"+fn+"')"}`:`df['monto_${fn}'] = df.groupby('categoria')['monto'].transform('${fn}')`;
        codigo(v,cod);
      }
    });
  }
  armar();
}

/* ================= merge ================= */
const EMP=[[1,'Ana',10],[2,'Bruno',20],[3,'Carla',10],[4,'Diego',30],[5,'Elena',40]];
const DEP=[[10,'Ventas'],[20,'Marketing'],[30,'IT'],[50,'Finanzas']];
function labMerge(sec,op){
  let how=op.how||'inner';
  const c=el('div',{class:'card'}); c.append(el('h3',{},'merge: inner, left, right y outer'));
  if(!op.compacto){
    c.append(el('p',{},'Las dos tablas se unen por departamento_id. Elena tiene un departamento que no existe y Finanzas no tiene empleados: mira qué pasa con ellos según how.'));
    botones(c,[['inner','inner'],['left','left'],['right','right'],['outer','outer']],how,k=>{how=k;dib();});
  }
  const zona=el('div'); c.append(zona); sec.append(c);
  function dib(){
    zona.textContent='';
    const usadaE=new Set(), usadaD=new Set(), res=[];
    EMP.forEach(e=>{ const d=DEP.find(x=>x[0]===e[2]); if(d){ res.push([e[0],e[1],e[2],d[1],'ok']); usadaE.add(e[0]); usadaD.add(d[0]); } else if(how==='left'||how==='outer') res.push([e[0],e[1],e[2],NaN,'l']); });
    if(how==='right'||how==='outer') DEP.forEach(d=>{ if(!EMP.some(e=>e[2]===d[0])) res.push([NaN,NaN,d[0],d[1],'r']); });
    if(how==='right') res.sort((a,b)=>DEP.findIndex(d=>d[0]===a[2])-DEP.findIndex(d=>d[0]===b[2]));
    if(how==='outer') res.sort((a,b)=>a[2]-b[2]);
    const marca=(id,tab)=>{ const en=tab==='e'?EMP.find(e=>e[0]===id)[2]:id; const hay=tab==='e'?DEP.some(d=>d[0]===en):EMP.some(e=>e[2]===en); return hay?'':'sin'; };
    zona.append(el('div',{class:'od-dos'},
      el('div',{},el('p',{class:'traza-tit'},'empleados'),tabla(['empleado_id','nombre','departamento_id'],EMP.map(e=>({clase:marca(e[0],'e'),celdas:e})))),
      el('div',{},el('p',{class:'traza-tit'},'departamentos'),tabla(['departamento_id','nombre_depto'],DEP.map(d=>({clase:marca(d[0],'d'),celdas:d}))))));
    zona.append(el('p',{class:'traza-tit'},`resultado con how='${how}': ${res.length} filas`));
    zona.append(tabla(['empleado_id','nombre','departamento_id','nombre_depto'],res.map(r=>r.slice(0,4).map(x=>typeof x==='number'&&Number.isNaN(x)?{v:'NaN',c:'nan'}:x))));
    codigo(zona,`pd.merge(empleados, departamentos, on='departamento_id', how='${how}')`);
  }
  dib();
}

const MODOS={axis:labAxis,nulos:labNulos,outliers:labOutliers,cut:labCut,groupby:labGroupby,merge:labMerge};
function montarLaboratorio(sec,op){
  op=op||{};
  if(MODOS[op.modo]) return MODOS[op.modo](sec,op);
  const zona=el('div');
  const nombres=[['axis','axis'],['nulos','Nulos'],['outliers','Outliers'],['cut','pd.cut'],['groupby','groupby'],['merge','merge']];
  const bts=nombres.map(([k,t])=>{ const bb=el('button',{class:'btn'+(k==='nulos'?' on':''),type:'button',onclick:()=>{ bts.forEach(x=>x.classList.toggle('on',x===bb)); zona.textContent=''; MODOS[k](zona,{}); if(window.relayout) requestAnimationFrame(relayout); }},t); return bb; });
  sec.append(el('div',{class:'controls lab-modos'},...bts),zona);
  MODOS.nulos(zona,{});
}
window.montarLaboratorio=montarLaboratorio;
window.OD={cuantil,media,mediana,desvPob};

registerModule({
  id:'laboratorio', title:'Laboratorio', unidad:'lab',
  lead:'Seis herramientas para ver qué hace cada operación sobre una tabla chica: axis, nulos, outliers, pd.cut, groupby y merge.',
  build(sec){ montarLaboratorio(sec,{}); }
});
})();

/* Laboratorio de funciones.
   Se agregan funciones de las familias del curso, se arrastran con el dedo y la
   app muestra sus elementos (dominio, recorrido, ceros, vértice, asíntotas,
   período…). Con dos funciones visibles indica dónde se cortan y en qué
   intervalos una queda sobre la otra, que es leer una inecuación f(x) > g(x).

   montarLaboratorio(mount, {objetos, compacto})
   - objetos: funciones ya cargadas, p. ej. [{tipo:'cuadratica',a:1,h:2,k:-1}].
   - compacto: versión para dentro de un ejercicio, sin la tarjeta de agregar. */
function montarLaboratorio(sec, op){
  op=op||{};
  const TIPOS={
    lineal:{t:'Lineal'}, cuadratica:{t:'Cuadrática'}, abs:{t:'Valor absoluto'}, raiz:{t:'Raíz'},
    reciproca:{t:'Recíproca'}, exp:{t:'Exponencial'}, log:{t:'Logaritmo'}, seno:{t:'Seno'}, coseno:{t:'Coseno'}
  };
  const DEF={
    lineal:{m:1,n:0}, cuadratica:{a:1,h:0,k:0}, abs:{a:1,h:0,k:0}, raiz:{a:1,h:0,k:0},
    reciproca:{a:1,h:0,k:0}, exp:{a:1,b:2,h:0,k:0}, log:{a:1,b:2,h:0,k:0},
    seno:{a:1,B:1,h:0,k:0}, coseno:{a:1,B:1,h:0,k:0}
  };
  const CONTROLES={
    lineal:[['m',-5,5,.1],['n',-6,6,.5]],
    cuadratica:[['a',-3,3,.1],['h',-8,8,.5],['k',-6,6,.5]],
    abs:[['a',-3,3,.1],['h',-8,8,.5],['k',-6,6,.5]],
    raiz:[['a',-3,3,.1],['h',-8,8,.5],['k',-6,6,.5]],
    reciproca:[['a',-8,8,.1],['h',-8,8,.5],['k',-6,6,.5]],
    exp:[['a',-3,3,.1],['b',.2,5,.1],['h',-8,8,.5],['k',-6,6,.5]],
    log:[['a',-3,3,.1],['b',.2,10,.1],['h',-8,8,.5],['k',-6,6,.5]],
    seno:[['a',-4,4,.1],['B',.2,4,.1],['h',-6,6,.1],['k',-5,5,.5]],
    coseno:[['a',-4,4,.1],['B',.2,4,.1],['h',-6,6,.1],['k',-5,5,.5]]
  };
  const COLORES=['--s1','--s7','--s6','--s2','--s3','--s5','--s4'];
  const NOMBRES=['f','g','h','p','q','r','s','u','v','w'];
  let objs=[], sel=null, ci=0, rels=[];

  /* ---------- formato ---------- */
  const redondo=v=>{ if(Math.abs(v)<5e-9)v=0; const r=Math.round(v*100)/100; return Object.is(r,-0)?0:r; };
  const fmt=v=>!isFinite(v)?(v>0?'∞':'−∞'):String(redondo(v)).replace('-','−').replace('.',',');
  const fT=v=>String(redondo(v)).replace('.','{,}');
  const pt=p=>'('+fmt(p[0])+'; '+fmt(p[1])+')';
  const coef=a=>{ const r=redondo(a); return r===1?'':r===-1?'-':fT(r); };
  const masK=k=>{ const r=redondo(k); return r===0?'':(r>0?'+':'')+fT(r); };
  const xMenos=h=>{ const r=redondo(h); return r===0?'x':'x'+(r>0?'-':'+')+fT(Math.abs(r)); };

  function nuevo(tipo,params){
    const o=Object.assign({id:'o'+(++ci), tipo, nombre:NOMBRES[objs.length%NOMBRES.length],
      color:COLORES[(ci-1)%COLORES.length], vis:true}, DEF[tipo], params||{});
    objs.push(o); sel=o.id; return o;
  }

  /* ---------- la función y sus elementos ---------- */
  function f(o){
    const {a,h,k}=o;
    switch(o.tipo){
      case 'lineal': return x=>o.m*x+o.n;
      case 'cuadratica': return x=>a*(x-h)**2+k;
      case 'abs': return x=>a*Math.abs(x-h)+k;
      case 'raiz': return x=>x>=h?a*Math.sqrt(x-h)+k:NaN;
      case 'reciproca': return x=>Math.abs(x-h)<1e-12?NaN:a/(x-h)+k;
      case 'exp': return x=>a*Math.pow(o.b,x-h)+k;
      case 'log': return x=>x>h?a*Math.log(x-h)/Math.log(o.b)+k:NaN;
      case 'seno': return x=>a*Math.sin(o.B*(x-h))+k;
      case 'coseno': return x=>a*Math.cos(o.B*(x-h))+k;
    }
  }
  function expresion(o){
    const {a,h,k}=o, c=coef(a), X=xMenos(h);
    switch(o.tipo){
      case 'lineal': { const m=redondo(o.m); return m===0?fT(o.n):coef(m)+'x'+masK(o.n); }
      case 'cuadratica': return c+(redondo(h)===0?'x^2':'('+X+')^2')+masK(k);
      case 'abs': return c+'|'+X+'|'+masK(k);
      case 'raiz': return c+'\\sqrt{'+X+'}'+masK(k);
      case 'reciproca': return '\\dfrac{'+fT(a)+'}{'+X+'}'+masK(k);
      case 'exp': return c+'\\left('+fT(o.b)+'\\right)^{'+X+'}'+masK(k);
      case 'log': return c+'\\log_{'+fT(o.b)+'}('+X+')'+masK(k);
      case 'seno': case 'coseno': {
        const fn=o.tipo==='seno'?'\\operatorname{sen}':'\\cos', B=redondo(o.B);
        const arg=redondo(h)===0?(B===1?'x':fT(B)+'x'):(B===1?'':fT(B))+'('+X+')';
        return c+fn+'\\left('+arg+'\\right)'+masK(k);
      }
    }
  }
  const iv=(a,b,ca,cb)=>(ca?'[':'(')+fmt(a)+'; '+fmt(b)+(cb?']':')');
  function dominio(o){
    switch(o.tipo){
      case 'raiz': return iv(o.h,Infinity,true,false);
      case 'log': return iv(o.h,Infinity,false,false);
      case 'reciproca': return 'ℝ − {'+fmt(o.h)+'}';
      default: return 'ℝ';
    }
  }
  function recorrido(o){
    const {a,k}=o;
    if(o.tipo!=='lineal'&&Math.abs(a)<1e-9) return '{'+fmt(k)+'}';
    switch(o.tipo){
      case 'lineal': return Math.abs(o.m)<1e-9?'{'+fmt(o.n)+'}':'ℝ';
      case 'cuadratica': case 'abs': case 'raiz': return a>0?iv(k,Infinity,true,false):iv(-Infinity,k,false,true);
      case 'reciproca': return 'ℝ − {'+fmt(k)+'}';
      case 'exp': return a>0?iv(k,Infinity,false,false):iv(-Infinity,k,false,false);
      case 'log': return 'ℝ';
      case 'seno': case 'coseno': { const A=Math.abs(a); return iv(k-A,k+A,true,true); }
    }
  }
  /* ceros: muestreo, bisección y raíces dobles */
  function raices(g,x0,x1){
    const n=3000, out=[]; let xa=x0, ya=g(xa);
    for(let i=1;i<=n;i++){
      const xb=x0+(x1-x0)*i/n, yb=g(xb);
      if(isFinite(ya)&&isFinite(yb)){
        if(Math.abs(ya)<1e-12) out.push(xa);
        else if(ya*yb<0){
          let l=xa,r=xb,gl=ya;
          for(let j=0;j<60;j++){ const m=(l+r)/2, gm=g(m); if(!isFinite(gm))break; if(gl*gm<=0) r=m; else {l=m;gl=gm;} }
          const m=(l+r)/2;
          if(Math.abs(g(m))<1e-6) out.push(m); /* un salto de asíntota cambia de signo sin pasar por cero */
        }
      }
      xa=xb; ya=yb;
    }
    /* raíz doble (toca sin cruzar): mínimos de |g| que valen casi cero */
    for(let i=1;i<n;i++){
      const xs=[i-1,i,i+1].map(j=>x0+(x1-x0)*j/n), ys=xs.map(x=>Math.abs(g(x)));
      if(ys.every(isFinite)&&ys[1]<=ys[0]&&ys[1]<=ys[2]){
        let l=xs[0], r=xs[2];
        for(let j=0;j<80;j++){ const m1=l+(r-l)/3, m2=r-(r-l)/3; if(Math.abs(g(m1))<Math.abs(g(m2))) r=m2; else l=m1; }
        const m=(l+r)/2; if(Math.abs(g(m))<1e-7) out.push(m);
      }
    }
    const lim=[]; out.sort((a,b)=>a-b).forEach(x=>{ if(!lim.some(y=>Math.abs(y-x)<1e-3)) lim.push(Math.abs(x)<1e-9?0:x); });
    return lim;
  }
  function ceros(o){
    const g=f(o);
    if(o.tipo==='seno'||o.tipo==='coseno'){
      const A=Math.abs(o.a); if(A<1e-9) return Math.abs(o.k)<1e-9?'todos':'ninguno';
      if(Math.abs(o.k)>A+1e-9) return 'ninguno';
      return 'se repiten cada '+fmt(2*Math.PI/o.B);
    }
    if(o.tipo==='lineal'&&Math.abs(o.m)<1e-9) return Math.abs(o.n)<1e-9?'todos':'ninguno';
    const r=raices(g,-60,60);
    return r.length?r.slice(0,4).map(fmt).join('; '):'ninguno';
  }
  function elementos(o){
    const g=f(o), y0=g(0), filas=[];
    filas.push(['dominio',dominio(o)],['recorrido',recorrido(o)],['ceros',ceros(o)],['corte eje y',isFinite(y0)?fmt(y0):'no corta']);
    switch(o.tipo){
      case 'lineal': filas.push(['pendiente',fmt(o.m)]); break;
      case 'cuadratica': filas.push(['vértice',pt([o.h,o.k])],['abre hacia',o.a>0?'arriba':o.a<0?'abajo':'—']); break;
      case 'abs': filas.push(['vértice',pt([o.h,o.k])]); break;
      case 'raiz': filas.push(['parte en',pt([o.h,o.k])]); break;
      case 'reciproca': filas.push(['asíntota vertical','x = '+fmt(o.h)],['asíntota horizontal','y = '+fmt(o.k)]); break;
      case 'exp': filas.push(['asíntota horizontal','y = '+fmt(o.k)],['crece o decrece',(o.a>0)===(o.b>1)?'crece':'decrece']); break;
      case 'log': filas.push(['asíntota vertical','x = '+fmt(o.h)],['crece o decrece',(o.a>0)===(o.b>1)?'crece':'decrece']); break;
      case 'seno': case 'coseno': filas.push(['amplitud',fmt(Math.abs(o.a))],['período',fmt(2*Math.PI/o.B)]); break;
    }
    return filas;
  }

  /* ---------- dos funciones: dónde se cortan y dónde una queda sobre la otra ---------- */
  function relacion(A,B){
    const fa=f(A), fb=f(B), d=x=>fa(x)-fb(x);
    const W=P.ventana(), x0=W.xMin, x1=W.xMax;
    const pts=raices(d,x0,x1).map(x=>[x,fa(x)]).filter(p=>isFinite(p[1]));
    const n=1200, tramos=[]; let ini=null, prev=null;
    for(let i=0;i<=n;i++){
      const x=x0+(x1-x0)*i/n, v=d(x), arriba=isFinite(v)&&v>1e-9;
      if(arriba&&ini===null) ini=x;
      if(!arriba&&ini!==null){ tramos.push([ini,prev]); ini=null; }
      prev=x;
    }
    if(ini!==null) tramos.push([ini,x1]);
    const paso=(x1-x0)/n*1.5;
    /* los bordes de un tramo caen en un corte o en una asíntota: se ajustan a ese valor exacto */
    const bordes=pts.map(p=>p[0]).concat([A,B].filter(o=>['reciproca','log','raiz'].includes(o.tipo)).map(o=>o.h));
    const limpio=v=>{ const r=bordes.find(x=>Math.abs(x-v)<paso); return r!=null?r:v; };
    const txt=tramos.map(([a,b])=>{
      const ia=a-x0<paso, ib=x1-b<paso;
      return '('+(ia?'−∞':fmt(limpio(a)))+'; '+(ib?'∞':fmt(limpio(b)))+')';
    });
    return {A,B,pts,tramos,txt:txt.length?txt.join(' ∪ '):'ningún x de la vista'};
  }

  /* ---------- tarjeta para agregar ---------- */
  const c0=el('div',{class:'card'});
  if(op.compacto) c0.style.display='none';
  c0.append(el('h3',{},'Agregar funciones'));
  const barra=el('div',{class:'controls'});
  Object.keys(TIPOS).forEach(t=>barra.append(el('button',{class:'btn',type:'button',
    onclick:()=>{ nuevo(t); todo(true); }},'+ '+TIPOS[t].t)));
  c0.append(barra);
  c0.append(el('p',{class:'note'},'Cada familia viene con sus parámetros: $a$ estira o refleja, $h$ corre a los lados y $k$ sube o baja. El punto con halo de cada curva se arrastra.'));
  sec.append(c0);

  /* ---------- plano ---------- */
  const grid=el('div',{class:'lab-grid'});
  const cP=el('div',{class:'card'});
  cP.append(el('h3',{},'Plano'));
  const caja=el('div'); cP.append(caja);
  const ven={xMin:-9.5,xMax:9.5,yMin:-6.5,yMax:6.5};
  (op.objetos||[]).forEach(o=>{
    const h=o.h||0, k=o.k||0;
    ven.xMin=Math.min(ven.xMin,h-4); ven.xMax=Math.max(ven.xMax,h+4);
    ven.yMin=Math.min(ven.yMin,k-3); ven.yMax=Math.max(ven.yMax,k+3);
  });
  const P=Plano(caja,Object.assign(ven,{alto:op.compacto?340:440,iso:true}));
  const notaPlano=el('p',{class:'note'},'Los puntos rojos son donde se cortan las curvas. La función elegida se dibuja más gruesa, con sus ceros y su corte con el eje y.');
  cP.append(notaPlano);
  const relBox=el('div',{class:'lab-rel'}); cP.append(relBox);

  const cO=el('div',{class:'card'});
  cO.append(el('h3',{},'Funciones'));
  const lista=el('div',{class:'lab-lista'}), det=el('div',{class:'lab-det'});
  cO.append(lista,det);
  grid.append(cP,cO);
  if(op.compacto) grid.classList.add('lab-compacto');
  sec.append(grid);

  function trazo(Q,g,color,grosor,guiones){
    const W=Q.ventana(), c=Q.ctx, n=900;
    c.save(); c.strokeStyle=colorVar(color); c.lineWidth=grosor; if(guiones)c.setLineDash([6,5]);
    c.beginPath(); let ab=false, yAnt=null;
    for(let i=0;i<=n;i++){
      const x=W.xMin+(W.xMax-W.xMin)*i/n, y=g(x);
      if(!isFinite(y)||Math.abs(y)>1e4){ ab=false; continue; }
      /* no unir los dos lados de una asíntota */
      if(ab&&yAnt!==null&&Math.abs(y-yAnt)>(W.yMax-W.yMin)) ab=false;
      const px=Q.X(x), py=Q.Y(y);
      if(ab)c.lineTo(px,py); else c.moveTo(px,py); ab=true; yAnt=y;
    }
    c.stroke(); c.restore();
  }
  function vertical(Q,x0){
    const W=Q.ventana(), c=Q.ctx;
    c.save(); c.strokeStyle=colorVar('--muted'); c.lineWidth=1; c.setLineDash([6,5]);
    c.beginPath(); c.moveTo(Q.X(x0),Q.Y(W.yMin)); c.lineTo(Q.X(x0),Q.Y(W.yMax)); c.stroke(); c.restore();
  }
  function reticula(Q){
    const w=Q.ventana(), c=Q.ctx;
    c.save(); c.lineWidth=1;
    for(let i=Math.ceil(w.xMin);i<=w.xMax;i++){ c.strokeStyle=colorVar(i===0?'--axis':'--grid'); c.beginPath(); c.moveTo(Q.X(i),Q.Y(w.yMin)); c.lineTo(Q.X(i),Q.Y(w.yMax)); c.stroke(); }
    for(let j=Math.ceil(w.yMin);j<=w.yMax;j++){ c.strokeStyle=colorVar(j===0?'--axis':'--grid'); c.beginPath(); c.moveTo(Q.X(w.xMin),Q.Y(j)); c.lineTo(Q.X(w.xMax),Q.Y(j)); c.stroke(); }
    c.restore();
    for(let i=Math.ceil(w.xMin/2)*2;i<=w.xMax;i+=2) if(i) Q.texto(i,0,String(i).replace('-','−'),{color:'--muted',tam:11,dx:-4,dy:13});
    for(let j=Math.ceil(w.yMin/2)*2;j<=w.yMax;j+=2) if(j) Q.texto(0,j,String(j).replace('-','−'),{color:'--muted',tam:11,dx:5,dy:4});
  }
  /* el punto que se arrastra en cada familia */
  function ancla(o){
    if(o.tipo==='exp') return [o.h,o.a+o.k];
    if(o.tipo==='log') return [o.h+1,o.k];
    if(o.tipo==='reciproca') return [o.h+1,o.a+o.k];
    return [o.h,o.k];
  }
  P.dibujar(Q=>{
    reticula(Q);
    if(rels.length===1){
      const r=rels[0], c=Q.ctx;
      c.save(); c.strokeStyle=colorVar('--s2'); c.lineWidth=7; c.globalAlpha=.5;
      r.tramos.forEach(([a,b])=>{ c.beginPath(); c.moveTo(Q.X(a),Q.Y(0)); c.lineTo(Q.X(b),Q.Y(0)); c.stroke(); });
      c.restore();
    }
    const W=Q.ventana();
    for(const o of objs.filter(x=>x.vis)){
      const g=f(o), grueso=o.id===sel?3.2:2;
      if(o.id===sel){
        if(o.tipo==='reciproca'||o.tipo==='log') vertical(Q,o.h);
        if(o.tipo==='reciproca'||o.tipo==='exp') trazo(Q,()=>o.k,'--muted',1,true);
      }
      trazo(Q,g,o.color,grueso);
      for(let x=W.xMax-1.2;x>W.xMin;x-=.5){ const y=g(x); if(isFinite(y)&&y>W.yMin+.5&&y<W.yMax-.5){ Q.texto(x,y,o.nombre,{color:o.color,tam:13,dx:6,dy:-8}); break; } }
      if(o.id===sel){
        raices(g,W.xMin,W.xMax).forEach(x=>Q.punto(x,0,{color:o.color,r:4}));
        const y0=g(0); if(isFinite(y0)) Q.punto(0,y0,{color:'--muted',r:3.5});
      }
    }
    for(const r of rels) r.pts.forEach(p=>Q.punto(p[0],p[1],{color:'--s8',r:4.5}));
    const mover=(o,cambios)=>{
      if(sel!==o.id){ sel=o.id; todo(true); }
      for(const [k,v] of Object.entries(cambios)) if(refs.ctl&&refs.ctl[k]) refs.ctl[k].fijar(v);
    };
    for(const o of objs.filter(x=>x.vis)){
      const [ax,ay]=ancla(o);
      if(o.tipo==='lineal'){
        Q.manija(0,o.n,(x,y)=>mover(o,{n:aPaso(y,.5)}),{color:o.color,id:o.id+'n'});
        Q.manija(3,3*o.m+o.n,(x,y)=>mover(o,{m:aPaso((y-o.n)/3,.1)}),{color:o.color,id:o.id+'m',r:5});
      }
      else if(o.tipo==='exp') Q.manija(ax,ay,(x,y)=>mover(o,{h:aPaso(x,.5),k:aPaso(y-o.a,.5)}),{color:o.color,id:o.id});
      else if(o.tipo==='log') Q.manija(ax,ay,(x,y)=>mover(o,{h:aPaso(x-1,.5),k:aPaso(y,.5)}),{color:o.color,id:o.id});
      else if(o.tipo==='reciproca') Q.manija(ax,ay,(x,y)=>mover(o,{h:aPaso(x-1,.5),k:aPaso(y-o.a,.5)}),{color:o.color,id:o.id});
      else if(o.tipo==='seno'||o.tipo==='coseno') Q.manija(ax,ay,(x,y)=>mover(o,{h:aPaso(x,.1),k:aPaso(y,.5)}),{color:o.color,id:o.id});
      else Q.manija(ax,ay,(x,y)=>mover(o,{h:aPaso(x,.5),k:aPaso(y,.5)}),{color:o.color,id:o.id});
    }
  });

  /* ---------- lista, detalle y comparación ---------- */
  const sw=o=>el('span',{class:'sw',style:'background:var('+o.color+')'});
  function pintarLista(){
    lista.textContent='';
    objs.forEach(o=>{
      const elegir=()=>{ sel=o.id; todo(true); };
      const ojo=el('button',{class:'btn',type:'button',onclick:ev=>{ ev.stopPropagation(); o.vis=!o.vis; todo(); }},o.vis?'ocultar':'mostrar');
      lista.append(el('div',{class:'lab-obj'+(o.id===sel?' on':'')+(o.vis?'':' oculto'),role:'button',tabindex:'0',
        onclick:elegir,onkeydown:ev=>{ if(ev.key==='Enter'||ev.key===' '){ ev.preventDefault(); elegir(); } }},
        sw(o),el('span',{class:'nm'},o.nombre),el('span',{class:'tp'},TIPOS[o.tipo].t),ojo));
    });
  }
  let refs={};
  function pintarDetalle(){
    det.textContent=''; refs={};
    const o=objs.find(x=>x.id===sel);
    if(!o){ det.append(el('p',{class:'note'},'No hay funciones. Se agregan con los botones de arriba.')); return; }
    det.append(el('h4',{},sw(o),o.nombre+' · '+TIPOS[o.tipo].t));
    refs.ex=el('div',{class:'formula'}); det.append(refs.ex);
    refs.lect=lectura(det);
    refs.ctl={};
    for(const [key,min,max,paso] of CONTROLES[o.tipo]){
      refs.ctl[key]=controlValor(det,{label:key,min,max,paso,valor:o[key],unidad:'',onChange:v=>{
        if((o.tipo==='exp'||o.tipo==='log')&&key==='b'&&Math.abs(v-1)<.05){ refs.ctl.b.fijar(v<1?.9:1.1); return; }
        o[key]=v; todo();
      }});
    }
    if(!op.compacto) det.append(el('button',{class:'btn',type:'button',onclick:()=>{
      objs=objs.filter(x=>x!==o); sel=objs.length?objs[objs.length-1].id:null; todo(true);
    }},'Quitar '+o.nombre));
  }
  function actualizarDetalle(){
    const o=objs.find(x=>x.id===sel); if(!o||!refs.ex) return;
    refs.ex.innerHTML='$$'+o.nombre+'(x)='+expresion(o)+'$$'; renderMath(refs.ex);
    refs.lect.set(elementos(o));
  }
  function pintarRelaciones(){
    relBox.textContent='';
    const pocos=objs.filter(o=>o.vis).length<2;
    const ocultar=op.compacto&&pocos;
    relBox.style.display=notaPlano.style.display=ocultar?'none':'';
    lista.style.display=op.compacto&&objs.length<2?'none':'';
    if(ocultar) return;
    relBox.append(el('h4',{},'Comparar dos funciones'));
    if(pocos){ relBox.append(el('p',{class:'note'},'Con dos funciones visibles, aquí aparece dónde se cortan y en qué intervalos la primera queda sobre la segunda.')); return; }
    for(const r of rels){
      relBox.append(el('div',{class:'lab-fila'},
        el('span',{class:'par'},el('i',{style:'color:var('+r.A.color+')'},r.A.nombre),' y ',el('i',{style:'color:var('+r.B.color+')'},r.B.nombre)),
        el('span',{},r.pts.length?'se cortan en '+r.pts.map(pt).join('  '):'no se cortan en la vista'),
        el('span',{class:'pts'},r.A.nombre+'(x) > '+r.B.nombre+'(x) en '+r.txt)));
    }
    if(rels.length===1) relBox.append(el('p',{class:'note'},'La franja verde sobre el eje x marca dónde '+rels[0].A.nombre+'(x) > '+rels[0].B.nombre+'(x).'));
  }
  function calcular(){
    rels=[]; const vis=objs.filter(o=>o.vis);
    for(let i=0;i<vis.length;i++) for(let j=i+1;j<vis.length;j++) rels.push(relacion(vis[i],vis[j]));
  }
  function todo(rehacer){
    calcular(); pintarLista();
    if(rehacer) pintarDetalle();
    actualizarDetalle(); pintarRelaciones(); P.redibujar();
  }

  if(op.objetos&&op.objetos.length) op.objetos.forEach(o=>{ const {tipo,...p}=o; nuevo(tipo,p); });
  else{ nuevo('cuadratica',{a:1,h:1,k:-4}); nuevo('lineal',{m:1,n:-1}); }
  sel=objs[0].id;
  todo(true);
}
window.montarLaboratorio=montarLaboratorio;

registerModule({
  id:'laboratorio', title:'Laboratorio', unidad:'lab',
  lead:'Las funciones del curso en un mismo plano. Se agregan con un clic y se arrastran con el dedo; la app muestra su dominio, recorrido y ceros y, con dos funciones, dónde una queda sobre la otra.',
  build(sec){ montarLaboratorio(sec,{}); }
});

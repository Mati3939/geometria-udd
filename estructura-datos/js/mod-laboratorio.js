/* Laboratorio de Estructura de Datos y Algoritmos.
   Cada herramienta calcula de antemano todos los pasos del algoritmo y luego se
   recorren con Inicio / Retroceder / Avanzar / Al final, como un trazador.

   montarLaboratorio(mount, {modo:'crecimiento'|'hanoi'|'pila'|'bst'|'heap'|
     'huffman'|'grafo'|'orden', compacto, ...}) */
(()=>{
const NS='http://www.w3.org/2000/svg';
function S(tag,at,...hijos){ const e=document.createElementNS(NS,tag); for(const k in at||{}) e.setAttribute(k,at[k]); hijos.forEach(h=>e.append(typeof h==='string'||typeof h==='number'?document.createTextNode(String(h)):h)); return e; }
const EST={
  def:['var(--bg)','var(--ink2)','var(--ink)'],
  cmp:['var(--s4)','var(--s4)','#fff'],
  new:['var(--s2)','var(--s2)','#fff'],
  bad:['var(--s8)','var(--s8)','#fff'],
  rot:['var(--s7)','var(--s7)','#fff'],
  vis:['var(--s1)','var(--s1)','#fff'],
  fr:['var(--surface)','var(--s5)','var(--ink)'],
  ok:['var(--s2)','var(--s2)','#fff']
};
const num=t=>String(t).replace('-','−');
const lista=a=>'['+a.join(', ')+']';

/* ---------- recorrido de pasos ---------- */
function pasos(c){
  const msg=el('p',{class:'traza-estado'});
  const vista=el('div',{class:'eda-vista'});
  const info=el('div',{class:'eda-info'});
  const bIni=el('button',{class:'btn',type:'button',onclick:()=>ir(0)},'⟲ Inicio');
  const bAnt=el('button',{class:'btn',type:'button',onclick:()=>ir(k-1)},'◀ Retroceder');
  const bSig=el('button',{class:'btn primary',type:'button',onclick:()=>ir(k+1)},'Avanzar ▶');
  const bFin=el('button',{class:'btn',type:'button',onclick:()=>ir(1e9)},'Al final');
  const rango=el('input',{type:'range',min:'0',max:'0',step:'1',value:'0','aria-label':'Paso'});
  rango.addEventListener('input',()=>ir(parseInt(rango.value,10)));
  c.append(msg,vista,info,el('div',{class:'controls'},bIni,bAnt,bSig,bFin),el('div',{class:'controls'},rango));
  let F=[],k=0,dib=()=>{};
  function ir(n){
    if(!F.length) return; k=Math.max(0,Math.min(F.length-1,n)); rango.value=String(k);
    const f=F[k]; msg.textContent=`Paso ${k+1} de ${F.length}: ${f.msg}`;
    vista.textContent=''; info.textContent=''; dib(f,vista,info);
    bAnt.disabled=k===0; bSig.disabled=k===F.length-1; bIni.disabled=k===0; bFin.disabled=k===F.length-1;
  }
  return { poner(frames,dibujar,alFinal){ F=frames; dib=dibujar; rango.max=String(Math.max(0,F.length-1)); ir(alFinal?1e9:0); }, ir, get k(){return k;}, get n(){return F.length;} };
}
function filas(info,pares){ pares.forEach(([a,b])=>info.append(el('div',{class:'eda-fila'},el('span',{class:'k'},a),el('span',{class:'v'},b)))); }
function campo(c,etiqueta,valor,alAplicar,ancho){
  const inp=el('input',{type:'text',value:valor,'aria-label':etiqueta,spellcheck:'false',autocapitalize:'off',autocomplete:'off'});
  if(ancho) inp.style.width=ancho;
  const b=el('button',{class:'btn',type:'button',onclick:()=>alAplicar(inp.value)},'Aplicar');
  inp.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); alAplicar(inp.value); } });
  c.append(el('div',{class:'controls eda-campo'},el('label',{},etiqueta),inp,b));
  return inp;
}
function botones(c,ops,actual,alElegir){
  const bs=ops.map(([k,t])=>{ const b=el('button',{class:'btn'+(k===actual?' on':''),type:'button',onclick:()=>{ bs.forEach(x=>x.classList.toggle('on',x===b)); alElegir(k); }},t); b.dataset.k=k; return b; });
  const fila=el('div',{class:'controls'},...bs); c.append(fila); return {fila,bs};
}
const numeros=t=>(String(t).match(/-?\d+(?:[.,]\d+)?/g)||[]).map(x=>parseFloat(x.replace(',','.')));

/* ---------- dibujar árboles (también bosques) ---------- */
function dibArbol(vista,raices,o){
  o=Object.assign({et:n=>String(n.v),sub:null,clave:n=>n.v,marcas:{},bordes:null,arriba:null},o);
  raices=raices.filter(Boolean);
  const pos=new Map(); let idx=0, prof=0;
  const rec=(n,d)=>{ if(!n) return; rec(n.l,d+1); pos.set(n,[idx++,d]); prof=Math.max(prof,d); rec(n.r,d+1); };
  raices.forEach((r,i)=>{ if(i) idx+=0.6; rec(r,0); });
  const dx=48, dy=o.sub?66:58, W=Math.max(1,idx)*dx, H=40+prof*dy+(o.sub?22:4)+(o.arriba?10:0);
  const top=o.arriba?34:26;
  const svg=S('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,class:'eda-svg',role:'img'});
  const X=n=>(pos.get(n)[0]+.5)*dx, Y=n=>top+pos.get(n)[1]*dy;
  const lineas=n=>{ if(!n) return; [['l','0'],['r','1']].forEach(([h,b])=>{ const m=n[h]; if(!m) return;
      svg.append(S('line',{x1:X(n),y1:Y(n),x2:X(m),y2:Y(m),style:'stroke:var(--axis);stroke-width:2'}));
      if(o.bordes) svg.append(S('text',{x:(X(n)+X(m))/2+(h==='l'?-7:7),y:(Y(n)+Y(m))/2-2,'text-anchor':'middle',style:'fill:var(--s3);font-size:12px;font-weight:700'},b));
      lineas(m); }); };
  raices.forEach(lineas);
  pos.forEach((_,n)=>{
    const e=EST[o.marcas[o.clave(n)]||'def'];
    svg.append(S('circle',{cx:X(n),cy:Y(n),r:17,style:`fill:${e[0]};stroke:${e[1]};stroke-width:2`}));
    svg.append(S('text',{x:X(n),y:Y(n)+5,'text-anchor':'middle',style:`fill:${e[2]};font-size:14px;font-weight:700;font-family:ui-monospace,Consolas,monospace`},o.et(n)));
    if(o.sub){ const s=o.sub(n); if(s!=null) svg.append(S('text',{x:X(n),y:Y(n)+33,'text-anchor':'middle',style:'fill:var(--ink2);font-size:12px'},s)); }
    if(o.arriba){ const s=o.arriba(n); if(s!=null) svg.append(S('text',{x:X(n),y:Y(n)-22,'text-anchor':'middle',style:'fill:var(--muted);font-size:11px'},s)); }
  });
  if(!raices.length) svg.append(S('text',{x:W/2,y:28,'text-anchor':'middle',style:'fill:var(--muted);font-size:13px'},'vacío'));
  vista.append(svg); return svg;
}

/* ================= Crecimiento de funciones ================= */
function fmtNum(x){ if(!isFinite(x)) return '∞'; if(x<1e6) return fmtN(Math.round(x*100)/100).replace(/\B(?=(\d{3})+(?!\d))/g,'.'); const e=Math.floor(Math.log10(x)); return fmtN(Math.round(x/10**e*100)/100)+'·10^'+e; }
function fmtT(us){ const s=us/1e6; if(s<1e-3) return fmtNum(us)+' µs'; if(s<1) return fmtNum(s*1000)+' ms'; if(s<60) return fmtNum(s)+' s'; if(s<3600) return fmtNum(s/60)+' min'; if(s<86400) return fmtNum(s/3600)+' h'; if(s<86400*365) return fmtNum(s/86400)+' días'; return fmtNum(s/86400/365)+' años'; }
function labCrecimiento(sec,op){
  let n=op.n||20;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Cómo crece el costo'));
  if(!op.compacto) c.append(el('p',{},'Operaciones que hace un algoritmo según el tamaño n de la entrada. Con n chico parecen parecidas; al crecer n, las cuadráticas y exponenciales se disparan.'));
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:0,xMax:30,yMin:0,yMax:400,alto:op.compacto?260:320});
  const L=lectura(c);
  controlValor(c,{label:'n',min:1,max:60,paso:1,valor:n,unidad:'',onChange:v=>{n=Math.round(v);dib();}});
  sec.append(c);
  const F=[['n','--s1',x=>x],['n log₂ n','--s2',x=>x>0?x*Math.log2(x):0],['n²','--s6',x=>x*x],['2ⁿ','--s8',x=>2**x]];
  P.dibujar(Q=>{
    Q.ejes(); const W=Q.ventana();
    for(let k=5;k<W.xMax;k+=5) Q.texto(k,0,String(k),{color:'--muted',tam:11,dx:-4,dy:13});
    for(let k=100;k<W.yMax;k+=100) Q.texto(0,k,String(k),{color:'--muted',tam:11,dx:5,dy:4});
    F.forEach(([t,col,f])=>{ Q.curva(f,{color:col,grosor:2.4}); });
    F.forEach(([t,col,f],i)=>{ let x=W.xMax-1; while(x>1&&f(x)>W.yMax*.92) x-=.05; Q.texto(x,f(x),t,{color:col,tam:12,dx:i===3?6:-6,dy:i===3?4:-8}); });
    if(n<=W.xMax) F.forEach(([t,col,f])=>{ if(f(n)<=W.yMax) Q.punto(n,f(n),{color:col,r:4}); });
  });
  function dib(){ P.redibujar(); L.set(F.map(([t,,f])=>[t+' (si 1 op = 1 µs)',fmtNum(f(n))+' → '+fmtT(f(n))])); }
  dib();
}

/* ================= Torres de Hanoi ================= */
function labHanoi(sec,op){
  let n=op.n||3;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Torres de Hanoi'));
  if(!op.compacto) c.append(el('p',{},'Mover n discos de A a C, de a uno y sin poner uno grande sobre uno chico. La solución recursiva mueve n − 1 discos a B, mueve el más grande a C y vuelve a mover los n − 1 sobre él.'));
  controlValor(c,{label:'n',min:1,max:7,paso:1,valor:n,unidad:' discos',onChange:v=>{n=Math.round(v);armar();}});
  const T=pasos(c); sec.append(c);
  function armar(){
    const torres={A:[],B:[],C:[]}; for(let d=n;d>=1;d--) torres.A.push(d);
    const F=[{t:JSON.parse(JSON.stringify(torres)),msg:`Inicio: ${n} disco${n>1?'s':''} en A. Hacen falta 2^${n} − 1 = ${2**n-1} movimientos.`,m:0,cnt:0}];
    let cnt=0;
    const h=(k,o,d,a,pila)=>{ if(k===0) return; h(k-1,o,a,d,pila.concat(`hanoi(${k-1}, ${o}, ${a})`)); const disco=torres[o].pop(); torres[d].push(disco); cnt++;
      F.push({t:JSON.parse(JSON.stringify(torres)),msg:`Mover disco ${disco} de ${o} a ${d}.`,m:disco,cnt,llam:pila.length});
      h(k-1,a,d,o,pila.concat(`hanoi(${k-1}, ${a}, ${d})`)); };
    h(n,'A','C','B',[]);
    F[F.length-1].msg+=` Listo: ${cnt} movimientos.`;
    T.poner(F,(f,v,info)=>{
      const W=420,H=60+n*20, svg=S('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,class:'eda-svg'});
      ['A','B','C'].forEach((p,i)=>{ const x=70+i*140;
        svg.append(S('rect',{x:x-3,y:18,width:6,height:H-38,rx:3,style:'fill:var(--axis)'}));
        svg.append(S('rect',{x:x-62,y:H-22,width:124,height:5,rx:2,style:'fill:var(--axis)'}));
        svg.append(S('text',{x,y:H-3,'text-anchor':'middle',style:'fill:var(--ink2);font-size:13px;font-weight:700'},p));
        f.t[p].forEach((d,j)=>{ const w=22+d*14, y=H-22-(j+1)*18; svg.append(S('rect',{x:x-w/2,y,width:w,height:16,rx:5,style:`fill:${d===f.m?'var(--s7)':'var(--s1)'};opacity:${d===f.m?1:.75}`})); svg.append(S('text',{x,y:y+12,'text-anchor':'middle',style:'fill:#fff;font-size:11px;font-weight:700'},d)); });
      });
      v.append(svg); filas(info,[['movimientos',`${f.cnt} de ${2**n-1}`]]);
    });
  }
  armar();
}

/* ================= Pila: paréntesis balanceados ================= */
function labPila(sec,op){
  let txt=op.texto||'{[()()]}';
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Pila: ¿están balanceados?'));
  if(!op.compacto){ c.append(el('p',{},'Se recorre el texto: cada apertura entra a la pila (push) y cada cierre tiene que coincidir con el tope, que sale (pop). Está balanceado si nunca falla y la pila queda vacía.')); campo(c,'Texto:',txt,t=>{txt=t;armar();},'12rem'); }
  const T=pasos(c); sec.append(c);
  function armar(){
    const par={')':'(',']':'[','}':'{'}, pila=[], F=[{p:[],i:-1,msg:'Pila vacía. Se lee el texto de izquierda a derecha.'}];
    let ok=true;
    for(let i=0;i<txt.length;i++){ const ch=txt[i];
      if('([{'.includes(ch)){ pila.push(ch); F.push({p:pila.slice(),i,msg:`"${ch}" es apertura: push.`,e:'new'}); }
      else if(par[ch]){ if(pila.length&&pila[pila.length-1]===par[ch]){ pila.pop(); F.push({p:pila.slice(),i,msg:`"${ch}" cierra al tope "${par[ch]}": pop.`,e:'ok'}); }
        else { ok=false; F.push({p:pila.slice(),i,msg:pila.length?`"${ch}" no coincide con el tope "${pila[pila.length-1]}": no está balanceado.`:`"${ch}" llega con la pila vacía: no está balanceado.`,e:'bad'}); break; } }
      else F.push({p:pila.slice(),i,msg:`"${ch}" no es paréntesis: se ignora.`});
    }
    if(ok) F.push({p:pila.slice(),i:txt.length,msg:pila.length?`Terminó el texto y ${pila.length===1?'queda 1':'quedan '+pila.length} sin cerrar: no está balanceado.`:'Terminó el texto con la pila vacía: está balanceado.',e:pila.length?'bad':'ok'});
    T.poner(F,(f,v)=>{
      const t=el('div',{class:'eda-texto'}); [...txt].forEach((ch,i)=>t.append(el('span',{class:i===f.i?'act '+(f.e||''):i<f.i?'hecho':''},ch)));
      const p=el('div',{class:'eda-pila'}); if(!f.p.length) p.append(el('div',{class:'vacia'},'pila vacía'));
      f.p.forEach((x,j)=>p.append(el('div',{class:'item'+(j===f.p.length-1?' tope':'')},x)));
      v.append(t,el('div',{class:'eda-pila-caja'},el('span',{class:'k'},'tope ↓'),p));
    });
  }
  armar();
}

/* ================= BST y AVL ================= */
const clon=t=>t?{v:t.v,l:clon(t.l),r:clon(t.r)}:null;
const alt=t=>t?1+Math.max(alt(t.l),alt(t.r)):0;
const fbal=t=>alt(t.l)-alt(t.r);
const rotDer=y=>{ const x=y.l; y.l=x.r; x.r=y; return x; };
const rotIzq=x=>{ const y=x.r; x.r=y.l; y.l=x; return y; };
const inorden=t=>t?[...inorden(t.l),t.v,...inorden(t.r)]:[];
const preorden=t=>t?[t.v,...preorden(t.l),...preorden(t.r)]:[];
const postorden=t=>t?[...postorden(t.l),...postorden(t.r),t.v]:[];
function framesBST(vals,avl){
  let raiz=null; const F=[]; const snap=(msg,m)=>F.push({t:clon(raiz),m:m||{},msg});
  snap(`Árbol vacío. Se insertan en orden: ${vals.map(num).join(', ')}.`);
  for(const v of vals){
    if(!raiz){ raiz={v,l:null,r:null}; snap(`Insertar ${num(v)}: el árbol está vacío, queda como raíz.`,{[v]:'new'}); continue; }
    let p=raiz; const camino=[]; let dup=false;
    for(;;){ camino.push(p);
      if(v===p.v){ dup=true; snap(`${num(v)} ya está en el árbol: no se inserta de nuevo.`,{[v]:'bad'}); break; }
      const izq=v<p.v; snap(`Insertar ${num(v)}: ${num(v)} ${izq?'<':'>'} ${num(p.v)}, baja por la ${izq?'izquierda':'derecha'}.`,{[p.v]:'cmp'});
      const h=izq?p.l:p.r;
      if(!h){ const nn={v,l:null,r:null}; if(izq) p.l=nn; else p.r=nn; camino.push(nn); snap(`${num(v)} queda como hijo ${izq?'izquierdo':'derecho'} de ${num(p.v)}.`,{[v]:'new'}); break; }
      p=h;
    }
    if(!avl||dup) continue;
    for(let i=camino.length-2;i>=0;i--){ const z=camino[i], b=fbal(z); if(Math.abs(b)<=1) continue;
      let caso,desc,nueva;
      if(b>1&&v<z.l.v){ caso='LL'; desc=`rotación simple a la derecha sobre ${num(z.v)}`; }
      else if(b>1){ caso='LR'; desc=`rotación doble: izquierda sobre ${num(z.l.v)} y luego derecha sobre ${num(z.v)}`; }
      else if(v>z.r.v){ caso='RR'; desc=`rotación simple a la izquierda sobre ${num(z.v)}`; }
      else { caso='RL'; desc=`rotación doble: derecha sobre ${num(z.r.v)} y luego izquierda sobre ${num(z.v)}`; }
      snap(`FB(${num(z.v)}) = ${num(b)}: se desbalanceó. Es el caso ${caso}, así que toca ${desc}.`,{[z.v]:'bad'});
      if(caso==='LL') nueva=rotDer(z); else if(caso==='RR') nueva=rotIzq(z);
      else if(caso==='LR'){ z.l=rotIzq(z.l); nueva=rotDer(z); } else { z.r=rotDer(z.r); nueva=rotIzq(z); }
      if(i===0) raiz=nueva; else { const pp=camino[i-1]; if(pp.l===z) pp.l=nueva; else pp.r=nueva; }
      snap(`Después de la rotación, ${num(nueva.v)} queda en el lugar de ${num(z.v)} y todos los factores de balance vuelven a estar entre −1 y 1.`,{[nueva.v]:'rot'});
      break;
    }
  }
  const f=F[F.length-1]; F.push({t:f.t,m:{},msg:'Listo. Abajo están los tres recorridos.',fin:true});
  return F;
}
function labBST(sec,op){
  let txt=op.vals||'15 8 20 3 10 17 25', avl=!!op.avl;
  const c=el('div',{class:'card'}); c.append(el('h3',{},avl&&op.compacto?'Árbol AVL':'Árbol binario de búsqueda'));
  if(!op.compacto){
    c.append(el('p',{},'Cada valor nuevo baja desde la raíz: a la izquierda si es menor, a la derecha si es mayor, hasta encontrar un hueco. En modo AVL, si algún nodo queda con factor de balance 2 o −2, se rota.'));
    campo(c,'Valores:',txt,t=>{txt=t;armar();},'14rem');
    botones(c,[['bst','Árbol binario de búsqueda'],['avl','Árbol AVL']],avl?'avl':'bst',k=>{avl=k==='avl';armar();});
  }
  const T=pasos(c); sec.append(c);
  function armar(){
    const vals=numeros(txt).slice(0,20);
    T.poner(framesBST(vals,avl),(f,v,info)=>{
      dibArbol(v,[f.t],{marcas:f.m,et:n=>num(n.v),arriba:avl?(n=>'FB '+num(fbal(n))):null});
      if(f.fin) filas(info,[['inorden',inorden(f.t).map(num).join(', ')],['preorden',preorden(f.t).map(num).join(', ')],['postorden',postorden(f.t).map(num).join(', ')],['altura',String(alt(f.t))]]);
      else filas(info,[['altura',String(alt(f.t))]]);
    });
  }
  armar();
}

/* ================= Heap ================= */
function framesHeap(ops,tipo){
  const a=[], F=[], mejor=(x,y)=>tipo==='min'?x<y:x>y, pal=tipo==='min'?'menor':'mayor';
  const snap=(msg,m)=>F.push({a:a.slice(),m:m||{},msg});
  snap(`${tipo==='min'?'Min':'Max'}-heap vacío. Hijos de i: 2i + 1 y 2i + 2. Padre de i: (i − 1) // 2.`);
  const sacados=[];
  for(const o of ops){
    if(o==='x'){
      if(!a.length){ snap('Extraer: el heap está vacío.'); continue; }
      const top=a[0], last=a.pop(); sacados.push(top);
      if(!a.length){ snap(`Extraer ${num(top)}: era el único elemento.`); continue; }
      a[0]=last; snap(`Extraer ${num(top)}: sale la raíz y el último (${num(last)}) pasa al índice 0.`,{0:'new'});
      let i=0; for(;;){ const l=2*i+1,r=2*i+2; if(l>=a.length){ snap(`${num(a[i])} no tiene hijos: se detiene.`,{[i]:'ok'}); break; }
        const h=(r<a.length&&mejor(a[r],a[l]))?r:l;
        if(mejor(a[h],a[i])){ snap(`El hijo ${pal} de ${num(a[i])} es ${num(a[h])} (índice ${h}) y le gana: se intercambian.`,{[i]:'cmp',[h]:'cmp'}); [a[i],a[h]]=[a[h],a[i]]; snap(`Intercambio hecho.`,{[h]:'rot',[i]:'rot'}); i=h; }
        else { snap(`${num(a[i])} ya es ${pal} o igual que sus hijos: se detiene.`,{[i]:'ok'}); break; } }
    } else {
      a.push(o); let i=a.length-1; snap(`Insertar ${num(o)}: va al final del arreglo, índice ${i}.`,{[i]:'new'});
      while(i>0){ const p=(i-1)>>1;
        if(mejor(a[i],a[p])){ snap(`${num(a[i])} es ${pal} que su padre ${num(a[p])} (índice ${p}): se intercambian.`,{[i]:'cmp',[p]:'cmp'}); [a[i],a[p]]=[a[p],a[i]]; snap('Intercambio hecho.',{[i]:'rot',[p]:'rot'}); i=p; }
        else { snap(`${num(a[i])} no es ${pal} que su padre ${num(a[p])}: se detiene.`,{[i]:'ok',[p]:'cmp'}); break; } }
    }
  }
  F.push({a:a.slice(),m:{},msg:`Arreglo final: ${lista(a.map(num))}.`+(sacados.length?` Salieron, en orden: ${sacados.map(num).join(', ')}.`:''),fin:true});
  return F;
}
function labHeap(sec,op){
  let txt=op.ops||'4 10 3 5 1', tipo=op.tipo||'min';
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Heap'));
  if(!op.compacto){
    c.append(el('p',{},'Escribe números para insertar y una x para extraer la raíz. Insertar agrega al final y sube (sift-up); extraer pone el último en la raíz y lo baja (sift-down).'));
    campo(c,'Operaciones:',txt,t=>{txt=t;armar();},'14rem');
    botones(c,[['min','Min-heap'],['max','Max-heap']],tipo,k=>{tipo=k;armar();});
  }
  const T=pasos(c); sec.append(c);
  function armar(){
    const ops=(String(txt).match(/-?\d+(?:[.,]\d+)?|x/gi)||[]).slice(0,24).map(t=>/x/i.test(t)?'x':parseFloat(t.replace(',','.')));
    T.poner(framesHeap(ops,tipo),(f,v)=>{
      const nodo=i=>i<f.a.length?{v:f.a[i],id:i,l:nodo(2*i+1),r:nodo(2*i+2)}:null;
      dibArbol(v,[nodo(0)],{marcas:f.m,clave:n=>n.id,et:n=>num(n.v)});
      const fila=el('div',{class:'eda-arr'});
      f.a.forEach((x,i)=>fila.append(el('div',{class:'celda '+(f.m[i]||'')},el('span',{class:'val'},num(x)),el('span',{class:'idx'},String(i)))));
      if(!f.a.length) fila.append(el('div',{class:'vacia'},'arreglo vacío'));
      v.append(fila);
    });
  }
  armar();
}

/* ================= Huffman ================= */
function framesHuffman(txt){
  const freq=new Map(); [...txt].forEach(ch=>freq.set(ch,(freq.get(ch)||0)+1));
  let orden=0; const hoja=(ch,f)=>({ch,f,id:'h'+orden,o:orden++,l:null,r:null});
  let bosque=[...freq].map(([ch,f])=>hoja(ch,f));
  const ord=()=>bosque.sort((x,y)=>x.f-y.f||x.o-y.o);
  const F=[]; const snap=(msg,m)=>F.push({b:bosque.slice(),m:m||{},msg});
  ord(); snap(`Frecuencias: ${bosque.map(n=>vis(n.ch)+'='+n.f).join(', ')}. Cada símbolo parte como un árbol de un nodo.`);
  while(bosque.length>1){
    ord(); const [a,b]=bosque;
    snap(`Los dos de menor frecuencia son ${nom(a)} (${a.f}) y ${nom(b)} (${b.f}).`,{[a.id]:'cmp',[b.id]:'cmp'});
    const p={f:a.f+b.f,id:'n'+orden,o:orden++,l:a,r:b};
    bosque=bosque.slice(2); bosque.push(p); ord();
    snap(`Se unen bajo un padre de frecuencia ${a.f} + ${b.f} = ${p.f}. Quedan ${bosque.length} árbol${bosque.length>1?'es':''}.`,{[p.id]:'new'});
  }
  const cod={}; const rec=(n,c)=>{ if(!n) return; if(n.ch!=null){ cod[n.ch]=c||'0'; return; } rec(n.l,c+'0'); rec(n.r,c+'1'); }; rec(bosque[0],'');
  const total=[...freq].reduce((s,[ch,f])=>s+f*cod[ch].length,0);
  F.push({b:bosque.slice(),m:{},msg:`Listo: ${total} bits en total, contra ${txt.length*8} en ASCII (8 bits por letra).`,cod,freq,total,fin:true});
  return F;
}
const vis=ch=>ch===' '?'␣':ch;
const nom=n=>n.ch!=null?vis(n.ch):'el árbol de '+n.f;
function labHuffman(sec,op){
  let txt=op.texto||'ABRACADABRA';
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Árbol de Huffman'));
  if(!op.compacto){ c.append(el('p',{},'En cada paso se unen los dos árboles de menor frecuencia, como extraer dos veces el mínimo de un min-heap. El código de cada letra es el camino desde la raíz: 0 a la izquierda, 1 a la derecha. Si hay empate, gana el que llegó antes.')); campo(c,'Texto:',txt,t=>{txt=t;armar();},'14rem'); }
  const T=pasos(c); sec.append(c);
  function armar(){
    const t=String(txt).slice(0,40); if(!t.length){ T.poner([{b:[],m:{},msg:'Escribe un texto.'}],()=>{}); return; }
    T.poner(framesHuffman(t),(f,v,info)=>{
      dibArbol(v,f.b,{marcas:f.m,clave:n=>n.id,et:n=>n.ch!=null?vis(n.ch):String(n.f),sub:n=>n.ch!=null?String(n.f):null,bordes:true});
      if(f.fin){ const tabla=el('div',{class:'eda-tabla'}); tabla.append(el('div',{class:'cab'},el('span',{},'letra'),el('span',{},'veces'),el('span',{},'código'),el('span',{},'bits')));
        [...f.freq].sort((a,b)=>b[1]-a[1]).forEach(([ch,n])=>tabla.append(el('div',{},el('span',{},vis(ch)),el('span',{},String(n)),el('span',{class:'mono'},f.cod[ch]),el('span',{},String(n*f.cod[ch].length)))));
        info.append(tabla); }
    });
  }
  armar();
}

/* ================= Grafos ================= */
const GRAFOS={
  siete:{t:'7 nodos sin pesos',W:380,H:310,pond:false,n:{A:[190,35],B:[100,115],C:[280,115],D:[45,205],E:[160,205],F:[280,205],G:[280,285]},
    e:[['A','B'],['A','C'],['B','D'],['B','E'],['C','F'],['E','F'],['F','G']]},
  cinco:{t:'5 nodos con pesos',W:440,H:300,pond:true,ini:'S',n:{S:[45,150],A:[170,50],B:[170,250],C:[300,150],D:[400,250]},
    e:[['S','A',2],['S','B',5],['A','B',1],['A','C',7],['B','C',3],['B','D',8],['C','D',2]]},
  seis:{t:'6 nodos con pesos',W:460,H:300,pond:true,n:{A:[45,150],B:[165,50],C:[165,250],D:[300,50],E:[300,250],F:[415,150]},
    e:[['A','B',4],['A','C',2],['B','C',5],['B','D',10],['C','E',3],['D','E',4],['D','F',11],['E','F',8]]}
};
const vecinos=(G,u)=>G.e.filter(x=>x[0]===u||x[1]===u).map(x=>[x[0]===u?x[1]:x[0],x[2]||1]).sort((a,b)=>a[0]<b[0]?-1:1);
const ek=(a,b)=>a<b?a+'-'+b:b+'-'+a;
function framesGrafo(G,alg,s){
  const V=Object.keys(G.n).sort(), F=[];
  const snap=(msg,st)=>F.push(Object.assign({msg},JSON.parse(JSON.stringify(st))));
  if(alg==='bfs'){
    const st={nod:{[s]:'fr'},ar:{},est:'Cola: '+lista([s]),orden:[]}; const q=[s], desc=new Set([s]);
    snap(`BFS desde ${s}: ${s} entra a la cola.`,st);
    while(q.length){ const u=q.shift(); st.nod[u]='rot'; st.orden.push(u); st.est='Cola: '+lista(q); snap(`Sale ${u} de la cola y se visita.`,st);
      for(const [w] of vecinos(G,u)){ if(desc.has(w)) continue; desc.add(w); q.push(w); st.nod[w]='fr'; st.ar[ek(u,w)]='tree'; st.est='Cola: '+lista(q); snap(`Se descubre ${w} desde ${u}: entra a la cola.`,st); }
      st.nod[u]='vis'; }
    st.est='Cola: []'; snap(`Cola vacía. Orden de visita: ${st.orden.join(', ')}.`,st);
  } else if(alg==='dfs'){
    const st={nod:{},ar:{},est:'',orden:[]}; const visto=new Set(), pila=[];
    const vis=(u)=>{ visto.add(u); pila.push(u); st.nod[u]='rot'; st.orden.push(u); st.est='Pila de llamadas: '+pila.join(' → '); snap(`Visita ${u}.`,st);
      for(const [w] of vecinos(G,u)){ if(visto.has(w)) continue; st.ar[ek(u,w)]='tree'; st.nod[u]='fr'; snap(`Desde ${u} baja a ${w}, que no estaba visitado.`,st); vis(w); st.nod[u]='rot'; st.est='Pila de llamadas: '+pila.join(' → '); snap(`Vuelve a ${u}.`,st); }
      pila.pop(); st.nod[u]='vis'; st.est='Pila de llamadas: '+(pila.join(' → ')||'vacía'); };
    vis(s); snap(`Terminó. Orden de visita: ${st.orden.join(', ')}.`,st);
  } else if(alg==='dijkstra'){
    const d={}, prev={}; V.forEach(v=>d[v]=Infinity); d[s]=0; const hecho=new Set();
    const st={nod:{[s]:'fr'},ar:{},dist:{},orden:[]}; const pd=()=>{ V.forEach(v=>st.dist[v]=d[v]===Infinity?'∞':String(d[v])); };
    pd(); snap(`Dijkstra desde ${s}: dist[${s}] = 0 y el resto parte en ∞.`,st);
    while(hecho.size<V.length){
      let u=null; V.forEach(v=>{ if(!hecho.has(v)&&(u===null||d[v]<d[u])) u=v; }); if(d[u]===Infinity) break;
      hecho.add(u); st.nod[u]='rot'; st.orden.push(u); snap(`Se extrae ${u}: es el no visitado con menor distancia (${d[u]}).`,st);
      for(const [w,p] of vecinos(G,u)){ if(hecho.has(w)) continue; const nueva=d[u]+p, vieja=d[w];
        st.ar[ek(u,w)]=st.ar[ek(u,w)]==='tree'?'tree':'cmp';
        if(nueva<vieja){ d[w]=nueva; if(prev[w]) st.ar[ek(prev[w],w)]='';
          prev[w]=u; st.ar[ek(u,w)]='tree'; st.nod[w]='fr'; pd(); snap(`Relajar ${u}–${w}: ${d[u]} + ${p} = ${nueva} < ${vieja===Infinity?'∞':vieja}, se actualiza dist[${w}].`,st); }
        else { pd(); snap(`Relajar ${u}–${w}: ${d[u]} + ${p} = ${nueva} no mejora ${vieja}.`,st); st.ar[ek(u,w)]=st.ar[ek(u,w)]==='cmp'?'':st.ar[ek(u,w)]; }
      }
      st.nod[u]='vis'; }
    Object.keys(st.ar).forEach(k=>{ if(st.ar[k]!=='tree') delete st.ar[k]; });
    snap(`Listo. Distancias mínimas desde ${s}: ${V.filter(v=>v!==s).map(v=>v+' = '+(d[v]===Infinity?'∞':d[v])).join(', ')}. En verde, los caminos usados.`,st);
  } else if(alg==='prim'){
    const st={nod:{[s]:'vis'},ar:{},total:0}; const en=new Set([s]);
    snap(`Prim desde ${s}: el árbol parte solo con ${s}.`,st);
    while(en.size<V.length){
      let mej=null; G.e.forEach(x=>{ const a=en.has(x[0]), b=en.has(x[1]); if(a!==b&&(!mej||x[2]<mej[2])) mej=x; }); if(!mej) break;
      const nuevo=en.has(mej[0])?mej[1]:mej[0];
      st.ar[ek(mej[0],mej[1])]='cmp'; st.nod[nuevo]='fr'; snap(`La arista más barata que sale del árbol es ${mej[0]}–${mej[1]} (${mej[2]}).`,st);
      en.add(nuevo); st.ar[ek(mej[0],mej[1])]='tree'; st.nod[nuevo]='vis'; st.total+=mej[2]; snap(`Se agrega ${nuevo}. Peso acumulado: ${st.total}.`,st);
    }
    snap(`Árbol de expansión mínima listo: peso total ${st.total}.`,st);
  } else if(alg==='kruskal'){
    const padre={}; V.forEach(v=>padre[v]=v); const raiz=v=>padre[v]===v?v:(padre[v]=raiz(padre[v]));
    const ar=G.e.slice().sort((a,b)=>a[2]-b[2]);
    const st={nod:{},ar:{},total:0,lista:ar.map(x=>`${x[0]}–${x[1]} (${x[2]})`).join(', ')}; let n=0;
    snap(`Kruskal: se ordenan las aristas por peso y se toman de a una si no forman ciclo.`,st);
    for(const x of ar){ if(n===V.length-1) break; const k=ek(x[0],x[1]);
      st.ar[k]='cmp'; snap(`Se revisa ${x[0]}–${x[1]} (${x[2]}).`,st);
      const a=raiz(x[0]), b=raiz(x[1]);
      if(a!==b){ padre[a]=b; st.ar[k]='tree'; st.nod[x[0]]='vis'; st.nod[x[1]]='vis'; st.total+=x[2]; n++; snap(`Une dos componentes distintas: se acepta. Peso acumulado: ${st.total}.`,st); }
      else { st.ar[k]='bad'; snap(`${x[0]} y ${x[1]} ya están conectados: formaría un ciclo, se descarta.`,st); }
    }
    snap(`Árbol de expansión mínima listo: peso total ${st.total}.`,st);
  }
  return F;
}
function dibGrafo(v,G,f){
  const svg=S('svg',{viewBox:`0 0 ${G.W} ${G.H}`,width:G.W,height:G.H,class:'eda-svg'});
  const col={tree:['var(--s2)',5,''],cmp:['var(--s4)',5,''],bad:['var(--s8)',3,'6 5']};
  G.e.forEach(x=>{ const [a,b]=[G.n[x[0]],G.n[x[1]]], st=col[(f.ar||{})[ek(x[0],x[1])]]||['var(--axis)',2.2,''];
    svg.append(S('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],style:`stroke:${st[0]};stroke-width:${st[1]};stroke-linecap:round`+(st[2]?`;stroke-dasharray:${st[2]}`:'')}));
    if(G.pond){ const mx=(a[0]+b[0])/2, my=(a[1]+b[1])/2; svg.append(S('rect',{x:mx-11,y:my-10,width:22,height:19,rx:5,style:'fill:var(--bg);stroke:var(--border)'})); svg.append(S('text',{x:mx,y:my+5,'text-anchor':'middle',style:'fill:var(--ink);font-size:12px;font-weight:700'},x[2])); }
  });
  Object.entries(G.n).forEach(([k,[x,y]])=>{ const e=EST[(f.nod||{})[k]||'def'];
    svg.append(S('circle',{cx:x,cy:y,r:18,style:`fill:${e[0]};stroke:${e[1]};stroke-width:2.5`}));
    svg.append(S('text',{x,y:y+5,'text-anchor':'middle',style:`fill:${e[2]};font-size:15px;font-weight:700`},k));
    if(f.dist){ svg.append(S('text',{x,y:y-25,'text-anchor':'middle',style:'fill:var(--s3);font-size:12px;font-weight:700'},'d='+f.dist[k])); }
  });
  v.append(svg);
}
function labGrafo(sec,op){
  let gk=op.grafo||'siete', alg=op.alg||'bfs', s=op.inicio||null;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Grafos'));
  const NOM={bfs:'BFS (cola)',dfs:'DFS (pila)',dijkstra:'Dijkstra',prim:'Prim',kruskal:'Kruskal'};
  let selIni=null, filaAlg=null;
  if(!op.compacto){
    c.append(el('p',{},'Morado: el nodo que se procesa ahora. Celeste: descubierto o pendiente. Azul: ya visitado. Verde: aristas que forman el árbol del recorrido o del camino. Los vecinos se revisan en orden alfabético.'));
    botones(c,Object.entries(GRAFOS).map(([k,g])=>[k,g.t]),gk,k=>{ gk=k; s=null; if(!GRAFOS[gk].pond&&!['bfs','dfs'].includes(alg)) alg='bfs'; ponerAlg(); armar(); });
    filaAlg=el('div'); c.append(filaAlg);
    selIni=el('select',{'aria-label':'Nodo inicial'}); selIni.addEventListener('change',()=>{ s=selIni.value; armar(); });
    c.append(el('div',{class:'controls'},el('label',{},'Parte en:'),selIni));
  }
  function ponerAlg(){ if(!filaAlg) return; filaAlg.textContent=''; const ks=GRAFOS[gk].pond?['bfs','dfs','dijkstra','prim','kruskal']:['bfs','dfs'];
    botones(filaAlg,ks.map(k=>[k,NOM[k]]),alg,k=>{alg=k;armar();}); }
  const T=pasos(c); sec.append(c); ponerAlg();
  function armar(){
    const G=GRAFOS[gk], V=Object.keys(G.n).sort(); if(!s||!G.n[s]) s=G.ini||V[0];
    if(selIni){ selIni.textContent=''; V.forEach(x=>selIni.append(el('option',{value:x},x))); selIni.value=s; selIni.disabled=alg==='kruskal'; }
    T.poner(framesGrafo(G,alg,s),(f,v,info)=>{ dibGrafo(v,G,f);
      const p=[]; if(f.est) p.push(['estructura',f.est]); if(f.orden&&f.orden.length) p.push(['orden de visita',f.orden.join(', ')]);
      if(f.total!=null) p.push(['peso del árbol',String(f.total)]); if(f.lista) p.push(['aristas ordenadas',f.lista]);
      filas(info,p); });
  }
  armar();
}

/* ================= Ordenamiento ================= */
function framesOrden(a0,alg){
  const a=a0.slice(), n=a.length, F=[], ok=new Set(); let comp=0, inter=0;
  const snap=(msg,m)=>{ const mm={}; ok.forEach(i=>mm[i]='ok'); Object.assign(mm,m||{}); F.push({a:a.slice(),m:mm,msg,comp,inter}); };
  const sw=(i,j)=>{ [a[i],a[j]]=[a[j],a[i]]; inter++; };
  snap(`Arreglo inicial: ${lista(a.map(num))}.`);
  if(alg==='burbuja'){
    for(let i=0;i<n-1;i++){ for(let j=0;j<n-1-i;j++){ comp++; const mayor=a[j]>a[j+1];
        snap(`Pasada ${i+1}: ¿${num(a[j])} > ${num(a[j+1])}? ${mayor?'Sí, se intercambian.':'No.'}`,{[j]:'cmp',[j+1]:'cmp'});
        if(mayor){ sw(j,j+1); snap('Intercambio hecho.',{[j]:'rot',[j+1]:'rot'}); } }
      ok.add(n-1-i); snap(`Fin de la pasada ${i+1}: ${num(a[n-1-i])} ya está en su lugar.`); }
    ok.add(0);
  } else if(alg==='insercion'){
    for(let i=1;i<n;i++){ let j=i; snap(`Se toma ${num(a[i])} (índice ${i}) para meterlo en la parte ya ordenada.`,{[i]:'new'});
      while(j>0){ comp++; const mayor=a[j-1]>a[j];
        snap(`¿${num(a[j-1])} > ${num(a[j])}? ${mayor?'Sí, se desplaza.':'No, queda aquí.'}`,{[j-1]:'cmp',[j]:'cmp'});
        if(!mayor) break; sw(j-1,j); snap('Desplazamiento hecho.',{[j-1]:'rot',[j]:'rot'}); j--; } }
    for(let i=0;i<n;i++) ok.add(i);
  } else if(alg==='seleccion'){
    for(let i=0;i<n-1;i++){ let mi=i;
      for(let j=i+1;j<n;j++){ comp++; const menor=a[j]<a[mi]; snap(`Buscando el mínimo desde el índice ${i}: ¿${num(a[j])} < ${num(a[mi])}? ${menor?'Sí, nuevo mínimo.':'No.'}`,{[mi]:'cmp',[j]:'cmp'}); if(menor) mi=j; }
      if(mi!==i){ sw(i,mi); snap(`El mínimo ${num(a[i])} pasa al índice ${i}.`,{[i]:'rot',[mi]:'rot'}); }
      ok.add(i); snap(`${num(a[i])} queda en su lugar.`); }
    ok.add(n-1);
  } else if(alg==='quick'){
    const qs=(lo,hi)=>{ if(lo>hi) return; if(lo===hi){ ok.add(lo); snap(`El tramo [${lo}] tiene un solo elemento: ya está en su lugar.`); return; }
      const piv=a[hi]; let i=lo-1; const rango={}; for(let k=lo;k<hi;k++) rango[k]='fr'; rango[hi]='new';
      snap(`partition(${lo}, ${hi}): el pivote es el último, ${num(piv)}.`,rango);
      for(let j=lo;j<hi;j++){ comp++; const men=a[j]<=piv; snap(`¿${num(a[j])} ≤ ${num(piv)}? ${men?'Sí'+(i+1!==j?', se intercambia con el índice '+(i+1)+'.':', queda donde está.'):'No.'}`,Object.assign({},rango,{[j]:'cmp',[hi]:'new'}));
        if(men){ i++; if(i!==j){ sw(i,j); snap('Intercambio hecho.',Object.assign({},rango,{[i]:'rot',[j]:'rot',[hi]:'new'})); } } }
      if(i+1!==hi){ sw(i+1,hi); snap(`El pivote ${num(piv)} pasa al índice ${i+1}.`,{[i+1]:'rot',[hi]:'rot'}); }
      ok.add(i+1); snap(`El pivote ${num(piv)} queda en su lugar (índice ${i+1}).`);
      qs(lo,i); qs(i+2,hi); };
    qs(0,n-1);
  } else if(alg==='merge'){
    const ms=(lo,hi)=>{ if(hi-lo<1) return; const mid=(lo+hi)>>1; ms(lo,mid); ms(mid+1,hi);
      const L=a.slice(lo,mid+1), R=a.slice(mid+1,hi+1), rango={}; for(let k=lo;k<=hi;k++) rango[k]='fr';
      snap(`Mezclar ${lista(L.map(num))} con ${lista(R.map(num))}.`,rango);
      let i=0,j=0,k=lo;
      while(i<L.length&&j<R.length){ comp++; const x=L[i], y=R[j], t=x<=y?x:y; if(x<=y) i++; else j++; a[k]=t; inter++; snap(`Compara ${num(x)} y ${num(y)}: el menor, ${num(t)}, va al índice ${k}.`,Object.assign({},rango,{[k]:'rot'})); k++; }
      while(i<L.length){ a[k]=L[i++]; inter++; snap(`Quedan solo de la izquierda: ${num(a[k])} va al índice ${k}.`,Object.assign({},rango,{[k]:'rot'})); k++; }
      while(j<R.length){ a[k]=R[j++]; inter++; snap(`Quedan solo de la derecha: ${num(a[k])} va al índice ${k}.`,Object.assign({},rango,{[k]:'rot'})); k++; }
      if(lo===0&&hi===n-1) for(let q=0;q<n;q++) ok.add(q); };
    ms(0,n-1); if(n===1) ok.add(0);
  }
  F.push({a:a.slice(),m:Object.fromEntries([...Array(n).keys()].map(i=>[i,'ok'])),msg:`Ordenado: ${lista(a.map(num))}. ${comp} comparaciones y ${inter} ${alg==='merge'?'escrituras':alg==='insercion'?'desplazamientos':'intercambios'}.`,comp,inter,fin:true});
  return F;
}
function labOrden(sec,op){
  let txt=op.vals||'8 3 9 1 6 4', alg=op.alg||'burbuja';
  const NOM={burbuja:'Burbuja',insercion:'Inserción',seleccion:'Selección',quick:'Quicksort',merge:'Mergesort'};
  const c=el('div',{class:'card'}); c.append(el('h3',{},op.compacto?'Ordenamiento: '+NOM[alg]:'Algoritmos de ordenamiento'));
  if(!op.compacto){
    c.append(el('p',{},'Cada paso es una comparación o un movimiento. Naranjo: lo que se compara. Morado: lo que se mueve. Verde: ya en su lugar. Burbuja hace todas las pasadas sin cortar antes; Quicksort usa el último elemento como pivote.'));
    campo(c,'Arreglo:',txt,t=>{txt=t;armar();},'14rem');
    botones(c,Object.entries(NOM),alg,k=>{alg=k;armar();});
  }
  const T=pasos(c); sec.append(c);
  function armar(){
    const a=numeros(txt).slice(0,14);
    T.poner(framesOrden(a,alg),(f,v,info)=>{
      const n=f.a.length, W=Math.max(1,n)*46+10, H=170, mx=Math.max(...f.a.map(Math.abs),1);
      const svg=S('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,class:'eda-svg'});
      f.a.forEach((x,i)=>{ const h=12+Math.abs(x)/mx*110, X=8+i*46, e=EST[f.m[i]||'def'];
        svg.append(S('rect',{x:X,y:140-h,width:38,height:h,rx:5,style:`fill:${f.m[i]?e[0]:'var(--surface)'};stroke:${f.m[i]?e[1]:'var(--axis)'};stroke-width:1.5`}));
        svg.append(S('text',{x:X+19,y:140-h-5,'text-anchor':'middle',style:'fill:var(--ink);font-size:13px;font-weight:700'},num(x)));
        svg.append(S('text',{x:X+19,y:158,'text-anchor':'middle',style:'fill:var(--muted);font-size:11px'},i)); });
      v.append(svg);
      filas(info,[['comparaciones',String(f.comp)],[alg==='merge'?'escrituras':alg==='insercion'?'desplazamientos':'intercambios',String(f.inter)]]);
    });
  }
  armar();
}

/* ================= montaje ================= */
const MODOS={crecimiento:labCrecimiento,hanoi:labHanoi,pila:labPila,bst:labBST,heap:labHeap,huffman:labHuffman,grafo:labGrafo,orden:labOrden};
function montarLaboratorio(sec,op){
  op=op||{};
  if(MODOS[op.modo]) return MODOS[op.modo](sec,op);
  const zona=el('div');
  const nombres=[['crecimiento','Big-O'],['hanoi','Hanoi'],['pila','Pila'],['bst','BST y AVL'],['heap','Heap'],['huffman','Huffman'],['grafo','Grafos'],['orden','Ordenamiento']];
  const bts=nombres.map(([k,t])=>{ const bb=el('button',{class:'btn'+(k==='bst'?' on':''),type:'button',onclick:()=>{ bts.forEach(x=>x.classList.toggle('on',x===bb)); zona.textContent=''; MODOS[k](zona,{}); if(window.renderMath) renderMath(zona); if(window.relayout) requestAnimationFrame(relayout); }},t); return bb; });
  sec.append(el('div',{class:'controls lab-modos'},...bts),zona);
  MODOS.bst(zona,{});
}
window.montarLaboratorio=montarLaboratorio;
window.EDA_FRAMES={framesBST,framesHeap,framesHuffman,framesGrafo,framesOrden,GRAFOS};

registerModule({
  id:'laboratorio', title:'Laboratorio', unidad:'lab',
  lead:'Ocho herramientas que ejecutan paso a paso lo que se hace a mano en la prueba: crecimiento Big-O, Hanoi, pilas, árboles BST y AVL, heaps, Huffman, grafos y ordenamientos.',
  build(sec){ montarLaboratorio(sec,{}); }
});
})();

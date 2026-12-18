'use strict';
/* =====================================================================
   Práctica al final de cada tema.

   Mirar una figura moverse no garantiza haberla entendido: la única forma de
   saberlo es responder algo. Cada tema termina con una tarjeta de preguntas
   cortas (alternativas o un número) y un ejercicio tipo prueba con el
   desarrollo revelado paso a paso. Cada pregunta explica la respuesta y,
   cuando aplica, ofrece volver a la tarjeta animada donde se ve la idea.

   Los bancos viven en js/ej-*.js y se registran así:

     registrarPractica('producto-punto', [
       {tipo:'alt', q:'…', op:['…','…','…','…'], ok:0, exp:'…', ver:'El producto punto'},
       {tipo:'num', q:'…', ok:5, tol:0.01, unidad:'', exp:'…'},
       {tipo:'des', q:'…', pasos:[{tex:'…', nota:'…'}], res:'…'}
     ]);

   · `q`, `op`, `exp`, `res` y `nota` son HTML con LaTeX entre $…$.
   · `ok` es el índice de la alternativa correcta (las alternativas se barajan
     al mostrarse, así que el índice se refiere al orden en que se escriben).
   · `ver` es un trozo del título (<h3>) de la tarjeta del tema que muestra la
     idea; aparece como enlace después de responder.
   · `num` acepta coma o punto decimal y una tolerancia absoluta `tol`.

   El avance se guarda en el navegador (localStorage) por tema, y el mapa del
   ramo lo muestra. Nada sale del navegador.
   ===================================================================== */
window.PRACTICA=window.PRACTICA||{};
/* Atajos de escritura para los bancos: \sen y \arcsen se expanden a
   \operatorname{…}, que es como los escribe el resto de la app. */
function expandirMacros(x){
  if(typeof x==='string') return x.replace(/\\arcsen(?![a-zA-Z])/g,'\\operatorname{arcsen}').replace(/\\sen(?![a-zA-Z])/g,'\\operatorname{sen}');
  if(Array.isArray(x)) return x.map(expandirMacros);
  if(x&&typeof x==='object'){ const o={}; for(const k in x) o[k]=expandirMacros(x[k]); return o; }
  return x;
}
function registrarPractica(id, items){ window.PRACTICA[id]=expandirMacros(items); }

const PKEY='geo_practica_v1';
function leerAvance(){ try{ return JSON.parse(localStorage.getItem(PKEY))||{}; }catch(_){ return {}; } }
function guardarAvance(a){ try{ localStorage.setItem(PKEY, JSON.stringify(a)); }catch(_){ /* modo incógnito */ } }
/* resumen de un tema: {resp, ok, total} — `total` cuenta solo lo que se
   corrige solo (alternativas y números); el desarrollo no se califica. */
function avanceDe(id){
  const items=window.PRACTICA[id]||[];
  const reg=leerAvance()[id]||{};
  const calif=items.map((it,i)=>[it,i]).filter(([it])=>it.tipo!=='des');
  let resp=0, ok=0;
  for(const [,i] of calif){ if(reg[i]!=null){ resp++; if(reg[i])ok++; } }
  return {resp, ok, total:calif.length};
}
function anotar(id, i, acierto){
  const a=leerAvance(); a[id]=a[id]||{}; a[id][i]=acierto; guardarAvance(a);
  document.dispatchEvent(new CustomEvent('practicaactualizada',{detail:{id}}));
}
function borrarAvance(id){
  const a=leerAvance(); delete a[id]; guardarAvance(a);
  document.dispatchEvent(new CustomEvent('practicaactualizada',{detail:{id}}));
}

const barajar=arr=>{ const a=arr.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };

/* Lleva a la tarjeta del tema cuyo título contiene `texto` y la destaca un
   momento, para que se vea a cuál se refería la explicación. */
function irATarjeta(sec, texto){
  const h=[...sec.querySelectorAll('.card>h3')].find(n=>n.textContent.toLowerCase().includes(texto.toLowerCase()));
  if(!h) return;
  const card=h.parentElement;
  card.scrollIntoView({behavior:'smooth', block:'start'});
  card.classList.remove('destello'); void card.offsetWidth; card.classList.add('destello');
}

function practica(sec, modId){
  const items=window.PRACTICA[modId];
  if(!items||!items.length) return;
  const card=el('div',{class:'card practica'});
  card.append(el('h3',{},'Pon a prueba lo que viste'));
  card.append(el('p',{class:'note'},'Responde antes de mirar la explicación. Si fallas, la explicación dice por qué y te lleva a la tarjeta donde se ve la idea. Tu avance queda guardado en este navegador.'));
  const marcador=el('div',{class:'practica-marcador'});
  card.append(marcador);
  const pintarMarcador=()=>{
    const a=avanceDe(modId);
    marcador.textContent='';
    marcador.append(
      el('span',{},`${a.resp} de ${a.total} respondidas · ${a.ok} correctas`),
      el('div',{class:'practica-barra'},el('i',{style:`width:${a.total?100*a.ok/a.total:0}%`})),
      a.resp?el('button',{class:'btn chico',type:'button',onclick:()=>{ borrarAvance(modId); reconstruir(); }},'Empezar de nuevo'):null
    );
  };
  const lista=el('div',{class:'practica-lista'});
  card.append(lista);

  function reconstruir(){
    lista.textContent='';
    const reg=leerAvance()[modId]||{};
    items.forEach((it,i)=>lista.append(pregunta(it,i,reg[i])));
    renderMath(lista);
    pintarMarcador();
  }

  function explicacion(it, acierto){
    const caja=el('div',{class:'practica-exp '+(acierto?'bien':'mal')});
    caja.append(el('p',{class:'veredicto'},acierto?'✓ Correcto.':'✗ No es esa.'));
    if(it.exp) caja.append(el('div',{html:it.exp}));
    if(it.ver) caja.append(el('button',{class:'btn chico',type:'button',onclick:()=>irATarjeta(sec,it.ver)},'↑ Verlo en la tarjeta «'+it.ver+'»'));
    return caja;
  }

  function pregunta(it, i, previo){
    const n=el('div',{class:'preg'});
    const cab=el('div',{class:'preg-q'},el('span',{class:'preg-n'},String(i+1)),el('div',{html:it.q}));
    n.append(cab);

    if(it.tipo==='alt'){
      const ops=barajar(it.op.map((t,k)=>({t,k})));
      const caja=el('div',{class:'preg-op'});
      const responder=(k,btn)=>{
        const acierto=(k===it.ok);
        caja.querySelectorAll('button').forEach(b=>{
          b.disabled=true;
          if(+b.dataset.k===it.ok) b.classList.add('correcta');
        });
        if(!acierto&&btn) btn.classList.add('incorrecta');
        n.append(explicacion(it,acierto));
        renderMath(n);
        if(btn){ anotar(modId,i,acierto); pintarMarcador(); }
      };
      ops.forEach(o=>{
        const b=el('button',{class:'opcion',type:'button',html:o.t});
        b.dataset.k=o.k;
        b.onclick=()=>responder(o.k,b);
        caja.append(b);
      });
      n.append(caja);
      if(previo!=null){
        /* ya respondida en otra visita: se muestra resuelta, sin volver a
           contarla; «Empezar de nuevo» la limpia */
        caja.querySelectorAll('button').forEach(b=>{ b.disabled=true; if(+b.dataset.k===it.ok)b.classList.add('correcta'); });
        n.append(explicacion(it,previo));
      }
    }

    else if(it.tipo==='num'){
      const inp=el('input',{type:'text',inputmode:'decimal',class:'num',placeholder:'tu respuesta','aria-label':'Respuesta'});
      const btn=el('button',{class:'btn primary',type:'button'},'Comprobar');
      const fila=el('div',{class:'controls'},inp,it.unidad?el('span',{class:'unid'},it.unidad):null,btn);
      const msg=el('p',{class:'msg'});
      n.append(fila,msg);
      const leer=s=>parseFloat(String(s).trim().replace(/\s/g,'').replace(',','.'));
      const comprobar=()=>{
        const v=leer(inp.value);
        if(!isFinite(v)){ msg.className='msg err'; msg.textContent='Escribe un número (puede llevar coma decimal).'; return; }
        const acierto=Math.abs(v-it.ok)<=(it.tol!=null?it.tol:1e-6);
        inp.disabled=true; btn.disabled=true; msg.textContent='';
        n.append(explicacion(it,acierto)); renderMath(n);
        anotar(modId,i,acierto); pintarMarcador();
      };
      btn.onclick=comprobar;
      inp.addEventListener('keydown',e=>{ if(e.key==='Enter')comprobar(); });
      if(previo!=null){ inp.disabled=true; btn.disabled=true; inp.value=String(it.ok).replace('.',','); n.append(explicacion(it,previo)); }
    }

    else if(it.tipo==='des'){
      n.classList.add('preg-des');
      cab.querySelector('.preg-n').textContent='✎';
      n.append(el('p',{class:'note'},'Ejercicio tipo prueba. Resuélvelo en papel y después compáralo con el desarrollo, paso a paso.'));
      const zona=el('div');
      const b=el('button',{class:'btn',type:'button',onclick:()=>{
        b.remove();
        Pasos(zona, it.pasos, {modId:null});
        if(it.res) zona.append(el('div',{class:'practica-res',html:'<b>Resultado.</b> '+it.res}));
        renderMath(zona);
      }},'Ver el desarrollo');
      n.append(b,zona);
    }
    return n;
  }

  reconstruir();
  sec.append(card);
}

window.registrarPractica=registrarPractica;
window.practica=practica;
window.avanceDe=avanceDe;

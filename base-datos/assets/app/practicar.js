'use strict';
/* =====================================================================
   Practicar: la parte de la app para la que se abre.

   Se elige un tema (o se mezcla una unidad entera) y aparece un ejercicio a la
   vez. El estudiante lo intenta en papel o responde, pide pistas si se traba y
   después ve la resolución paso a paso. Si el ejercicio se entiende mejor
   moviendo la figura, al ver la resolución se ofrece el laboratorio ahí mismo
   con la figura del enunciado ya cargada.

   Los ejercicios viven en js/ej-unidad*.js y se registran así:

     registrarPractica('producto-punto', [
       {tipo:'num', q:'…', ok:5, tol:0.01, unidad:'',
        pistas:['…','…'],                      // opcionales, se revelan de a una
        pasos:[{tex:'…', nota:'…'}],           // resolución paso a paso
        exp:'…',                               // explicación corta (si no hay pasos)
        lab:{objetos:[{tipo:'recta',m:1,n:0}]},// opcional: laboratorio con esto cargado
        ver:'trozo del título de la tarjeta de repaso'},
       {tipo:'alt', q:'…', op:['…','…','…','…'], ok:0, …},
       {tipo:'des', q:'…', pasos:[…], res:'…', …}   // se resuelve en papel
     ]);

   · Todo el texto es HTML con LaTeX entre $…$; \sen y \arcsen se expanden.
   · `ok` es el índice de la alternativa correcta antes de barajar.
   · `des` no se corrige solo: al ver la resolución el estudiante dice si le
     salió, y eso cuenta para su avance.
   · El avance se guarda en el navegador (localStorage). Nada sale de él.
   ===================================================================== */
window.PRACTICA=window.PRACTICA||{};
function expandirMacros(x){
  if(typeof x==='string') return escMathEn(x).replace(/\\arcsen(?![a-zA-Z])/g,'\\operatorname{arcsen}').replace(/\\sen(?![a-zA-Z])/g,'\\operatorname{sen}');
  if(Array.isArray(x)) return x.map(expandirMacros);
  if(x&&typeof x==='object'){ const o={}; for(const k in x) o[k]=expandirMacros(x[k]); return o; }
  return x;
}
/* los ejercicios tipo prueba (con desarrollo) van primero dentro del tema */
const peso=x=>(x.tipo==='des'||(x.pasos&&x.pasos.length))?0:1;
const ordenar=arr=>arr.sort((a,b)=>peso(a)-peso(b)||a._i-b._i);
function registrarPractica(id, items){
  window.PRACTICA[id]=ordenar(expandirMacros(items).map((x,i)=>Object.assign({_i:i},x)));
}
/* Suma ejercicios a un tema ya registrado (js/ej-mas.js). Los nuevos toman
   índices después de los existentes, así el avance guardado no se mueve.
   pistasDes y labDes se agregan al primer ejercicio de desarrollo del tema. */
function ampliarPractica(id, op){
  const base=(window.PRACTICA[id]||[]).slice();
  const des=base.slice().sort((a,b)=>a._i-b._i).find(x=>x.tipo==='des');
  if(des&&op.pistasDes&&!des.pistas) des.pistas=expandirMacros(op.pistasDes);
  if(des&&op.labDes&&!des.lab) des.lab=op.labDes;
  const n=base.reduce((m,x)=>Math.max(m,x._i+1),0);
  const nuevos=expandirMacros(op.nuevos||[]).map((x,k)=>Object.assign({_i:n+k},x));
  window.PRACTICA[id]=ordenar(base.concat(nuevos));
}
window.ampliarPractica=ampliarPractica;

const PKEY='bd_practicar_v1', ULT='bd_practicar_ultimo';
const leerJSON=(k,d)=>{ try{ return JSON.parse(localStorage.getItem(k))||d; }catch(_){ return d; } };
const guardarJSON=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(_){ /* modo incógnito */ } };
function avanceDe(id){
  const items=window.PRACTICA[id]||[], reg=leerJSON(PKEY,{})[id]||{};
  let resp=0, ok=0;
  items.forEach(it=>{ const r=reg[it._i]; if(r!=null){ resp++; if(r)ok++; } });
  return {resp, ok, total:items.length};
}
function anotar(id, item, acierto){
  const a=leerJSON(PKEY,{}); a[id]=a[id]||{}; a[id][item._i]=acierto; guardarJSON(PKEY,a);
  document.dispatchEvent(new CustomEvent('practicaactualizada',{detail:{id}}));
}
const resultado=(id,item)=>{ const r=(leerJSON(PKEY,{})[id]||{})[item._i]; return r==null?null:r; };
const barajar=arr=>{ const a=arr.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };

/* Abre en Repaso la tarjeta cuyo título contiene `texto`, desplegada. */
function verEnRepaso(modId, texto){
  activate(modId);
  const sec=document.getElementById('mod-'+modId); if(!sec||!texto) return;
  const h=[...sec.querySelectorAll('.card h3')].find(n=>n.textContent.toLowerCase().includes(texto.toLowerCase()));
  if(!h) return;
  const card=h.closest('.card');
  if(card.tagName==='DETAILS'){ card.open=true; requestAnimationFrame(relayout); }
  setTimeout(()=>{ card.scrollIntoView({behavior:'smooth',block:'start'}); card.classList.remove('destello'); void card.offsetWidth; card.classList.add('destello'); },60);
}

registerModule({
  id:'practicar', title:'Practicar', unidad:'practica',
  lead:'Elige un tema y resuelve ejercicios tipo prueba, uno a la vez. Si te trabas, pide una pista; al final ves la resolución paso a paso.',
  build(sec){
    const raiz=el('div',{class:'practicar'});
    sec.append(raiz);
    const temasDeUnidad=u=>window.MODULES.filter(m=>m.unidad===u&&window.PRACTICA[m.id]);
    const nombreUnidad=u=>'Unidad '+u+(window.CURSO.unidades[u]?' · '+window.CURSO.unidades[u]:'');

    /* ---------- elegir tema ---------- */
    function vistaTemas(){
      raiz.textContent='';
      sec.querySelector('.lead').style.display='';
      const ult=leerJSON(ULT,null);
      if(ult&&ult.tema&&window.PRACTICA[ult.tema]){
        const m=moduloPorId(ult.tema);
        raiz.append(el('div',{class:'card continuar'},
          el('div',{},el('p',{class:'note'},'Donde quedaste'),el('b',{},m?m.title:'')),
          el('button',{class:'btn primary',type:'button',onclick:()=>sesion([ult.tema],m.title)},'Seguir practicando →')));
      }
      ['I','II','III','IV','V'].forEach(u=>{
        const temas=temasDeUnidad(u); if(!temas.length) return;
        const card=el('div',{class:'card'});
        const cab=el('div',{class:'practicar-cab'},el('h3',{},nombreUnidad(u)),
          el('button',{class:'btn',type:'button',onclick:()=>sesion(temas.map(t=>t.id),nombreUnidad(u)+' · mezclada',true)},'🔀 Mezclar la unidad'));
        card.append(cab);
        const grilla=el('div',{class:'practicar-temas'});
        temas.forEach(m=>{
          const a=avanceDe(m.id);
          const b=el('button',{class:'tema-ej',type:'button',onclick:()=>sesion([m.id],m.title)},
            el('span',{class:'t'},m.title),
            el('span',{class:'avance'+(a.total&&a.ok===a.total?' completo':'')},a.resp?`${a.ok} de ${a.total}`:`${a.total} ejercicios`),
            el('span',{class:'barra'},el('i',{style:`width:${a.total?100*a.ok/a.total:0}%`})));
          grilla.append(b);
        });
        card.append(grilla);
        raiz.append(card);
      });
      raiz.append(el('p',{class:'note'},'El avance se guarda en este navegador. Un ejercicio cuenta como logrado cuando lo respondes bien, o cuando ves la resolución y marcas que te salió.'));
    }

    /* ---------- una sesión: lista de ejercicios, uno a la vez ---------- */
    function sesion(ids, titulo, mezclar){
      let lista=[];
      ids.forEach(id=>(window.PRACTICA[id]||[]).forEach(it=>lista.push({id,it})));
      if(mezclar) lista=barajar(lista).slice(0,10);
      /* empieza en el primero que todavía no está logrado */
      let i=Math.max(0,lista.findIndex(x=>resultado(x.id,x.it)!==true));
      if(ids.length===1) guardarJSON(ULT,{tema:ids[0]});
      sec.querySelector('.lead').style.display='none';
      const mostrar=()=>{
        raiz.textContent='';
        const barra=el('div',{class:'practicar-barra'},
          el('button',{class:'btn',type:'button',onclick:vistaTemas},'← Temas'),
          el('b',{class:'practicar-tit'},titulo));
        const puntos=el('div',{class:'practicar-puntos'});
        lista.forEach((x,k)=>{
          const r=resultado(x.id,x.it);
          puntos.append(el('button',{type:'button','aria-label':'Ejercicio '+(k+1),
            class:'pt'+(k===i?' actual':'')+(r===true?' bien':r===false?' mal':''),onclick:()=>{ i=k; mostrar(); }}));
        });
        barra.append(puntos);
        raiz.append(barra);
        raiz.append(ejercicio(lista[i], i, lista.length, ()=>{ if(i<lista.length-1){ i++; mostrar(); window.scrollTo({top:0,behavior:'smooth'}); } else fin(); }));
        renderMath(raiz);
      };
      const fin=()=>{
        raiz.textContent='';
        const ok=lista.filter(x=>resultado(x.id,x.it)===true).length;
        raiz.append(el('div',{class:'card fin'},
          el('h3',{},'Terminaste esta ronda'),
          el('p',{},`Lograste ${ok} de ${lista.length} ejercicios.`),
          el('div',{class:'controls'},
            ok<lista.length?el('button',{class:'btn primary',type:'button',onclick:()=>{ i=lista.findIndex(x=>resultado(x.id,x.it)!==true); mostrar(); }},'Volver a los que faltan'):null,
            el('button',{class:'btn',type:'button',onclick:vistaTemas},'Elegir otro tema'))));
      };
      mostrar();
      window.scrollTo({top:0});
    }

    /* ---------- un ejercicio ---------- */
    function ejercicio({id,it}, k, n, siguiente){
      const m=moduloPorId(id);
      const card=el('div',{class:'card ejercicio'});
      card.append(el('p',{class:'ej-meta'},
        el('span',{},it.tipo==='des'||(it.pasos&&it.pasos.length)?'Ejercicio tipo prueba':'Pregunta rápida'),
        ' · ',m?m.title:'',' · ',`${k+1} de ${n}`));
      card.append(el('div',{class:'ej-q',html:it.q}));

      const respuesta=el('div',{class:'ej-resp'});
      const ayudas=el('div',{class:'ej-ayudas'});
      const zonaPistas=el('div',{class:'ej-pistas'});
      const zonaRes=el('div',{class:'ej-res'});
      const zonaLab=el('div',{class:'ej-lab'});
      const pie=el('div',{class:'controls ej-pie'});
      card.append(respuesta,zonaPistas,ayudas,zonaRes,zonaLab,pie);

      let resuelto=false;
      const btnSig=el('button',{class:'btn primary',type:'button',onclick:siguiente},k<n-1?'Siguiente ejercicio →':'Terminar');

      /* pistas: de a una */
      const pistas=it.pistas||[];
      let np=0;
      const btnPista=el('button',{class:'btn',type:'button',onclick:()=>{
        if(np>=pistas.length) return;
        zonaPistas.append(el('div',{class:'pista-caja',html:'<b>Pista '+(np+1)+'.</b> '+pistas[np]}));
        renderMath(zonaPistas); np++;
        btnPista.textContent=np<pistas.length?'💡 Otra pista':'💡 No quedan pistas';
        btnPista.disabled=np>=pistas.length;
      }},'💡 Pista');
      if(pistas.length) ayudas.append(btnPista);

      /* resolución */
      function mostrarResolucion(){
        if(zonaRes.dataset.lista) return;
        zonaRes.dataset.lista='1';
        btnRes.remove();
        if(it.pasos&&it.pasos.length){
          zonaRes.append(el('p',{class:'ej-sub'},'Resolución paso a paso'));
          Pasos(zonaRes,it.pasos,{modId:null});
          /* se muestran todos los pasos de una: quien llega aquí ya lo intentó */
          zonaRes.querySelectorAll('.pasos-linea').forEach(f=>f.classList.add('vista'));
          zonaRes.querySelectorAll('.stepper,.stepdesc').forEach(n=>n.remove());
        }
        if(it.res) zonaRes.append(el('div',{class:'practica-res',html:'<b>Resultado.</b> '+it.res}));
        if(it.exp) zonaRes.append(el('div',{class:'practica-exp',html:it.exp}));
        renderMath(zonaRes);
        ofrecerLab();
      }
      const btnRes=el('button',{class:'btn',type:'button',onclick:()=>{ mostrarResolucion(); if(it.tipo==='des') autoevaluar(); }},
        it.tipo==='des'?'Ver resolución':'Ver resolución sin responder');
      ayudas.append(btnRes);

      /* El laboratorio muestra los elementos de la figura, o sea la respuesta:
         se ofrece recién cuando ya se vio la resolución, para comprobar y explorar. */
      function ofrecerLab(){
        if(!(it.lab&&window.montarLaboratorio)||zonaLab.dataset.lista) return;
        zonaLab.dataset.lista='1';
        const btnLab=el('button',{class:'btn',type:'button',onclick:()=>{
          btnLab.remove();
          zonaLab.append(el('p',{class:'ej-sub'},(window.CURSO&&CURSO.labTexto)||'Laboratorio: mueve la figura con el dedo y mira cómo cambian sus elementos'));
          window.montarLaboratorio(zonaLab,Object.assign({compacto:true},it.lab));
          renderMath(zonaLab); requestAnimationFrame(relayout);
        }},'🧪 Verlo en el laboratorio');
        zonaLab.append(btnLab);
      }
      if(m) ayudas.append(el('button',{class:'btn',type:'button',onclick:()=>verEnRepaso(id,it.ver)},'📖 Repasar la teoría'));

      function cerrar(acierto){
        resuelto=true;
        anotar(id,it,acierto);
        pie.textContent='';
        pie.append(btnSig);
      }

      /* tipos de respuesta */
      if(it.tipo==='alt'){
        const caja=el('div',{class:'preg-op'});
        barajar(it.op.map((t,j)=>({t,j}))).forEach(o=>{
          const b=el('button',{class:'opcion',type:'button',html:o.t,onclick:()=>{
            const acierto=o.j===it.ok;
            caja.querySelectorAll('button').forEach(x=>{ x.disabled=true; if(+x.dataset.j===it.ok)x.classList.add('correcta'); });
            if(!acierto) b.classList.add('incorrecta');
            respuesta.append(el('p',{class:'veredicto '+(acierto?'bien':'mal')},acierto?'✓ Correcto.':'✗ No es esa. Mira la resolución.'));
            mostrarResolucion(); cerrar(acierto);
          }});
          b.dataset.j=o.j; caja.append(b);
        });
        respuesta.append(caja);
      }
      else if(it.tipo==='num'){
        const inp=el('input',{type:'text',inputmode:'decimal',class:'num',placeholder:'tu respuesta','aria-label':'Respuesta'});
        const msg=el('p',{class:'msg'});
        const leer=s=>parseFloat(String(s).trim().replace(/\s/g,'').replace(',','.'));
        const comprobar=()=>{
          const v=leer(inp.value);
          if(!isFinite(v)){ msg.className='msg err'; msg.textContent='Escribe un número (puede llevar coma decimal).'; return; }
          const acierto=Math.abs(v-it.ok)<=(it.tol!=null?it.tol:1e-6);
          inp.disabled=true; btnC.disabled=true;
          msg.className='msg '+(acierto?'okc':'err');
          msg.textContent=acierto?'✓ Correcto.':'✗ No da eso. Mira la resolución.';
          mostrarResolucion(); cerrar(acierto);
        };
        const btnC=el('button',{class:'btn primary',type:'button',onclick:comprobar},'Comprobar');
        inp.addEventListener('keydown',e=>{ if(e.key==='Enter')comprobar(); });
        respuesta.append(el('div',{class:'controls'},inp,it.unidad?el('span',{class:'unid'},it.unidad):null,btnC),msg);
      }
      else{
        respuesta.append(el('p',{class:'note'},'Resuélvelo en papel. Cuando lo tengas, o si te trabas del todo, mira la resolución.'));
      }
      function autoevaluar(){
        if(resuelto) return;
        pie.textContent='';
        pie.append(el('span',{class:'note'},'¿Te salió?'),
          el('button',{class:'btn',type:'button',onclick:()=>cerrar(true)},'Sí, me salió'),
          el('button',{class:'btn',type:'button',onclick:()=>cerrar(false)},'No, me equivoqué'));
      }
      pie.append(el('button',{class:'btn chico',type:'button',onclick:siguiente},'Saltar →'));
      return card;
    }

    window.practicarTema=id=>{ const m=moduloPorId(id); if(window.PRACTICA[id]) sesion([id],m?m.title:''); };
    vistaTemas();
    document.addEventListener('practicaactualizada',()=>{ /* la grilla se repinta al volver a ella */ });
  }
});

window.registrarPractica=registrarPractica;
window.avanceDe=avanceDe;

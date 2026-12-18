/* Mapa del ramo: índice por unidad, en el orden en que se dictan los temas.
   No hay calendario: el lector entra buscando el tema que lo complica. Los temas
   en gris todavía no están escritos (core.js les pinta una ficha con lo que van
   a cubrir). */
registerModule({
  id:'inicio', title:'Apuntes por lenguaje', unidad:'inicio',
  lead:'Teoría de C++, Java y C#, tema por tema, con el mismo ejemplo escrito en los tres lenguajes cuando sirve compararlos.',
  build(sec){
    const C=window.CURSO;

    const intro=el('div',{class:'card'});
    intro.append(el('h3',{},'Cómo se usa'));
    intro.append(el('p',{},'Cada pestaña de arriba es un lenguaje. Los temas se leen de corrido: primero la idea, después el código comentado y al final lo que suele confundir.'));
    intro.append(el('p',{},'Cuando un bloque de código tiene botones ',el('b',{},'C++ · Java · C#'),', puedes cambiar de lenguaje o tocar ',el('b',{},'Ver juntos'),' para compararlos.'));
    intro.append(el('p',{class:'note'},'Las figuras de memoria y de polimorfismo se recorren paso a paso con los botones.'));
    sec.append(intro);

    const unidades=[...new Set(window.MODULES.map(m=>m.unidad))].filter(u=>!['inicio','lab','practica'].includes(u));
    unidades.forEach(u=>{
      const temas=window.MODULES.filter(m=>m.unidad===u);
      if(!temas.length)return;
      const card=el('div',{class:'card'});
      card.append(el('h3',{},'Unidad '+u+(C.unidades[u]?' · '+C.unidades[u]:'')));
      const listos=temas.filter(m=>!m.pendiente).length;
      if(listos<temas.length){
        card.append(el('p',{class:'note'},listos+' de '+temas.length+' temas animados; los grises están en camino.'));
      }
      const lista=el('div',{class:'temas-lista'});
      temas.forEach(m=>{
        const badge=el('span',{class:'avance'});
        badge.dataset.mod=m.id;
        lista.append(el('a',{
          class:'tema-item'+(m.pendiente?' pend':''),
          href:'#'+m.id,
          onclick:e=>{e.preventDefault();activate(m.id);}
        },m.title,badge));
      });
      card.append(lista);
      sec.append(card);
    });

    if(C.bibliografia) sec.append(el('p',{class:'fuente suelta'},'Bibliografía del ramo: '+C.bibliografia));

    /* avance de práctica por tema: «3/5 ✓» al lado del título */
    const pintarAvance=()=>{
      if(!window.avanceDe) return;
      sec.querySelectorAll('.avance').forEach(b=>{
        const a=window.avanceDe(b.dataset.mod);
        b.textContent=a.resp?`${a.ok}/${a.total}${a.ok===a.total?' ✓':''}`:'';
        b.classList.toggle('completo',a.total>0&&a.ok===a.total);
        b.title=a.resp?`Práctica: ${a.ok} correctas de ${a.total}`:'';
      });
    };
    pintarAvance();
    document.addEventListener('practicaactualizada',pintarAvance);
  }
});

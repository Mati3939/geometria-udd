/* Mapa del ramo: índice por unidad, en el orden en que se dictan los temas.
   No hay calendario: el lector entra buscando el tema que lo complica. Los temas
   en gris todavía no están escritos (core.js les pinta una ficha con lo que van
   a cubrir). */
registerModule({
  id:'inicio', title:'Apuntes por unidad', unidad:'inicio',
  lead:'Teoría de visualización de datos tema por tema: qué gráfico usar, cómo hacerlo en Python y cómo hacer que comunique.',
  build(sec){
    const C=window.CURSO;

    const intro=el('div',{class:'card'});
    intro.append(el('h3',{},'Cómo se usa'));
    intro.append(el('p',{},'Cada pestaña de arriba es una unidad. Los temas se leen de corrido: primero la idea, después el código comentado y al final los errores que más se repiten.'));
    intro.append(el('p',{},'Cuando un bloque de código tiene botones, puedes cambiar entre librerías (seaborn, Plotly, Altair) o tocar ',el('b',{},'Ver juntos'),' para compararlas.'));
    intro.append(el('p',{class:'note'},'Las figuras se mueven: cambia los bins de un histograma, la correlación de una nube de puntos o qué barra destacar, y mira qué pasa.'));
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

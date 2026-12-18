/* Mapa del ramo: índice por unidad, en el orden en que se dictan los temas.
   No hay calendario: el lector entra buscando el tema que lo complica. Los temas
   en gris todavía no están escritos (core.js les pinta una ficha con lo que van
   a cubrir). */
registerModule({
  id:'inicio', title:'Repaso por tema', unidad:'inicio',
  lead:'Cada tema parte con lo esencial (sus fórmulas) y debajo tiene la explicación con figuras que se pueden mover.',
  build(sec){
    const C=window.CURSO;

    const intro=el('div',{class:'card'});
    intro.append(el('h3',{},'Cómo se usa'));
    intro.append(el('p',{},'Para estudiar conviene partir por ',el('b',{},'✏️ Practicar'),': ejercicios tipo prueba con pistas y resolución paso a paso. Este repaso sirve cuando un ejercicio te deja una duda.'));
    intro.append(el('p',{class:'note'},'En las figuras, los puntos con halo se arrastran con el mouse o con el dedo. Cada tema tiene su propia dirección para compartirlo.'));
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

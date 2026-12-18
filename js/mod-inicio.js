/* Mapa del ramo: índice por unidad, en el orden en que se dictan los temas.
   No hay calendario: el lector entra buscando el tema que lo complica. Los temas
   en gris todavía no están escritos (core.js les pinta una ficha con lo que van
   a cubrir). */
registerModule({
  id:'inicio', title:'Mapa del ramo', unidad:'inicio',
  lead:'Todos los temas de Geometría, agrupados por unidad. Cada uno parte con la idea dibujada y en movimiento, y recién después aparece la fórmula.',
  build(sec){
    const C=window.CURSO;

    const intro=el('div',{class:'card'});
    intro.append(el('h3',{},'Cómo usar esto'));
    intro.append(el('p',{},'En la barra de arriba se elige la unidad y, dentro de ella, el tema. Cada tema es una pantalla sola: las figuras se mueven con ',el('b',{},'▶ Reproducir'),' y los deslizadores cambian los datos del dibujo. Conviene moverlos y observar qué cambia.'));
    intro.append(el('p',{class:'note'},'Atajos de teclado: las teclas $1$ a $9$ saltan entre los temas de la unidad actual, y ',el('b',{},'Inicio'),' vuelve a esta pantalla. El botón 🌗 de arriba a la derecha alterna entre claro y oscuro.'));
    intro.append(el('p',{},'Los puntos con halo dentro de las figuras se pueden ',el('b',{},'arrastrar'),' con el mouse o con el dedo. Las animaciones parten quietas: se recorren a mano con la barra de tiempo o se reproducen con ▶.'));
    intro.append(el('p',{},'Cada tema termina con ',el('b',{},'Pon a prueba lo que viste'),': preguntas cortas con explicación y un ejercicio tipo prueba resuelto paso a paso. El avance se guarda en este navegador y se ve en esta lista.'));
    intro.append(el('p',{class:'note'},'Cada tema tiene su propia dirección, así que se puede compartir el enlace de uno puntual.'));
    intro.append(el('p',{},'La última pestaña, ',el('b',{},'🧪 Laboratorio'),', es un plano libre: se agregan rectas, vectores y cónicas —con un clic o escribiendo su ecuación general— y la app indica sus elementos y cómo se relacionan entre sí. Sirve para comprobar un resultado propio o para explorar qué pasa al cambiar un dato.'));
    sec.append(intro);

    const unidades=[...new Set(window.MODULES.map(m=>m.unidad))].filter(u=>u!=='inicio'&&u!=='lab');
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

    sec.append(el('p',{class:'fuente suelta'},'Bibliografía del ramo: '+C.bibliografia));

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

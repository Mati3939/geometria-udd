/* Unidad I · Lógica y conjuntos: repaso corto de cada tema. */
(()=>{const R=String.raw;
registerModule({id:'logica', title:'Lógica proposicional', unidad:'I',
  lead:'Conectivos, tablas de verdad y cómo saber si una fórmula es tautología.',
  build(sec){
    tarjeta(sec,'Los conectivos',[
      R`Una proposición es verdadera (V) o falsa (F), nunca las dos. Los conectivos arman proposiciones nuevas, y su valor depende solo del valor de las partes.`,
      {lista:[R`$\neg p$ es V cuando $p$ es F.`,R`$p\wedge q$ es V solo si las dos son V.`,R`$p\vee q$ es F solo si las dos son F.`,R`$p\veebar q$ es V cuando tienen valores distintos.`,R`$p\to q$ es F solo si $p$ es V y $q$ es F.`,R`$p\leftrightarrow q$ es V cuando tienen el mismo valor.`]},
      {nota:R`El condicional con antecedente falso es verdadero: «si llueve, llevo paraguas» no se rompe un día sin lluvia.`}
    ]);
    tarjeta(sec,'Tablas de verdad',[
      R`Con $n$ proposiciones hay $2^n$ filas. Se calcula de adentro hacia afuera, una columna por paso, y la última columna clasifica la fórmula.`,
      {lista:[R`<b>Tautología:</b> siempre V.`,R`<b>Contradicción:</b> siempre F.`,R`<b>Contingencia:</b> a veces V y a veces F.`]},
      {f:R`p\equiv q\iff p\leftrightarrow q\ \text{es tautología}`},
      {nota:R`En el laboratorio puedes armar la tabla de cualquier fórmula y ver cada columna.`}
    ]);
    tarjeta(sec,'El condicional y sus variantes',[
      {f:R`p\to q\equiv\neg p\vee q\equiv\neg q\to\neg p`},
      R`La contrapositiva $\neg q\to\neg p$ dice lo mismo que el condicional. La recíproca $q\to p$ y la inversa $\neg p\to\neg q$ no.`,
      {f:R`\neg(p\to q)\equiv p\wedge\neg q`}
    ]);
  }});
registerModule({id:'cuantificadores', title:'Leyes lógicas y cuantificadores', unidad:'I',
  lead:'Simplificar con leyes en vez de tablas, y negar frases con «para todo» y «existe».',
  build(sec){
    tarjeta(sec,'Leyes lógicas',[
      {f:R`\neg(p\wedge q)\equiv\neg p\vee\neg q\qquad \neg(p\vee q)\equiv\neg p\wedge\neg q`},
      {f:R`p\wedge(q\vee r)\equiv(p\wedge q)\vee(p\wedge r)\qquad p\vee(p\wedge q)\equiv p`},
      {f:R`p\vee\neg p\equiv V\qquad p\wedge\neg p\equiv F\qquad p\vee F\equiv p\qquad p\wedge V\equiv p`},
      {nota:R`Para simplificar: primero se eliminan $\to$ y $\leftrightarrow$, después se aplica De Morgan para bajar las negaciones y al final distributiva y absorción.`}
    ]);
    tarjeta(sec,'Cuantificadores',[
      R`Una función proposicional $p(x)$ se vuelve proposición al cuantificarla. $\forall x,\,p(x)$ es V si se cumple para todos; $\exists x,\,p(x)$ es V si hay al menos uno.`,
      {f:R`\neg\big(\forall x,\ p(x)\big)\equiv\exists x,\ \neg p(x)\qquad \neg\big(\exists x,\ p(x)\big)\equiv\forall x,\ \neg p(x)`},
      {nota:R`Al negar una cadena de cuantificadores, cada $\forall$ pasa a $\exists$ y viceversa, en el mismo orden, y la negación llega hasta el final.`}
    ]);
  }});
registerModule({id:'conjuntos', title:'Conjuntos y cardinalidad', unidad:'I',
  lead:'Operaciones, leyes de conjuntos y cómo contar con diagramas de Venn sin contar dos veces.',
  build(sec){
    tarjeta(sec,'Operaciones',[
      {f:R`A\cup B=\{x: x\in A\vee x\in B\}\qquad A\cap B=\{x: x\in A\wedge x\in B\}`},
      {f:R`A-B=A\cap B^c\qquad A\,\triangle\,B=(A-B)\cup(B-A)`},
      {f:R`(A\cup B)^c=A^c\cap B^c\qquad (A\cap B)^c=A^c\cup B^c`},
      {nota:R`Las leyes de conjuntos son las mismas de la lógica: $\cup$ es $\vee$, $\cap$ es $\wedge$ y el complemento es $\neg$.`}
    ]);
    tarjeta(sec,'Cardinalidad: inclusión y exclusión',[
      {f:R`|A\cup B|=|A|+|B|-|A\cap B|`},
      {f:R`|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|`},
      {fig:c=>{
        let a=30,b=25,ab=10,U=60;
        const caja=el('div',{class:'plot'}); c.append(caja);
        const P=Plano(caja,{xMin:-5,xMax:5,yMin:-3,yMax:3,alto:240,iso:true});
        const L=lectura(c);
        P.dibujar(Q=>{
          Q.parametrica(t=>[-1.2+2.2*Math.cos(t),2.2*Math.sin(t)],0,2*Math.PI,{color:'--s1',grosor:2.4});
          Q.parametrica(t=>[1.2+2.2*Math.cos(t),2.2*Math.sin(t)],0,2*Math.PI,{color:'--s7',grosor:2.4});
          Q.texto(-3.6,2.3,'A',{color:'--s1',tam:15}); Q.texto(3.3,2.3,'B',{color:'--s7',tam:15});
          Q.texto(-2.3,0,String(a-ab),{tam:16,dx:-6}); Q.texto(0,0,String(ab),{tam:16,dx:-6}); Q.texto(2.3,0,String(b-ab),{tam:16,dx:-6});
          Q.texto(3.9,-2.6,'fuera: '+Math.max(0,U-(a+b-ab)),{color:'--muted',tam:12,dx:-40});
        });
        const dib=()=>{ ab=Math.min(ab,a,b); P.redibujar(); L.set([['solo A',a-ab],['solo B',b-ab],['A ∪ B',a+b-ab],['ni A ni B',U-(a+b-ab)]]); };
        controlValor(c,{label:'|A|',min:0,max:60,paso:1,valor:a,unidad:'',onChange:v=>{a=v;dib();}});
        controlValor(c,{label:'|B|',min:0,max:60,paso:1,valor:b,unidad:'',onChange:v=>{b=v;dib();}});
        controlValor(c,{label:'|A∩B|',min:0,max:60,paso:1,valor:ab,unidad:'',onChange:v=>{ab=v;dib();}});
        c.append(el('p',{class:'note'},'De un total de 60. Al sumar |A| y |B| la zona del medio se cuenta dos veces: por eso se resta |A ∩ B|.'));
        dib();
      }}
    ]);
  }});
})();

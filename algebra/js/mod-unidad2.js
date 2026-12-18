/* Unidad II · Sumatorias e inducción. */
(()=>{const R=String.raw;
registerModule({id:'progresiones', title:'Progresiones aritméticas y geométricas', unidad:'II',
  lead:'Sumar siempre lo mismo o multiplicar siempre por lo mismo: término general y suma de los primeros términos.',
  build(sec){
    tarjeta(sec,'Progresión aritmética',[
      R`Cada término se obtiene sumando la diferencia $d$ al anterior.`,
      {f:R`a_n=a_1+(n-1)d\qquad S_n=\frac{n\,(a_1+a_n)}{2}=\frac n2\big(2a_1+(n-1)d\big)`}
    ]);
    tarjeta(sec,'Progresión geométrica',[
      R`Cada término se obtiene multiplicando el anterior por la razón $r$.`,
      {f:R`a_n=a_1\,r^{\,n-1}\qquad S_n=a_1\,\frac{1-r^n}{1-r}\ \ (r\neq1)`},
      {f:R`S_\infty=\frac{a_1}{1-r}\quad \text{si } |r|<1`},
      {nota:R`El interés compuesto es una geométrica: un capital $C$ al $i\%$ anual vale $C(1+\tfrac{i}{100})^n$ después de $n$ años.`},
      {fig:c=>{
        let a1=1,r=1.5,tipo='geo',d=2;
        btnGroup(c,[{label:'Geométrica',value:'geo'},{label:'Aritmética',value:'ari'}],v=>{tipo=v;dib();});
        const caja=el('div',{class:'plot'}); c.append(caja);
        const P=Plano(caja,{xMin:0,xMax:9,yMin:-2,yMax:20,alto:260});
        const L=lectura(c);
        const term=k=>tipo==='geo'?a1*Math.pow(r,k-1):a1+(k-1)*d;
        P.dibujar(Q=>{ Q.ejes(); const cx=Q.ctx;
          for(let k=1;k<=8;k++){ const y=term(k); cx.save(); cx.fillStyle=colorVar('--s1'); cx.globalAlpha=.75; const x0=Q.X(k-.35), x1=Q.X(k+.35); cx.fillRect(x0,Math.min(Q.Y(0),Q.Y(y)),x1-x0,Math.abs(Q.Y(y)-Q.Y(0))); cx.restore(); Q.texto(k,0,'a'+k,{color:'--muted',tam:10,dx:-7,dy:13}); } });
        const dib=()=>{ P.redibujar(); let S=0; for(let k=1;k<=8;k++) S+=term(k); L.set([['a₈',fmtN(term(8))],['S₈',fmtN(S)],[tipo==='geo'?'razón r':'diferencia d',fmtN(tipo==='geo'?r:d)]]); };
        controlValor(c,{label:'a₁',min:-3,max:5,paso:.5,valor:a1,unidad:'',onChange:v=>{a1=v;dib();}});
        controlValor(c,{label:'r',min:-1.5,max:2,paso:.1,valor:r,unidad:'',onChange:v=>{r=v;dib();}});
        controlValor(c,{label:'d',min:-3,max:3,paso:.5,valor:d,unidad:'',onChange:v=>{d=v;dib();}});
        dib();
      }}
    ]);
  }});
registerModule({id:'sumatorias', title:'Sumatorias', unidad:'II',
  lead:'La notación Σ, sus propiedades y las sumas que conviene saber.',
  build(sec){
    tarjeta(sec,'Propiedades',[
      {f:R`\sum_{k=1}^{n}(a_k+b_k)=\sum_{k=1}^{n}a_k+\sum_{k=1}^{n}b_k\qquad \sum_{k=1}^{n}c\,a_k=c\sum_{k=1}^{n}a_k\qquad \sum_{k=1}^{n}c=nc`},
      {f:R`\sum_{k=1}^{n}(a_{k+1}-a_k)=a_{n+1}-a_1\quad\text{(telescópica)}`}
    ]);
    tarjeta(sec,'Sumas conocidas',[
      {f:R`\sum_{k=1}^{n}k=\frac{n(n+1)}{2}\qquad \sum_{k=1}^{n}k^2=\frac{n(n+1)(2n+1)}{6}\qquad \sum_{k=1}^{n}k^3=\left(\frac{n(n+1)}{2}\right)^2`}
    ]);
    tarjeta(sec,'Cambiar los límites',[
      R`Para usar las fórmulas, la suma tiene que partir en $k=1$. Si parte en otro valor, se resta lo que sobra o se cambia de variable.`,
      {f:R`\sum_{k=5}^{20}k=\sum_{k=1}^{20}k-\sum_{k=1}^{4}k=210-10=200`},
      {f:R`\sum_{k=3}^{n}a_k=\sum_{j=1}^{n-2}a_{j+2}\quad (j=k-2)`}
    ]);
  }});
registerModule({id:'induccion', title:'Inducción matemática', unidad:'II',
  lead:'Demostrar que algo vale para todos los naturales con dos pasos.',
  build(sec){
    tarjeta(sec,'Los dos pasos',[
      {lista:[R`<b>Base:</b> se comprueba que $P(1)$ es verdadera.`,R`<b>Paso inductivo:</b> se supone $P(k)$ verdadera (hipótesis de inducción) y con eso se demuestra $P(k+1)$.`]},
      R`Si los dos pasos funcionan, la propiedad vale para todo $n\ge1$: la base enciende la cadena y el paso la hace avanzar de un natural al siguiente.`,
      {nota:R`El error típico es demostrar $P(k+1)$ sin usar la hipótesis. La hipótesis tiene que aparecer en algún momento.`}
    ]);
    tarjeta(sec,'Ejemplo: suma de impares',[
      {f:R`P(n):\ 1+3+5+\dots+(2n-1)=n^2`},
      R`Base: $1=1^2$. Paso: si $1+\dots+(2k-1)=k^2$, entonces sumando el siguiente impar,`,
      {f:R`k^2+(2k+1)=(k+1)^2`},
      {nota:R`Para divisibilidad se hace igual: se escribe la expresión en $k+1$ y se separa una parte que ya es múltiplo por la hipótesis.`}
    ]);
  }});
registerModule({id:'binomio', title:'Teorema del binomio', unidad:'II',
  lead:'Desarrollar una potencia de un binomio y encontrar un término sin desarrollar todo.',
  build(sec){
    tarjeta(sec,'Coeficientes binomiales',[
      {f:R`\binom nk=\frac{n!}{k!\,(n-k)!}\qquad \binom nk=\binom n{n-k}\qquad \binom nk+\binom n{k+1}=\binom{n+1}{k+1}`},
      {nota:R`La última es la regla del triángulo de Pascal.`}
    ]);
    tarjeta(sec,'El desarrollo y el término general',[
      {f:R`(a+b)^n=\sum_{k=0}^{n}\binom nk a^{\,n-k}b^{\,k}`},
      {f:R`T_{k+1}=\binom nk a^{\,n-k}b^{\,k}`},
      R`Para encontrar un término con cierta potencia de $x$, se escribe el término general, se juntan las potencias de $x$ y se iguala el exponente al pedido. Si $n$ es par, el término central es $T_{n/2+1}$.`
    ]);
  }});
})();

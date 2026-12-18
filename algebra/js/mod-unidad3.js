/* Unidad III · Complejos y polinomios. */
(()=>{const R=String.raw;
registerModule({id:'complejos', title:'Números complejos', unidad:'III',
  lead:'Forma binomial y polar, operaciones, De Moivre y raíces n-ésimas.',
  build(sec){
    tarjeta(sec,'Forma binomial',[
      {f:R`z=a+bi,\qquad i^2=-1,\qquad \bar z=a-bi,\qquad |z|=\sqrt{a^2+b^2}`},
      {f:R`(a+bi)(c+di)=(ac-bd)+(ad+bc)i\qquad \frac{z}{w}=\frac{z\,\bar w}{|w|^2}`},
      {nota:R`Para dividir se amplifica por el conjugado del denominador. Las potencias de $i$ se repiten cada 4: $i^n=i^{\,n \bmod 4}$.`}
    ]);
    tarjeta(sec,'Forma polar y De Moivre',[
      {f:R`z=r(\cos\theta+i\sen\theta)=r\,e^{i\theta},\qquad r=|z|,\quad \tan\theta=\frac ba`},
      {f:R`z\,w=r_1r_2\,e^{i(\theta_1+\theta_2)}\qquad z^n=r^n\big(\cos n\theta+i\sen n\theta\big)`},
      {nota:R`El ángulo $\theta$ se elige mirando el cuadrante de $(a,b)$, no solo con la calculadora.`}
    ]);
    tarjeta(sec,'Raíces n-ésimas',[
      {f:R`w_k=\sqrt[n]{r}\left(\cos\frac{\theta+2k\pi}{n}+i\sen\frac{\theta+2k\pi}{n}\right),\quad k=0,1,\dots,n-1`},
      R`Hay exactamente $n$ raíces, todas con el mismo módulo, repartidas cada $\tfrac{360^\circ}{n}$: forman un polígono regular. En el laboratorio, con «Raíces de $z$», se ven moverse al arrastrar $z$.`
    ]);
  }});
registerModule({id:'polinomios', title:'Polinomios: división, Ruffini y raíces', unidad:'III',
  lead:'Dividir polinomios, el teorema del resto y cómo encontrar raíces.',
  build(sec){
    tarjeta(sec,'División y teorema del resto',[
      {f:R`p(x)=q(x)\,d(x)+r(x),\qquad \operatorname{gr} r<\operatorname{gr} d`},
      {f:R`p(x)\ \text{dividido por}\ (x-a)\ \text{deja resto}\ p(a)`},
      R`Por eso $(x-a)$ divide a $p(x)$ si y solo si $p(a)=0$. La división por $x-a$ se hace rápido con Ruffini.`
    ]);
    tarjeta(sec,'Buscar raíces',[
      {lista:[R`Las raíces racionales posibles son $\tfrac pq$, con $p$ divisor del término independiente y $q$ divisor del coeficiente principal.`,
        R`Cada raíz $a$ que aparece permite bajar el grado dividiendo por $x-a$.`,
        R`Con coeficientes reales, si $a+bi$ es raíz también lo es $a-bi$.`]},
      {f:R`a_nx^n+\dots+a_0=a_n(x-x_1)(x-x_2)\cdots(x-x_n)`},
      {f:R`x_1+x_2+\dots+x_n=-\frac{a_{n-1}}{a_n}\qquad x_1x_2\cdots x_n=(-1)^n\frac{a_0}{a_n}`}
    ]);
  }});
registerModule({id:'fracciones', title:'Fracciones parciales', unidad:'III',
  lead:'Separar una fracción de polinomios en fracciones simples.',
  build(sec){
    tarjeta(sec,'Antes de empezar',[
      R`La fracción tiene que ser propia: grado del numerador menor que el del denominador. Si no lo es, primero se divide. Después se factoriza el denominador.`
    ]);
    tarjeta(sec,'Los cuatro casos',[
      {f:R`\frac{1}{(x-a)(x-b)}=\frac{A}{x-a}+\frac{B}{x-b}`},
      {f:R`\frac{1}{(x-a)^2}\ \to\ \frac{A}{x-a}+\frac{B}{(x-a)^2}`},
      {f:R`\frac{1}{(x-a)(x^2+bx+c)}\ \to\ \frac{A}{x-a}+\frac{Bx+C}{x^2+bx+c}`},
      {nota:R`Un factor cuadrático irreducible (discriminante negativo) lleva numerador $Bx+C$; repetido, lleva un término por cada potencia.`}
    ]);
    tarjeta(sec,'Encontrar las constantes',[
      R`Se multiplica por el denominador común y se evalúa en las raíces de cada factor lineal: cada una deja una sola constante. Lo que falte sale de igualar coeficientes.`,
      {f:R`\frac{5x-1}{(x-1)(x+2)}=\frac{A}{x-1}+\frac{B}{x+2}\ \Rightarrow\ 5x-1=A(x+2)+B(x-1)`},
      {nota:R`Con $x=1$: $4=3A$, $A=\tfrac43$. Con $x=-2$: $-11=-3B$, $B=\tfrac{11}3$.`}
    ]);
  }});
})();

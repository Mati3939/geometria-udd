/* Unidad III · Aplicaciones: L'Hôpital, teoremas, razón de cambio, análisis de funciones y optimización. */
(()=>{const R=String.raw;

registerModule({id:'lhopital', title:"Regla de L'Hôpital", unidad:'III',
  lead:'Calcular límites 0/0 o ∞/∞ derivando arriba y abajo por separado.',
  build(sec){
    tarjeta(sec,'La regla',[
      R`Si al reemplazar sale $\frac00$ o $\frac{\infty}{\infty}$, el límite del cociente es igual al límite del cociente de las derivadas.`,
      {f:R`\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}`},
      {f:R`\lim_{x\to0}\frac{e^x-1-x}{x^2}\overset{0/0}{=}\lim_{x\to0}\frac{e^x-1}{2x}\overset{0/0}{=}\lim_{x\to0}\frac{e^x}{2}=\frac12`},
      {nota:R`No es la derivada del cociente: se derivan numerador y denominador cada uno por su lado. Antes de cada aplicación hay que comprobar que la forma sigue siendo indeterminada.`}
    ]);
    tarjeta(sec,'Otras formas indeterminadas',[
      R`$0\cdot\infty$ se escribe como cociente. $1^\infty$, $0^0$ e $\infty^0$ se resuelven tomando logaritmo.`,
      {f:R`\lim_{x\to0^+}x\ln x=\lim_{x\to0^+}\frac{\ln x}{1/x}=\lim_{x\to0^+}\frac{1/x}{-1/x^2}=\lim_{x\to0^+}(-x)=0`},
      {f:R`L=\lim_{x\to0}(1+2x)^{1/x}\ \Rightarrow\ \ln L=\lim_{x\to0}\frac{\ln(1+2x)}{x}=2\ \Rightarrow\ L=e^2`}
    ]);
  }});

registerModule({id:'teoremas', title:'Rolle y valor medio', unidad:'III',
  lead:'Los dos teoremas que garantizan un punto donde la tangente es paralela a la secante.',
  build(sec){
    tarjeta(sec,'Teorema de Rolle',[
      R`Si $f$ es continua en $[a,b]$, derivable en $(a,b)$ y $f(a)=f(b)$, entonces hay al menos un $c\in(a,b)$ con tangente horizontal.`,
      {f:R`f'(c)=0`}
    ]);
    tarjeta(sec,'Teorema del valor medio',[
      R`Si $f$ es continua en $[a,b]$ y derivable en $(a,b)$, hay un $c\in(a,b)$ donde la pendiente de la tangente es igual a la de la secante entre los extremos.`,
      {f:R`f'(c)=\frac{f(b)-f(a)}{b-a}`},
      {nota:R`Para encontrar $c$: se calcula la pendiente de la secante, se iguala a $f'(c)$ y se elige la solución que cae dentro de $(a,b)$. Hay que verificar las hipótesis antes: por ejemplo $\frac1x$ no cumple en $[-1,1]$.`}
    ]);
  }});

registerModule({id:'razon-cambio', title:'Razón de cambio', unidad:'III',
  lead:'Problemas de tasas relacionadas: dos magnitudes que cambian con el tiempo y están ligadas por una ecuación.',
  build(sec){
    tarjeta(sec,'Pasos',[
      {lista:[
        R`Dibujar y nombrar las variables que cambian con el tiempo.`,
        R`Escribir la ecuación que las relaciona (Pitágoras, volumen, semejanza).`,
        R`Derivar respecto de $t$ con regla de la cadena.`,
        R`Recién al final reemplazar los valores del instante pedido y despejar.`]},
      {nota:R`Si se reemplazan los números antes de derivar, las magnitudes que cambian se vuelven constantes y la derivada da cero.`}
    ]);
    tarjeta(sec,'Ejemplo: la escalera',[
      R`Una escalera de 5 m se desliza: la base se aleja a 1 m/s. ¿A qué velocidad baja la parte de arriba cuando la base está a 3 m?`,
      {f:R`x^2+y^2=25\ \Rightarrow\ 2x\frac{dx}{dt}+2y\frac{dy}{dt}=0`},
      {f:R`x=3,\ y=4,\ \frac{dx}{dt}=1\ \Rightarrow\ \frac{dy}{dt}=-\frac34\ \text{m/s}`},
      {nota:R`El signo negativo dice que $y$ disminuye: la parte de arriba baja.`}
    ]);
    tarjeta(sec,'Aproximación lineal',[
      R`Cerca de $a$ la función se parece a su tangente. Sirve para estimar valores.`,
      {f:R`f(x)\approx f(a)+f'(a)(x-a)\qquad \sqrt{4{,}1}\approx2+\frac14\cdot0{,}1=2{,}025`}
    ]);
  }});

registerModule({id:'analisis', title:'Análisis de funciones', unidad:'III',
  lead:'Crecimiento, máximos y mínimos, concavidad y puntos de inflexión a partir de f′ y f″.',
  build(sec){
    tarjeta(sec,'Crecimiento y puntos críticos',[
      R`Donde $f'>0$ la función crece, donde $f'<0$ decrece. Los puntos críticos son donde $f'=0$ o $f'$ no existe.`,
      {f:R`f(x)=x^3-3x\ \Rightarrow\ f'(x)=3(x-1)(x+1)`},
      {nota:R`Se hace una tabla de signos de $f'$ con los puntos críticos. Aquí crece en $(-\infty,-1)\cup(1,\infty)$ y decrece en $(-1,1)$.`}
    ]);
    tarjeta(sec,'Máximos y mínimos',[
      {lista:[
        R`<b>Criterio de la primera derivada:</b> si $f'$ pasa de $+$ a $-$ hay máximo local; de $-$ a $+$, mínimo local.`,
        R`<b>Criterio de la segunda derivada:</b> si $f'(c)=0$ y $f''(c)<0$ hay máximo; si $f''(c)>0$, mínimo. Si $f''(c)=0$ no decide.`,
        R`<b>En un intervalo cerrado</b> los extremos absolutos se buscan entre los puntos críticos y los bordes: se evalúa $f$ en todos y se comparan.`]}
    ]);
    tarjeta(sec,'Concavidad e inflexión',[
      R`Si $f''>0$ es cóncava hacia arriba (como $\cup$); si $f''<0$, hacia abajo (como $\cap$). Un punto de inflexión es donde cambia la concavidad.`,
      {f:R`f(x)=x^3-3x\ \Rightarrow\ f''(x)=6x:\quad \text{inflexión en }x=0`},
      {nota:R`$f''(c)=0$ no basta: en $x^4$ se anula en $0$ pero no cambia la concavidad.`}
    ]);
    tarjeta(sec,'Para graficar',[
      {lista:[R`Dominio, cortes con los ejes y simetría.`,R`Asíntotas.`,R`Signo de $f'$: crecimiento y extremos.`,R`Signo de $f''$: concavidad e inflexión.`,R`Ubicar los puntos y unir respetando todo lo anterior.`]}
    ]);
  }});

registerModule({id:'optimizacion', title:'Optimización', unidad:'III',
  lead:'Encontrar el máximo o el mínimo de una magnitud en un problema con restricción.',
  build(sec){
    tarjeta(sec,'Pasos',[
      {lista:[
        R`Identificar qué se quiere maximizar o minimizar y escribirlo como fórmula.`,
        R`Usar la restricción para dejar la fórmula con una sola variable.`,
        R`Determinar el dominio razonable de esa variable.`,
        R`Derivar, igualar a cero y comprobar que es máximo o mínimo (segunda derivada o tabla de signos, o comparando con los bordes).`,
        R`Responder lo que se preguntó, con unidades.`]}
    ]);
    tarjeta(sec,'Ejemplo: el corral',[
      R`Con 100 m de malla se cerca un rectángulo. ¿Qué medidas dan el área máxima?`,
      {f:R`2x+2y=100\Rightarrow y=50-x\qquad A(x)=x(50-x)`},
      {f:R`A'(x)=50-2x=0\Rightarrow x=25,\quad A''=-2<0\ \Rightarrow\ \text{máximo: }25\times25`},
      {nota:R`Pasa seguido que la respuesta óptima es la figura más simétrica posible. Sirve para revisar.`}
    ]);
  }});
})();

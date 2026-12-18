/* Práctica de la Unidad II · Geometría analítica en el plano.
   Formato en assets/app/practica.js. R`…` es String.raw. */
(()=>{
const R=String.raw;

registrarPractica('vectores-plano',[
  {tipo:'alt', q:R`Si $A=(1,-2)$ y $B=(4,2)$, ¿cuál es $\vec{AB}$?`,
   op:[R`$(3,4)$`,R`$(-3,-4)$`,R`$(5,0)$`,R`$(4,2)$`], ok:0,
   exp:R`$\vec{AB}=B-A$: llegada menos salida, $(4-1,\ 2-(-2))=(3,4)$. La segunda alternativa es $\vec{BA}$, que apunta al revés.`,
   ver:'El vector entre dos puntos'},
  {tipo:'num', q:R`Con los mismos puntos, $A=(1,-2)$ y $B=(4,2)$, ¿cuánto mide $\|\vec{AB}\|$?`, ok:5, tol:1e-6,
   exp:R`$\|(3,4)\|=\sqrt{3^2+4^2}=\sqrt{25}=5$. Es la distancia entre $A$ y $B$.`},
  {tipo:'alt', q:R`Si $\vec u=(2,1)$ y $\vec v=(-1,3)$, ¿cuánto es $\vec u-\vec v$?`,
   op:[R`$(3,-2)$`,R`$(1,4)$`,R`$(-3,2)$`,R`$(3,4)$`], ok:0,
   exp:R`Componente a componente: $(2-(-1),\ 1-3)=(3,-2)$. Restar $\vec v$ es sumar $-\vec v=(1,-3)$.`,
   ver:'Suma y resta'},
  {tipo:'alt', q:R`¿Qué le pasa a un vector $\vec v$ al multiplicarlo por $-2$?`,
   op:['Su largo se duplica y apunta en sentido contrario, sobre la misma recta','Su largo se duplica y gira 90°','Su largo se reduce a la mitad y apunta al revés','Solo cambia de sentido, el largo queda igual'], ok:0,
   exp:R`$\|\lambda\vec v\|=|\lambda|\,\|\vec v\|$, así que el largo se multiplica por $|-2|=2$. El signo negativo lo da vuelta, pero sigue en la misma dirección (paralelo).`,
   ver:'Producto por un escalar'},
  {tipo:'alt', q:R`Dos flechas tienen las mismas componentes $(2,3)$ pero parten de puntos distintos. ¿Son el mismo vector?`,
   op:['Sí, un vector es un desplazamiento y no depende de dónde parte','No, porque parten de puntos distintos','Solo si una parte del origen','Solo si además miden lo mismo'], ok:0,
   exp:'Un vector dice cuánto y hacia dónde se mueve uno, no desde dónde. Dos flechas con las mismas componentes representan el mismo vector aunque estén dibujadas en lugares distintos.',
   ver:'Un vector es un desplazamiento'},
  {tipo:'des', q:R`$A=(1,1)$, $B=(4,2)$ y $C=(5,5)$ son tres vértices consecutivos del paralelogramo $ABCD$. Encuentra $D$.`,
   pasos:[
     {tex:R`\vec{AB}=\vec{DC}`, nota:'En un paralelogramo los lados opuestos son el mismo vector.'},
     {tex:R`B-A=C-D\ \Rightarrow\ D=C-(B-A)`, nota:'Se despeja D.'},
     {tex:R`B-A=(3,1)\ \Rightarrow\ D=(5,5)-(3,1)=(2,4)`, nota:'Se reemplaza.'},
     {tex:R`\vec{AD}=(1,3)=\vec{BC}`, nota:'Comprobación: el otro par de lados opuestos también coincide.'}
   ], res:R`$D=(2,4)$`}
]);

registrarPractica('producto-punto',[
  {tipo:'num', q:R`Calcula $\vec u\cdot\vec v$ para $\vec u=(3,4)$ y $\vec v=(2,-1)$.`, ok:2, tol:1e-6,
   exp:R`$3\cdot2+4\cdot(-1)=6-4=2$. El producto punto es un número, no un vector.`,
   ver:'El producto punto y la proyección'},
  {tipo:'alt', q:R`Si $\vec u\cdot\vec v<0$, ¿qué se puede decir del ángulo $\theta$ entre $\vec u$ y $\vec v$?`,
   op:[R`Está entre $90^\circ$ y $180^\circ$ (obtuso)`,R`Es agudo`,R`Es exactamente $90^\circ$`,'Los vectores son paralelos'], ok:0,
   exp:R`Como $\vec u\cdot\vec v=\|\vec u\|\|\vec v\|\cos\theta$ y las normas son positivas, el signo lo pone $\cos\theta$. Es negativo cuando el ángulo es obtuso: la proyección cae hacia atrás.`,
   ver:'El producto punto y la proyección'},
  {tipo:'alt', q:R`¿Cuál es el vector unitario en la dirección de $(3,4)$?`,
   op:[R`$\left(\tfrac35,\tfrac45\right)$`,R`$(1,1)$`,R`$\left(\tfrac13,\tfrac14\right)$`,R`$\left(\tfrac37,\tfrac47\right)$`], ok:0,
   exp:R`Se divide por la norma: $\|(3,4)\|=5$. La tercera alternativa divide cada componente por sí misma y la cuarta por la suma, y ninguna mide 1.`,
   ver:'El vector unitario'},
  {tipo:'num', q:R`¿Para qué valor de $k$ son perpendiculares $(2,k)$ y $(3,-6)$?`, ok:1, tol:1e-6,
   exp:R`Perpendiculares si el producto punto es cero: $2\cdot3+k\cdot(-6)=6-6k=0$, así que $k=1$.`,
   ver:'Ángulo entre vectores y perpendicularidad'},
  {tipo:'num', q:R`¿Cuántos grados mide el ángulo entre $(1,0)$ y $(1,1)$?`, ok:45, tol:0.5, unidad:'°',
   exp:R`$\cos\theta=\dfrac{1\cdot1+0\cdot1}{1\cdot\sqrt2}=\dfrac{1}{\sqrt2}$, así que $\theta=45^\circ$.`},
  {tipo:'des', q:R`Calcula el ángulo entre $\vec u=(1,2)$ y $\vec v=(3,1)$.`,
   pasos:[
     {tex:R`\vec u\cdot\vec v=1\cdot3+2\cdot1=5`, nota:'Producto punto con componentes.'},
     {tex:R`\|\vec u\|=\sqrt5,\qquad \|\vec v\|=\sqrt{10}`, nota:'Las dos normas.'},
     {tex:R`\cos\theta=\frac{5}{\sqrt5\,\sqrt{10}}=\frac{5}{\sqrt{50}}=\frac{1}{\sqrt2}`, nota:'Se despeja el coseno de la forma geométrica.'},
     {tex:R`\theta=\arccos\frac{1}{\sqrt2}=45^\circ`, nota:'Ángulo notable.'}
   ], res:R`$\theta=45^\circ$`}
]);

registrarPractica('recta',[
  {tipo:'alt', q:R`¿Cuál de estos puntos está en la recta $(x,y)=(2,1)+t(3,-1)$?`,
   op:[R`$(8,-1)$`,R`$(5,2)$`,R`$(6,-1)$`,R`$(-1,3)$`], ok:0,
   exp:R`Con $t=2$: $(2+6,\ 1-2)=(8,-1)$. Para los otros no hay un mismo $t$ que sirva en las dos coordenadas. Por ejemplo, en $(5,2)$ la $x$ pide $t=1$ y la $y$ pide $t=-1$.`,
   ver:'La recta como un recorrido'},
  {tipo:'alt', q:R`Una recta tiene vector director $(3,-1)$. ¿Cuál de estos también sirve como director de la misma recta?`,
   op:[R`$(-6,2)$`,R`$(1,3)$`,R`$(3,1)$`,R`$(-1,-3)$`], ok:0,
   exp:R`Sirve cualquier múltiplo no nulo: $(-6,2)=-2\cdot(3,-1)$. $(1,3)$ es perpendicular, no paralelo.`,
   ver:'El vector director no es único'},
  {tipo:'alt', q:R`La recta pasa por $(-2,5)$ y su director es $(0,4)$. ¿Cuál es su ecuación?`,
   op:[R`$x=-2$`,R`$y=5$`,R`$y=4x+13$`,R`$x=0$`], ok:0,
   exp:R`Si la primera componente del director es 0, la $x$ nunca cambia: es una recta vertical, $x=x_0=-2$.`,
   ver:'Casos particulares'},
  {tipo:'alt', q:R`¿Cuál es la forma simétrica de $(x,y)=(1,-2)+t(4,3)$?`,
   op:[R`$\dfrac{x-1}{4}=\dfrac{y+2}{3}$`,R`$\dfrac{x+1}{4}=\dfrac{y-2}{3}$`,R`$\dfrac{x-4}{1}=\dfrac{y-3}{-2}$`,R`$\dfrac{x-1}{3}=\dfrac{y+2}{4}$`], ok:0,
   exp:R`Se despeja $t$ de cada paramétrica: $t=\tfrac{x-1}{4}$ y $t=\tfrac{y+2}{3}$, y se igualan. El punto va restando y el director va abajo.`,
   ver:'Tres formas'},
  {tipo:'num', q:R`¿Cuál es la pendiente de una recta con director $(3,-1)$? Escríbela con tres decimales.`, ok:-1/3, tol:0.002,
   exp:R`La pendiente es «cuánto sube por cada unidad que avanza»: $m=\tfrac{b}{a}=\tfrac{-1}{3}\approx-0{,}333$.`},
  {tipo:'des', q:R`Escribe la recta que pasa por $A=(1,3)$ y $B=(4,9)$ en forma vectorial, paramétrica, simétrica y principal.`,
   pasos:[
     {tex:R`\vec v=\vec{AB}=(3,6)`, nota:'El vector entre los dos puntos sirve como director.'},
     {tex:R`(x,y)=(1,3)+t(3,6)`, nota:'Forma vectorial, con A como punto de paso.'},
     {tex:R`x=1+3t,\qquad y=3+6t`, nota:'Paramétricas: una ecuación por coordenada.'},
     {tex:R`\frac{x-1}{3}=\frac{y-3}{6}`, nota:'Simétrica: se despeja t y se iguala.'},
     {tex:R`y-3=2(x-1)\ \Rightarrow\ y=2x+1`, nota:R`Principal, con $m=\tfrac63=2$. Comprobación: con $x=4$ da $y=9$.`}
   ], res:R`$y=2x+1$`}
]);

registrarPractica('relaciones-rectas',[
  {tipo:'num', q:R`¿Cuál es la distancia del punto $(3,4)$ a la recta $3x+4y-5=0$?`, ok:4, tol:0.001,
   exp:R`$d=\dfrac{|3\cdot3+4\cdot4-5|}{\sqrt{3^2+4^2}}=\dfrac{20}{5}=4$.`,
   ver:'Distancia de un punto a una recta'},
  {tipo:'alt', q:R`¿Cómo son las rectas $y=2x+1$ e $y=-\tfrac12x+3$?`,
   op:['Perpendiculares','Paralelas','Coincidentes','Secantes, pero no perpendiculares'], ok:0,
   exp:R`$m_1m_2=2\cdot\left(-\tfrac12\right)=-1$. Cuando el producto de las pendientes es $-1$, las rectas son perpendiculares.`,
   ver:'Posición relativa entre rectas'},
  {tipo:'alt', q:R`¿Cómo son las rectas $2x-4y+1=0$ y $x-2y+5=0$?`,
   op:['Paralelas y distintas','Coincidentes','Perpendiculares','Secantes'], ok:0,
   exp:R`La primera es el doble de $x-2y+\tfrac12=0$: tienen los mismos coeficientes de $x$ e $y$ (misma pendiente $\tfrac12$) pero distinto término libre, así que no se tocan nunca.`,
   ver:'Posición relativa entre rectas'},
  {tipo:'num', q:R`¿Cuántos grados mide el ángulo agudo entre $y=x$ e $y=3$?`, ok:45, tol:0.5, unidad:'°',
   exp:R`$\tan\theta=\left|\dfrac{0-1}{1+1\cdot0}\right|=1$, así que $\theta=45^\circ$.`,
   ver:'Ángulo entre rectas'},
  {tipo:'alt', q:R`¿Cuál es la ecuación general de $(x,y)=(1,2)+t(2,3)$?`,
   op:[R`$3x-2y+1=0$`,R`$2x+3y-8=0$`,R`$3x+2y-7=0$`,R`$2x-3y+4=0$`], ok:0,
   exp:R`De $\tfrac{x-1}{2}=\tfrac{y-2}{3}$ sale $3(x-1)=2(y-2)$, o sea $3x-2y+1=0$. Comprobación: $(1,2)$ la cumple, $3-4+1=0$.`,
   ver:'De la vectorial a la general'},
  {tipo:'des', q:R`Calcula la distancia del punto $P=(1,-2)$ a la recta que pasa por $(0,1)$ con director $(1,1)$.`,
   pasos:[
     {tex:R`m=1\ \Rightarrow\ y=x+1`, nota:'El director (1,1) sube 1 por cada 1 que avanza, y la recta corta al eje y en 1.'},
     {tex:R`x-y+1=0`, nota:'Ecuación general.'},
     {tex:R`d=\frac{|1-(-2)+1|}{\sqrt{1^2+(-1)^2}}=\frac{4}{\sqrt2}`, nota:'Fórmula de distancia de punto a recta.'},
     {tex:R`d=2\sqrt2\approx2{,}83`, nota:'Se racionaliza.'}
   ], res:R`$d=2\sqrt2$`}
]);

registrarPractica('circunferencia',[
  {tipo:'alt', q:R`¿Cuáles son el centro y el radio de $(x-2)^2+(y+3)^2=16$?`,
   op:[R`Centro $(2,-3)$, radio $4$`,R`Centro $(-2,3)$, radio $4$`,R`Centro $(2,-3)$, radio $16$`,R`Centro $(2,3)$, radio $4$`], ok:0,
   exp:R`La forma es $(x-h)^2+(y-k)^2=r^2$: el centro lleva el signo contrario al que se ve ($y+3=y-(-3)$) y el lado derecho es el radio <b>al cuadrado</b>.`,
   ver:'La circunferencia como lugar geométrico'},
  {tipo:'alt', q:R`¿Qué circunferencia es $x^2+y^2-4x+6y-3=0$?`,
   op:[R`Centro $(2,-3)$, radio $4$`,R`Centro $(-2,3)$, radio $4$`,R`Centro $(2,-3)$, radio $\sqrt3$`,R`Centro $(4,-6)$, radio $3$`], ok:0,
   exp:R`Completando cuadrados: $(x-2)^2-4+(y+3)^2-9-3=0$, o sea $(x-2)^2+(y+3)^2=16$.`,
   ver:'De la ecuación general a centro y radio'},
  {tipo:'num', q:R`¿Cuánto mide el radio de $x^2+y^2+6x-8y=0$?`, ok:5, tol:0.001,
   exp:R`$h=-\tfrac D2=-3$, $k=-\tfrac E2=4$ y $r^2=9+16-0=25$, así que $r=5$.`,
   ver:'De la ecuación general a centro y radio'},
  {tipo:'alt', q:R`¿Cómo es la recta $y=5$ respecto de la circunferencia $x^2+y^2=9$?`,
   op:['Exterior: no la toca','Secante: la corta en dos puntos','Tangente: la toca en un punto','Pasa por el centro'], ok:0,
   exp:R`La distancia del centro $(0,0)$ a la recta es $5$, mayor que el radio $3$.`,
   ver:'Posición relativa entre una recta'},
  {tipo:'alt', q:R`¿Qué representa $x^2+y^2+2x+2y+5=0$?`,
   op:['Ningún punto del plano','Una circunferencia de radio 5','Una circunferencia de radio 3','Un solo punto'], ok:0,
   exp:R`Completando cuadrados queda $(x+1)^2+(y+1)^2=1+1-5=-3$. Una suma de cuadrados no puede ser negativa, así que no hay puntos que la cumplan. Revisa siempre que $r^2>0$.`,
   ver:'De la ecuación general a centro y radio'},
  {tipo:'des', q:R`Encuentra la ecuación general de la circunferencia con centro $(1,-2)$ que pasa por $(4,2)$.`,
   pasos:[
     {tex:R`r=\sqrt{(4-1)^2+(2+2)^2}=\sqrt{25}=5`, nota:'El radio es la distancia del centro al punto.'},
     {tex:R`(x-1)^2+(y+2)^2=25`, nota:'Ecuación canónica.'},
     {tex:R`x^2-2x+1+y^2+4y+4=25`, nota:'Se desarrollan los cuadrados.'},
     {tex:R`x^2+y^2-2x+4y-20=0`, nota:'Todo a un lado: ecuación general.'}
   ], res:R`$x^2+y^2-2x+4y-20=0$`}
]);

registrarPractica('elipse',[
  {tipo:'alt', q:R`¿Dónde están los focos de $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$?`,
   op:[R`$(\pm4,0)$`,R`$(\pm3,0)$`,R`$(0,\pm4)$`,R`$(\pm\sqrt{34},0)$`], ok:0,
   exp:R`$a^2=25$ va bajo $x$, así que el eje mayor es horizontal. $c^2=a^2-b^2=25-9=16$, $c=4$. La última alternativa suma en vez de restar, que es lo que se hace en la hipérbola.`,
   ver:'Elementos: centro, focos'},
  {tipo:'num', q:R`En $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$, ¿cuánto suman las distancias de cualquier punto de la elipse a los dos focos?`, ok:10, tol:0.001,
   exp:R`La suma es constante e igual a $2a=10$. Esa es la definición de la elipse.`,
   ver:'La elipse como lugar geométrico'},
  {tipo:'num', q:R`¿Cuál es la excentricidad de $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$?`, ok:0.8, tol:0.001,
   exp:R`$e=\tfrac ca=\tfrac45=0{,}8$. Cerca de 1 es alargada y cerca de 0 se parece a una circunferencia.`,
   ver:'Excentricidad'},
  {tipo:'alt', q:R`En $\dfrac{x^2}{4}+\dfrac{y^2}{16}=1$, ¿cómo es el eje mayor?`,
   op:[R`Vertical, porque el denominador mayor está bajo $y^2$`,R`Horizontal, porque $x^2$ aparece primero`,'Horizontal, porque 4 es menor que 16','Las elipses no tienen eje mayor definido'], ok:0,
   exp:R`El $a^2$ es siempre el denominador más grande, y la variable que lo lleva marca el eje mayor. Aquí $a^2=16$ está bajo $y^2$.`,
   ver:'Ecuación canónica con centro en el origen'},
  {tipo:'num', q:R`¿Cuánto mide el lado recto de $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$?`, ok:3.6, tol:0.001,
   exp:R`$L=\tfrac{2b^2}{a}=\tfrac{2\cdot9}{5}=3{,}6$.`,
   ver:'Elementos: centro, focos'},
  {tipo:'des', q:R`Encuentra la ecuación de la elipse con centro en el origen, focos $(\pm3,0)$ y eje mayor de largo 10.`,
   pasos:[
     {tex:R`2a=10\ \Rightarrow\ a=5,\qquad c=3`, nota:'El largo del eje mayor es 2a, y los focos dan c.'},
     {tex:R`b^2=a^2-c^2=25-9=16`, nota:R`En la elipse, $c^2=a^2-b^2$.`},
     {tex:R`\frac{x^2}{25}+\frac{y^2}{16}=1`, nota:'Los focos están en el eje x, así que a² va bajo x².'}
   ], res:R`$\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$`}
]);

registrarPractica('parabola',[
  {tipo:'alt', q:R`¿Cuáles son el foco y la directriz de $x^2=8y$?`,
   op:[R`Foco $(0,2)$, directriz $y=-2$`,R`Foco $(0,8)$, directriz $y=-8$`,R`Foco $(2,0)$, directriz $x=-2$`,R`Foco $(0,4)$, directriz $y=-4$`], ok:0,
   exp:R`Se compara con $x^2=4py$: $4p=8$, así que $p=2$. El foco está a $p$ del vértice, dentro de la curva, y la directriz a $p$ del otro lado.`,
   ver:'Elementos: vértice, foco, directriz'},
  {tipo:'num', q:R`¿Cuánto mide el lado recto de $x^2=8y$?`, ok:8, tol:0.001,
   exp:R`El lado recto mide $|4p|=8$. Es justo el coeficiente que acompaña a $y$.`,
   ver:'Elementos: vértice, foco, directriz'},
  {tipo:'alt', q:R`¿Qué parábola es $(y-1)^2=-12(x+2)$?`,
   op:[R`Vértice $(-2,1)$, abre hacia la izquierda`,R`Vértice $(2,-1)$, abre hacia la derecha`,R`Vértice $(-2,1)$, abre hacia abajo`,R`Vértice $(1,-2)$, abre hacia la izquierda`], ok:0,
   exp:R`Está al cuadrado la $y$, así que el eje es horizontal. $4p=-12$ da $p=-3<0$, y abre hacia la izquierda. El vértice es $(h,k)=(-2,1)$.`,
   ver:'Vértice fuera del origen'},
  {tipo:'alt', q:'¿Qué condición cumplen todos los puntos de una parábola?',
   op:['Están a la misma distancia del foco que de la directriz','Su distancia al foco es constante','La suma de sus distancias a dos focos es constante','Están a la misma distancia del vértice que del foco'], ok:0,
   exp:'Es el lugar geométrico de los puntos que equidistan de un punto fijo (el foco) y de una recta fija (la directriz). La segunda alternativa define una circunferencia y la tercera una elipse.',
   ver:'La parábola como lugar geométrico'},
  {tipo:'alt', q:R`¿Cuál es la ecuación general de $(x-2)^2=6(y+1)$?`,
   op:[R`$x^2-4x-6y-2=0$`,R`$x^2-4x-6y+10=0$`,R`$x^2+4x-6y-2=0$`,R`$x^2-4x+6y-2=0$`], ok:0,
   exp:R`$x^2-4x+4=6y+6$, y al pasar todo a la izquierda queda $x^2-4x-6y-2=0$.`,
   ver:'De la ecuación canónica a la general'},
  {tipo:'des', q:R`Encuentra la ecuación de la parábola con vértice $(1,3)$ y foco $(1,5)$, y su directriz.`,
   pasos:[
     {tex:R`\text{eje vertical},\qquad p=5-3=2`, nota:'Vértice y foco tienen la misma x: el eje es vertical. p es la distancia con signo del vértice al foco.'},
     {tex:R`(x-1)^2=4\cdot2\,(y-3)=8(y-3)`, nota:R`Forma $(x-h)^2=4p(y-k)$.`},
     {tex:R`x^2-2x+1=8y-24\ \Rightarrow\ x^2-2x-8y+25=0`, nota:'Ecuación general.'},
     {tex:R`\text{directriz: }y=k-p=1`, nota:'A p del vértice, del lado contrario al foco.'}
   ], res:R`$(x-1)^2=8(y-3)$, directriz $y=1$`}
]);

registrarPractica('hiperbola',[
  {tipo:'alt', q:R`¿Dónde están los focos de $\dfrac{x^2}{16}-\dfrac{y^2}{9}=1$?`,
   op:[R`$(\pm5,0)$`,R`$(\pm\sqrt7,0)$`,R`$(0,\pm5)$`,R`$(\pm4,0)$`], ok:0,
   exp:R`En la hipérbola $c^2=a^2+b^2=16+9=25$, así que $c=5$. $\sqrt7$ sale de restar, como en la elipse, y $(\pm4,0)$ son los vértices.`,
   ver:'Los elementos de la hipérbola'},
  {tipo:'alt', q:R`¿Cuáles son las asíntotas de $\dfrac{x^2}{16}-\dfrac{y^2}{9}=1$?`,
   op:[R`$y=\pm\tfrac34x$`,R`$y=\pm\tfrac43x$`,R`$y=\pm\tfrac9{16}x$`,R`$y=\pm3x$`], ok:0,
   exp:R`Son las diagonales del rectángulo de lados $2a=8$ y $2b=6$: $y=\pm\tfrac bax=\pm\tfrac34x$.`,
   ver:'Las asíntotas, desde un rectángulo'},
  {tipo:'num', q:R`¿Cuál es la excentricidad de $\dfrac{x^2}{16}-\dfrac{y^2}{9}=1$?`, ok:1.25, tol:0.001,
   exp:R`$e=\tfrac ca=\tfrac54=1{,}25$. En la hipérbola siempre es mayor que 1.`,
   ver:'Lado recto y excentricidad'},
  {tipo:'alt', q:R`¿Hacia dónde abren las ramas de $\dfrac{y^2}{9}-\dfrac{x^2}{4}=1$?`,
   op:['Hacia arriba y hacia abajo','Hacia la izquierda y la derecha','Hacia arriba solamente','No tiene ramas, es una elipse'], ok:0,
   exp:R`La variable que va con signo más es la del eje focal. Aquí es $y$, así que los vértices están en $(0,\pm3)$ y las ramas abren hacia arriba y hacia abajo.`,
   ver:'La ecuación canónica'},
  {tipo:'num', q:R`En $\dfrac{x^2}{16}-\dfrac{y^2}{9}=1$, ¿cuánto vale $|d(P,F_1)-d(P,F_2)|$ para un punto $P$ de la curva?`, ok:8, tol:0.001,
   exp:R`La diferencia es constante e igual a $2a=8$. Esa es la definición de la hipérbola.`,
   ver:'La diferencia de distancias'},
  {tipo:'des', q:R`Encuentra la hipérbola con centro en el origen, vértices $(\pm3,0)$ y focos $(\pm5,0)$. Da también sus asíntotas y su excentricidad.`,
   pasos:[
     {tex:R`a=3,\qquad c=5`, nota:'Los vértices dan a y los focos dan c.'},
     {tex:R`b^2=c^2-a^2=25-9=16`, nota:R`En la hipérbola, $c^2=a^2+b^2$.`},
     {tex:R`\frac{x^2}{9}-\frac{y^2}{16}=1`, nota:'Eje focal horizontal: x² va con signo más.'},
     {tex:R`y=\pm\frac43x,\qquad e=\frac53`, nota:R`Asíntotas $y=\pm\tfrac bax$ y excentricidad $\tfrac ca$.`}
   ], res:R`$\dfrac{x^2}{9}-\dfrac{y^2}{16}=1$, asíntotas $y=\pm\tfrac43x$, $e=\tfrac53$`}
]);
})();

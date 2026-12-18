/* Más ejercicios tipo prueba, con pistas, resolución paso a paso y, en la
   Unidad II, el laboratorio cargado con la figura del enunciado.
   Se suman a los de ej-unidad1..3.js con ampliarPractica. */
(()=>{
const R=String.raw;
ampliarPractica('identidades-fundamentales',{
  pistasDes:[R`Busca una identidad que transforme $1-\cos^2x$.`,R`De $\sen^2x+\cos^2x=1$ sale $1-\cos^2x=\sen^2x$. Después simplifica.`],
  nuevos:[
  {tipo:'num', q:R`Si $\cos\theta=-\tfrac{5}{13}$ y $\theta$ está en el III cuadrante, calcula $\tan\theta$.`, ok:12/5, tol:0.002,
   pistas:[R`Primero encuentra $\sen\theta$ con la identidad pitagórica.`,R`En el III cuadrante el seno y el coseno son negativos, así que la tangente sale positiva.`],
   pasos:[
     {tex:R`\sen^2\theta=1-\cos^2\theta=1-\tfrac{25}{169}=\tfrac{144}{169}`, nota:'Identidad pitagórica.'},
     {tex:R`\sen\theta=-\tfrac{12}{13}`, nota:'En el III cuadrante el seno es negativo.'},
     {tex:R`\tan\theta=\frac{\sen\theta}{\cos\theta}=\frac{-12/13}{-5/13}=\frac{12}{5}=2{,}4`, nota:'Definición de tangente.'}
   ], ver:'El círculo unitario'},
  {tipo:'des', q:R`Demuestra que $\dfrac{\sec\theta-\cos\theta}{\sen\theta}=\tan\theta$.`,
   pistas:[R`Escribe $\sec\theta$ como $\tfrac{1}{\cos\theta}$ y junta el numerador en una sola fracción.`,R`El numerador queda $\tfrac{1-\cos^2\theta}{\cos\theta}$, y ahí aparece la identidad pitagórica.`],
   pasos:[
     {tex:R`\sec\theta-\cos\theta=\frac{1}{\cos\theta}-\cos\theta=\frac{1-\cos^2\theta}{\cos\theta}`, nota:'Común denominador.'},
     {tex:R`=\frac{\sen^2\theta}{\cos\theta}`, nota:'Identidad pitagórica.'},
     {tex:R`\frac{\sen^2\theta/\cos\theta}{\sen\theta}=\frac{\sen\theta}{\cos\theta}=\tan\theta`, nota:'Se divide por sen θ y se simplifica.'}
   ], res:'Queda demostrado.', ver:'Las identidades fundamentales'}
]});

ampliarPractica('suma-diferencia',{
  pistasDes:[R`Escribe $75^\circ$ como suma de dos ángulos notables.`,R`$75^\circ=45^\circ+30^\circ$. Usa la fórmula de $\sen(a+b)$.`],
  nuevos:[
  {tipo:'num', q:R`Calcula $\tan15^\circ$ con tres decimales, usando $15^\circ=45^\circ-30^\circ$.`, ok:2-Math.sqrt(3), tol:0.002,
   pistas:[R`Usa $\tan(a-b)=\dfrac{\tan a-\tan b}{1+\tan a\tan b}$.`,R`$\tan45^\circ=1$ y $\tan30^\circ=\tfrac{1}{\sqrt3}$.`],
   pasos:[
     {tex:R`\tan15^\circ=\frac{1-\frac{1}{\sqrt3}}{1+\frac{1}{\sqrt3}}=\frac{\sqrt3-1}{\sqrt3+1}`, nota:'Se multiplica arriba y abajo por √3.'},
     {tex:R`=\frac{(\sqrt3-1)^2}{3-1}=\frac{4-2\sqrt3}{2}=2-\sqrt3`, nota:'Se racionaliza.'},
     {tex:R`2-\sqrt3\approx0{,}268`, nota:''}
   ], ver:'La tangente sale de dividir'},
  {tipo:'des', q:R`Simplifica $\cos(x+y)\cos y+\sen(x+y)\sen y$.`,
   pistas:[R`Fíjate en la forma: coseno por coseno más seno por seno.`,R`Esa forma es $\cos(A-B)$, con $A=x+y$ y $B=y$.`],
   pasos:[
     {tex:R`\cos A\cos B+\sen A\sen B=\cos(A-B)`, nota:'Fórmula del coseno de una diferencia, leída al revés.'},
     {tex:R`A=x+y,\ B=y\ \Rightarrow\ \cos\big((x+y)-y\big)=\cos x`, nota:'Se reemplaza.'}
   ], res:R`$\cos x$`, ver:'De dónde salen'}
]});

ampliarPractica('angulo-doble-medio',{
  pistasDes:[R`Usa la fórmula del seno del ángulo medio.`,R`Para el signo, ubica en qué cuadrante cae $\tfrac x2$, no $x$.`],
  nuevos:[
  {tipo:'num', q:R`Si $\cos x=\tfrac35$ y $x$ está en el IV cuadrante, calcula $\sen2x$.`, ok:-24/25, tol:0.002,
   pistas:[R`Necesitas $\sen x$: sácalo de la identidad pitagórica.`,R`En el IV cuadrante el seno es negativo.`],
   pasos:[
     {tex:R`\sen x=-\sqrt{1-\tfrac{9}{25}}=-\tfrac45`, nota:'IV cuadrante: seno negativo.'},
     {tex:R`\sen2x=2\sen x\cos x=2\cdot\left(-\tfrac45\right)\cdot\tfrac35=-\tfrac{24}{25}`, nota:'Fórmula del ángulo doble.'}
   ], ver:'Las fórmulas del ángulo doble'},
  {tipo:'num', q:R`Si $\tan x=\tfrac12$, calcula $\tan2x$ con tres decimales.`, ok:4/3, tol:0.002,
   pistas:[R`$\tan2x=\dfrac{2\tan x}{1-\tan^2x}$.`],
   pasos:[
     {tex:R`\tan2x=\frac{2\cdot\frac12}{1-\frac14}=\frac{1}{\frac34}=\frac43`, nota:'Se reemplaza.'},
     {tex:R`\frac43\approx1{,}333`, nota:''}
   ], ver:'Las fórmulas del ángulo doble'}
]});

ampliarPractica('producto-suma',{
  pistasDes:[R`Transforma la suma en producto.`,R`Queda $2\sen2x\cos x=0$: iguala cada factor a cero.`],
  nuevos:[
  {tipo:'des', q:R`Demuestra que $\dfrac{\sen3x+\sen x}{\cos3x+\cos x}=\tan2x$.`,
   pistas:[R`Transforma numerador y denominador de suma a producto.`,R`Los dos tienen semisuma $2x$ y semidiferencia $x$: aparece un factor común.`],
   pasos:[
     {tex:R`\sen3x+\sen x=2\sen2x\cos x`, nota:'Suma a producto.'},
     {tex:R`\cos3x+\cos x=2\cos2x\cos x`, nota:'Suma a producto.'},
     {tex:R`\frac{2\sen2x\cos x}{2\cos2x\cos x}=\frac{\sen2x}{\cos2x}=\tan2x`, nota:'Se cancela 2 cos x.'}
   ], res:'Queda demostrado.', ver:'Las cuatro fórmulas de suma a producto'},
  {tipo:'num', q:R`Calcula $\cos75^\circ+\cos15^\circ$ con tres decimales.`, ok:Math.sqrt(6)/2, tol:0.002,
   pistas:[R`Suma a producto: la semisuma es $45^\circ$ y la semidiferencia es $30^\circ$.`],
   pasos:[
     {tex:R`\cos75^\circ+\cos15^\circ=2\cos45^\circ\cos30^\circ`, nota:'Suma a producto.'},
     {tex:R`=2\cdot\tfrac{\sqrt2}{2}\cdot\tfrac{\sqrt3}{2}=\tfrac{\sqrt6}{2}\approx1{,}225`, nota:'Ángulos notables.'}
   ], ver:'con la misma idea'}
]});

ampliarPractica('ecuaciones-trigonometricas',{
  pistasDes:[R`Despeja $\cos^2x$.`,R`Al sacar raíz aparecen dos signos, y cada uno da dos ángulos en una vuelta.`],
  nuevos:[
  {tipo:'des', q:R`Resuelve $\sen2x=\cos x$ en $[0,2\pi)$.`,
   pistas:[R`Usa $\sen2x=2\sen x\cos x$.`,R`Pasa todo a un lado y factoriza $\cos x$. No dividas por $\cos x$: perderías soluciones.`],
   pasos:[
     {tex:R`2\sen x\cos x-\cos x=0`, nota:'Ángulo doble y todo a un lado.'},
     {tex:R`\cos x\,(2\sen x-1)=0`, nota:'Factor común.'},
     {tex:R`\cos x=0:\ x=\tfrac\pi2,\ \tfrac{3\pi}2`, nota:'Primer factor.'},
     {tex:R`\sen x=\tfrac12:\ x=\tfrac\pi6,\ \tfrac{5\pi}6`, nota:'Segundo factor.'}
   ], res:R`$x\in\{\tfrac\pi6,\tfrac\pi2,\tfrac{5\pi}6,\tfrac{3\pi}2\}$`, ver:'Factorizable'},
  {tipo:'num', q:R`¿Cuántas soluciones tiene $\tan x=\sqrt3$ en $[0,2\pi)$?`, ok:2, tol:0,
   pistas:[R`La tangente se repite cada $\pi$, no cada $2\pi$.`],
   pasos:[
     {tex:R`\tan x=\sqrt3\ \Rightarrow\ x=\tfrac\pi3+k\pi`, nota:'Solución general.'},
     {tex:R`k=0:\ \tfrac\pi3\qquad k=1:\ \tfrac{4\pi}3`, nota:'Con k = 2 ya se sale de la vuelta.'}
   ]}
]});

ampliarPractica('funciones-inversas',{
  pistasDes:[R`Ponle nombre al ángulo: $\theta=\arccos\tfrac13$, así que $\cos\theta=\tfrac13$.`,R`Encuentra $\sen\theta$ recordando que $\theta\in[0,\pi]$, donde el seno no es negativo.`],
  nuevos:[
  {tipo:'num', q:R`Calcula $\sen\big(\arctan\tfrac34\big)$.`, ok:0.6, tol:0.001,
   pistas:[R`Si $\theta=\arctan\tfrac34$, dibuja un triángulo rectángulo con catetos 3 (opuesto) y 4 (adyacente).`,R`La hipotenusa es 5, y $\theta$ está entre $-\tfrac\pi2$ y $\tfrac\pi2$, con tangente positiva.`],
   pasos:[
     {tex:R`\theta=\arctan\tfrac34,\ \ \theta\in\left(0,\tfrac\pi2\right)`, nota:'Tangente positiva: primer cuadrante.'},
     {tex:R`\text{hipotenusa}=\sqrt{3^2+4^2}=5`, nota:'Pitágoras.'},
     {tex:R`\sen\theta=\tfrac35=0{,}6`, nota:'Opuesto sobre hipotenusa.'}
   ], ver:'el triángulo que las conecta'},
  {tipo:'des', q:R`Resuelve $2\arcsen x=\tfrac{\pi}{3}$.`,
   pistas:[R`Despeja primero $\arcsen x$.`,R`Aplica seno a los dos lados y revisa que el ángulo esté en $[-\tfrac\pi2,\tfrac\pi2]$.`],
   pasos:[
     {tex:R`\arcsen x=\tfrac\pi6`, nota:'Se divide por 2.'},
     {tex:R`x=\sen\tfrac\pi6=\tfrac12`, nota:'Como π/6 está en el recorrido de arcsen, no hay que descartar nada.'}
   ], res:R`$x=\tfrac12$`, ver:'Ecuaciones con funciones inversas'}
]});

ampliarPractica('seno-coseno',{
  pistasDes:[R`Primero calcula el tercer ángulo.`,R`Después usa el teorema del seno con el par $(a,A)$, que es el que conoces completo.`],
  nuevos:[
  {tipo:'num', q:'Un triángulo tiene lados 5, 7 y 8. ¿Cuántos grados mide el ángulo opuesto al lado 7?', ok:60, tol:0.1, unidad:'°',
   pistas:[R`Con los tres lados, el teorema del coseno permite despejar el coseno del ángulo.`,R`$\cos A=\dfrac{b^2+c^2-a^2}{2bc}$ con $a=7$.`],
   pasos:[
     {tex:R`\cos A=\frac{5^2+8^2-7^2}{2\cdot5\cdot8}=\frac{40}{80}=\frac12`, nota:'Teorema del coseno despejado.'},
     {tex:R`A=60^\circ`, nota:'Ángulo notable.'}
   ], ver:'generaliza a Pitágoras'},
  {tipo:'num', q:'Dos lados de un triángulo miden 5 y 8 y forman un ángulo de 60°. ¿Cuál es el área? (dos decimales)', ok:10*Math.sqrt(3), tol:0.02,
   pistas:[R`$\text{Área}=\tfrac12\,ab\sen C$.`],
   pasos:[
     {tex:R`\text{Área}=\tfrac12\cdot5\cdot8\cdot\sen60^\circ=20\cdot\tfrac{\sqrt3}{2}=10\sqrt3`, nota:'Dos lados y el ángulo comprendido.'},
     {tex:R`10\sqrt3\approx17{,}32`, nota:''}
   ], ver:'El área con dos lados'}
]});

ampliarPractica('aplicaciones',{
  pistasDes:[R`Llama $x$ a la distancia de B a la base del cerro y escribe una tangente desde cada punto.`,R`Desde B: $h=x$. Desde A: $h=(x+20)\tan30^\circ$. Iguala.`],
  nuevos:[
  {tipo:'num', q:'Una escalera de 6 m se apoya en una pared y forma 60° con el suelo. ¿A qué altura toca la pared? (tres decimales)', ok:3*Math.sqrt(3), tol:0.005, unidad:'m',
   pistas:[R`La escalera es la hipotenusa y la altura es el cateto opuesto a los 60°.`],
   pasos:[
     {tex:R`\sen60^\circ=\frac{h}{6}\ \Rightarrow\ h=6\cdot\tfrac{\sqrt3}{2}=3\sqrt3`, nota:'Seno: opuesto sobre hipotenusa.'},
     {tex:R`3\sqrt3\approx5{,}196`, nota:''}
   ], ver:'Del enunciado al dibujo'},
  {tipo:'num', q:'Un poste proyecta una sombra de 8 m cuando el sol está a 35° de elevación. ¿Cuánto mide el poste? (dos decimales)', ok:8*Math.tan(35*Math.PI/180), tol:0.02, unidad:'m',
   pistas:[R`La sombra es el cateto adyacente al ángulo de 35° y el poste es el opuesto.`],
   pasos:[
     {tex:R`\tan35^\circ=\frac{h}{8}\ \Rightarrow\ h=8\tan35^\circ`, nota:'Tangente: opuesto sobre adyacente.'},
     {tex:R`h\approx8\cdot0{,}7002\approx5{,}60`, nota:'Con calculadora.'}
   ], ver:'qué dato fija qué'}
]});

ampliarPractica('vectores-plano',{
  pistasDes:[R`En un paralelogramo $ABCD$ los lados opuestos son el mismo vector: $\vec{AB}=\vec{DC}$.`,R`Entonces $D=C-\vec{AB}$, con $\vec{AB}=B-A$.`],
  nuevos:[
  {tipo:'num', q:R`Si $\vec u=(3,-4)$, calcula $\lVert 2\vec u\rVert$.`, ok:10, tol:1e-6,
   pistas:[R`Primero multiplica cada componente por 2, después calcula la norma.`,R`También sirve $\lVert 2\vec u\rVert=2\lVert\vec u\rVert$.`],
   pasos:[
     {tex:R`2\vec u=(6,-8)`, nota:'Se multiplica cada componente.'},
     {tex:R`\lVert 2\vec u\rVert=\sqrt{6^2+(-8)^2}=\sqrt{100}=10`, nota:'Norma.'}
   ], lab:{objetos:[{tipo:'vector',vx:3,vy:-4}]}, ver:'Producto por un escalar'},
  {tipo:'num', q:R`¿Para qué valor de $k$ los vectores $(k,2)$ y $(6,4)$ son paralelos?`, ok:3, tol:1e-6,
   pistas:[R`Dos vectores son paralelos si uno es un múltiplo del otro: $(k,2)=\lambda(6,4)$.`,R`De la segunda componente sale $\lambda$.`],
   pasos:[
     {tex:R`(k,2)=\lambda(6,4)\ \Rightarrow\ 2=4\lambda\ \Rightarrow\ \lambda=\tfrac12`, nota:'Segunda componente.'},
     {tex:R`k=6\lambda=3`, nota:'Primera componente.'}
   ], lab:{objetos:[{tipo:'vector',vx:6,vy:4},{tipo:'vector',vx:3,vy:2}]}, ver:'Producto por un escalar'}
]});

ampliarPractica('producto-punto',{
  pistasDes:[R`Usa $\cos\theta=\dfrac{\vec u\cdot\vec v}{\lVert\vec u\rVert\,\lVert\vec v\rVert}$.`,R`$\vec u\cdot\vec v=5$, $\lVert\vec u\rVert=\sqrt5$ y $\lVert\vec v\rVert=\sqrt{10}$.`],
  labDes:{objetos:[{tipo:'vector',vx:1,vy:2},{tipo:'vector',vx:3,vy:1}]},
  nuevos:[
  {tipo:'num', q:R`¿Para qué valor de $k$ los vectores $(2,k)$ y $(3,-6)$ son perpendiculares?`, ok:1, tol:1e-6,
   pistas:[R`Perpendiculares significa producto punto igual a cero.`],
   pasos:[
     {tex:R`(2,k)\cdot(3,-6)=6-6k`, nota:'Producto punto.'},
     {tex:R`6-6k=0\ \Rightarrow\ k=1`, nota:'Se iguala a cero.'}
   ], lab:{objetos:[{tipo:'vector',vx:2,vy:1},{tipo:'vector',vx:3,vy:-6}]}, ver:'perpendicularidad'},
  {tipo:'num', q:R`Calcula la proyección escalar de $\vec u=(4,2)$ sobre $\vec v=(3,4)$.`, ok:4, tol:1e-6,
   pistas:[R`La proyección escalar es $\dfrac{\vec u\cdot\vec v}{\lVert\vec v\rVert}$: se divide por la norma del vector sobre el que se proyecta.`],
   pasos:[
     {tex:R`\vec u\cdot\vec v=4\cdot3+2\cdot4=20`, nota:'Producto punto.'},
     {tex:R`\lVert\vec v\rVert=\sqrt{9+16}=5`, nota:'Norma de v.'},
     {tex:R`\text{proy}=\tfrac{20}{5}=4`, nota:''}
   ], lab:{objetos:[{tipo:'vector',vx:4,vy:2},{tipo:'vector',vx:3,vy:4}]}, ver:'El producto punto y la proyección'}
]});

ampliarPractica('recta',{
  pistasDes:[R`El vector director es $\vec{AB}=B-A$. Puedes simplificarlo dividiendo por un número.`,R`$\vec{AB}=(3,6)$, que es paralelo a $(1,2)$: la pendiente es 2.`],
  labDes:{objetos:[{tipo:'recta',m:2,n:1}]},
  nuevos:[
  {tipo:'num', q:R`Calcula la pendiente de la recta que pasa por $(-2,5)$ y $(4,-1)$.`, ok:-1, tol:1e-6,
   pistas:[R`$m=\dfrac{y_2-y_1}{x_2-x_1}$.`],
   pasos:[
     {tex:R`m=\frac{-1-5}{4-(-2)}=\frac{-6}{6}=-1`, nota:'Diferencia de alturas sobre diferencia horizontal.'}
   ], lab:{objetos:[{tipo:'recta',m:-1,n:3}]}, ver:'Tres formas'},
  {tipo:'des', q:R`Encuentra la ecuación principal de la recta que pasa por $(2,1)$ y es paralela a $3x-y+4=0$.`,
   pistas:[R`Despeja $y$ en la recta dada para ver su pendiente.`,R`Las paralelas tienen la misma pendiente. Usa $y-y_0=m(x-x_0)$.`],
   pasos:[
     {tex:R`3x-y+4=0\ \Rightarrow\ y=3x+4,\ \ m=3`, nota:'Pendiente de la recta dada.'},
     {tex:R`y-1=3(x-2)`, nota:'Punto pendiente con la misma m.'},
     {tex:R`y=3x-5`, nota:'Forma principal.'}
   ], res:R`$y=3x-5$`, lab:{objetos:[{tipo:'recta',m:3,n:4},{tipo:'recta',m:3,n:-5}]}, ver:'Tres formas'}
]});

ampliarPractica('relaciones-rectas',{
  pistasDes:[R`Pasa la recta a forma general: con punto $(0,1)$ y director $(1,1)$ queda $x-y+1=0$.`,R`Usa $d=\dfrac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$.`],
  labDes:{objetos:[{tipo:'recta',m:1,n:1}]},
  nuevos:[
  {tipo:'num', q:R`¿Qué ángulo agudo forman $y=2x+1$ e $y=-x+3$? (grados, un decimal)`, ok:Math.atan(3)*180/Math.PI, tol:0.1, unidad:'°',
   pistas:[R`$\tan\theta=\left|\dfrac{m_2-m_1}{1+m_1m_2}\right|$.`],
   pasos:[
     {tex:R`\tan\theta=\left|\frac{-1-2}{1+2\cdot(-1)}\right|=\left|\frac{-3}{-1}\right|=3`, nota:'Fórmula del ángulo entre rectas.'},
     {tex:R`\theta=\arctan3\approx71{,}6^\circ`, nota:'Con calculadora.'}
   ], lab:{objetos:[{tipo:'recta',m:2,n:1},{tipo:'recta',m:-1,n:3}]}, ver:'Ángulo entre rectas'},
  {tipo:'num', q:R`Las rectas $2x-y+3=0$ y $4x-2y-1=0$ son paralelas. Calcula la distancia entre ellas con tres decimales.`, ok:7/Math.sqrt(20), tol:0.002,
   pistas:[R`Para usar la fórmula, las dos ecuaciones deben tener los mismos $a$ y $b$: multiplica la primera por 2.`,R`$d=\dfrac{|c_1-c_2|}{\sqrt{a^2+b^2}}$.`],
   pasos:[
     {tex:R`4x-2y+6=0\quad\text{y}\quad4x-2y-1=0`, nota:'Mismos coeficientes de x e y.'},
     {tex:R`d=\frac{|6-(-1)|}{\sqrt{16+4}}=\frac{7}{\sqrt{20}}\approx1{,}565`, nota:'Distancia entre paralelas.'}
   ], lab:{objetos:[{tipo:'recta',m:2,n:3},{tipo:'recta',m:2,n:-0.5}]}, ver:'Posición relativa'}
]});

ampliarPractica('circunferencia',{
  pistasDes:[R`El radio es la distancia del centro al punto dado.`,R`Escribe $(x-1)^2+(y+2)^2=r^2$ y desarrolla los cuadrados.`],
  labDes:{objetos:[{tipo:'circ',h:1,k:-2,r:5}]},
  nuevos:[
  {tipo:'des', q:R`Encuentra el centro y el radio de $x^2+y^2-6x+4y-3=0$.`,
   pistas:[R`Agrupa las $x$ con las $x$ y las $y$ con las $y$, y completa cuadrados.`,R`$x^2-6x=(x-3)^2-9$ y $y^2+4y=(y+2)^2-4$.`],
   pasos:[
     {tex:R`(x^2-6x)+(y^2+4y)=3`, nota:'Se agrupa y se pasa el número al otro lado.'},
     {tex:R`(x-3)^2-9+(y+2)^2-4=3`, nota:'Completar cuadrados.'},
     {tex:R`(x-3)^2+(y+2)^2=16`, nota:'Forma canónica.'}
   ], res:R`Centro $(3,-2)$ y radio $4$.`, lab:{objetos:[{tipo:'circ',h:3,k:-2,r:4}]}, ver:'De la ecuación general a centro y radio'},
  {tipo:'num', q:R`¿Cuántos puntos tienen en común la recta $y=x+1$ y la circunferencia $x^2+y^2=4$?`, ok:2, tol:0,
   pistas:[R`Reemplaza $y=x+1$ en la ecuación de la circunferencia.`,R`Queda una cuadrática: el signo del discriminante dice cuántos puntos hay.`],
   pasos:[
     {tex:R`x^2+(x+1)^2=4\ \Rightarrow\ 2x^2+2x-3=0`, nota:'Sustitución.'},
     {tex:R`\Delta=2^2-4\cdot2\cdot(-3)=28>0`, nota:'Discriminante positivo: dos soluciones, la recta es secante.'}
   ], lab:{objetos:[{tipo:'circ',h:0,k:0,r:2},{tipo:'recta',m:1,n:1}]}, ver:'Posición relativa'}
]});

ampliarPractica('elipse',{
  pistasDes:[R`El eje mayor mide $2a$, así que $a=5$. Los focos en $(\pm3,0)$ dan $c=3$.`,R`En la elipse $b^2=a^2-c^2$.`],
  labDes:{objetos:[{tipo:'elipse',h:0,k:0,a:5,b:4,orient:'h'}]},
  nuevos:[
  {tipo:'num', q:R`Calcula la excentricidad de $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$.`, ok:0.8, tol:0.001,
   pistas:[R`$c^2=a^2-b^2$ y $e=\dfrac ca$.`],
   pasos:[
     {tex:R`a=5,\ b=3\ \Rightarrow\ c=\sqrt{25-9}=4`, nota:''},
     {tex:R`e=\tfrac45=0{,}8`, nota:'Excentricidad.'}
   ], lab:{objetos:[{tipo:'elipse',h:0,k:0,a:5,b:3,orient:'h'}]}, ver:'Excentricidad'},
  {tipo:'des', q:R`Encuentra el centro, los vértices y los focos de $4x^2+9y^2-16x+18y-11=0$.`,
   pistas:[R`Saca factor común 4 en los términos con $x$ y 9 en los con $y$, y completa cuadrados.`,R`Al final divide por el número de la derecha para que quede igual a 1.`],
   pasos:[
     {tex:R`4(x^2-4x)+9(y^2+2y)=11`, nota:'Se agrupa.'},
     {tex:R`4(x-2)^2-16+9(y+1)^2-9=11`, nota:'Completar cuadrados.'},
     {tex:R`\frac{(x-2)^2}{9}+\frac{(y+1)^2}{4}=1`, nota:'Se divide por 36.'},
     {tex:R`a=3,\ b=2,\ c=\sqrt{9-4}=\sqrt5`, nota:'Eje mayor horizontal.'}
   ], res:R`Centro $(2,-1)$, vértices $(-1,-1)$ y $(5,-1)$, focos $(2\pm\sqrt5,-1)$.`, lab:{objetos:[{tipo:'elipse',h:2,k:-1,a:3,b:2,orient:'h'}]}, ver:'El centro (h, k)'}
]});

ampliarPractica('parabola',{
  pistasDes:[R`El foco está sobre el vértice, así que la parábola abre hacia arriba y $p$ es la distancia entre ellos.`,R`Usa $(x-h)^2=4p(y-k)$. La directriz está a distancia $p$ bajo el vértice.`],
  labDes:{objetos:[{tipo:'parabola',h:1,k:3,p:2,orient:'v'}]},
  nuevos:[
  {tipo:'num', q:R`¿Cuánto mide el lado recto de $y^2=12x$?`, ok:12, tol:1e-6,
   pistas:[R`El lado recto mide $|4p|$.`],
   pasos:[
     {tex:R`y^2=4px\ \Rightarrow\ 4p=12`, nota:'Se compara con la forma canónica.'},
     {tex:R`\text{lado recto}=|4p|=12`, nota:''}
   ], lab:{objetos:[{tipo:'parabola',h:0,k:0,p:3,orient:'h'}]}, ver:'lado recto'},
  {tipo:'des', q:R`Encuentra el vértice, el foco y la directriz de $y^2-4y-8x+28=0$.`,
   pistas:[R`Como el cuadrado está en $y$, completa cuadrado en $y$ y deja la $x$ al otro lado.`,R`Llegarás a $(y-k)^2=4p(x-h)$.`],
   pasos:[
     {tex:R`(y-2)^2-4=8x-28`, nota:'Completar cuadrado en y.'},
     {tex:R`(y-2)^2=8(x-3)`, nota:'Se factoriza el 8.'},
     {tex:R`4p=8\ \Rightarrow\ p=2`, nota:'Abre hacia la derecha.'}
   ], res:R`Vértice $(3,2)$, foco $(5,2)$, directriz $x=1$.`, lab:{objetos:[{tipo:'parabola',h:3,k:2,p:2,orient:'h'}]}, ver:'Vértice fuera del origen'}
]});

ampliarPractica('hiperbola',{
  pistasDes:[R`Los vértices dan $a=3$ y los focos dan $c=5$.`,R`En la hipérbola $c^2=a^2+b^2$, así que $b=4$. Las asíntotas son $y=\pm\tfrac ba x$.`],
  labDes:{objetos:[{tipo:'hiperbola',h:0,k:0,a:3,b:4,orient:'h'}]},
  nuevos:[
  {tipo:'num', q:R`Calcula la excentricidad de $\dfrac{y^2}{16}-\dfrac{x^2}{9}=1$.`, ok:1.25, tol:0.001,
   pistas:[R`En la hipérbola $c^2=a^2+b^2$. El $a^2$ es el denominador del término positivo.`],
   pasos:[
     {tex:R`a=4,\ b=3\ \Rightarrow\ c=\sqrt{16+9}=5`, nota:'Eje real vertical.'},
     {tex:R`e=\tfrac54=1{,}25`, nota:''}
   ], lab:{objetos:[{tipo:'hiperbola',h:0,k:0,a:4,b:3,orient:'v'}]}, ver:'excentricidad'},
  {tipo:'des', q:R`Encuentra las asíntotas de $\dfrac{(x-1)^2}{4}-\dfrac{(y+2)^2}{9}=1$.`,
   pistas:[R`Las asíntotas pasan por el centro $(1,-2)$.`,R`Su pendiente es $\pm\tfrac ba$ porque el eje real es horizontal.`],
   pasos:[
     {tex:R`a=2,\ b=3,\ \text{centro }(1,-2)`, nota:''},
     {tex:R`y+2=\pm\tfrac32\,(x-1)`, nota:'Rectas por el centro con pendiente ±b/a.'}
   ], res:R`$y=\tfrac32x-\tfrac72$ e $y=-\tfrac32x-\tfrac12$.`, lab:{objetos:[{tipo:'hiperbola',h:1,k:-2,a:2,b:3,orient:'h'},{tipo:'recta',m:1.5,n:-3.5},{tipo:'recta',m:-1.5,n:-0.5}]}, ver:'Las asíntotas'}
]});

ampliarPractica('vectores-espacio',{
  pistasDes:[R`Arma el determinante con $\hat\imath,\hat\jmath,\hat k$ en la primera fila y las componentes de $\vec u$ y $\vec v$ abajo.`,R`Para comprobar, el producto punto del resultado con cada vector debe dar 0.`],
  nuevos:[
  {tipo:'num', q:R`Calcula la norma de $(2,-1,2)$.`, ok:3, tol:1e-6,
   pistas:[R`$\lVert\vec v\rVert=\sqrt{x^2+y^2+z^2}$.`],
   pasos:[{tex:R`\sqrt{4+1+4}=\sqrt9=3`, nota:''}], ver:'norma'},
  {tipo:'num', q:R`Calcula el área del triángulo de vértices $A=(1,0,0)$, $B=(0,1,0)$ y $C=(0,0,1)$ con tres decimales.`, ok:Math.sqrt(3)/2, tol:0.002,
   pistas:[R`El área del triángulo es la mitad de $\lVert\vec{AB}\times\vec{AC}\rVert$.`,R`$\vec{AB}=(-1,1,0)$ y $\vec{AC}=(-1,0,1)$.`],
   pasos:[
     {tex:R`\vec{AB}\times\vec{AC}=(1,1,1)`, nota:'Producto cruz.'},
     {tex:R`\text{Área}=\tfrac12\lVert(1,1,1)\rVert=\tfrac{\sqrt3}{2}\approx0{,}866`, nota:'La mitad del paralelogramo.'}
   ], ver:'Producto cruz'}
]});

ampliarPractica('plano',{
  pistasDes:[R`Arma dos vectores que estén sobre el plano: $\vec{AB}$ y $\vec{AC}$.`,R`La normal es $\vec{AB}\times\vec{AC}$. Después usa el punto $A$ en $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$.`],
  nuevos:[
  {tipo:'des', q:R`Encuentra la ecuación del plano que pasa por $P=(2,-1,3)$ y tiene vector normal $(1,4,-2)$.`,
   pistas:[R`Usa $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$ con la normal $(a,b,c)$.`],
   pasos:[
     {tex:R`1(x-2)+4(y+1)-2(z-3)=0`, nota:'Punto y normal.'},
     {tex:R`x+4y-2z+8=0`, nota:'Se desarrolla.'}
   ], res:R`$x+4y-2z+8=0$`, ver:'Un punto y un vector normal'},
  {tipo:'num', q:R`¿En qué valor de $z$ corta el plano $2x+3y+6z=12$ al eje $z$?`, ok:2, tol:1e-6,
   pistas:[R`Sobre el eje $z$ se cumple $x=0$ e $y=0$.`],
   pasos:[{tex:R`6z=12\ \Rightarrow\ z=2`, nota:'Con x = y = 0.'}], ver:'Las trazas'}
]});

ampliarPractica('recta-espacio',{
  pistasDes:[R`El director es $\vec{AB}=B-A$.`,R`Para la simétrica, despeja $t$ en cada ecuación paramétrica e iguala.`],
  nuevos:[
  {tipo:'num', q:R`En la recta $(x,y,z)=(1,2,3)+t(2,-1,1)$, ¿cuál es la coordenada $y$ del punto que tiene $x=7$?`, ok:-1, tol:1e-6,
   pistas:[R`Usa la ecuación de $x$ para encontrar $t$.`],
   pasos:[
     {tex:R`1+2t=7\ \Rightarrow\ t=3`, nota:'Ecuación de x.'},
     {tex:R`y=2-t=-1`, nota:'Se reemplaza t.'}
   ], ver:'Tres formas'},
  {tipo:'des', q:R`¿Está el punto $(5,0,5)$ en la recta $(x,y,z)=(1,2,3)+t(2,-1,1)$?`,
   pistas:[R`Busca un $t$ que funcione en la ecuación de $x$ y revisa si sirve también en las otras dos.`],
   pasos:[
     {tex:R`1+2t=5\ \Rightarrow\ t=2`, nota:'Ecuación de x.'},
     {tex:R`y=2-2=0\ \checkmark\qquad z=3+2=5\ \checkmark`, nota:'El mismo t cumple las tres.'}
   ], res:'Sí, con t = 2.', ver:'La recta como conjunto de puntos'}
]});

ampliarPractica('distancias-espacio',{
  pistasDes:[R`Usa $d=\dfrac{\lVert\vec{PQ}\times\vec v\rVert}{\lVert\vec v\rVert}$, con $P$ un punto de la recta y $\vec v$ su director.`,R`Aquí $P=(0,0,0)$ y $\vec v=(1,1,0)$.`],
  nuevos:[
  {tipo:'num', q:R`Calcula la distancia del punto $(1,2,3)$ al plano $2x-y+2z=1$ con tres decimales.`, ok:5/3, tol:0.002,
   pistas:[R`$d=\dfrac{|ax_0+by_0+cz_0-d|}{\sqrt{a^2+b^2+c^2}}$.`],
   pasos:[
     {tex:R`d=\frac{|2-2+6-1|}{\sqrt{4+1+4}}=\frac53\approx1{,}667`, nota:'Fórmula punto plano.'}
   ], ver:'Distancia de un punto a un plano'},
  {tipo:'num', q:R`Calcula la distancia entre los planos $x+2y+2z=3$ y $x+2y+2z=12$.`, ok:3, tol:1e-6,
   pistas:[R`Tienen la misma normal, así que son paralelos: $d=\dfrac{|d_1-d_2|}{\lVert\vec n\rVert}$.`],
   pasos:[{tex:R`d=\frac{|12-3|}{\sqrt{1+4+4}}=\frac93=3`, nota:''}], ver:'Distancia entre planos paralelos'}
]});

ampliarPractica('paralelismo-espacio',{
  pistasDes:[R`Compara primero los directores: ¿uno es múltiplo del otro?`,R`Si no son paralelos, iguala las coordenadas de las dos rectas y revisa si el sistema tiene solución.`],
  nuevos:[
  {tipo:'num', q:R`¿Para qué valor de $k$ la recta con director $(2,k,1)$ es perpendicular al plano $4x+6y+2z=5$?`, ok:3, tol:1e-6,
   pistas:[R`La recta es perpendicular al plano cuando su director es paralelo a la normal del plano.`],
   pasos:[
     {tex:R`(4,6,2)=2\,(2,3,1)`, nota:'La normal es un múltiplo de (2,3,1).'},
     {tex:R`(2,k,1)\parallel(2,3,1)\ \Rightarrow\ k=3`, nota:''}
   ], ver:'entre una recta y un plano'},
  {tipo:'num', q:R`¿Para qué valor de $k$ los planos $x+2y-z=1$ y $3x+ky+z=0$ son perpendiculares?`, ok:-1, tol:1e-6,
   pistas:[R`Dos planos son perpendiculares cuando sus normales lo son.`],
   pasos:[
     {tex:R`(1,2,-1)\cdot(3,k,1)=3+2k-1`, nota:'Producto punto de las normales.'},
     {tex:R`2+2k=0\ \Rightarrow\ k=-1`, nota:''}
   ], ver:'entre dos planos'}
]});

ampliarPractica('rectas-planos',{
  pistasDes:[R`El director de la recta de intersección es $\vec n_1\times\vec n_2$.`,R`Para encontrar un punto, fija $z=0$ y resuelve las dos ecuaciones.`],
  nuevos:[
  {tipo:'des', q:R`Encuentra el punto donde la recta $(x,y,z)=(1,0,2)+t(1,1,-1)$ corta al plano $x+y+z=9$.`,
   pistas:[R`Reemplaza $x$, $y$ y $z$ de la recta en la ecuación del plano y despeja $t$.`],
   pasos:[
     {tex:R`(1+t)+t+(2-t)=9`, nota:'Sustitución.'},
     {tex:R`3+t=9\ \Rightarrow\ t=6`, nota:''},
     {tex:R`(1+6,\ 6,\ 2-6)=(7,6,-4)`, nota:'Se reemplaza t en la recta.'}
   ], res:R`$(7,6,-4)$`, ver:'Intersección entre una recta y un plano'},
  {tipo:'num', q:R`¿Qué ángulo forma la recta con director $(1,0,1)$ con el plano $z=0$? (grados)`, ok:45, tol:0.1, unidad:'°',
   pistas:[R`Entre recta y plano se usa el seno: $\sen\theta=\dfrac{|\vec v\cdot\vec n|}{\lVert\vec v\rVert\,\lVert\vec n\rVert}$.`,R`La normal de $z=0$ es $(0,0,1)$.`],
   pasos:[
     {tex:R`\sen\theta=\frac{|1|}{\sqrt2\cdot1}=\frac{1}{\sqrt2}`, nota:''},
     {tex:R`\theta=45^\circ`, nota:''}
   ], ver:'Ángulo entre una recta y un plano'}
]});

})();
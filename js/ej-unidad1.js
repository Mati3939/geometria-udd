/* Práctica de la Unidad I · Trigonometría.
   Formato en assets/app/practica.js. R`…` es String.raw: el LaTeX se escribe
   tal cual, sin duplicar barras. \sen y \arcsen se expanden solos. */
(()=>{
const R=String.raw;

registrarPractica('identidades-fundamentales',[
  {tipo:'alt', q:R`Si $\sen\theta=\tfrac35$ y $\theta$ está en el II cuadrante, ¿cuánto vale $\cos\theta$?`,
   op:[R`$-\tfrac45$`,R`$\tfrac45$`,R`$-\tfrac34$`,R`$\tfrac25$`], ok:0,
   exp:R`De $\sen^2\theta+\cos^2\theta=1$ sale $\cos^2\theta=1-\tfrac{9}{25}=\tfrac{16}{25}$, o sea $\cos\theta=\pm\tfrac45$. En el II cuadrante el punto del círculo unitario está a la izquierda del eje $y$, así que el coseno es negativo.`,
   ver:'El círculo unitario'},
  {tipo:'alt', q:R`¿Cuánto vale $\cos 210^\circ$?`,
   op:[R`$-\tfrac{\sqrt3}{2}$`,R`$\tfrac{\sqrt3}{2}$`,R`$-\tfrac12$`,R`$\tfrac12$`], ok:0,
   exp:R`$210^\circ$ está en el III cuadrante y su ángulo de referencia es $210^\circ-180^\circ=30^\circ$. Entonces $|\cos 210^\circ|=\cos 30^\circ=\tfrac{\sqrt3}{2}$, y en el III cuadrante el coseno es negativo.`,
   ver:'Ángulo de referencia'},
  {tipo:'alt', q:R`¿Cuál de estas igualdades <b>no</b> es una identidad?`,
   op:[R`$\sen\theta+\cos\theta=1$`,R`$1+\tan^2\theta=\sec^2\theta$`,R`$1+\cot^2\theta=\csc^2\theta$`,R`$\tan\theta=\dfrac{\sen\theta}{\cos\theta}$`], ok:0,
   exp:R`La identidad pitagórica eleva al cuadrado: $\sen^2\theta+\cos^2\theta=1$. Sin cuadrados falla, por ejemplo en $\theta=45^\circ$ da $\sqrt2\neq1$. Las otras tres salen de dividir la pitagórica por $\cos^2\theta$, por $\sen^2\theta$ y de la definición de tangente.`,
   ver:'Las identidades fundamentales'},
  {tipo:'num', q:R`Si $\tan\theta=2$, ¿cuánto vale $\sec^2\theta$?`, ok:5, tol:1e-6,
   exp:R`Con $1+\tan^2\theta=\sec^2\theta$ queda $1+4=5$. No hace falta saber el cuadrante: los dos lados están al cuadrado.`,
   ver:'también es Pitágoras'},
  {tipo:'alt', q:R`¿En qué cuadrante se cumple a la vez $\sen\theta<0$ y $\tan\theta>0$?`,
   op:['III','II','IV','I'], ok:0,
   exp:R`Si el seno es negativo y la tangente $\tfrac{\sen}{\cos}$ es positiva, el coseno también tiene que ser negativo. Seno y coseno negativos es el III cuadrante.`,
   ver:'Ángulo de referencia'},
  {tipo:'des', q:R`Simplifica $\dfrac{1-\cos^2 x}{\sen x\cos x}$.`,
   pasos:[
     {tex:R`\frac{1-\cos^2 x}{\sen x\cos x}`, nota:'La expresión de partida.'},
     {tex:R`=\frac{\sen^2 x}{\sen x\cos x}`, nota:R`Por la identidad pitagórica, $1-\cos^2x=\sen^2x$.`},
     {tex:R`=\frac{\sen x}{\cos x}`, nota:R`Se cancela un $\sen x$ arriba y abajo (vale donde $\sen x\neq0$).`},
     {tex:R`=\tan x`, nota:'Es la definición de tangente.'}
   ], res:R`$\tan x$`}
]);

registrarPractica('suma-diferencia',[
  {tipo:'alt', q:R`¿Cuál es la fórmula de $\sen(a+b)$?`,
   op:[R`$\sen a\cos b+\cos a\sen b$`,R`$\sen a+\sen b$`,R`$\sen a\sen b+\cos a\cos b$`,R`$\sen a\cos b-\cos a\sen b$`], ok:0,
   exp:R`El seno de una suma mezcla: seno por coseno más coseno por seno. $\sen a+\sen b$ es justo el error que muestra la primera tarjeta, y la última alternativa es la de $\sen(a-b)$.`,
   ver:'no es'},
  {tipo:'alt', q:R`¿Cuál es la fórmula de $\cos(a-b)$?`,
   op:[R`$\cos a\cos b+\sen a\sen b$`,R`$\cos a\cos b-\sen a\sen b$`,R`$\cos a-\cos b$`,R`$\sen a\cos b-\cos a\sen b$`], ok:0,
   exp:R`En el coseno el signo se invierte: $\cos(a-b)$ lleva <b>más</b> y $\cos(a+b)$ lleva menos.`,
   ver:'De dónde salen'},
  {tipo:'alt', q:R`Usando $15^\circ=45^\circ-30^\circ$, ¿cuánto vale $\cos 15^\circ$?`,
   op:[R`$\tfrac{\sqrt6+\sqrt2}{4}$`,R`$\tfrac{\sqrt6-\sqrt2}{4}$`,R`$\tfrac{\sqrt2}{2}-\tfrac{\sqrt3}{2}$`,R`$\tfrac14$`], ok:0,
   exp:R`$\cos(45^\circ-30^\circ)=\cos45^\circ\cos30^\circ+\sen45^\circ\sen30^\circ=\tfrac{\sqrt2}{2}\cdot\tfrac{\sqrt3}{2}+\tfrac{\sqrt2}{2}\cdot\tfrac12=\tfrac{\sqrt6+\sqrt2}{4}$. La segunda alternativa es $\sen15^\circ$.`},
  {tipo:'num', q:R`$a$ y $b$ están en el I cuadrante, con $\sen a=\tfrac35$ y $\cos b=\tfrac5{13}$. Calcula $\sen(a+b)$ con tres decimales.`, ok:63/65, tol:0.002,
   exp:R`Primero se completan los que faltan: $\cos a=\tfrac45$ y $\sen b=\tfrac{12}{13}$ (positivos, I cuadrante). Luego $\sen(a+b)=\tfrac35\cdot\tfrac5{13}+\tfrac45\cdot\tfrac{12}{13}=\tfrac{15+48}{65}=\tfrac{63}{65}\approx0{,}969$.`},
  {tipo:'alt', q:R`¿Cuál es la fórmula de $\tan(a+b)$?`,
   op:[R`$\dfrac{\tan a+\tan b}{1-\tan a\tan b}$`,R`$\dfrac{\tan a+\tan b}{1+\tan a\tan b}$`,R`$\tan a+\tan b$`,R`$\dfrac{\tan a-\tan b}{1+\tan a\tan b}$`], ok:0,
   exp:R`Sale de dividir $\sen(a+b)$ por $\cos(a+b)$ y luego dividir arriba y abajo por $\cos a\cos b$. En la suma el denominador lleva menos; la última alternativa es la de $\tan(a-b)$.`,
   ver:'La tangente sale de dividir'},
  {tipo:'des', q:R`Calcula el valor exacto de $\sen 75^\circ$.`,
   pasos:[
     {tex:R`\sen75^\circ=\sen(45^\circ+30^\circ)`, nota:'Se escribe 75° como suma de dos ángulos notables.'},
     {tex:R`=\sen45^\circ\cos30^\circ+\cos45^\circ\sen30^\circ`, nota:'Fórmula del seno de una suma.'},
     {tex:R`=\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}+\frac{\sqrt2}{2}\cdot\frac12`, nota:'Valores de los ángulos notables.'},
     {tex:R`=\frac{\sqrt6+\sqrt2}{4}`, nota:R`Se multiplica y se suma. Da $\approx0{,}966$.`}
   ], res:R`$\sen75^\circ=\tfrac{\sqrt6+\sqrt2}{4}$`}
]);

registrarPractica('angulo-doble-medio',[
  {tipo:'alt', q:R`¿Cuál es la fórmula de $\sen 2x$?`,
   op:[R`$2\sen x\cos x$`,R`$2\sen x$`,R`$\sen^2x-\cos^2x$`,R`$\sen x\cos x$`], ok:0,
   exp:R`Es $\sen(x+x)=\sen x\cos x+\cos x\sen x=2\sen x\cos x$. El doble del ángulo no es el doble del seno.`,
   ver:'Las fórmulas del ángulo doble'},
  {tipo:'alt', q:R`¿Cuál de estas expresiones <b>no</b> es igual a $\cos2x$?`,
   op:[R`$2\sen x\cos x$`,R`$\cos^2x-\sen^2x$`,R`$2\cos^2x-1$`,R`$1-2\sen^2x$`], ok:0,
   exp:R`Las tres caras de $\cos2x$ son $\cos^2x-\sen^2x$, $2\cos^2x-1$ y $1-2\sen^2x$, y se pasa de una a otra con $\sen^2x+\cos^2x=1$. La primera alternativa es $\sen2x$.`,
   ver:'Las tres caras'},
  {tipo:'num', q:R`Si $\sen x=\tfrac35$ y $x$ está en el I cuadrante, ¿cuánto vale $\sen2x$?`, ok:24/25, tol:0.002,
   exp:R`$\cos x=\tfrac45$, así que $\sen2x=2\cdot\tfrac35\cdot\tfrac45=\tfrac{24}{25}=0{,}96$.`},
  {tipo:'alt', q:R`Con $x=240^\circ$, en $\cos\tfrac x2=\pm\sqrt{\tfrac{1+\cos x}{2}}$, ¿qué signo corresponde y por qué?`,
   op:[R`Menos, porque $\tfrac x2=120^\circ$ está en el II cuadrante`,R`Más, porque una raíz siempre es positiva`,R`Menos, porque $x=240^\circ$ está en el III cuadrante`,R`Más, porque $\tfrac x2$ está en el I cuadrante`], ok:0,
   exp:R`El signo lo decide el cuadrante de $\tfrac x2$, no el de $x$. Aquí $\tfrac x2=120^\circ$, en el II cuadrante, donde el coseno es negativo.`,
   ver:'El signo del ángulo medio'},
  {tipo:'alt', q:R`Con la fórmula del ángulo medio, ¿cuánto vale $\cos15^\circ$?`,
   op:[R`$\tfrac{\sqrt{2+\sqrt3}}{2}$`,R`$\tfrac{\sqrt{2-\sqrt3}}{2}$`,R`$\tfrac{\sqrt3}{4}$`,R`$\tfrac{1+\sqrt3}{2}$`], ok:0,
   exp:R`$\cos15^\circ=\sqrt{\tfrac{1+\cos30^\circ}{2}}=\sqrt{\tfrac{1+\frac{\sqrt3}{2}}{2}}=\sqrt{\tfrac{2+\sqrt3}{4}}=\tfrac{\sqrt{2+\sqrt3}}{2}$, con signo más porque $15^\circ$ está en el I cuadrante. Es el mismo número que $\tfrac{\sqrt6+\sqrt2}{4}$.`,
   ver:'Las fórmulas del ángulo medio'},
  {tipo:'des', q:R`Si $\cos x=-\tfrac12$ y $x$ está en el II cuadrante, calcula $\sen\tfrac x2$.`,
   pasos:[
     {tex:R`\sen\frac x2=\pm\sqrt{\frac{1-\cos x}{2}}`, nota:'Fórmula del seno del ángulo medio.'},
     {tex:R`=\pm\sqrt{\frac{1+\frac12}{2}}=\pm\sqrt{\frac34}=\pm\frac{\sqrt3}{2}`, nota:R`Se reemplaza $\cos x=-\tfrac12$.`},
     {tex:R`90^\circ<x<180^\circ\ \Rightarrow\ 45^\circ<\frac x2<90^\circ`, nota:R`Se ubica $\tfrac x2$: queda en el I cuadrante.`},
     {tex:R`\sen\frac x2=\frac{\sqrt3}{2}`, nota:'En el I cuadrante el seno es positivo, así que va el signo más.'}
   ], res:R`$\sen\tfrac x2=\tfrac{\sqrt3}{2}$`}
]);

registrarPractica('producto-suma',[
  {tipo:'alt', q:R`¿A qué es igual $2\sen3x\cos x$?`,
   op:[R`$\sen4x+\sen2x$`,R`$\sen4x-\sen2x$`,R`$\cos4x+\cos2x$`,R`$\sen3x^2$`], ok:0,
   exp:R`Con $\sen A\cos B=\tfrac12[\sen(A+B)+\sen(A-B)]$ y $A=3x$, $B=x$: $2\sen3x\cos x=\sen4x+\sen2x$.`,
   ver:'Las cuatro fórmulas de producto a suma'},
  {tipo:'alt', q:R`¿A qué es igual $\sen5x+\sen3x$?`,
   op:[R`$2\sen4x\cos x$`,R`$2\cos4x\sen x$`,R`$\sen8x$`,R`$2\sen4x\sen x$`], ok:0,
   exp:R`$\sen A+\sen B=2\sen\tfrac{A+B}{2}\cos\tfrac{A-B}{2}$, con semisuma $4x$ y semidiferencia $x$. La segunda alternativa es $\sen5x-\sen3x$.`,
   ver:'Las cuatro fórmulas de suma a producto'},
  {tipo:'alt', q:R`¿Cuál es la fórmula correcta de $\cos A-\cos B$?`,
   op:[R`$-2\sen\tfrac{A+B}{2}\sen\tfrac{A-B}{2}$`,R`$2\sen\tfrac{A+B}{2}\sen\tfrac{A-B}{2}$`,R`$2\cos\tfrac{A+B}{2}\cos\tfrac{A-B}{2}$`,R`$-2\cos\tfrac{A+B}{2}\sen\tfrac{A-B}{2}$`], ok:0,
   exp:R`Es la única de las cuatro que lleva un signo menos adelante, y es el error más común. Pruébalo con $A=0$, $B=90^\circ$: $\cos0-\cos90^\circ=1$, y $-2\sen45^\circ\sen(-45^\circ)=+1$.`,
   ver:'con la misma idea'},
  {tipo:'num', q:R`Calcula $\sen75^\circ\cos15^\circ$ con tres decimales.`, ok:(2+Math.sqrt(3))/4, tol:0.002,
   exp:R`$\sen75^\circ\cos15^\circ=\tfrac12[\sen90^\circ+\sen60^\circ]=\tfrac12\big(1+\tfrac{\sqrt3}{2}\big)=\tfrac{2+\sqrt3}{4}\approx0{,}933$.`},
  {tipo:'des', q:R`Resuelve $\sen3x+\sen x=0$ en $[0,2\pi)$.`,
   pasos:[
     {tex:R`\sen3x+\sen x=2\sen2x\cos x`, nota:'Suma a producto, con semisuma 2x y semidiferencia x.'},
     {tex:R`2\sen2x\cos x=0\ \Leftrightarrow\ \sen2x=0\ \lor\ \cos x=0`, nota:'Un producto es cero si alguno de sus factores lo es.'},
     {tex:R`\sen2x=0:\ x\in\{0,\tfrac\pi2,\pi,\tfrac{3\pi}2\}`, nota:R`$2x$ recorre $[0,4\pi)$, así que $2x\in\{0,\pi,2\pi,3\pi\}$.`},
     {tex:R`\cos x=0:\ x\in\{\tfrac\pi2,\tfrac{3\pi}2\}`, nota:'Ya estaban en la lista anterior.'},
     {tex:R`x\in\{0,\tfrac\pi2,\pi,\tfrac{3\pi}2\}`, nota:'La solución es la unión de los ceros de cada factor.'}
   ], res:R`$x\in\{0,\tfrac\pi2,\pi,\tfrac{3\pi}2\}$`}
]);

registrarPractica('ecuaciones-trigonometricas',[
  {tipo:'alt', q:R`¿Cuál es la solución general de $\sen x=\tfrac12$?`,
   op:[R`$x=\tfrac\pi6+2k\pi\ \lor\ x=\tfrac{5\pi}6+2k\pi$`,R`$x=\tfrac\pi6+k\pi$`,R`$x=\tfrac\pi6+2k\pi$`,R`$x=\pm\tfrac\pi6+2k\pi$`], ok:0,
   exp:R`En una vuelta hay dos puntos del círculo unitario con altura $\tfrac12$: $\tfrac\pi6$ y su gemelo $\pi-\tfrac\pi6=\tfrac{5\pi}6$. Cada uno se repite cada $2\pi$. El $\pm$ de la última alternativa es la forma del <b>coseno</b>.`,
   ver:'Por qué dos familias'},
  {tipo:'num', q:R`¿Cuántas soluciones tiene $\sen x=0{,}3$ en $[0,2\pi)$?`, ok:2, tol:0,
   exp:R`La recta horizontal $y=0{,}3$ corta una vuelta del seno dos veces: una en el I cuadrante y otra en el II.`,
   ver:'la recta que sube y baja'},
  {tipo:'alt', q:R`¿Qué pasa con la ecuación $\cos x=2$?`,
   op:['No tiene solución','Tiene infinitas soluciones',R`Tiene una sola solución, $x=\arccos2$`,'Tiene dos soluciones por vuelta'], ok:0,
   exp:R`El coseno solo toma valores entre $-1$ y $1$. La recta $y=2$ nunca toca su gráfico.`},
  {tipo:'alt', q:R`¿Cuáles son las soluciones de $2\sen^2x-\sen x-1=0$ en $[0,2\pi)$?`,
   op:[R`$\tfrac\pi2,\ \tfrac{7\pi}6,\ \tfrac{11\pi}6$`,R`$\tfrac\pi2,\ \tfrac\pi6,\ \tfrac{5\pi}6$`,R`$\tfrac\pi2$`,R`$\tfrac{3\pi}2,\ \tfrac{\pi}6,\ \tfrac{5\pi}6$`], ok:0,
   exp:R`Con $u=\sen x$ queda $2u^2-u-1=(2u+1)(u-1)=0$, o sea $u=1$ o $u=-\tfrac12$. $\sen x=1$ da $\tfrac\pi2$, y $\sen x=-\tfrac12$ da $\tfrac{7\pi}6$ y $\tfrac{11\pi}6$.`,
   ver:'El cambio de variable'},
  {tipo:'des', q:R`Resuelve $2\cos^2x-1=0$ en $[0,2\pi)$.`,
   pasos:[
     {tex:R`2\cos^2x-1=0\ \Rightarrow\ \cos^2x=\tfrac12`, nota:'Se despeja el cuadrado.'},
     {tex:R`\cos x=\tfrac{\sqrt2}{2}\ \lor\ \cos x=-\tfrac{\sqrt2}{2}`, nota:'Al sacar raíz aparecen los dos signos.'},
     {tex:R`\cos x=\tfrac{\sqrt2}{2}:\ x=\tfrac\pi4,\ \tfrac{7\pi}4`, nota:'Coseno positivo: I y IV cuadrante.'},
     {tex:R`\cos x=-\tfrac{\sqrt2}{2}:\ x=\tfrac{3\pi}4,\ \tfrac{5\pi}4`, nota:'Coseno negativo: II y III cuadrante.'}
   ], res:R`$x\in\{\tfrac\pi4,\tfrac{3\pi}4,\tfrac{5\pi}4,\tfrac{7\pi}4\}$`}
]);

registrarPractica('funciones-inversas',[
  {tipo:'alt', q:R`¿Cuánto vale $\arcsen\big(-\tfrac12\big)$?`,
   op:[R`$-\tfrac\pi6$`,R`$\tfrac{7\pi}6$`,R`$\tfrac{11\pi}6$`,R`$-\tfrac\pi3$`], ok:0,
   exp:R`$\arcsen$ entrega un solo ángulo, siempre dentro de $[-\tfrac\pi2,\tfrac\pi2]$. El único ahí con seno $-\tfrac12$ es $-\tfrac\pi6$. $\tfrac{7\pi}6$ y $\tfrac{11\pi}6$ también tienen ese seno, pero están fuera del recorrido.`,
   ver:'El seno no es inyectivo'},
  {tipo:'alt', q:R`¿Cuánto vale $\arccos\big(-\tfrac12\big)$?`,
   op:[R`$\tfrac{2\pi}3$`,R`$-\tfrac\pi3$`,R`$\tfrac{4\pi}3$`,R`$\tfrac\pi3$`], ok:0,
   exp:R`El recorrido de $\arccos$ es $[0,\pi]$. Dentro de ese intervalo, el ángulo con coseno $-\tfrac12$ es $\tfrac{2\pi}3$.`,
   ver:'Dominio y recorrido de arccos'},
  {tipo:'alt', q:R`¿Cuánto vale $\arcsen\big(\sen\tfrac{5\pi}6\big)$?`,
   op:[R`$\tfrac\pi6$`,R`$\tfrac{5\pi}6$`,R`$-\tfrac\pi6$`,R`$\tfrac\pi6+2k\pi$`], ok:0,
   exp:R`$\sen\tfrac{5\pi}6=\tfrac12$, y $\arcsen\tfrac12=\tfrac\pi6$. $\arcsen$ no «deshace» el seno fuera de $[-\tfrac\pi2,\tfrac\pi2]$, y $\tfrac{5\pi}6$ está fuera.`,
   ver:'no da todas las soluciones'},
  {tipo:'alt', q:R`¿Cuál es el recorrido de $\arctan$?`,
   op:[R`$\left(-\tfrac\pi2,\tfrac\pi2\right)$, abierto`,R`$\left[-\tfrac\pi2,\tfrac\pi2\right]$, cerrado`,R`$[0,\pi]$`,R`Todos los reales`], ok:0,
   exp:R`La tangente no está definida en $\pm\tfrac\pi2$, así que esos extremos nunca se alcanzan. Las rectas $y=\pm\tfrac\pi2$ son asíntotas horizontales de $\arctan$.`,
   ver:'Dominio y recorrido de arccos'},
  {tipo:'num', q:R`Calcula $\cos\big(\arcsen\tfrac35\big)$.`, ok:0.8, tol:0.001,
   exp:R`Si $\theta=\arcsen\tfrac35$, entonces $\sen\theta=\tfrac35$ con $\theta\in[-\tfrac\pi2,\tfrac\pi2]$, donde el coseno es $\ge0$. En el triángulo de catetos 3 y 4 e hipotenusa 5, $\cos\theta=\tfrac45=0{,}8$.`,
   ver:'el triángulo que las conecta'},
  {tipo:'des', q:R`Calcula el valor exacto de $\tan\big(\arccos\tfrac13\big)$.`,
   pasos:[
     {tex:R`\theta=\arccos\tfrac13\ \Rightarrow\ \cos\theta=\tfrac13,\ \theta\in[0,\pi]`, nota:'Se le pone nombre al ángulo y se anota en qué intervalo vive.'},
     {tex:R`\sen\theta=\sqrt{1-\tfrac19}=\tfrac{2\sqrt2}{3}`, nota:R`En $[0,\pi]$ el seno es $\ge0$, así que va la raíz positiva.`},
     {tex:R`\tan\theta=\frac{\sen\theta}{\cos\theta}=\frac{2\sqrt2/3}{1/3}=2\sqrt2`, nota:'Definición de tangente.'}
   ], res:R`$\tan\big(\arccos\tfrac13\big)=2\sqrt2$`}
]);

registrarPractica('seno-coseno',[
  {tipo:'alt', q:'Conoces dos lados de un triángulo y el ángulo comprendido entre ellos. ¿Qué teorema da el tercer lado directamente?',
   op:['El teorema del coseno','El teorema del seno','El teorema de Pitágoras','Ninguno, faltan datos'], ok:0,
   exp:R`$c^2=a^2+b^2-2ab\cos C$ usa exactamente dos lados y el ángulo entre ellos. Pitágoras solo sirve si ese ángulo es recto, y el teorema del seno necesita un ángulo opuesto a un lado conocido.`,
   ver:'Qué datos pide cada teorema'},
  {tipo:'num', q:R`En un triángulo, $b=5$, $c=8$ y el ángulo entre ellos es $A=60^\circ$. ¿Cuánto mide $a$?`, ok:7, tol:0.01,
   exp:R`$a^2=5^2+8^2-2\cdot5\cdot8\cos60^\circ=25+64-40=49$, así que $a=7$.`,
   ver:'generaliza a Pitágoras'},
  {tipo:'num', q:R`Dos lados de un triángulo miden 6 y 10, y el ángulo entre ellos es $30^\circ$. ¿Cuál es el área?`, ok:15, tol:0.01,
   exp:R`$\text{Área}=\tfrac12\,ab\sen C=\tfrac12\cdot6\cdot10\cdot\sen30^\circ=\tfrac12\cdot60\cdot\tfrac12=15$.`,
   ver:'El área con dos lados'},
  {tipo:'alt', q:'¿Con qué datos aparece el caso ambiguo, donde puede haber dos triángulos distintos?',
   op:['Dos lados y un ángulo no comprendido entre ellos','Los tres lados','Dos lados y el ángulo comprendido','Dos ángulos y un lado'], ok:0,
   exp:R`Con lado, lado y un ángulo opuesto a uno de ellos, el teorema del seno da un $\sen$ y hay dos ángulos entre $0^\circ$ y $180^\circ$ con ese seno. A veces los dos forman triángulo, a veces uno solo y a veces ninguno.`,
   ver:'El caso ambiguo'},
  {tipo:'alt', q:R`¿Qué dice el teorema del seno, siendo $R$ el radio de la circunferencia circunscrita?`,
   op:[R`$\dfrac{a}{\sen A}=\dfrac{b}{\sen B}=\dfrac{c}{\sen C}=2R$`,R`$a\sen A=b\sen B=c\sen C$`,R`$\dfrac{a}{\sen A}=\dfrac{b}{\sen B}=\dfrac{c}{\sen C}=R$`,R`$\dfrac{\sen A}{a}=\dfrac{\sen B}{b}=2R$`], ok:0,
   exp:R`Cada lado dividido por el seno de su ángulo opuesto da lo mismo, y ese valor común es el diámetro $2R$ de la circunferencia circunscrita.`,
   ver:'Reconstruir el triángulo'},
  {tipo:'des', q:R`En un triángulo, $A=30^\circ$, $B=45^\circ$ y $a=10$. Calcula $b$ y $c$.`,
   pasos:[
     {tex:R`C=180^\circ-30^\circ-45^\circ=105^\circ`, nota:'Los ángulos interiores suman 180°.'},
     {tex:R`\frac{b}{\sen45^\circ}=\frac{10}{\sen30^\circ}\ \Rightarrow\ b=\frac{10\cdot\frac{\sqrt2}{2}}{\frac12}=10\sqrt2`, nota:R`Teorema del seno con el par $(a,A)$ conocido. Da $b\approx14{,}14$.`},
     {tex:R`c=\frac{10\sen105^\circ}{\sen30^\circ}=20\sen105^\circ`, nota:'Lo mismo para c.'},
     {tex:R`\sen105^\circ=\sen(60^\circ+45^\circ)=\tfrac{\sqrt6+\sqrt2}{4}\ \Rightarrow\ c=5(\sqrt6+\sqrt2)`, nota:R`Fórmula del seno de una suma. Da $c\approx19{,}32$.`}
   ], res:R`$b=10\sqrt2\approx14{,}14$ y $c=5(\sqrt6+\sqrt2)\approx19{,}32$`}
]);

registrarPractica('aplicaciones',[
  {tipo:'alt', q:'¿Desde dónde se mide un ángulo de elevación?',
   op:['Desde la horizontal del observador, hacia arriba','Desde la vertical del observador, hacia arriba','Desde el suelo del objeto observado','Desde la línea de visión, hacia abajo'], ok:0,
   exp:'Siempre se parte de la horizontal que pasa por el ojo del observador. Si se mira hacia arriba es de elevación y si se mira hacia abajo es de depresión.',
   ver:'Ángulo de elevación y ángulo de depresión'},
  {tipo:'alt', q:'Desde lo alto de un faro se ve un bote con un ángulo de depresión de 25°. ¿Con qué ángulo de elevación se ve la cima del faro desde el bote?',
   op:['25°','65°','155°','No se puede saber sin la altura'], ok:0,
   exp:'Las dos horizontales (la del faro y la del bote) son paralelas, y la línea de visión las corta. El ángulo de depresión y el de elevación son alternos internos, así que son iguales.',
   ver:'Ángulo de elevación y ángulo de depresión'},
  {tipo:'num', q:'Estás a 20 m de la base de un edificio y ves su parte más alta con un ángulo de elevación de 60°. ¿Cuál es la altura del edificio, en metros? (Desprecia la altura de tus ojos.)', ok:20*Math.sqrt(3), tol:0.05, unidad:'m',
   exp:R`$\tan60^\circ=\tfrac{h}{20}$, así que $h=20\sqrt3\approx34{,}64$ m.`,
   ver:'qué dato fija qué'},
  {tipo:'num', q:'Desde lo alto de un faro de 30 m se ve un bote con un ángulo de depresión de 30°. ¿A qué distancia horizontal está el bote, en metros?', ok:30*Math.sqrt(3), tol:0.05, unidad:'m',
   exp:R`El ángulo en el bote también es $30^\circ$, así que $\tan30^\circ=\tfrac{30}{d}$ y $d=\tfrac{30}{\tan30^\circ}=30\sqrt3\approx51{,}96$ m.`},
  {tipo:'des', q:'Desde un punto A, la cima de un cerro se ve con un ángulo de elevación de 30°. Caminando 20 m hacia el cerro hasta B, el ángulo pasa a ser 45°. ¿Cuál es la altura del cerro?',
   pasos:[
     {tex:R`\text{desde B: }\tan45^\circ=\frac hx\ \Rightarrow\ h=x`, nota:R`$x$ es la distancia horizontal de B a la base del cerro.`},
     {tex:R`\text{desde A: }\tan30^\circ=\frac{h}{x+20}\ \Rightarrow\ h=\frac{x+20}{\sqrt3}`, nota:'A está 20 m más lejos que B.'},
     {tex:R`x=\frac{x+20}{\sqrt3}\ \Rightarrow\ x\sqrt3-x=20\ \Rightarrow\ x=\frac{20}{\sqrt3-1}`, nota:'Se igualan las dos expresiones de h.'},
     {tex:R`x=\frac{20(\sqrt3+1)}{2}=10(\sqrt3+1)\approx27{,}32`, nota:'Se racionaliza el denominador.'}
   ], res:R`$h=10(\sqrt3+1)\approx27{,}3$ m`}
]);
})();

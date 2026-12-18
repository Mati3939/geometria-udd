/* Ejercicios de la Unidad I · Álgebra. Formato en assets/app/practicar.js.
   R`…` es String.raw: el LaTeX se escribe tal cual. \sen y \arcsen se expanden solos. */
(()=>{
const R=String.raw;

registrarPractica('numeros-reales',[
  {tipo:'des', q:R`Reduce a una sola potencia: $\left[\dfrac{\left(\frac15\right)^{8}\cdot\dfrac{1}{5^{-6}}}{\left(0{,}6-\frac25\right)^{-9}}\right]^{-2}$.`,
   pistas:[R`Escribe todas las bases como potencias de 5. Por ejemplo $\tfrac15=5^{-1}$.`,R`$0{,}6-\tfrac25=\tfrac35-\tfrac25=\tfrac15$.`],
   pasos:[
     {tex:R`\begin{gathered}\left(\tfrac15\right)^8=5^{-8}\\ \frac1{5^{-6}}=5^{6}\\ \left(\tfrac15\right)^{-9}=5^{9}\end{gathered}`, nota:'Todo en base 5.'},
     {tex:R`\frac{5^{-8}\cdot5^{6}}{5^{9}}=5^{-8+6-9}=5^{-11}`, nota:'Producto y cociente de potencias de igual base.'},
     {tex:R`\left(5^{-11}\right)^{-2}=5^{22}`, nota:'Potencia de una potencia.'}
   ], res:R`$5^{22}$`, ver:'Propiedades de las potencias'},
  {tipo:'des', q:R`Racionaliza $\dfrac{6}{\sqrt5-\sqrt2}$.`,
   pistas:[R`El denominador es un binomio con raíces: amplifica por su conjugado.`,R`El conjugado de $\sqrt5-\sqrt2$ es $\sqrt5+\sqrt2$, y su producto da $5-2$.`],
   pasos:[
     {tex:R`\frac{6}{\sqrt5-\sqrt2}\cdot\frac{\sqrt5+\sqrt2}{\sqrt5+\sqrt2}=\frac{6(\sqrt5+\sqrt2)}{5-2}`, nota:'Suma por diferencia en el denominador.'},
     {tex:R`=2(\sqrt5+\sqrt2)=2\sqrt5+2\sqrt2`, nota:'Se simplifica 6 con 3.'}
   ], res:R`$2\sqrt5+2\sqrt2$`, ver:'Racionalizar'},
  {tipo:'des', q:R`Racionaliza $\dfrac{1}{\sqrt[3]{2}}$.`,
   pistas:[R`Para que la raíz cúbica desaparezca, el radicando del denominador tiene que quedar con exponente 3.`,R`Amplifica por $\sqrt[3]{2^2}=\sqrt[3]4$.`],
   pasos:[
     {tex:R`\frac{1}{\sqrt[3]2}\cdot\frac{\sqrt[3]4}{\sqrt[3]4}=\frac{\sqrt[3]4}{\sqrt[3]8}`, nota:''},
     {tex:R`=\frac{\sqrt[3]4}{2}`, nota:R`Porque $\sqrt[3]8=2$.`}
   ], res:R`$\tfrac{\sqrt[3]4}{2}$`, ver:'Racionalizar'},
  {tipo:'num', q:R`Calcula $\dfrac{2^{-3}\cdot2^{5}}{2^{-1}}$.`, ok:8, tol:1e-9,
   pistas:[R`Con la misma base se suman los exponentes del producto y se resta el del denominador.`],
   pasos:[{tex:R`2^{-3+5-(-1)}=2^{3}=8`, nota:''}], ver:'Propiedades de las potencias'},
  {tipo:'num', q:R`Escribe $\sqrt{50}-\sqrt{18}+\sqrt8$ como $k\sqrt2$. ¿Cuánto vale $k$?`, ok:4, tol:1e-9,
   pistas:[R`Saca de cada raíz el cuadrado perfecto más grande: $50=25\cdot2$.`],
   pasos:[
     {tex:R`\sqrt{50}=5\sqrt2,\quad \sqrt{18}=3\sqrt2,\quad \sqrt8=2\sqrt2`, nota:''},
     {tex:R`5\sqrt2-3\sqrt2+2\sqrt2=4\sqrt2`, nota:'Se suman como términos semejantes.'}
   ], ver:'Radicales'},
  {tipo:'alt', q:R`¿Cuánto vale $8^{2/3}$?`, op:[R`$4$`,R`$\tfrac{16}{3}$`,R`$2$`,R`$\tfrac{64}{3}$`], ok:0,
   exp:R`$8^{2/3}=\left(\sqrt[3]8\right)^2=2^2=4$. El denominador del exponente es el índice de la raíz.`, ver:'Radicales'},
  {tipo:'alt', q:R`¿A qué es igual $\sqrt{x^2}$ para cualquier real $x$?`, op:[R`$|x|$`,R`$x$`,R`$-x$`,R`$\pm x$`], ok:0,
   exp:R`La raíz cuadrada nunca es negativa. Si $x=-3$, $\sqrt{9}=3=|-3|$, no $-3$.`, ver:'Radicales'}
]);

registrarPractica('expresiones',[
  {tipo:'des', q:R`Reduce $3(x+4)(x-4)-2(x-5)^{2}-(x+2)(x-1)$.`,
   pistas:[R`Expande cada producto por separado antes de juntar términos.`,R`El $-2$ y el $-1$ multiplican a todo lo que está dentro de su paréntesis.`],
   pasos:[
     {tex:R`=3(x^2-16)-2(x^2-10x+25)-(x^2+x-2)`, nota:'Suma por diferencia, cuadrado de binomio y producto.'},
     {tex:R`=3x^2-48-2x^2+20x-50-x^2-x+2`, nota:'Se reparten los signos.'},
     {tex:R`=19x-96`, nota:'Los términos en x² se cancelan.'}
   ], res:R`$19x-96$`, ver:'Productos notables'},
  {tipo:'des', q:R`Factoriza $x^3-8$.`,
   pistas:[R`$8=2^3$: es una diferencia de cubos.`,R`$a^3-b^3=(a-b)(a^2+ab+b^2)$.`],
   pasos:[{tex:R`x^3-2^3=(x-2)(x^2+2x+4)`, nota:'Diferencia de cubos con a = x y b = 2.'}],
   res:R`$(x-2)(x^2+2x+4)$`, ver:'Productos notables'},
  {tipo:'des', q:R`Simplifica $\dfrac{x^2-4}{x^2-5x+6}$ y di para qué valores vale.`,
   pistas:[R`Factoriza arriba (suma por diferencia) y abajo (dos números que sumen $-5$ y multipliquen $6$).`],
   pasos:[
     {tex:R`\frac{(x-2)(x+2)}{(x-2)(x-3)}`, nota:'Factorización.'},
     {tex:R`=\frac{x+2}{x-3},\qquad x\neq2,\ x\neq3`, nota:'Se cancela x − 2; las restricciones vienen del denominador original.'}
   ], res:R`$\tfrac{x+2}{x-3}$, con $x\neq2$ y $x\neq3$.`, ver:'Fracciones algebraicas'},
  {tipo:'des', q:R`Calcula y simplifica $\dfrac{1}{x-1}-\dfrac{2}{x^2-1}$.`,
   pistas:[R`$x^2-1=(x-1)(x+1)$ es el mínimo común denominador.`],
   pasos:[
     {tex:R`\frac{x+1}{(x-1)(x+1)}-\frac{2}{(x-1)(x+1)}=\frac{x-1}{(x-1)(x+1)}`, nota:'Mismo denominador.'},
     {tex:R`=\frac{1}{x+1},\qquad x\neq\pm1`, nota:'Se cancela x − 1.'}
   ], res:R`$\tfrac{1}{x+1}$, con $x\neq\pm1$.`, ver:'Fracciones algebraicas'},
  {tipo:'num', q:R`Si $x+\dfrac1x=3$, ¿cuánto vale $x^2+\dfrac1{x^2}$?`, ok:7, tol:1e-9,
   pistas:[R`Eleva al cuadrado los dos lados de $x+\tfrac1x=3$.`],
   pasos:[
     {tex:R`\left(x+\tfrac1x\right)^2=x^2+2+\tfrac1{x^2}=9`, nota:'Cuadrado de binomio: el término del medio es 2.'},
     {tex:R`x^2+\tfrac1{x^2}=7`, nota:''}
   ], ver:'Productos notables'},
  {tipo:'alt', q:R`¿Cuál es el desarrollo de $(a-b)^2$?`, op:[R`$a^2-2ab+b^2$`,R`$a^2-b^2$`,R`$a^2+b^2$`,R`$a^2-2ab-b^2$`], ok:0,
   exp:R`$(a-b)^2=(a-b)(a-b)=a^2-ab-ab+b^2$. El último término es positivo porque $(-b)^2=b^2$.`, ver:'Productos notables'},
  {tipo:'alt', q:R`¿Cuál es la factorización de $x^2-x-12$?`, op:[R`$(x-4)(x+3)$`,R`$(x+4)(x-3)$`,R`$(x-6)(x+2)$`,R`$(x-12)(x+1)$`], ok:0,
   exp:R`Se buscan dos números que multiplicados den $-12$ y sumados den $-1$: son $-4$ y $3$.`, ver:'Cómo factorizar'}
]);

registrarPractica('ecuaciones',[
  {tipo:'des', q:R`Resuelve $\sqrt{x}+\sqrt{2x+4}=\sqrt{7x-12}$.`,
   pistas:[R`Eleva al cuadrado los dos lados y aísla la raíz que queda.`,R`Vuelve a elevar al cuadrado y comprueba cada candidato en la ecuación original.`],
   pasos:[
     {tex:R`x+(2x+4)+2\sqrt{x(2x+4)}=7x-12`, nota:'Primer cuadrado.'},
     {tex:R`\sqrt{2x^2+4x}=2x-8`, nota:'Se aísla la raíz y se divide por 2.'},
     {tex:R`2x^2+4x=4x^2-32x+64\ \Rightarrow\ x^2-18x+32=0`, nota:'Segundo cuadrado.'},
     {tex:R`(x-16)(x-2)=0\ \Rightarrow\ x=16\ \text{ o }\ x=2`, nota:'Candidatos.'},
     {tex:R`\begin{gathered}x=16:\ 4+6=10=\sqrt{100}\ \checkmark\\ x=2:\ \sqrt2+\sqrt8=3\sqrt2\neq\sqrt2\end{gathered}`, nota:'Solo uno cumple la ecuación original.'}
   ], res:R`$x=16$`, ver:'Ecuaciones con raíces'},
  {tipo:'des', q:R`Resuelve $\dfrac{x}{x-2}-1=\dfrac{4}{x^2-4}$.`,
   pistas:[R`Anota primero qué valores no puede tomar $x$.`,R`Multiplica todo por $(x-2)(x+2)$.`],
   pasos:[
     {tex:R`x\neq2,\ x\neq-2`, nota:'Ceros de los denominadores.'},
     {tex:R`x(x+2)-(x^2-4)=4`, nota:'Se multiplica por (x − 2)(x + 2).'},
     {tex:R`x^2+2x-x^2+4=4\ \Rightarrow\ 2x=0\ \Rightarrow\ x=0`, nota:'No es un valor prohibido.'}
   ], res:R`$x=0$`, ver:'Ecuaciones con fracciones'},
  {tipo:'des', q:R`Resuelve $x^4-5x^2+4=0$.`,
   pistas:[R`Cambia de variable: $u=x^2$.`,R`Resuelve la cuadrática en $u$ y vuelve a $x$ sacando raíz con los dos signos.`],
   pasos:[
     {tex:R`u^2-5u+4=0\ \Rightarrow\ (u-1)(u-4)=0`, nota:'Con u = x².'},
     {tex:R`\begin{gathered}x^2=1\ \Rightarrow\ x=\pm1\\ x^2=4\ \Rightarrow\ x=\pm2\end{gathered}`, nota:''}
   ], res:R`$x\in\{-2,-1,1,2\}$`, ver:'Ecuación cuadrática'},
  {tipo:'num', q:R`¿Para qué valor de $k$ la ecuación $2x^2-5x+k=0$ tiene una raíz doble?`, ok:25/8, tol:0.002,
   pistas:[R`Hay raíz doble cuando el discriminante vale cero.`],
   pasos:[
     {tex:R`\Delta=(-5)^2-4\cdot2\cdot k=25-8k`, nota:''},
     {tex:R`25-8k=0\ \Rightarrow\ k=\tfrac{25}{8}=3{,}125`, nota:''}
   ], lab:{objetos:[{tipo:'cuadratica',a:2,h:1.25,k:0}]}, ver:'discriminante'},
  {tipo:'num', q:R`Si $x_1$ y $x_2$ son las raíces de $3x^2-6x-2=0$, calcula $x_1^2+x_2^2$ con tres decimales.`, ok:16/3, tol:0.002,
   pistas:[R`No hace falta calcular las raíces: usa $x_1+x_2$ y $x_1x_2$.`,R`$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$.`],
   pasos:[
     {tex:R`\begin{gathered}x_1+x_2=-\tfrac{-6}{3}=2\\ x_1x_2=\tfrac{-2}{3}\end{gathered}`, nota:'Relaciones entre raíces y coeficientes.'},
     {tex:R`x_1^2+x_2^2=2^2-2\cdot\left(-\tfrac23\right)=4+\tfrac43=\tfrac{16}{3}\approx5{,}333`, nota:''}
   ], ver:'discriminante'},
  {tipo:'num', q:R`Resuelve $5x-3(x-2)=4x+2$.`, ok:2, tol:1e-9,
   pistas:[R`Reparte el $-3$ y junta las $x$ a un lado.`],
   pasos:[{tex:R`5x-3x+6=4x+2\ \Rightarrow\ 2x+6=4x+2\ \Rightarrow\ x=2`, nota:''}], ver:'Ecuación lineal'},
  {tipo:'alt', q:R`¿Cuántas soluciones reales tiene $x^2+2x+5=0$?`, op:['Ninguna','Una','Dos','Infinitas'], ok:0,
   exp:R`$\Delta=2^2-4\cdot5=-16<0$: la parábola no toca el eje $x$.`, lab:{objetos:[{tipo:'cuadratica',a:1,h:-1,k:4}]}, ver:'discriminante'}
]);

registrarPractica('valor-absoluto',[
  {tipo:'des', q:R`Resuelve $\left|\dfrac{2x-1}{x+3}\right|\le1$.`,
   pistas:[R`Equivale a $-1\le\dfrac{2x-1}{x+3}\le1$, con $x\neq-3$.`,R`El signo de $x+3$ no es fijo: separa en dos casos, $x>-3$ y $x<-3$.`],
   pasos:[
     {tex:R`x>-3:\quad -(x+3)\le2x-1\le x+3`, nota:'Multiplicar por x + 3 > 0 no da vuelta las desigualdades.'},
     {tex:R`\begin{gathered}-x-3\le2x-1\Rightarrow x\ge-\tfrac23\\ 2x-1\le x+3\Rightarrow x\le4\end{gathered}`, nota:'Solución parcial [−2/3, 4].'},
     {tex:R`x<-3:\quad x+3\le2x-1\le-(x+3)\ \Rightarrow\ x\ge4`, nota:'Incompatible con x < −3: no aporta soluciones.'}
   ], res:R`$x\in\left[-\tfrac23,\,4\right]$`, ver:'Ecuaciones e inecuaciones'},
  {tipo:'des', q:R`Resuelve $|3x-2|=7$.`,
   pistas:[R`Lo de adentro vale $7$ o vale $-7$.`],
   pasos:[
     {tex:R`3x-2=7\ \Rightarrow\ x=3`, nota:''},
     {tex:R`3x-2=-7\ \Rightarrow\ x=-\tfrac53`, nota:''}
   ], res:R`$x=3$ o $x=-\tfrac53$.`, lab:{objetos:[{tipo:'abs',a:3,h:2/3,k:0},{tipo:'lineal',m:0,n:7}]}, ver:'Ecuaciones e inecuaciones'},
  {tipo:'des', q:R`Resuelve $|x-4|<3$.`,
   pistas:[R`Léelo como distancia: los $x$ que están a menos de 3 del 4.`],
   pasos:[{tex:R`-3<x-4<3\ \Rightarrow\ 1<x<7`, nota:'Se suma 4 a las tres partes.'}],
   res:R`$x\in(1,7)$`, lab:{objetos:[{tipo:'abs',a:1,h:4,k:0},{tipo:'lineal',m:0,n:3}]}, ver:'Ecuaciones e inecuaciones'},
  {tipo:'des', q:R`Resuelve $|2x+1|\ge5$.`,
   pistas:[R`Con $\ge$ la solución son dos tramos: lo de adentro es mayor o igual que 5, o menor o igual que $-5$.`],
   pasos:[
     {tex:R`2x+1\ge5\ \Rightarrow\ x\ge2`, nota:''},
     {tex:R`2x+1\le-5\ \Rightarrow\ x\le-3`, nota:''}
   ], res:R`$x\in(-\infty,-3]\cup[2,\infty)$`, lab:{objetos:[{tipo:'abs',a:2,h:-0.5,k:0},{tipo:'lineal',m:0,n:5}]}, ver:'Ecuaciones e inecuaciones'},
  {tipo:'num', q:R`¿Cuántas soluciones tiene $|x-1|=|2x+3|$?`, ok:2, tol:0,
   pistas:[R`Dos valores absolutos iguales: lo de adentro es igual, o uno es el opuesto del otro.`],
   pasos:[
     {tex:R`x-1=2x+3\ \Rightarrow\ x=-4`, nota:''},
     {tex:R`x-1=-(2x+3)\ \Rightarrow\ 3x=-2\ \Rightarrow\ x=-\tfrac23`, nota:''}
   ], lab:{objetos:[{tipo:'abs',a:1,h:1,k:0},{tipo:'abs',a:2,h:-1.5,k:0}]}, ver:'Ecuaciones e inecuaciones'},
  {tipo:'num', q:R`Si $|x-5|=2$, ¿cuánto suman sus soluciones?`, ok:10, tol:1e-9,
   pistas:[R`Son los dos números a distancia 2 del 5.`],
   pasos:[{tex:R`x=3\ \text{ o }\ x=7,\qquad 3+7=10`, nota:''}], ver:'Ecuaciones e inecuaciones'},
  {tipo:'alt', q:R`¿Cuál es la solución de $|x|<-2$?`, op:['No tiene solución','Todos los reales',R`$(-2,2)$`,R`$x<-2$`], ok:0,
   exp:R`Un valor absoluto nunca es negativo, así que nunca es menor que $-2$.`, ver:'Definición y propiedades'}
]);

registrarPractica('inecuaciones',[
  {tipo:'des', q:R`Resuelve $\dfrac{x+1}{x-2}\ge2$.`,
   pistas:[R`No multipliques cruzado: pasa el 2 al lado izquierdo y junta en una fracción.`,R`Queda $\dfrac{5-x}{x-2}\ge0$. Haz la tabla de signos con los ceros 2 y 5.`],
   pasos:[
     {tex:R`\frac{x+1}{x-2}-2=\frac{x+1-2x+4}{x-2}=\frac{5-x}{x-2}\ge0`, nota:'Todo a un lado.'},
     {tex:R`\begin{gathered}x<2:\ \frac{+}{-}<0\\ 2<x<5:\ \frac{+}{+}>0\\ x>5:\ \frac{-}{+}<0\end{gathered}`, nota:'Signo en cada tramo.'},
     {tex:R`x\in(2,5]`, nota:'El 5 se incluye (numerador cero); el 2 no (denominador cero).'}
   ], res:R`$x\in(2,5]$`, lab:{objetos:[{tipo:'reciproca',a:3,h:2,k:1},{tipo:'lineal',m:0,n:2}]}, ver:'tabla de signos'},
  {tipo:'des', q:R`Resuelve $x^2-x-6>0$.`,
   pistas:[R`Factoriza: dos números que multipliquen $-6$ y sumen $-1$.`,R`Una parábola que abre hacia arriba es positiva fuera de sus raíces.`],
   pasos:[
     {tex:R`(x-3)(x+2)>0`, nota:''},
     {tex:R`x<-2\ \text{ o }\ x>3`, nota:'Fuera de las raíces.'}
   ], res:R`$x\in(-\infty,-2)\cup(3,\infty)$`, lab:{objetos:[{tipo:'cuadratica',a:1,h:0.5,k:-6.25},{tipo:'lineal',m:0,n:0}]}, ver:'tabla de signos'},
  {tipo:'des', q:R`Resuelve $x^3-4x\ge0$.`,
   pistas:[R`Saca factor común $x$ y factoriza lo que queda.`,R`Con tres factores hay cuatro tramos en la tabla de signos.`],
   pasos:[
     {tex:R`x(x-2)(x+2)\ge0`, nota:''},
     {tex:R`(-\infty,-2):-\quad(-2,0):+\quad(0,2):-\quad(2,\infty):+`, nota:'Signos por tramo.'}
   ], res:R`$x\in[-2,0]\cup[2,\infty)$`, ver:'tabla de signos'},
  {tipo:'des', q:R`Resuelve $-2x+5\le3x-10$.`,
   pistas:[R`Junta las $x$ a un lado. Si divides por un negativo, da vuelta la desigualdad.`],
   pasos:[{tex:R`-5x\le-15\ \Rightarrow\ x\ge3`, nota:'Al dividir por −5 cambia el sentido.'}],
   res:R`$x\in[3,\infty)$`, ver:'Inecuación lineal'},
  {tipo:'des', q:R`Resuelve $\dfrac{x}{x+1}<1$.`,
   pistas:[R`Resta 1 y junta en una fracción.`],
   pasos:[
     {tex:R`\frac{x}{x+1}-1=\frac{-1}{x+1}<0`, nota:''},
     {tex:R`x+1>0\ \Rightarrow\ x>-1`, nota:'−1 dividido por algo es negativo solo si ese algo es positivo.'}
   ], res:R`$x\in(-1,\infty)$`, lab:{objetos:[{tipo:'reciproca',a:-1,h:-1,k:1},{tipo:'lineal',m:0,n:1}]}, ver:'tabla de signos'},
  {tipo:'num', q:R`¿Cuántos números enteros cumplen $x^2-4x-5<0$?`, ok:5, tol:0,
   pistas:[R`Factoriza y mira entre qué raíces la parábola queda bajo el eje.`],
   pasos:[
     {tex:R`(x-5)(x+1)<0\ \Rightarrow\ -1<x<5`, nota:''},
     {tex:R`\{0,1,2,3,4\}`, nota:'Cinco enteros; los extremos no entran.'}
   ], lab:{objetos:[{tipo:'cuadratica',a:1,h:2,k:-9},{tipo:'lineal',m:0,n:0}]}, ver:'tabla de signos'},
  {tipo:'alt', q:R`¿Cuál es la solución de $x^2\le9$?`, op:[R`$[-3,3]$`,R`$x\le3$`,R`$(-\infty,-3]\cup[3,\infty)$`,R`$(-3,3)$`], ok:0,
   exp:R`$x^2\le9\iff|x|\le3\iff-3\le x\le3$. Sacar raíz solo a la derecha ($x\le3$) pierde la mitad: $x=-5$ cumple $x\le3$ pero $25>9$.`, ver:'Intervalos'}
]);
})();

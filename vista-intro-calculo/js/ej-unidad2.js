/* Ejercicios de la Unidad II · Funciones. Formato en assets/app/practicar.js. */
(()=>{
const R=String.raw;

registrarPractica('funciones',[
  {tipo:'des', q:R`Encuentra el dominio de $f(x)=\dfrac{\sqrt{x+2}}{x^2-9}$.`,
   pistas:[R`Dos condiciones: lo de adentro de la raíz no puede ser negativo y el denominador no puede ser cero.`,R`$x^2-9=0$ en $x=3$ y $x=-3$. ¿Cuál de los dos ya quedaba fuera por la raíz?`],
   pasos:[
     {tex:R`x+2\ge0\ \Rightarrow\ x\ge-2`, nota:'Por la raíz.'},
     {tex:R`x^2-9\neq0\ \Rightarrow\ x\neq\pm3`, nota:'Por el denominador; −3 ya estaba fuera.'}
   ], res:R`$\operatorname{Dom}f=[-2,3)\cup(3,\infty)$`, ver:'Dominio y recorrido'},
  {tipo:'des', q:R`Encuentra la inversa de $f(x)=\dfrac{2x+1}{x-3}$ e indica el dominio de $f$ y de $f^{-1}$.`,
   pistas:[R`Escribe $y=\dfrac{2x+1}{x-3}$ y despeja $x$.`,R`Junta los términos con $x$ a un lado y saca $x$ como factor común.`],
   pasos:[
     {tex:R`y(x-3)=2x+1\ \Rightarrow\ yx-2x=3y+1`, nota:''},
     {tex:R`x(y-2)=3y+1\ \Rightarrow\ x=\frac{3y+1}{y-2}`, nota:''},
     {tex:R`f^{-1}(x)=\frac{3x+1}{x-2}`, nota:'Se intercambian las letras.'}
   ], res:R`$f^{-1}(x)=\tfrac{3x+1}{x-2}$. $\operatorname{Dom}f=\mathbb R-\{3\}$ y $\operatorname{Dom}f^{-1}=\mathbb R-\{2\}$, que es el recorrido de $f$.`,
   lab:{objetos:[{tipo:'reciproca',a:7,h:3,k:2},{tipo:'reciproca',a:7,h:2,k:3}]}, ver:'Composición e inversa'},
  {tipo:'des', q:R`Si $f(x)=\sqrt x$ y $g(x)=x-4$, encuentra $f\circ g$ y su dominio.`,
   pistas:[R`$(f\circ g)(x)=f\big(g(x)\big)$: pon $g(x)$ donde $f$ tiene la $x$.`],
   pasos:[
     {tex:R`(f\circ g)(x)=\sqrt{x-4}`, nota:''},
     {tex:R`x-4\ge0\ \Rightarrow\ x\ge4`, nota:''}
   ], res:R`$(f\circ g)(x)=\sqrt{x-4}$ con dominio $[4,\infty)$.`, lab:{objetos:[{tipo:'raiz',a:1,h:4,k:0}]}, ver:'Composición e inversa'},
  {tipo:'num', q:R`Con $f(x)=x^2+1$ y $g(x)=2x-3$, calcula $(f\circ g)(2)$.`, ok:2, tol:1e-9,
   pistas:[R`Primero $g(2)$, después $f$ de ese resultado.`],
   pasos:[{tex:R`g(2)=1,\qquad f(1)=1+1=2`, nota:''}], ver:'Composición e inversa'},
  {tipo:'num', q:R`¿Cuál es el mayor valor que toma $f(x)=3-\sqrt{x-1}$?`, ok:3, tol:1e-9,
   pistas:[R`La raíz vale como mínimo 0, y se está restando.`],
   pasos:[{tex:R`\sqrt{x-1}\ge0\ \Rightarrow\ f(x)\le3,\ \text{y } f(1)=3`, nota:'El recorrido es (−∞, 3].'}],
   lab:{objetos:[{tipo:'raiz',a:-1,h:1,k:3}]}, ver:'Dominio y recorrido'},
  {tipo:'alt', q:R`¿Cuál de estas funciones es par?`, op:[R`$f(x)=x^4-3x^2$`,R`$f(x)=x^3+x$`,R`$f(x)=x^2+x$`,R`$f(x)=2^x$`], ok:0,
   exp:R`$(-x)^4-3(-x)^2=x^4-3x^2$: no cambia. $x^3+x$ es impar y las otras dos no son ni par ni impar.`, ver:'Paridad'},
  {tipo:'alt', q:R`¿Cómo se obtiene el gráfico de $y=|x+2|-3$ a partir del de $y=|x|$?`,
   op:['Dos a la izquierda y tres abajo','Dos a la derecha y tres abajo','Dos a la izquierda y tres arriba','Tres a la izquierda y dos abajo'], ok:0,
   exp:R`$|x+2|=|x-(-2)|$, así que $h=-2$: se corre a la izquierda. El $-3$ de afuera lo baja.`, lab:{objetos:[{tipo:'abs',a:1,h:-2,k:-3}]}, ver:'Transformaciones'}
]);

registrarPractica('lineal-cuadratica',[
  {tipo:'des', q:R`Al producir $x$ unidades, una fábrica tiene un costo $C(x)=2x^2-40x+250$ (en miles de pesos). ¿Cuántas unidades minimizan el costo y cuál es ese costo mínimo?`,
   pistas:[R`El mínimo de una parábola que abre hacia arriba está en el vértice.`,R`$h=-\tfrac{b}{2a}$ y el costo mínimo es $C(h)$.`],
   pasos:[
     {tex:R`h=-\frac{-40}{2\cdot2}=10`, nota:'Abscisa del vértice.'},
     {tex:R`C(10)=200-400+250=50`, nota:''}
   ], res:R`10 unidades, con un costo de 50 mil pesos.`, ver:'Problemas de máximo y mínimo'},
  {tipo:'des', q:R`Escribe $f(x)=x^2-6x+5$ en la forma $a(x-h)^2+k$, y da su vértice y sus ceros.`,
   pistas:[R`Completa el cuadrado: $x^2-6x=(x-3)^2-9$.`],
   pasos:[
     {tex:R`f(x)=(x-3)^2-9+5=(x-3)^2-4`, nota:'Completar el cuadrado.'},
     {tex:R`(x-3)^2=4\ \Rightarrow\ x=1\ \text{ o }\ x=5`, nota:'Ceros.'}
   ], res:R`$f(x)=(x-3)^2-4$, vértice $(3,-4)$, ceros $1$ y $5$.`, lab:{objetos:[{tipo:'cuadratica',a:1,h:3,k:-4}]}, ver:'dos formas'},
  {tipo:'des', q:R`Encuentra la recta que pasa por $(4,1)$ y es perpendicular a $y=2x-1$.`,
   pistas:[R`Perpendiculares: $m_1m_2=-1$.`,R`Usa $y-y_1=m(x-x_1)$ con $m=-\tfrac12$.`],
   pasos:[
     {tex:R`m=-\tfrac12`, nota:'Porque 2 · (−1/2) = −1.'},
     {tex:R`y-1=-\tfrac12(x-4)\ \Rightarrow\ y=-\tfrac12x+3`, nota:''}
   ], res:R`$y=-\tfrac12x+3$`, lab:{objetos:[{tipo:'lineal',m:2,n:-1},{tipo:'lineal',m:-0.5,n:3}]}, ver:'Función lineal'},
  {tipo:'num', q:R`Con 60 m de malla se cerca un terreno rectangular junto a un muro, así que solo se cercan tres lados. ¿Cuál es el área máxima, en m²?`, ok:450, tol:1e-6,
   pistas:[R`Si los dos lados perpendiculares al muro miden $x$, el lado paralelo mide $60-2x$.`,R`$A(x)=x(60-2x)$ es una parábola que abre hacia abajo.`],
   pasos:[
     {tex:R`A(x)=60x-2x^2`, nota:''},
     {tex:R`\begin{gathered}h=-\frac{60}{2\cdot(-2)}=15\\ A(15)=15\cdot30=450\end{gathered}`, nota:'Máximo en el vértice.'}
   ], ver:'Problemas de máximo y mínimo'},
  {tipo:'num', q:R`¿Cuál es el valor máximo de $f(x)=-x^2+4x+1$?`, ok:5, tol:1e-9,
   pistas:[R`El vértice está en $x=-\tfrac{b}{2a}$.`],
   pasos:[{tex:R`h=-\frac{4}{-2}=2,\qquad f(2)=-4+8+1=5`, nota:''}], lab:{objetos:[{tipo:'cuadratica',a:-1,h:2,k:5}]}, ver:'dos formas'},
  {tipo:'num', q:R`Calcula la pendiente de la recta que pasa por $(1,-2)$ y $(4,7)$.`, ok:3, tol:1e-9,
   pistas:[R`$m=\dfrac{y_2-y_1}{x_2-x_1}$.`],
   pasos:[{tex:R`m=\frac{7-(-2)}{4-1}=\frac93=3`, nota:''}], lab:{objetos:[{tipo:'lineal',m:3,n:-5}]}, ver:'Función lineal'},
  {tipo:'alt', q:R`¿Cuántos ceros reales tiene $f(x)=2x^2-3x+5$?`, op:['Ninguno','Uno','Dos','Depende de x'], ok:0,
   exp:R`$\Delta=9-40=-31<0$: la parábola abre hacia arriba y su vértice está sobre el eje $x$.`, lab:{objetos:[{tipo:'cuadratica',a:2,h:0.75,k:3.875}]}, ver:'dos formas'}
]);

registrarPractica('exp-log',[
  {tipo:'des', q:R`Resuelve $\log_3(x+1)+\log_3(x-1)=1$.`,
   pistas:[R`Junta los logaritmos en uno solo: $\log_3\big((x+1)(x-1)\big)$.`,R`Al final revisa que los dos argumentos queden positivos.`],
   pasos:[
     {tex:R`\log_3(x^2-1)=1\ \Rightarrow\ x^2-1=3`, nota:'Definición de logaritmo.'},
     {tex:R`x^2=4\ \Rightarrow\ x=\pm2`, nota:''},
     {tex:R`x=-2:\ \log_3(-1)\ \text{no existe}`, nota:'Se descarta.'}
   ], res:R`$x=2$`, lab:{objetos:[{tipo:'log',a:1,b:3,h:-1,k:0}]}, ver:'Ecuaciones exponenciales'},
  {tipo:'des', q:R`Escribe $\log_b\dfrac{x^2\sqrt y}{z}$ como suma y resta de logaritmos simples.`,
   pistas:[R`Primero el cociente, después el producto y al final los exponentes ($\sqrt y=y^{1/2}$).`],
   pasos:[
     {tex:R`=\log_b x^2+\log_b\sqrt y-\log_b z`, nota:''},
     {tex:R`=2\log_b x+\tfrac12\log_b y-\log_b z`, nota:''}
   ], res:R`$2\log_b x+\tfrac12\log_b y-\log_b z$`, ver:'Propiedades de los logaritmos'},
  {tipo:'num', q:R`Resuelve $3^{2x-1}=27$.`, ok:2, tol:1e-9,
   pistas:[R`$27=3^3$: iguala exponentes.`],
   pasos:[{tex:R`2x-1=3\ \Rightarrow\ x=2`, nota:''}], ver:'Ecuaciones exponenciales'},
  {tipo:'num', q:R`Resuelve $2^{x}=10$ con tres decimales.`, ok:Math.log(10)/Math.log(2), tol:0.002,
   pistas:[R`10 no es potencia de 2: aplica logaritmo a los dos lados.`],
   pasos:[{tex:R`x=\log_2 10=\frac{\ln10}{\ln2}\approx3{,}322`, nota:'Cambio de base.'}], ver:'Ecuaciones exponenciales'},
  {tipo:'num', q:R`Calcula $\log_2 8+\log_3\tfrac19$.`, ok:1, tol:1e-9,
   pistas:[R`¿A qué exponente hay que elevar 2 para obtener 8? ¿Y 3 para obtener $\tfrac19$?`],
   pasos:[{tex:R`\begin{gathered}\log_2 8=3\\ \log_3\tfrac19=-2\\ 3-2=1\end{gathered}`, nota:''}], ver:'Propiedades de los logaritmos'},
  {tipo:'num', q:R`Una población crece según $P(t)=500\cdot2^{t/3}$, con $t$ en horas. ¿En cuántas horas llega a 4000?`, ok:9, tol:1e-6,
   pistas:[R`Divide por 500 y escribe 8 como potencia de 2.`],
   pasos:[{tex:R`2^{t/3}=8=2^3\ \Rightarrow\ \tfrac t3=3\ \Rightarrow\ t=9`, nota:''}], ver:'Ecuaciones exponenciales'},
  {tipo:'alt', q:R`¿Cuál es el dominio de $f(x)=\log(x-3)$?`, op:[R`$(3,\infty)$`,R`$[3,\infty)$`,R`$\mathbb R$`,R`$(0,\infty)$`], ok:0,
   exp:R`El argumento del logaritmo tiene que ser positivo: $x-3>0$. En $x=3$ daría $\log0$, que no existe.`, lab:{objetos:[{tipo:'log',a:1,b:10,h:3,k:0}]}, ver:'son inversas'},
  {tipo:'alt', q:R`¿Cuál es la asíntota de $f(x)=2^x-3$?`, op:[R`$y=-3$`,R`$x=-3$`,R`$y=0$`,R`$x=0$`], ok:0,
   exp:R`$2^x$ se acerca a 0 sin tocarlo cuando $x\to-\infty$; al restar 3 la asíntota baja a $y=-3$.`, lab:{objetos:[{tipo:'exp',a:1,b:2,h:0,k:-3}]}, ver:'son inversas'}
]);
})();

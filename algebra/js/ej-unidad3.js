/* Ejercicios · Unidad III · Complejos y polinomios. */
(()=>{
const R=String.raw;
registrarPractica('complejos',[
  {tipo:'des', q:R`Encuentra las raíces cúbicas de $z=-125i$.`,
   pistas:[R`Escribe $z$ en forma polar: $|z|=125$ y el ángulo de $-i$ es $270^\circ$.`,R`Las raíces tienen módulo $\sqrt[3]{125}=5$ y ángulos $\tfrac{270^\circ+360^\circ k}{3}$.`],
   pasos:[
     {tex:R`z=125\,(\cos270^\circ+i\sen270^\circ)`, nota:''},
     {tex:R`\theta_k=90^\circ,\ 210^\circ,\ 330^\circ`, nota:'k = 0, 1, 2.'},
     {tex:R`w_0=5i,\quad w_1=-\tfrac{5\sqrt3}{2}-\tfrac52i,\quad w_2=\tfrac{5\sqrt3}{2}-\tfrac52i`, nota:''}
   ], res:R`$5i$, $-\tfrac{5\sqrt3}{2}-\tfrac52 i$ y $\tfrac{5\sqrt3}{2}-\tfrac52 i$.`, ver:'Raíces n-ésimas'},
  {tipo:'des', q:R`Calcula $\dfrac{2+3i}{1-i}$.`,
   pistas:[R`Amplifica por el conjugado del denominador, $1+i$.`],
   pasos:[
     {tex:R`\frac{(2+3i)(1+i)}{(1-i)(1+i)}=\frac{2+2i+3i+3i^2}{2}`, nota:''},
     {tex:R`=\frac{-1+5i}{2}=-\tfrac12+\tfrac52i`, nota:'Porque i² = −1.'}
   ], res:R`$-\tfrac12+\tfrac52i$`, lab:{modo:'complejo',z:[2,3],w:[1,-1],op:'cociente'}, ver:'Forma binomial'},
  {tipo:'des', q:R`Escribe $z=1+i\sqrt3$ en forma polar y calcula $z^6$.`,
   pistas:[R`$|z|=2$. ¿Qué ángulo tiene tangente $\sqrt3$ en el primer cuadrante?`,R`De Moivre: el módulo se eleva y el ángulo se multiplica.`],
   pasos:[
     {tex:R`z=2\,(\cos60^\circ+i\sen60^\circ)`, nota:''},
     {tex:R`z^6=2^6\,(\cos360^\circ+i\sen360^\circ)=64`, nota:'De Moivre.'}
   ], res:R`$z^6=64$`, ver:'De Moivre'},
  {tipo:'num', q:R`Calcula $|3-4i|$.`, ok:5, tol:1e-9,
   pistas:[R`$|a+bi|=\sqrt{a^2+b^2}$.`], pasos:[{tex:R`\sqrt{9+16}=5`, nota:''}], lab:{modo:'complejo',z:[3,-4],w:[1,1],op:'suma'}, ver:'Forma binomial'},
  {tipo:'num', q:R`¿Cuál es la parte real de $(1+2i)(3-i)$?`, ok:5, tol:1e-9,
   pistas:[R`Multiplica como binomios y usa $i^2=-1$.`], pasos:[{tex:R`3-i+6i-2i^2=5+5i`, nota:''}], lab:{modo:'complejo',z:[1,2],w:[3,-1],op:'producto'}, ver:'Forma binomial'},
  {tipo:'num', q:R`¿Cuál es el argumento de $-1+i$, en grados entre 0 y 360?`, ok:135, tol:0.1, unidad:'°',
   pistas:[R`Ubica el punto $(-1,1)$: está en el II cuadrante.`], pasos:[{tex:R`\theta=180^\circ-45^\circ=135^\circ`, nota:''}], lab:{modo:'complejo',z:[-1,1],w:[1,0],op:'producto'}, ver:'De Moivre'},
  {tipo:'alt', q:R`¿Cuánto vale $i^{2027}$?`, op:[R`$-i$`,R`$i$`,R`$1$`,R`$-1$`], ok:0,
   exp:R`$2027=4\cdot506+3$, así que $i^{2027}=i^3=-i$.`, ver:'Forma binomial'}
]);
registrarPractica('polinomios',[
  {tipo:'des', q:R`Encuentra $k$ para que $p(x)=x^3+kx^2-4x+4$ sea divisible por $x-2$.`,
   pistas:[R`Divisible por $x-2$ significa resto cero, o sea $p(2)=0$.`],
   pasos:[{tex:R`p(2)=8+4k-8+4=4k+4`, nota:'Teorema del resto.'},{tex:R`4k+4=0\ \Rightarrow\ k=-1`, nota:''}],
   res:R`$k=-1$`, ver:'teorema del resto'},
  {tipo:'des', q:R`Factoriza $x^3-6x^2+11x-6$.`,
   pistas:[R`Prueba los divisores de 6 como posibles raíces.`,R`$p(1)=0$: divide por $x-1$ con Ruffini.`],
   pasos:[
     {tex:R`p(1)=1-6+11-6=0`, nota:''},
     {tex:R`x^3-6x^2+11x-6=(x-1)(x^2-5x+6)`, nota:'Ruffini con 1.'},
     {tex:R`=(x-1)(x-2)(x-3)`, nota:''}
   ], res:R`$(x-1)(x-2)(x-3)$`, ver:'Buscar raíces'},
  {tipo:'des', q:R`Divide $x^3-2x^2+4$ por $x-2$ con Ruffini.`,
   pistas:[R`No olvides el 0 del término en $x$: los coeficientes son $1,-2,0,4$.`],
   pasos:[{tex:R`\begin{array}{c|cccc}&1&-2&0&4\\2&&2&0&0\\\hline&1&0&0&4\end{array}`, nota:'Se baja, se multiplica por 2 y se suma.'}],
   res:R`Cociente $x^2$ y resto $4$.`, ver:'División'},
  {tipo:'num', q:R`¿Cuál es el resto de dividir $2x^3-3x+5$ por $x+1$?`, ok:6, tol:0,
   pistas:[R`$x+1=x-(-1)$: el resto es $p(-1)$.`], pasos:[{tex:R`p(-1)=-2+3+5=6`, nota:''}], ver:'teorema del resto'},
  {tipo:'num', q:R`¿Cuánto suman las raíces de $2x^3-8x^2+x-3$?`, ok:4, tol:1e-9,
   pistas:[R`Suma de raíces $=-\tfrac{a_{n-1}}{a_n}$.`], pasos:[{tex:R`-\frac{-8}{2}=4`, nota:''}], ver:'Buscar raíces'},
  {tipo:'num', q:R`¿Cuánto vale el producto de las raíces de $x^3-6x^2+11x-6$?`, ok:6, tol:1e-9,
   pistas:[R`Producto $=(-1)^n\tfrac{a_0}{a_n}$ con $n=3$.`], pasos:[{tex:R`(-1)^3\cdot\frac{-6}{1}=6`, nota:'Coincide con 1 · 2 · 3.'}], ver:'Buscar raíces'},
  {tipo:'alt', q:R`Un polinomio con coeficientes reales tiene la raíz $2+3i$. ¿Cuál otra raíz tiene seguro?`, op:[R`$2-3i$`,R`$-2+3i$`,R`$-2-3i$`,R`$3+2i$`], ok:0,
   exp:R`Con coeficientes reales, las raíces complejas vienen en pares conjugados.`, ver:'Buscar raíces'}
]);
registrarPractica('fracciones',[
  {tipo:'des', q:R`Descompón $\dfrac{3x+1}{(x+1)(x-1)}$ en fracciones parciales.`,
   pistas:[R`Plantea $\dfrac A{x-1}+\dfrac B{x+1}$ y multiplica por el denominador.`,R`Evalúa en $x=1$ y en $x=-1$.`],
   pasos:[
     {tex:R`3x+1=A(x+1)+B(x-1)`, nota:''},
     {tex:R`x=1:\ 4=2A\Rightarrow A=2\qquad x=-1:\ -2=-2B\Rightarrow B=1`, nota:''}
   ], res:R`$\dfrac{2}{x-1}+\dfrac{1}{x+1}$`, ver:'Encontrar las constantes'},
  {tipo:'des', q:R`Descompón $\dfrac{1}{x(x+1)^2}$ en fracciones parciales.`,
   pistas:[R`El factor repetido lleva dos términos: $\dfrac B{x+1}+\dfrac C{(x+1)^2}$.`,R`Evalúa en $x=0$ y $x=-1$; la constante que falta sale del coeficiente de $x^2$.`],
   pasos:[
     {tex:R`1=A(x+1)^2+Bx(x+1)+Cx`, nota:''},
     {tex:R`x=0:\ A=1\qquad x=-1:\ C=-1`, nota:''},
     {tex:R`x^2:\ 0=A+B\ \Rightarrow\ B=-1`, nota:''}
   ], res:R`$\dfrac1x-\dfrac1{x+1}-\dfrac1{(x+1)^2}$`, ver:'Los cuatro casos'},
  {tipo:'des', q:R`Descompón $\dfrac{x^2+1}{x(x^2+4)}$ en fracciones parciales.`,
   pistas:[R`$x^2+4$ no tiene raíces reales: lleva numerador $Bx+C$.`],
   pasos:[
     {tex:R`x^2+1=A(x^2+4)+(Bx+C)\,x`, nota:''},
     {tex:R`x=0:\ 1=4A\Rightarrow A=\tfrac14`, nota:''},
     {tex:R`x^2:\ 1=A+B\Rightarrow B=\tfrac34\qquad x:\ 0=C`, nota:'Igualando coeficientes.'}
   ], res:R`$\dfrac{1}{4x}+\dfrac{3x}{4(x^2+4)}$`, ver:'Los cuatro casos'},
  {tipo:'des', q:R`Descompón $\dfrac{x+3}{x^2-x-2}$ en fracciones parciales.`,
   pistas:[R`Factoriza el denominador: $(x-2)(x+1)$.`],
   pasos:[
     {tex:R`x+3=A(x+1)+B(x-2)`, nota:''},
     {tex:R`x=2:\ 5=3A\Rightarrow A=\tfrac53\qquad x=-1:\ 2=-3B\Rightarrow B=-\tfrac23`, nota:''}
   ], res:R`$\dfrac{5}{3(x-2)}-\dfrac{2}{3(x+1)}$`, ver:'Encontrar las constantes'},
  {tipo:'num', q:R`En $\dfrac{4x+2}{(x-1)(x+3)}=\dfrac A{x-1}+\dfrac B{x+3}$, ¿cuánto vale $A$?`, ok:1.5, tol:1e-9,
   pistas:[R`Multiplica por el denominador y evalúa en $x=1$.`], pasos:[{tex:R`6=4A\ \Rightarrow\ A=\tfrac32`, nota:''}], ver:'Encontrar las constantes'},
  {tipo:'alt', q:R`¿Qué forma tiene la descomposición de $\dfrac{2x+1}{(x-1)(x^2+1)}$?`,
   op:[R`$\dfrac A{x-1}+\dfrac{Bx+C}{x^2+1}$`,R`$\dfrac A{x-1}+\dfrac B{x^2+1}$`,R`$\dfrac A{x-1}+\dfrac B{x+1}+\dfrac C{x-1}$`,R`$\dfrac{Ax+B}{x-1}+\dfrac C{x^2+1}$`], ok:0,
   exp:R`El factor cuadrático irreducible lleva numerador de grado 1.`, ver:'Los cuatro casos'},
  {tipo:'alt', q:R`¿Qué hay que hacer primero con $\dfrac{x^3}{x^2-1}$?`, op:['Dividir, porque es impropia','Factorizar el numerador','Evaluar en x = 1','Nada: se descompone directo'], ok:0,
   exp:R`El grado de arriba (3) no es menor que el de abajo (2): se divide y se descompone solo el resto.`, ver:'Antes de empezar'}
]);
})();

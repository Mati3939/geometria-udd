/* Ejercicios · Unidad II · Sumatorias e inducción. */
(()=>{
const R=String.raw;
registrarPractica('progresiones',[
  {tipo:'des', q:R`En una progresión geométrica, $a_3=12$ y $a_6=96$. Encuentra $a_1$, la razón y $S_6$.`,
   pistas:[R`Divide $a_6$ por $a_3$: se cancela $a_1$.`,R`$\dfrac{a_6}{a_3}=r^3$.`],
   pasos:[
     {tex:R`r^3=\frac{96}{12}=8\ \Rightarrow\ r=2`, nota:''},
     {tex:R`a_1=\frac{a_3}{r^2}=\frac{12}{4}=3`, nota:''},
     {tex:R`S_6=3\cdot\frac{1-2^6}{1-2}=3\cdot63=189`, nota:''}
   ], res:R`$a_1=3$, $r=2$ y $S_6=189$.`, ver:'Progresión geométrica'},
  {tipo:'num', q:R`En una progresión aritmética, $a_1=7$ y $d=4$. ¿Cuánto vale $a_{20}$?`, ok:83, tol:0,
   pistas:[R`$a_n=a_1+(n-1)d$.`], pasos:[{tex:R`a_{20}=7+19\cdot4=83`, nota:''}], ver:'Progresión aritmética'},
  {tipo:'num', q:R`En una progresión aritmética, $a_5=17$ y $a_{12}=38$. ¿Cuál es la diferencia $d$?`, ok:3, tol:1e-9,
   pistas:[R`Entre $a_5$ y $a_{12}$ hay 7 saltos de tamaño $d$.`], pasos:[{tex:R`7d=38-17=21\ \Rightarrow\ d=3`, nota:''}], ver:'Progresión aritmética'},
  {tipo:'num', q:R`¿Cuánto suman los primeros 50 números impares?`, ok:2500, tol:0,
   pistas:[R`Es una aritmética con $a_1=1$ y $d=2$.`],
   pasos:[{tex:R`a_{50}=99,\qquad S_{50}=\frac{50\,(1+99)}{2}=2500`, nota:'También sale de 50².'}], ver:'Progresión aritmética'},
  {tipo:'num', q:R`Se depositan 1.000.000 de pesos al 5% de interés compuesto anual. ¿Cuántos pesos hay después de 3 años? Escribe el número sin puntos.`, ok:1157625, tol:1,
   pistas:[R`Cada año el monto se multiplica por $1{,}05$.`], pasos:[{tex:R`1\,000\,000\cdot1{,}05^3=1\,157\,625`, nota:''}], ver:'Progresión geométrica'},
  {tipo:'num', q:R`Calcula la suma infinita $8+4+2+1+\dots$`, ok:16, tol:1e-9,
   pistas:[R`Es geométrica con $r=\tfrac12$ y $|r|<1$.`], pasos:[{tex:R`S_\infty=\frac{8}{1-\tfrac12}=16`, nota:''}], ver:'Progresión geométrica'},
  {tipo:'alt', q:R`¿Qué tipo de progresión es $3,\ 6,\ 12,\ 24,\dots$?`, op:['Geométrica de razón 2','Aritmética de diferencia 3','Ninguna de las dos','Las dos'], ok:0,
   exp:R`Las diferencias son 3, 6 y 12, que no son iguales. Los cocientes son todos 2.`, ver:'Progresión geométrica'}
]);
registrarPractica('sumatorias',[
  {tipo:'des', q:R`Calcula $\displaystyle\sum_{k=5}^{20}(2k+1)$.`,
   pistas:[R`Calcula la suma desde 1 hasta 20 y resta la de 1 a 4.`,R`$\sum(2k+1)=2\sum k+\sum1$.`],
   pasos:[
     {tex:R`\sum_{k=1}^{20}(2k+1)=2\cdot210+20=440`, nota:''},
     {tex:R`\sum_{k=1}^{4}(2k+1)=2\cdot10+4=24`, nota:''},
     {tex:R`440-24=416`, nota:''}
   ], res:R`$416$`, ver:'Cambiar los límites'},
  {tipo:'des', q:R`Expresa $\displaystyle\sum_{k=1}^{n}(k+1)^2$ en función de $n$.`,
   pistas:[R`Desarrolla el cuadrado y separa en tres sumas.`],
   pasos:[
     {tex:R`\sum k^2+2\sum k+\sum1`, nota:''},
     {tex:R`=\frac{n(n+1)(2n+1)}{6}+n(n+1)+n`, nota:'Sumas conocidas.'},
     {tex:R`=\frac{n\,(2n^2+9n+13)}{6}`, nota:'Común denominador. Con n = 1 da 4.'}
   ], res:R`$\tfrac{n(2n^2+9n+13)}{6}$`, ver:'Sumas conocidas'},
  {tipo:'num', q:R`Calcula $\displaystyle\sum_{k=1}^{10}k^2$.`, ok:385, tol:0,
   pistas:[R`$\sum k^2=\tfrac{n(n+1)(2n+1)}6$.`], pasos:[{tex:R`\frac{10\cdot11\cdot21}{6}=385`, nota:''}], ver:'Sumas conocidas'},
  {tipo:'num', q:R`Calcula $\displaystyle\sum_{k=1}^{10}(3k-2)$.`, ok:145, tol:0,
   pistas:[R`Separa: $3\sum k-\sum2$.`], pasos:[{tex:R`3\cdot55-20=145`, nota:''}], ver:'Propiedades'},
  {tipo:'num', q:R`Calcula $\displaystyle\sum_{k=1}^{99}\frac{1}{k(k+1)}$.`, ok:0.99, tol:1e-6,
   pistas:[R`$\dfrac1{k(k+1)}=\dfrac1k-\dfrac1{k+1}$: es telescópica.`], pasos:[{tex:R`1-\frac1{100}=0{,}99`, nota:'Solo quedan el primero y el último.'}], ver:'Propiedades'},
  {tipo:'num', q:R`Calcula $\displaystyle\sum_{k=1}^{10}2^k$.`, ok:2046, tol:0,
   pistas:[R`Es una geométrica con $a_1=2$ y $r=2$.`], pasos:[{tex:R`2\cdot\frac{2^{10}-1}{2-1}=2046`, nota:''}], ver:'Propiedades'},
  {tipo:'alt', q:R`¿Cuánto vale $\displaystyle\sum_{k=1}^{n}5$?`, op:[R`$5n$`,R`$5$`,R`$n$`,R`$5^n$`], ok:0,
   exp:R`Se suma 5 una vez por cada $k$ de 1 a $n$.`, ver:'Propiedades'}
]);
registrarPractica('induccion',[
  {tipo:'des', q:R`Demuestra por inducción que $2+4+6+\dots+2n=n(n+1)$.`,
   pistas:[R`Base con $n=1$.`,R`En el paso, suma el término siguiente, $2(k+1)$, a los dos lados de la hipótesis.`],
   pasos:[
     {tex:R`n=1:\ 2=1\cdot2`, nota:'Base.'},
     {tex:R`2+\dots+2k+2(k+1)=k(k+1)+2(k+1)`, nota:'Hipótesis de inducción.'},
     {tex:R`=(k+1)(k+2)`, nota:'Factor común: es P(k + 1).'}
   ], res:'Queda demostrado para todo n natural.', ver:'Los dos pasos'},
  {tipo:'des', q:R`Demuestra por inducción que $n^3-n$ es divisible por 6 para todo $n\ge1$.`,
   pistas:[R`Desarrolla $(k+1)^3-(k+1)$ y busca $k^3-k$ dentro.`,R`$k(k+1)$ siempre es par.`],
   pasos:[
     {tex:R`n=1:\ 0=6\cdot0`, nota:'Base.'},
     {tex:R`(k+1)^3-(k+1)=(k^3-k)+3k(k+1)`, nota:'Se desarrolla y se agrupa.'},
     {tex:R`k^3-k=6m\quad\text{y}\quad 3k(k+1)=3\cdot2j=6j`, nota:'Hipótesis y producto de consecutivos.'}
   ], res:'La suma de dos múltiplos de 6 es múltiplo de 6.', ver:'Ejemplo'},
  {tipo:'des', q:R`Demuestra por inducción que $\displaystyle\sum_{k=1}^{n}k^2=\frac{n(n+1)(2n+1)}{6}$.`,
   pistas:[R`En el paso, saca $(k+1)$ como factor común.`],
   pasos:[
     {tex:R`n=1:\ 1=\frac{1\cdot2\cdot3}{6}`, nota:'Base.'},
     {tex:R`\frac{k(k+1)(2k+1)}{6}+(k+1)^2=\frac{(k+1)\,[k(2k+1)+6(k+1)]}{6}`, nota:'Hipótesis.'},
     {tex:R`=\frac{(k+1)(2k^2+7k+6)}{6}=\frac{(k+1)(k+2)(2k+3)}{6}`, nota:'Es la fórmula con k + 1.'}
   ], res:'Queda demostrado.', ver:'Los dos pasos'},
  {tipo:'des', q:R`Demuestra por inducción que $2^n>n$ para todo $n\ge1$.`,
   pistas:[R`$2^{k+1}=2\cdot2^k$. Usa la hipótesis $2^k>k$.`],
   pasos:[
     {tex:R`n=1:\ 2>1`, nota:'Base.'},
     {tex:R`2^{k+1}=2\cdot2^k>2k=k+k\ge k+1`, nota:'Porque k ≥ 1.'}
   ], res:'Queda demostrado.', ver:'Los dos pasos'},
  {tipo:'alt', q:R`Para demostrar algo «para todo $n\ge3$», ¿cuál es la base?`, op:[R`Comprobar $P(3)$`,R`Comprobar $P(1)$`,R`Suponer $P(3)$`,R`Comprobar $P(0)$`], ok:0,
   exp:R`La cadena tiene que empezar en el primer natural para el que se afirma la propiedad.`, ver:'Los dos pasos'},
  {tipo:'alt', q:R`En el paso inductivo, ¿qué se hace?`, op:[R`Se supone $P(k)$ y se demuestra $P(k+1)$`,R`Se supone $P(k+1)$ y se demuestra $P(k)$`,R`Se comprueba $P(k)$ con un número`,R`Se supone $P(n)$ para todo $n$`], ok:0,
   exp:R`Suponer $P(n)$ para todo $n$ sería suponer lo que se quiere demostrar.`, ver:'Los dos pasos'}
]);
registrarPractica('binomio',[
  {tipo:'des', q:R`Encuentra el término central de $\left(2x-\dfrac1x\right)^6$.`,
   pistas:[R`Con $n=6$ hay 7 términos: el central es $T_4$, con $k=3$.`],
   pasos:[
     {tex:R`T_4=\binom63(2x)^3\left(-\tfrac1x\right)^3`, nota:''},
     {tex:R`=20\cdot8x^3\cdot\left(-\tfrac1{x^3}\right)=-160`, nota:''}
   ], res:R`$-160$`, ver:'término general'},
  {tipo:'des', q:R`Encuentra el término independiente de $\left(x^2+\dfrac1x\right)^6$.`,
   pistas:[R`Escribe $T_{k+1}$ y junta las potencias de $x$.`,R`El exponente de $x$ queda $12-3k$; iguálalo a 0.`],
   pasos:[
     {tex:R`T_{k+1}=\binom6k x^{2(6-k)}x^{-k}=\binom6k x^{12-3k}`, nota:''},
     {tex:R`12-3k=0\ \Rightarrow\ k=4,\qquad \binom64=15`, nota:''}
   ], res:R`$15$`, ver:'término general'},
  {tipo:'num', q:R`¿Cuál es el coeficiente de $x^5$ en $(x+2)^8$?`, ok:448, tol:0,
   pistas:[R`En $T_{k+1}=\binom8k x^{8-k}2^k$ necesitas $8-k=5$.`], pasos:[{tex:R`k=3:\ \binom83\cdot2^3=56\cdot8=448`, nota:''}], ver:'término general'},
  {tipo:'num', q:R`Calcula $\dbinom{10}{3}$.`, ok:120, tol:0,
   pistas:[R`$\dbinom{10}3=\dfrac{10\cdot9\cdot8}{3!}$.`], pasos:[{tex:R`\frac{720}{6}=120`, nota:''}], ver:'Coeficientes binomiales'},
  {tipo:'num', q:R`¿Cuánto suman los coeficientes de $(2x-1)^5$?`, ok:1, tol:0,
   pistas:[R`La suma de los coeficientes es el valor del polinomio en $x=1$.`], pasos:[{tex:R`(2-1)^5=1`, nota:''}], ver:'término general'},
  {tipo:'num', q:R`Calcula $\dbinom72+\dbinom73$.`, ok:56, tol:0,
   pistas:[R`Usa la regla de Pascal.`], pasos:[{tex:R`\binom72+\binom73=\binom83=56`, nota:''}], ver:'Coeficientes binomiales'},
  {tipo:'alt', q:R`¿Cuántos términos tiene el desarrollo de $(a+b)^9$?`, op:['10','9','8','11'], ok:0,
   exp:R`$k$ va de 0 a 9: son 10 términos.`, ver:'término general'}
]);
})();

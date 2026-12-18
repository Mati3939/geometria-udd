/* Ejercicios de la Unidad I · Límites. Formato en assets/app/practicar.js.
   R`…` es String.raw: el LaTeX se escribe tal cual. \sen y \arcsen se expanden solos. */
(()=>{
const R=String.raw;

registrarPractica('limites',[
  {tipo:'num', q:R`Calcula $\displaystyle\lim_{x\to2}\frac{x^2-4}{x^2-x-2}$.`, ok:4/3, tol:0.005,
   pistas:[R`Al reemplazar sale $\frac00$: arriba y abajo hay un factor $(x-2)$.`,R`$x^2-x-2=(x-2)(x+1)$.`],
   pasos:[
     {tex:R`\frac{x^2-4}{x^2-x-2}=\frac{(x-2)(x+2)}{(x-2)(x+1)}=\frac{x+2}{x+1}`, nota:'Se factoriza y se simplifica el factor que daba cero.'},
     {tex:R`\lim_{x\to2}\frac{x+2}{x+1}=\frac43`, nota:'Ahora sí se puede reemplazar.'}
   ], lab:{f:'(x^2-4)/(x^2-x-2)', a:2, limite:true, xMin:-4, xMax:6, yMin:-4, yMax:6}, ver:'Forma 0/0'},
  {tipo:'num', q:R`Calcula $\displaystyle\lim_{x\to0}\frac{\sqrt{x+9}-3}{x}$.`, ok:1/6, tol:0.002,
   pistas:[R`Hay una raíz en el numerador: amplifica por el conjugado $\sqrt{x+9}+3$.`,R`Arriba queda $(x+9)-9=x$, que se simplifica con la $x$ de abajo.`],
   pasos:[
     {tex:R`\frac{\sqrt{x+9}-3}{x}\cdot\frac{\sqrt{x+9}+3}{\sqrt{x+9}+3}=\frac{x}{x\left(\sqrt{x+9}+3\right)}`, nota:'Suma por diferencia en el numerador.'},
     {tex:R`\lim_{x\to0}\frac{1}{\sqrt{x+9}+3}=\frac{1}{3+3}=\frac16`, nota:''}
   ], lab:{f:'(sqrt(x+9)-3)/x', a:0, limite:true, xMin:-4, xMax:4, yMin:-0.2, yMax:0.4}, ver:'Forma 0/0'},
  {tipo:'num', q:R`Calcula $\displaystyle\lim_{x\to0}\frac{\sen 3x}{2x}$.`, ok:1.5, tol:0.005,
   pistas:[R`Usa $\lim_{u\to0}\frac{\sen u}{u}=1$ con $u=3x$.`,R`Para que aparezca $3x$ abajo, multiplica y divide por $3$.`],
   pasos:[
     {tex:R`\frac{\sen3x}{2x}=\frac32\cdot\frac{\sen3x}{3x}`, nota:''},
     {tex:R`\lim_{x\to0}\frac32\cdot\frac{\sen3x}{3x}=\frac32\cdot1=\frac32`, nota:'Límite notable.'}
   ], lab:{f:'sen(3x)/(2x)', a:0, limite:true, xMin:-3, xMax:3, yMin:-1, yMax:2}, ver:'Límites notables'},
  {tipo:'num', q:R`Calcula $\displaystyle\lim_{x\to\infty}\frac{4x^3-x+1}{2x^3+5x^2}$.`, ok:2, tol:0.001,
   pistas:[R`Divide arriba y abajo por $x^3$, la mayor potencia del denominador.`],
   pasos:[
     {tex:R`\frac{4-\frac1{x^2}+\frac1{x^3}}{2+\frac5x}`, nota:R`Cada término dividido por $x^3$.`},
     {tex:R`\xrightarrow[x\to\infty]{}\ \frac{4-0+0}{2+0}=2`, nota:'Los términos con x abajo tienden a cero.'}
   ], ver:'Límites al infinito'},
  {tipo:'alt', q:R`¿Cuánto vale $\displaystyle\lim_{x\to0}\frac{|x|}{x}$?`, op:['1',R`$-1$`,'0','No existe'], ok:3,
   exp:R`Por la derecha $\frac{|x|}{x}=1$ y por la izquierda vale $-1$. Los laterales son distintos, así que el límite no existe.`,
   lab:{f:'abs(x)/x', a:0, limite:true, xMin:-3, xMax:3, yMin:-2, yMax:2}, ver:'Qué es un límite'},
  {tipo:'num', q:R`Calcula $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}$.`, ok:0.5, tol:0.002,
   pistas:[R`Amplifica por $1+\cos x$ para que aparezca $1-\cos^2x=\sen^2x$.`,R`Después separa $\left(\frac{\sen x}{x}\right)^2\cdot\frac{1}{1+\cos x}$.`],
   pasos:[
     {tex:R`\frac{1-\cos x}{x^2}\cdot\frac{1+\cos x}{1+\cos x}=\frac{\sen^2x}{x^2(1+\cos x)}`, nota:''},
     {tex:R`=\left(\frac{\sen x}{x}\right)^2\cdot\frac{1}{1+\cos x}\ \longrightarrow\ 1\cdot\frac12=\frac12`, nota:''}
   ], lab:{f:'(1-cos(x))/x^2', a:0, limite:true, xMin:-4, xMax:4, yMin:-0.2, yMax:0.8}, ver:'Límites notables'},
  {tipo:'des', q:R`Calcula $\displaystyle\lim_{x\to\infty}\left(1+\frac3x\right)^{x}$.`,
   pistas:[R`Recuerda $\lim_{u\to\infty}\left(1+\frac1u\right)^u=e$.`,R`Haz $u=\frac x3$: entonces $\frac3x=\frac1u$ y $x=3u$.`],
   pasos:[
     {tex:R`\left(1+\frac3x\right)^{x}=\left[\left(1+\frac{1}{x/3}\right)^{x/3}\right]^{3}`, nota:'Se acomoda el exponente.'},
     {tex:R`\longrightarrow\ e^{3}`, nota:'Lo de adentro de los corchetes tiende a e.'}
   ], res:R`$e^3$`, ver:'Límites notables'}
]);

registrarPractica('continuidad',[
  {tipo:'num', q:R`¿Qué valor de $k$ hace continua a $f(x)=\begin{cases}x^2+k,&x<2\\ 3x-1,&x\ge2\end{cases}$?`, ok:1, tol:0.001,
   pistas:[R`Calcula los dos límites laterales en $x=2$ con la fórmula de cada lado.`,R`Por la izquierda da $4+k$; por la derecha, $5$.`],
   pasos:[
     {tex:R`\lim_{x\to2^-}(x^2+k)=4+k\qquad \lim_{x\to2^+}(3x-1)=5=f(2)`, nota:''},
     {tex:R`4+k=5\ \Rightarrow\ k=1`, nota:'Se igualan.'}
   ], ver:'Funciones por tramos'},
  {tipo:'alt', q:R`¿Qué tipo de discontinuidad tiene $f(x)=\dfrac{x^2-1}{x-1}$ en $x=1$?`, op:['Evitable','De salto','Infinita','Ninguna, es continua'], ok:0,
   exp:R`$f(1)$ no existe, pero $\lim_{x\to1}\frac{(x-1)(x+1)}{x-1}=2$. Es un hoyo que se tapa definiendo $f(1)=2$.`,
   lab:{f:'(x^2-1)/(x-1)', a:1, limite:true, xMin:-3, xMax:4, yMin:-2, yMax:5}, ver:'Tipos de discontinuidad'},
  {tipo:'alt', q:R`¿Qué tipo de discontinuidad tiene $f(x)=\dfrac{1}{x-3}$ en $x=3$?`, op:['Evitable','De salto','Infinita','Ninguna'], ok:2,
   exp:R`Por la derecha tiende a $+\infty$ y por la izquierda a $-\infty$. Hay una asíntota vertical.`,
   lab:{f:'1/(x-3)', a:3, limite:true, xMin:-1, xMax:7, yMin:-5, yMax:5}, ver:'Tipos de discontinuidad'},
  {tipo:'des', q:R`Encuentra $a$ y $b$ para que $f(x)=\begin{cases}x+a,&x<1\\ bx^2,&1\le x<2\\ 4x,&x\ge2\end{cases}$ sea continua en todo $\mathbb R$.`,
   pistas:[R`Hay dos puntos de unión: $x=1$ y $x=2$. Cada uno da una ecuación.`,R`Empieza por $x=2$: ahí solo aparece $b$.`],
   pasos:[
     {tex:R`x=2:\quad b\cdot4=4\cdot2\ \Rightarrow\ b=2`, nota:''},
     {tex:R`x=1:\quad 1+a=b\cdot1=2\ \Rightarrow\ a=1`, nota:''}
   ], res:R`$a=1,\ b=2$`, ver:'Funciones por tramos'},
  {tipo:'des', q:R`Muestra que $x^3+x-1=0$ tiene una solución entre $0$ y $1$.`,
   pistas:[R`$f(x)=x^3+x-1$ es un polinomio, así que es continua.`,R`Evalúa $f(0)$ y $f(1)$ y mira los signos.`],
   pasos:[
     {tex:R`f(0)=-1<0\qquad f(1)=1>0`, nota:'Signos distintos.'},
     {tex:R`\begin{gathered}f\ \text{continua en }[0,1]\\ \Rightarrow\ \exists\,c\in(0,1):\ f(c)=0\end{gathered}`, nota:'Teorema del valor intermedio.'}
   ], res:R`Por el teorema del valor intermedio hay una raíz en $(0,1)$ (está cerca de $0{,}68$).`,
   lab:{f:'x^3+x-1', a:0.5, xMin:-2, xMax:2, yMin:-3, yMax:3}, ver:'valor intermedio'},
  {tipo:'alt', q:R`¿Cuál de estas funciones es continua en todo $\mathbb R$?`, op:[R`$\frac1x$`,R`$\sqrt x$`,R`$e^x$`,R`$\ln x$`], ok:2,
   exp:R`$\frac1x$ no está definida en $0$, y $\sqrt x$ y $\ln x$ no están definidas para negativos. $e^x$ está definida y es continua en todos los reales.`, ver:'Las tres condiciones'}
]);

registrarPractica('asintotas',[
  {tipo:'des', q:R`Encuentra las asíntotas de $f(x)=\dfrac{2x+1}{x-3}$.`,
   pistas:[R`La vertical está donde se anula el denominador (y no se cancela).`,R`Para la horizontal, calcula el límite cuando $x\to\pm\infty$.`],
   pasos:[
     {tex:R`x-3=0\Rightarrow x=3,\qquad \lim_{x\to3^\pm}f(x)=\pm\infty`, nota:'Vertical.'},
     {tex:R`\lim_{x\to\pm\infty}\frac{2x+1}{x-3}=2`, nota:'Horizontal: grados iguales, cociente de coeficientes.'}
   ], res:R`Vertical $x=3$ y horizontal $y=2$.`,
   lab:{f:'(2x+1)/(x-3)', a:5, xMin:-6, xMax:10, yMin:-6, yMax:10}, ver:'Asíntota vertical'},
  {tipo:'alt', q:R`¿Qué pasa con $f(x)=\dfrac{x^2-4}{x-2}$ en $x=2$?`, op:[R`Asíntota vertical $x=2$`,R`Un hoyo en $(2,4)$`,R`Asíntota horizontal $y=2$`,R`Es continua`], ok:1,
   exp:R`El factor $(x-2)$ se cancela: $f(x)=x+2$ si $x\neq2$. El límite es $4$, pero $f(2)$ no existe. Hay un hoyo, no una asíntota.`,
   lab:{f:'(x^2-4)/(x-2)', a:2, limite:true, xMin:-4, xMax:5, yMin:-2, yMax:7}, ver:'Asíntota vertical'},
  {tipo:'des', q:R`Encuentra la asíntota oblicua de $f(x)=\dfrac{x^2+1}{x-1}$.`,
   pistas:[R`El grado de arriba es uno más que el de abajo: hay oblicua.`,R`Divide $x^2+1$ entre $x-1$.`],
   pasos:[
     {tex:R`\frac{x^2+1}{x-1}=x+1+\frac{2}{x-1}`, nota:'División de polinomios.'},
     {tex:R`\begin{gathered}\frac{2}{x-1}\xrightarrow[x\to\pm\infty]{}0\\ \Rightarrow\ y=x+1\end{gathered}`, nota:''}
   ], res:R`$y=x+1$ (y además vertical en $x=1$).`,
   lab:{f:'(x^2+1)/(x-1)', a:3, xMin:-6, xMax:8, yMin:-8, yMax:12}, ver:'Asíntota oblicua'},
  {tipo:'num', q:R`¿Cuál es la asíntota horizontal de $f(x)=\dfrac{3x^2-x}{6x^2+5}$? Escribe el valor de $y$.`, ok:0.5, tol:0.002,
   pistas:[R`Los grados son iguales: manda el cociente de los coeficientes principales.`],
   pasos:[{tex:R`\lim_{x\to\pm\infty}\frac{3x^2-x}{6x^2+5}=\frac36=\frac12`, nota:''}],
   lab:{f:'(3x^2-x)/(6x^2+5)', a:2, xMin:-10, xMax:10, yMin:-1, yMax:1.5}, ver:'Asíntota horizontal'},
  {tipo:'alt', q:R`¿Qué asíntota horizontal tiene $f(x)=e^x$?`, op:[R`$y=0$, solo hacia $-\infty$`,R`$y=0$, hacia ambos lados`,R`$y=1$`,'No tiene'], ok:0,
   exp:R`$\lim_{x\to-\infty}e^x=0$, pero $\lim_{x\to\infty}e^x=\infty$. La asíntota está solo a la izquierda.`,
   lab:{f:'e^x', a:0, xMin:-6, xMax:3, yMin:-1, yMax:6}, ver:'Asíntota horizontal'},
  {tipo:'num', q:R`$f(x)=\dfrac{x+2}{x^2-x-6}$ tiene una sola asíntota vertical. ¿En qué valor de $x$ está?`, ok:3, tol:0.001,
   pistas:[R`Factoriza el denominador.`,R`$x^2-x-6=(x-3)(x+2)$. Uno de los factores se cancela.`],
   pasos:[
     {tex:R`\frac{x+2}{(x-3)(x+2)}=\frac{1}{x-3}\quad(x\neq-2)`, nota:R`En $x=-2$ hay un hoyo.`},
     {tex:R`x=3`, nota:'Ahí el denominador se anula y no se cancela.'}
   ], lab:{f:'(x+2)/(x^2-x-6)', a:-2, limite:true, xMin:-5, xMax:6, yMin:-4, yMax:4}, ver:'Asíntota vertical'}
]);
})();

/* Ejercicios de la Unidad III · Trigonometría. Formato en assets/app/practicar.js. */
(()=>{
const R=String.raw;

registrarPractica('trigonometria',[
  {tipo:'des', q:R`Demuestra que $(1-\cos^2x)(1+\cot^2x)=1$.`,
   pistas:[R`Cada paréntesis es una identidad pitagórica disfrazada.`,R`$1-\cos^2x=\sen^2x$ y $1+\cot^2x=\csc^2x$.`],
   pasos:[
     {tex:R`(1-\cos^2x)(1+\cot^2x)=\sen^2x\cdot\csc^2x`, nota:'Identidades pitagóricas.'},
     {tex:R`=\sen^2x\cdot\frac{1}{\sen^2x}=1`, nota:''}
   ], res:'Queda demostrado.', ver:'Identidades'},
  {tipo:'des', q:R`Demuestra que $\tan x+\cot x=\sec x\csc x$.`,
   pistas:[R`Pasa todo a seno y coseno y suma las fracciones.`],
   pasos:[
     {tex:R`\frac{\sen x}{\cos x}+\frac{\cos x}{\sen x}=\frac{\sen^2x+\cos^2x}{\sen x\cos x}`, nota:''},
     {tex:R`=\frac{1}{\sen x\cos x}=\frac1{\cos x}\cdot\frac1{\sen x}=\sec x\csc x`, nota:''}
   ], res:'Queda demostrado.', ver:'Identidades'},
  {tipo:'num', q:R`Desde un punto a 30 m de la base de un edificio, la azotea se ve con un ángulo de elevación de $60^\circ$. ¿Cuánto mide el edificio? (dos decimales)`, ok:30*Math.sqrt(3), tol:0.02, unidad:'m',
   pistas:[R`La distancia al edificio es el cateto adyacente y la altura, el opuesto.`],
   pasos:[{tex:R`h=30\tan60^\circ=30\sqrt3\approx51{,}96`, nota:''}], ver:'Triángulos'},
  {tipo:'num', q:R`Si $\sen\theta=\tfrac35$ y $\theta$ está en el II cuadrante, ¿cuánto vale $\tan\theta$?`, ok:-0.75, tol:1e-6,
   pistas:[R`Saca el coseno con la identidad pitagórica y elige su signo según el cuadrante.`],
   pasos:[
     {tex:R`\cos\theta=-\sqrt{1-\tfrac9{25}}=-\tfrac45`, nota:'En el II cuadrante el coseno es negativo.'},
     {tex:R`\tan\theta=\frac{3/5}{-4/5}=-\tfrac34`, nota:''}
   ], ver:'El círculo unitario'},
  {tipo:'num', q:R`Un triángulo tiene lados $a=7$ y $b=8$, y el ángulo entre ellos mide $60^\circ$. ¿Cuánto mide el tercer lado? (tres decimales)`, ok:Math.sqrt(57), tol:0.002,
   pistas:[R`Teorema del coseno: $c^2=a^2+b^2-2ab\cos C$.`],
   pasos:[{tex:R`c^2=49+64-2\cdot56\cdot\tfrac12=57\ \Rightarrow\ c=\sqrt{57}\approx7{,}550`, nota:''}], ver:'Triángulos'},
  {tipo:'num', q:R`Convierte $150^\circ$ a radianes, con tres decimales.`, ok:5*Math.PI/6, tol:0.002,
   pistas:[R`Multiplica por $\tfrac{\pi}{180}$.`],
   pasos:[{tex:R`150\cdot\frac{\pi}{180}=\frac{5\pi}{6}\approx2{,}618`, nota:''}], ver:'Grados y radianes'},
  {tipo:'alt', q:R`¿Cuánto vale $\cos\tfrac{5\pi}{3}$?`, op:[R`$\tfrac12$`,R`$-\tfrac12$`,R`$\tfrac{\sqrt3}2$`,R`$-\tfrac{\sqrt3}2$`], ok:0,
   exp:R`$\tfrac{5\pi}3=300^\circ$ está en el IV cuadrante, donde el coseno es positivo, con ángulo de referencia $60^\circ$.`, ver:'El círculo unitario'}
]);

registrarPractica('funciones-trig',[
  {tipo:'des', q:R`Para $y=3\sen(2x-\pi)+1$, da la amplitud, el período, el desfase y el recorrido.`,
   pistas:[R`Saca el 2 como factor dentro del paréntesis: $2x-\pi=2\left(x-\tfrac\pi2\right)$.`],
   pasos:[
     {tex:R`y=3\sen\!\left(2\left(x-\tfrac\pi2\right)\right)+1`, nota:'Forma A sen(B(x − h)) + k.'},
     {tex:R`|A|=3,\quad T=\tfrac{2\pi}{2}=\pi,\quad h=\tfrac\pi2,\quad k=1`, nota:''},
     {tex:R`\text{recorrido }[1-3,\ 1+3]=[-2,4]`, nota:''}
   ], res:R`Amplitud 3, período $\pi$, desfase $\tfrac\pi2$ a la derecha y recorrido $[-2,4]$.`, lab:{objetos:[{tipo:'seno',a:3,B:2,h:Math.PI/2,k:1}]}, ver:'Amplitud, período'},
  {tipo:'des', q:R`Resuelve $2\cos^2x-\cos x-1=0$ en $[0,2\pi)$.`,
   pistas:[R`Es una cuadrática en $\cos x$: llama $u=\cos x$.`,R`$2u^2-u-1=(2u+1)(u-1)$.`],
   pasos:[
     {tex:R`(2\cos x+1)(\cos x-1)=0`, nota:''},
     {tex:R`\cos x=1\ \Rightarrow\ x=0`, nota:''},
     {tex:R`\cos x=-\tfrac12\ \Rightarrow\ x=\tfrac{2\pi}3,\ \tfrac{4\pi}3`, nota:'II y III cuadrante.'}
   ], res:R`$x\in\left\{0,\tfrac{2\pi}3,\tfrac{4\pi}3\right\}$`, ver:'Amplitud, período'},
  {tipo:'num', q:R`¿Cuál es el período de $y=\cos\tfrac x3$? (tres decimales)`, ok:6*Math.PI, tol:0.002,
   pistas:[R`Período $=\tfrac{2\pi}{B}$, con $B=\tfrac13$.`],
   pasos:[{tex:R`T=\frac{2\pi}{1/3}=6\pi\approx18{,}850`, nota:''}], lab:{objetos:[{tipo:'coseno',a:1,B:1/3,h:0,k:0}]}, ver:'Amplitud, período'},
  {tipo:'num', q:R`¿Cuánto vale $\arcsen\!\big(\sen\tfrac{5\pi}6\big)$, en grados?`, ok:30, tol:1e-6, unidad:'°',
   pistas:[R`$\sen\tfrac{5\pi}6=\tfrac12$. El arcoseno tiene que caer entre $-90^\circ$ y $90^\circ$.`],
   pasos:[{tex:R`\arcsen\tfrac12=\tfrac\pi6=30^\circ`, nota:'No 150°: está fuera del recorrido del arcoseno.'}], ver:'Funciones inversas'},
  {tipo:'num', q:R`Calcula $\cos\!\big(\arctan\tfrac34\big)$.`, ok:0.8, tol:1e-6,
   pistas:[R`Dibuja un triángulo rectángulo con catetos 3 (opuesto) y 4 (adyacente).`],
   pasos:[{tex:R`\begin{gathered}\text{hipotenusa}=5\\ \cos\theta=\tfrac45=0{,}8\end{gathered}`, nota:'El ángulo está en el I cuadrante.'}], ver:'Funciones inversas'},
  {tipo:'num', q:R`¿Cuántas soluciones tiene $\sen x=\tfrac12$ en $[0,2\pi)$?`, ok:2, tol:0,
   pistas:[R`El seno es positivo en el I y en el II cuadrante.`],
   pasos:[{tex:R`x=\tfrac\pi6\quad\text{y}\quad x=\tfrac{5\pi}6`, nota:''}], lab:{objetos:[{tipo:'seno',a:1,B:1,h:0,k:0},{tipo:'lineal',m:0,n:0.5}]}, ver:'Amplitud, período'},
  {tipo:'alt', q:R`¿Cuál es el recorrido de $y=2\cos x-1$?`, op:[R`$[-3,1]$`,R`$[-1,1]$`,R`$[-2,2]$`,R`$[1,3]$`], ok:0,
   exp:R`$\cos x$ va de $-1$ a $1$; por 2 va de $-2$ a $2$ y al restar 1 queda entre $-3$ y $1$.`, lab:{objetos:[{tipo:'coseno',a:2,B:1,h:0,k:-1}]}, ver:'Amplitud, período'}
]);
})();

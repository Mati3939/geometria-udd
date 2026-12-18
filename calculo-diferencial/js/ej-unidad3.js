/* Ejercicios de la Unidad III · Aplicaciones. Formato en assets/app/practicar.js. */
(()=>{
const R=String.raw;

registrarPractica('lhopital',[
  {tipo:'num', q:R`Calcula $\displaystyle\lim_{x\to0}\frac{e^x-1}{\sen x}$.`, ok:1, tol:0.002,
   pistas:[R`Al reemplazar sale $\frac00$.`,R`Deriva arriba y abajo por separado.`],
   pasos:[{tex:R`\lim_{x\to0}\frac{e^x-1}{\sen x}\overset{0/0}{=}\lim_{x\to0}\frac{e^x}{\cos x}=\frac11=1`, nota:''}],
   lab:{f:'(e^x-1)/sen(x)', a:0, limite:true, xMin:-2, xMax:2, yMin:-1, yMax:3}, ver:'La regla'},
  {tipo:'num', q:R`Calcula $\displaystyle\lim_{x\to0}\frac{x-\sen x}{x^3}$.`, ok:1/6, tol:0.002,
   pistas:[R`Hay que aplicar L'Hôpital varias veces, revisando cada vez que siga siendo $\frac00$.`,R`Después de dos veces llegas a $\frac{\sen x}{6x}$.`],
   pasos:[
     {tex:R`\overset{0/0}{=}\lim_{x\to0}\frac{1-\cos x}{3x^2}\overset{0/0}{=}\lim_{x\to0}\frac{\sen x}{6x}`, nota:''},
     {tex:R`\overset{0/0}{=}\lim_{x\to0}\frac{\cos x}{6}=\frac16`, nota:''}
   ], lab:{f:'(x-sen(x))/x^3', a:0, limite:true, xMin:-3, xMax:3, yMin:-0.1, yMax:0.3}, ver:'La regla'},
  {tipo:'num', q:R`Calcula $\displaystyle\lim_{x\to\infty}\frac{x^2}{e^x}$.`, ok:0, tol:0.001,
   pistas:[R`Es $\frac{\infty}{\infty}$. Aplica L'Hôpital hasta que la $x$ desaparezca de arriba.`],
   pasos:[{tex:R`\lim_{x\to\infty}\frac{x^2}{e^x}=\lim_{x\to\infty}\frac{2x}{e^x}=\lim_{x\to\infty}\frac{2}{e^x}=0`, nota:'La exponencial le gana a cualquier potencia.'}],
   lab:{f:'x^2/e^x', a:4, xMin:-1, xMax:12, yMin:-0.2, yMax:1}, ver:'La regla'},
  {tipo:'num', q:R`Calcula $\displaystyle\lim_{x\to0^+}x\ln x$.`, ok:0, tol:0.001,
   pistas:[R`Es $0\cdot(-\infty)$. Escríbelo como cociente: $\frac{\ln x}{1/x}$.`],
   pasos:[
     {tex:R`\lim_{x\to0^+}\frac{\ln x}{1/x}\overset{\infty/\infty}{=}\lim_{x\to0^+}\frac{1/x}{-1/x^2}`, nota:''},
     {tex:R`=\lim_{x\to0^+}(-x)=0`, nota:''}
   ], lab:{f:'x ln(x)', a:0.3, xMin:-0.5, xMax:2, yMin:-0.6, yMax:1}, ver:'Otras formas'},
  {tipo:'des', q:R`Calcula $\displaystyle\lim_{x\to0}\left(1+3x\right)^{1/x}$.`,
   pistas:[R`Es $1^\infty$. Llama $L$ al límite y toma logaritmo.`,R`$\ln L=\lim_{x\to0}\frac{\ln(1+3x)}{x}$, que es $\frac00$.`],
   pasos:[
     {tex:R`\ln L=\lim_{x\to0}\frac{\ln(1+3x)}{x}\overset{0/0}{=}\lim_{x\to0}\frac{3/(1+3x)}{1}=3`, nota:''},
     {tex:R`L=e^3`, nota:''}
   ], res:R`$e^3$`, ver:'Otras formas'},
  {tipo:'num', q:R`Calcula $\displaystyle\lim_{x\to0}\frac{1-\cos 2x}{x^2}$.`, ok:2, tol:0.002,
   pistas:[R`Es $\frac00$. Cuidado con la regla de la cadena al derivar $\cos2x$.`],
   pasos:[
     {tex:R`\overset{0/0}{=}\lim_{x\to0}\frac{2\sen2x}{2x}\overset{0/0}{=}\lim_{x\to0}\frac{4\cos2x}{2}=2`, nota:''}
   ], lab:{f:'(1-cos(2x))/x^2', a:0, limite:true, xMin:-3, xMax:3, yMin:-0.5, yMax:2.5}, ver:'La regla'},
  {tipo:'alt', q:R`¿Se puede usar L'Hôpital en $\displaystyle\lim_{x\to0}\frac{x+1}{x+2}$?`, op:[R`No, no es indeterminada: el límite es $\frac12$`,R`Sí, y el límite es $1$`,R`Sí, y el límite es $\frac12$`,'No, el límite no existe'], ok:0,
   exp:R`Al reemplazar sale $\frac12$ directo. L'Hôpital solo vale con $\frac00$ o $\frac{\infty}{\infty}$; aplicarlo acá daría $\frac11=1$, que es incorrecto.`, ver:'La regla'}
]);

registrarPractica('teoremas',[
  {tipo:'num', q:R`Encuentra el $c$ del teorema del valor medio para $f(x)=x^2$ en $[1,3]$.`, ok:2, tol:0.001,
   pistas:[R`Calcula la pendiente de la secante $\frac{f(3)-f(1)}{3-1}$.`,R`Iguala $f'(c)=2c$ a esa pendiente.`],
   pasos:[
     {tex:R`\frac{9-1}{3-1}=4`, nota:'Pendiente de la secante.'},
     {tex:R`2c=4\ \Rightarrow\ c=2\in(1,3)`, nota:''}
   ], lab:{f:'x^2', a:2, xMin:0, xMax:4, yMin:-1, yMax:10}, ver:'valor medio'},
  {tipo:'num', q:R`Para $f(x)=x^2-4x+3$ en $[1,3]$, ¿en qué $c$ se cumple el teorema de Rolle?`, ok:2, tol:0.001,
   pistas:[R`$f(1)=f(3)=0$. Busca dónde $f'(c)=0$.`],
   pasos:[{tex:R`f'(c)=2c-4=0\ \Rightarrow\ c=2`, nota:''}],
   lab:{f:'x^2-4x+3', a:2, xMin:0, xMax:4, yMin:-2, yMax:3}, ver:'Rolle'},
  {tipo:'num', q:R`Encuentra el $c$ del teorema del valor medio para $f(x)=x^3$ en $[0,3]$.`, ok:Math.sqrt(3), tol:0.005,
   pistas:[R`La secante tiene pendiente $\frac{27-0}{3}=9$.`,R`$3c^2=9$. Quédate con la solución dentro de $(0,3)$.`],
   pasos:[
     {tex:R`3c^2=9\ \Rightarrow\ c=\pm\sqrt3`, nota:''},
     {tex:R`c=\sqrt3\approx1{,}73`, nota:R`$-\sqrt3$ queda fuera del intervalo.`}
   ], lab:{f:'x^3', a:1.73, xMin:-1, xMax:4, yMin:-3, yMax:28}, ver:'valor medio'},
  {tipo:'alt', q:R`¿Por qué no se puede aplicar Rolle a $f(x)=\dfrac1{x^2}$ en $[-1,1]$?`, op:[R`Porque $f$ no es continua en $x=0$`,R`Porque $f(-1)\neq f(1)$`,R`Porque $f$ es negativa`,R`Sí se puede, y $c=0$`], ok:0,
   exp:R`Aunque $f(-1)=f(1)=1$, la función no está definida en $0$, que está dentro del intervalo. Falla la hipótesis de continuidad.`, ver:'Rolle'},
  {tipo:'num', q:R`Encuentra el $c$ del teorema del valor medio para $f(x)=\sqrt x$ en $[0,4]$.`, ok:1, tol:0.002,
   pistas:[R`Secante: $\frac{2-0}{4}=\frac12$.`,R`$f'(c)=\frac{1}{2\sqrt c}$.`],
   pasos:[
     {tex:R`\frac{1}{2\sqrt c}=\frac12\ \Rightarrow\ \sqrt c=1\ \Rightarrow\ c=1`, nota:''}
   ], lab:{f:'sqrt(x)', a:1, xMin:-0.5, xMax:5, yMin:-0.5, yMax:2.5}, ver:'valor medio'},
  {tipo:'alt', q:R`$f(x)=|x|$ cumple $f(-1)=f(1)$, pero no tiene ningún punto con $f'(c)=0$. ¿Qué hipótesis de Rolle falla?`, op:[R`No es derivable en $x=0$`,'No es continua',R`$f(-1)\neq f(1)$`,'Ninguna, Rolle está mal'], ok:0,
   exp:R`$|x|$ es continua, pero en $0$ tiene una punta y no es derivable. Sin esa hipótesis el teorema no garantiza nada.`, ver:'Rolle'}
]);

registrarPractica('razon-cambio',[
  {tipo:'num', q:R`Una escalera de 10 m está apoyada en una pared. La base se aleja a 2 m/s. ¿A qué velocidad cambia la altura de la parte de arriba cuando la base está a 6 m de la pared?`, ok:-1.5, tol:0.002, unidad:'m/s',
   pistas:[R`$x^2+y^2=100$. Deriva respecto de $t$.`,R`Cuando $x=6$, la altura es $y=8$.`],
   pasos:[
     {tex:R`2x\,\frac{dx}{dt}+2y\,\frac{dy}{dt}=0`, nota:''},
     {tex:R`2\cdot6\cdot2+2\cdot8\,\frac{dy}{dt}=0\ \Rightarrow\ \frac{dy}{dt}=-\frac{24}{16}=-1{,}5`, nota:'Negativo: la parte de arriba baja.'}
   ], ver:'escalera'},
  {tipo:'num', q:R`Un globo esférico se infla a razón de $100\ \text{cm}^3/\text{s}$. ¿A qué velocidad crece el radio cuando mide 5 cm?`, ok:1/Math.PI, tol:0.003, unidad:'cm/s',
   pistas:[R`$V=\frac43\pi r^3$, así que $\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}$.`],
   pasos:[
     {tex:R`100=4\pi\cdot25\cdot\frac{dr}{dt}`, nota:''},
     {tex:R`\frac{dr}{dt}=\frac{100}{100\pi}=\frac1\pi\approx0{,}318`, nota:''}
   ], ver:'Pasos'},
  {tipo:'num', q:R`El radio de una mancha circular crece a 3 cm/s. ¿A qué ritmo crece el área cuando el radio es 10 cm? Redondea a una cifra decimal.`, ok:60*Math.PI, tol:0.2, unidad:'cm²/s',
   pistas:[R`$A=\pi r^2$.`],
   pasos:[
     {tex:R`\frac{dA}{dt}=2\pi r\,\frac{dr}{dt}=2\pi\cdot10\cdot3=60\pi`, nota:''},
     {tex:R`60\pi\approx188{,}5`, nota:''}
   ], ver:'Pasos'},
  {tipo:'num', q:R`Un estanque tiene forma de cono invertido de radio 3 m y altura 6 m. Entra agua a 2 m³/min. ¿A qué velocidad sube el nivel cuando el agua tiene 4 m de profundidad?`, ok:1/(2*Math.PI), tol:0.002, unidad:'m/min',
   pistas:[R`Por semejanza, el radio del agua es $r=\frac h2$.`,R`Entonces $V=\frac13\pi\left(\frac h2\right)^2h=\frac{\pi h^3}{12}$. Deriva respecto de $t$.`],
   pasos:[
     {tex:R`V=\frac{\pi h^3}{12}\ \Rightarrow\ \frac{dV}{dt}=\frac{\pi h^2}{4}\,\frac{dh}{dt}`, nota:''},
     {tex:R`2=\frac{\pi\cdot16}{4}\,\frac{dh}{dt}\ \Rightarrow\ \frac{dh}{dt}=\frac{1}{2\pi}\approx0{,}159`, nota:''}
   ], ver:'Pasos'},
  {tipo:'num', q:R`Dos autos salen del mismo punto: uno hacia el norte a 60 km/h y otro hacia el este a 80 km/h. ¿A qué ritmo crece la distancia entre ellos al cabo de una hora?`, ok:100, tol:0.01, unidad:'km/h',
   pistas:[R`Si $x$ e $y$ son las distancias recorridas y $z$ la distancia entre ellos, $z^2=x^2+y^2$.`,R`Después de una hora $x=80$, $y=60$ y $z=100$.`],
   pasos:[
     {tex:R`z\,\frac{dz}{dt}=x\,\frac{dx}{dt}+y\,\frac{dy}{dt}`, nota:''},
     {tex:R`100\,\frac{dz}{dt}=80\cdot80+60\cdot60=10000\ \Rightarrow\ \frac{dz}{dt}=100`, nota:''}
   ], ver:'Pasos'},
  {tipo:'num', q:R`Usa la aproximación lineal de $\sqrt x$ en $x=9$ para estimar $\sqrt{9{,}2}$. Da tres decimales.`, ok:3+0.2/6, tol:0.001,
   pistas:[R`$f(9)=3$ y $f'(9)=\frac{1}{2\cdot3}=\frac16$.`],
   pasos:[{tex:R`\sqrt{9{,}2}\approx3+\frac16\cdot0{,}2\approx3{,}033`, nota:R`El valor real es $3{,}0332\ldots$`}],
   lab:{f:'sqrt(x)', a:9, xMin:0, xMax:16, yMin:-1, yMax:5}, ver:'Aproximación lineal'}
]);

registrarPractica('analisis',[
  {tipo:'des', q:R`Para $f(x)=x^3-3x^2-9x+1$, encuentra dónde crece, dónde decrece y sus extremos locales.`,
   pistas:[R`$f'(x)=3x^2-6x-9=3(x-3)(x+1)$.`,R`Haz la tabla de signos con $x=-1$ y $x=3$.`],
   pasos:[
     {tex:R`f'(x)=3(x-3)(x+1)=0\ \Rightarrow\ x=-1,\ x=3`, nota:'Puntos críticos.'},
     {tex:R`\begin{gathered}f'>0\text{ en }(-\infty,-1)\cup(3,\infty),\\ f'<0\text{ en }(-1,3)\end{gathered}`, nota:'Tabla de signos.'},
     {tex:R`\text{máx. local } f(-1)=6,\qquad \text{mín. local } f(3)=-26`, nota:''}
   ], res:R`Crece en $(-\infty,-1)\cup(3,\infty)$, decrece en $(-1,3)$. Máximo local $(-1,6)$ y mínimo local $(3,-26)$.`,
   lab:{f:'x^3-3x^2-9x+1', a:0, derivada:true, xMin:-4, xMax:6, yMin:-30, yMax:12}, ver:'Crecimiento'},
  {tipo:'des', q:R`Estudia la concavidad de $f(x)=x^4-6x^2$ y encuentra sus puntos de inflexión.`,
   pistas:[R`$f''(x)=12x^2-12$.`],
   pasos:[
     {tex:R`f''(x)=12(x-1)(x+1)`, nota:''},
     {tex:R`\begin{gathered}f''>0\text{ en }(-\infty,-1)\cup(1,\infty),\\ f''<0\text{ en }(-1,1)\end{gathered}`, nota:''},
     {tex:R`f(\pm1)=1-6=-5`, nota:'Cambia la concavidad en ±1.'}
   ], res:R`Cóncava hacia arriba en $(-\infty,-1)\cup(1,\infty)$, hacia abajo en $(-1,1)$. Inflexión en $(-1,-5)$ y $(1,-5)$.`,
   lab:{f:'x^4-6x^2', a:1, xMin:-3.5, xMax:3.5, yMin:-12, yMax:8}, ver:'Concavidad'},
  {tipo:'num', q:R`¿Cuál es el valor máximo absoluto de $f(x)=x^3-3x$ en $[0,2]$?`, ok:2, tol:0.001,
   pistas:[R`Compara $f$ en los puntos críticos que caen en el intervalo y en los bordes.`,R`$f'(x)=3x^2-3=0$ da $x=1$ dentro del intervalo.`],
   pasos:[
     {tex:R`f(0)=0\qquad f(1)=-2\qquad f(2)=8-6=2`, nota:''},
     {tex:R`\max=2\ \text{en }x=2`, nota:'El máximo está en un borde.'}
   ], lab:{f:'x^3-3x', a:1, xMin:-1, xMax:3, yMin:-3, yMax:4}, ver:'Máximos y mínimos'},
  {tipo:'alt', q:R`Si $f'(c)=0$ y $f''(c)=5$, ¿qué hay en $x=c$?`, op:['Un mínimo local','Un máximo local','Un punto de inflexión','No se puede saber'], ok:0,
   exp:R`Tangente horizontal y cóncava hacia arriba: la gráfica tiene forma de $\cup$ ahí, así que es mínimo.`, ver:'Máximos y mínimos'},
  {tipo:'des', q:R`Para $f(x)=x\,e^{-x}$, encuentra el máximo y el punto de inflexión.`,
   pistas:[R`$f'(x)=e^{-x}(1-x)$.`,R`$f''(x)=e^{-x}(x-2)$.`],
   pasos:[
     {tex:R`f'(x)=e^{-x}(1-x)=0\ \Rightarrow\ x=1,\quad f(1)=\frac1e`, nota:R`$f'$ pasa de $+$ a $-$: máximo.`},
     {tex:R`f''(x)=e^{-x}(x-2)=0\ \Rightarrow\ x=2,\quad f(2)=\frac2{e^2}`, nota:'Cambia de signo: inflexión.'}
   ], res:R`Máximo en $\left(1,\tfrac1e\right)$ e inflexión en $\left(2,\tfrac{2}{e^2}\right)$.`,
   lab:{f:'x e^(-x)', a:1, xMin:-1, xMax:6, yMin:-0.6, yMax:0.6}, ver:'Concavidad'},
  {tipo:'num', q:R`¿Cuál es el valor mínimo absoluto de $f(x)=x^2-4x+5$ en $[0,5]$?`, ok:1, tol:0.001,
   pistas:[R`El punto crítico es $x=2$. Compáralo con los bordes.`],
   pasos:[{tex:R`f(0)=5\qquad f(2)=1\qquad f(5)=10\ \Rightarrow\ \min=1`, nota:''}],
   lab:{f:'x^2-4x+5', a:2, xMin:-1, xMax:6, yMin:-1, yMax:11}, ver:'Máximos y mínimos'},
  {tipo:'alt', q:R`Para $f(x)=x^4$ se cumple $f'(0)=0$ y $f''(0)=0$. ¿Qué hay en $x=0$?`, op:['Un punto de inflexión','Un mínimo','Un máximo','Nada especial'], ok:1,
   exp:R`El criterio de la segunda derivada no decide. Con la primera: $f'(x)=4x^3$ pasa de $-$ a $+$, así que es mínimo. No es inflexión porque $f''=12x^2$ no cambia de signo.`,
   lab:{f:'x^4', a:0, xMin:-2, xMax:2, yMin:-1, yMax:4}, ver:'Concavidad'}
]);

registrarPractica('optimizacion',[
  {tipo:'num', q:R`Con 120 m de malla se cerca un terreno rectangular junto a un río (el lado del río no lleva malla). ¿Cuál es el área máxima?`, ok:1800, tol:0.5, unidad:'m²',
   pistas:[R`Si $x$ son los lados perpendiculares al río e $y$ el paralelo: $2x+y=120$.`,R`$A(x)=x(120-2x)$.`],
   pasos:[
     {tex:R`\begin{gathered}A(x)=120x-2x^2\\ \Rightarrow\ A'(x)=120-4x=0\ \Rightarrow\ x=30\end{gathered}`, nota:''},
     {tex:R`y=60,\qquad A=30\cdot60=1800`, nota:R`$A''=-4<0$: es máximo.`}
   ], lab:{f:'x(120-2x)', a:30, xMin:0, xMax:60, yMin:-100, yMax:2000}, ver:'Pasos'},
  {tipo:'num', q:R`Dos números positivos suman 20. ¿Cuál es el mayor producto posible?`, ok:100, tol:0.01,
   pistas:[R`$P(x)=x(20-x)$.`],
   pasos:[{tex:R`P'(x)=20-2x=0\ \Rightarrow\ x=10,\quad P=10\cdot10=100`, nota:''}],
   lab:{f:'x(20-x)', a:10, xMin:0, xMax:20, yMin:-5, yMax:110}, ver:'Pasos'},
  {tipo:'num', q:R`De una lámina cuadrada de 12 cm de lado se cortan cuadrados iguales de lado $x$ en las esquinas para armar una caja sin tapa. ¿Qué $x$ da el volumen máximo?`, ok:2, tol:0.001, unidad:'cm',
   pistas:[R`$V(x)=x(12-2x)^2$ con $0<x<6$.`,R`Al derivar puedes factorizar $(12-2x)$.`],
   pasos:[
     {tex:R`V'(x)=(12-2x)^2-4x(12-2x)=(12-2x)(12-6x)`, nota:''},
     {tex:R`x=2\ \ (x=6\text{ da volumen }0),\qquad V(2)=2\cdot8^2=128`, nota:''}
   ], lab:{f:'x(12-2x)^2', a:2, xMin:0, xMax:6, yMin:-10, yMax:150}, ver:'Pasos'},
  {tipo:'num', q:R`Una lata cilíndrica debe tener 1000 cm³. ¿Qué radio minimiza el material (área total)? Da dos decimales.`, ok:Math.cbrt(500/Math.PI), tol:0.02, unidad:'cm',
   pistas:[R`$\pi r^2h=1000$, así que $h=\frac{1000}{\pi r^2}$.`,R`$A(r)=2\pi r^2+2\pi rh=2\pi r^2+\frac{2000}{r}$.`],
   pasos:[
     {tex:R`A'(r)=4\pi r-\frac{2000}{r^2}=0\ \Rightarrow\ r^3=\frac{500}{\pi}`, nota:''},
     {tex:R`r=\sqrt[3]{\frac{500}\pi}\approx5{,}42`, nota:R`Ahí $h=2r$: la altura es igual al diámetro.`}
   ], lab:{f:'2pi x^2+2000/x', a:5.4, xMin:0, xMax:12, yMin:0, yMax:1200}, ver:'Pasos'},
  {tipo:'num', q:R`¿Qué punto de la curva $y=\sqrt x$ está más cerca del punto $(3,0)$? Escribe su coordenada $x$.`, ok:2.5, tol:0.001,
   pistas:[R`Minimiza el cuadrado de la distancia: $d^2=(x-3)^2+\left(\sqrt x\right)^2$.`],
   pasos:[
     {tex:R`D(x)=(x-3)^2+x\ \Rightarrow\ D'(x)=2(x-3)+1=0`, nota:''},
     {tex:R`x=\frac52`, nota:R`El punto es $\left(\frac52,\sqrt{\frac52}\right)$.`}
   ], lab:{f:'(x-3)^2+x', a:2.5, xMin:0, xMax:6, yMin:-1, yMax:10}, ver:'Pasos'},
  {tipo:'num', q:R`Un rectángulo tiene su base en el eje $x$ y sus dos vértices de arriba sobre la parábola $y=12-x^2$. ¿Cuál es su área máxima?`, ok:32, tol:0.01,
   pistas:[R`Si el vértice derecho es $(x,12-x^2)$, la base mide $2x$.`,R`$A(x)=2x(12-x^2)$.`],
   pasos:[
     {tex:R`\begin{gathered}A(x)=24x-2x^3\\ \Rightarrow\ A'(x)=24-6x^2=0\ \Rightarrow\ x=2\end{gathered}`, nota:''},
     {tex:R`A(2)=4\cdot8=32`, nota:''}
   ], lab:{f:'24x-2x^3', a:2, xMin:0, xMax:3.5, yMin:-5, yMax:40}, ver:'Pasos'}
]);
})();

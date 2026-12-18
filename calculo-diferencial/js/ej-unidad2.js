/* Ejercicios de la Unidad II · Derivadas. Formato en assets/app/practicar.js. */
(()=>{
const R=String.raw;

registrarPractica('derivada',[
  {tipo:'des', q:R`Usando la definición, calcula la derivada de $f(x)=x^2+3x$.`,
   pistas:[R`Escribe $f(x+h)=(x+h)^2+3(x+h)$ y réstale $f(x)$.`,R`Al desarrollar, todos los términos que quedan arriba tienen una $h$: sácala como factor.`],
   pasos:[
     {tex:R`f(x+h)-f(x)=x^2+2xh+h^2+3x+3h-x^2-3x=2xh+h^2+3h`, nota:''},
     {tex:R`\frac{2xh+h^2+3h}{h}=2x+h+3`, nota:'Se simplifica la h.'},
     {tex:R`f'(x)=\lim_{h\to0}(2x+h+3)=2x+3`, nota:''}
   ], res:R`$f'(x)=2x+3$`, lab:{f:'x^2+3x', a:1, derivada:true, xMin:-6, xMax:3, yMin:-4, yMax:8}, ver:'Definición'},
  {tipo:'des', q:R`Usando la definición, calcula la derivada de $f(x)=\dfrac1x$.`,
   pistas:[R`Resta las fracciones $\frac1{x+h}-\frac1x$ con denominador común.`,R`Arriba queda $-h$.`],
   pasos:[
     {tex:R`\frac1{x+h}-\frac1x=\frac{x-(x+h)}{x(x+h)}=\frac{-h}{x(x+h)}`, nota:''},
     {tex:R`\frac{1}{h}\cdot\frac{-h}{x(x+h)}=\frac{-1}{x(x+h)}\ \xrightarrow[h\to0]{}\ -\frac1{x^2}`, nota:''}
   ], res:R`$f'(x)=-\dfrac1{x^2}$`, lab:{f:'1/x', a:1, derivada:true, xMin:-4, xMax:4, yMin:-4, yMax:4}, ver:'Definición'},
  {tipo:'des', q:R`Encuentra la recta tangente a $f(x)=x^3-2x$ en $x=1$.`,
   pistas:[R`Necesitas el punto $(1,f(1))$ y la pendiente $f'(1)$.`,R`$f'(x)=3x^2-2$.`],
   pasos:[
     {tex:R`f(1)=1-2=-1\qquad f'(1)=3-2=1`, nota:''},
     {tex:R`y-(-1)=1\cdot(x-1)\ \Rightarrow\ y=x-2`, nota:'Punto pendiente.'}
   ], res:R`$y=x-2$`, lab:{f:'x^3-2x', a:1, xMin:-3, xMax:3, yMin:-4, yMax:4}, ver:'Recta tangente'},
  {tipo:'num', q:R`¿Cuál es la pendiente de la tangente a $f(x)=\sqrt x$ en $x=4$?`, ok:0.25, tol:0.002,
   pistas:[R`$\sqrt x=x^{1/2}$, así que $f'(x)=\frac12x^{-1/2}$.`],
   pasos:[{tex:R`f'(x)=\frac{1}{2\sqrt x}\ \Rightarrow\ f'(4)=\frac{1}{2\cdot2}=\frac14`, nota:''}],
   lab:{f:'sqrt(x)', a:4, xMin:-1, xMax:9, yMin:-1, yMax:4}, ver:'Recta tangente'},
  {tipo:'num', q:R`¿En qué valor de $x$ la tangente a $f(x)=x^2-6x+1$ es horizontal?`, ok:3, tol:0.001,
   pistas:[R`Tangente horizontal significa pendiente cero: $f'(x)=0$.`],
   pasos:[{tex:R`f'(x)=2x-6=0\ \Rightarrow\ x=3`, nota:''}],
   lab:{f:'x^2-6x+1', a:1, xMin:-1, xMax:7, yMin:-10, yMax:6}, ver:'Recta tangente'},
  {tipo:'des', q:R`Encuentra la recta tangente a $y=x^2$ que es paralela a la recta $y=4x-1$.`,
   pistas:[R`Paralela significa misma pendiente: la tangente tiene pendiente $4$.`,R`Iguala $y'=2x$ a $4$ para encontrar el punto.`],
   pasos:[
     {tex:R`2x=4\ \Rightarrow\ x=2,\quad y=4`, nota:R`El punto de tangencia es $(2,4)$.`},
     {tex:R`y-4=4(x-2)\ \Rightarrow\ y=4x-4`, nota:''}
   ], res:R`$y=4x-4$`, lab:{f:'x^2', a:2, xMin:-3, xMax:5, yMin:-2, yMax:12}, ver:'Recta tangente'},
  {tipo:'alt', q:R`¿Qué se puede decir de $f(x)=|x|$ en $x=0$?`, op:['Es continua pero no derivable','Es derivable pero no continua','Es continua y derivable','No es continua ni derivable'], ok:0,
   exp:R`No tiene saltos, así que es continua. Pero la pendiente por la izquierda es $-1$ y por la derecha $1$: en la punta no hay una sola tangente.`, ver:'Derivable implica continua'}
]);

registrarPractica('reglas',[
  {tipo:'des', q:R`Deriva $f(x)=3x^4-5x^2+2\sqrt x-7$.`,
   pistas:[R`Deriva término a término con $(x^n)'=nx^{n-1}$.`,R`$2\sqrt x=2x^{1/2}$ y la constante $-7$ se va.`],
   pasos:[
     {tex:R`(3x^4)'=12x^3\qquad(-5x^2)'=-10x\qquad(2x^{1/2})'=x^{-1/2}`, nota:''},
     {tex:R`f'(x)=12x^3-10x+\frac{1}{\sqrt x}`, nota:''}
   ], res:R`$12x^3-10x+\dfrac1{\sqrt x}$`, ver:'Derivadas básicas'},
  {tipo:'des', q:R`Deriva $f(x)=(x^2+1)\,e^x$.`,
   pistas:[R`Es un producto: $(uv)'=u'v+uv'$ con $u=x^2+1$, $v=e^x$.`],
   pasos:[
     {tex:R`f'(x)=2x\,e^x+(x^2+1)\,e^x`, nota:'Regla del producto.'},
     {tex:R`=e^x\left(x^2+2x+1\right)=e^x(x+1)^2`, nota:R`Se factoriza $e^x$.`}
   ], res:R`$e^x(x+1)^2$`, lab:{f:'(x^2+1)e^x', a:-1, derivada:true, xMin:-5, xMax:2, yMin:-1, yMax:5}, ver:'Producto y cociente'},
  {tipo:'des', q:R`Deriva $f(x)=\dfrac{x}{x^2+1}$.`,
   pistas:[R`Regla del cociente: $\frac{u'v-uv'}{v^2}$.`,R`$u'=1$ y $v'=2x$.`],
   pasos:[
     {tex:R`f'(x)=\frac{1\cdot(x^2+1)-x\cdot2x}{(x^2+1)^2}`, nota:''},
     {tex:R`=\frac{1-x^2}{(x^2+1)^2}`, nota:''}
   ], res:R`$\dfrac{1-x^2}{(x^2+1)^2}$`, lab:{f:'x/(x^2+1)', a:0, derivada:true, xMin:-5, xMax:5, yMin:-1.5, yMax:1.5}, ver:'Producto y cociente'},
  {tipo:'num', q:R`Si $f(x)=x\ln x$, ¿cuánto vale $f'(e)$?`, ok:2, tol:0.001,
   pistas:[R`Producto: $(x)'\ln x+x(\ln x)'$.`],
   pasos:[
     {tex:R`f'(x)=\ln x+x\cdot\frac1x=\ln x+1`, nota:''},
     {tex:R`f'(e)=1+1=2`, nota:''}
   ], lab:{f:'x ln(x)', a:2.7, derivada:true, xMin:-0.5, xMax:4, yMin:-1, yMax:4}, ver:'Producto y cociente'},
  {tipo:'des', q:R`Calcula $f''(x)$ si $f(x)=x^4-3x^3+x$.`,
   pistas:[R`Deriva una vez y luego deriva el resultado.`],
   pasos:[
     {tex:R`f'(x)=4x^3-9x^2+1`, nota:''},
     {tex:R`f''(x)=12x^2-18x`, nota:''}
   ], res:R`$f''(x)=12x^2-18x$`, ver:'Orden superior'},
  {tipo:'num', q:R`Un móvil tiene posición $s(t)=t^3-6t^2+9t$ (en metros, $t$ en segundos). ¿Cuál es su velocidad en $t=2$?`, ok:-3, tol:0.001, unidad:'m/s',
   pistas:[R`La velocidad es $s'(t)$.`],
   pasos:[
     {tex:R`s'(t)=3t^2-12t+9`, nota:''},
     {tex:R`s'(2)=12-24+9=-3`, nota:'El signo negativo dice que va hacia atrás.'}
   ], lab:{f:'x^3-6x^2+9x', a:2, derivada:true, xMin:-1, xMax:5, yMin:-4, yMax:7}, ver:'Orden superior'},
  {tipo:'alt', q:R`¿Cuál es la derivada de $\tan x$?`, op:[R`$\sec^2x$`,R`$\cot x$`,R`$-\sec^2x$`,R`$\frac{1}{1+x^2}$`], ok:0,
   exp:R`$\tan x=\frac{\sen x}{\cos x}$. Con la regla del cociente: $\frac{\cos^2x+\sen^2x}{\cos^2x}=\frac1{\cos^2x}=\sec^2x$.`, ver:'Derivadas básicas'}
]);

registrarPractica('cadena',[
  {tipo:'des', q:R`Deriva $f(x)=\left(3x^2-1\right)^5$.`,
   pistas:[R`Afuera hay una potencia $u^5$ y adentro $u=3x^2-1$.`,R`$(u^5)'=5u^4\cdot u'$.`],
   pasos:[{tex:R`f'(x)=5\left(3x^2-1\right)^4\cdot6x=30x\left(3x^2-1\right)^4`, nota:'Derivada de afuera por derivada de adentro.'}],
   res:R`$30x\left(3x^2-1\right)^4$`, ver:'La regla'},
  {tipo:'des', q:R`Deriva $f(x)=\sen\!\left(x^3\right)$.`,
   pistas:[R`La de afuera es el seno; la de adentro, $x^3$.`],
   pasos:[{tex:R`f'(x)=\cos\!\left(x^3\right)\cdot3x^2`, nota:''}],
   res:R`$3x^2\cos\!\left(x^3\right)$`, ver:'La regla'},
  {tipo:'num', q:R`Si $f(x)=\ln\!\left(x^2+4\right)$, ¿cuánto vale $f'(2)$?`, ok:0.5, tol:0.002,
   pistas:[R`$(\ln u)'=\frac{u'}{u}$.`],
   pasos:[
     {tex:R`f'(x)=\frac{2x}{x^2+4}`, nota:''},
     {tex:R`f'(2)=\frac{4}{8}=\frac12`, nota:''}
   ], lab:{f:'ln(x^2+4)', a:2, derivada:true, xMin:-5, xMax:5, yMin:-1, yMax:4}, ver:'Versiones de uso frecuente'},
  {tipo:'num', q:R`Si $f(x)=\sqrt{x^2+9}$, ¿cuánto vale $f'(4)$?`, ok:0.8, tol:0.002,
   pistas:[R`$(\sqrt u)'=\frac{u'}{2\sqrt u}$.`],
   pasos:[
     {tex:R`f'(x)=\frac{2x}{2\sqrt{x^2+9}}=\frac{x}{\sqrt{x^2+9}}`, nota:''},
     {tex:R`f'(4)=\frac{4}{\sqrt{25}}=\frac45`, nota:''}
   ], lab:{f:'sqrt(x^2+9)', a:4, derivada:true, xMin:-6, xMax:6, yMin:-1, yMax:8}, ver:'Versiones de uso frecuente'},
  {tipo:'des', q:R`Deriva $f(x)=\sen^2(2x)$.`,
   pistas:[R`Hay tres capas: el cuadrado, el seno y $2x$.`,R`$(u^2)'=2u\,u'$ con $u=\sen 2x$, y $u'=2\cos2x$.`],
   pasos:[
     {tex:R`f'(x)=2\sen(2x)\cdot\cos(2x)\cdot2`, nota:'Una derivada por capa.'},
     {tex:R`=4\sen(2x)\cos(2x)=2\sen(4x)`, nota:R`Usando $2\sen\alpha\cos\alpha=\sen2\alpha$.`}
   ], res:R`$4\sen(2x)\cos(2x)=2\sen(4x)$`, ver:'La regla'},
  {tipo:'des', q:R`Deriva $y=x^{\sen x}$ (con $x>0$).`,
   pistas:[R`La variable está en la base y en el exponente: toma logaritmo a ambos lados.`,R`$\ln y=\sen x\cdot\ln x$. Deriva con la regla del producto.`],
   pasos:[
     {tex:R`\ln y=\sen x\,\ln x`, nota:''},
     {tex:R`\frac{y'}{y}=\cos x\,\ln x+\frac{\sen x}{x}`, nota:'Se deriva ambos lados.'},
     {tex:R`y'=x^{\sen x}\left(\cos x\,\ln x+\frac{\sen x}{x}\right)`, nota:''}
   ], res:R`$x^{\sen x}\left(\cos x\ln x+\dfrac{\sen x}{x}\right)$`, ver:'Derivación logarítmica'},
  {tipo:'alt', q:R`¿Cuál es la derivada de $e^{3x}$?`, op:[R`$e^{3x}$`,R`$3e^{3x}$`,R`$3x\,e^{3x-1}$`,R`$e^{3}$`], ok:1,
   exp:R`La exponencial queda igual y se multiplica por la derivada del exponente, que es $3$.`, ver:'Versiones de uso frecuente'}
]);

registrarPractica('implicita',[
  {tipo:'des', q:R`Encuentra la tangente a la circunferencia $x^2+y^2=25$ en el punto $(3,4)$.`,
   pistas:[R`Deriva implícitamente: $(y^2)'=2y\,y'$.`,R`Despeja $y'$ y reemplaza el punto.`],
   pasos:[
     {tex:R`2x+2y\,y'=0\ \Rightarrow\ y'=-\frac xy`, nota:''},
     {tex:R`y'(3,4)=-\frac34`, nota:''},
     {tex:R`y-4=-\frac34(x-3)\ \Rightarrow\ y=-\frac34x+\frac{25}4`, nota:''}
   ], res:R`$y=-\tfrac34x+\tfrac{25}{4}$`, lab:{f:'sqrt(25-x^2)', a:3, xMin:-6, xMax:6, yMin:-2, yMax:8}, ver:'Tangente a una curva implícita'},
  {tipo:'num', q:R`En la curva $x^3+y^3=6xy$, ¿cuál es la pendiente de la tangente en $(3,3)$?`, ok:-1, tol:0.001,
   pistas:[R`El lado derecho es un producto: $(6xy)'=6y+6x\,y'$.`,R`Junta los términos con $y'$ a un lado.`],
   pasos:[
     {tex:R`3x^2+3y^2y'=6y+6x\,y'`, nota:''},
     {tex:R`\begin{gathered}y'\left(3y^2-6x\right)=6y-3x^2\\ \Rightarrow\ y'=\frac{2y-x^2}{y^2-2x}\end{gathered}`, nota:''},
     {tex:R`y'(3,3)=\frac{6-9}{9-6}=-1`, nota:''}
   ], ver:'El procedimiento'},
  {tipo:'num', q:R`Si $xy=6$, ¿cuánto vale $y'$ en el punto $(2,3)$?`, ok:-1.5, tol:0.001,
   pistas:[R`$(xy)'=y+x\,y'$.`],
   pasos:[
     {tex:R`y+x\,y'=0\ \Rightarrow\ y'=-\frac yx`, nota:''},
     {tex:R`y'(2,3)=-\frac32`, nota:''}
   ], lab:{f:'6/x', a:2, xMin:-1, xMax:7, yMin:-1, yMax:7}, ver:'El procedimiento'},
  {tipo:'des', q:R`Encuentra $y'$ si $x^2-xy+y^2=3$.`,
   pistas:[R`El término $-xy$ se deriva con el producto: $-(y+x\,y')$.`],
   pasos:[
     {tex:R`2x-y-x\,y'+2y\,y'=0`, nota:''},
     {tex:R`y'(2y-x)=y-2x\ \Rightarrow\ y'=\frac{y-2x}{2y-x}`, nota:''}
   ], res:R`$y'=\dfrac{y-2x}{2y-x}$`, ver:'El procedimiento'},
  {tipo:'des', q:R`¿En qué puntos de $x^2+xy+y^2=3$ la tangente es horizontal?`,
   pistas:[R`Primero encuentra $y'$. La tangente es horizontal cuando el numerador de $y'$ es cero.`,R`Te va a quedar $y=-2x$. Reemplázalo en la ecuación de la curva.`],
   pasos:[
     {tex:R`2x+y+x\,y'+2y\,y'=0\ \Rightarrow\ y'=-\frac{2x+y}{x+2y}`, nota:''},
     {tex:R`2x+y=0\ \Rightarrow\ y=-2x`, nota:''},
     {tex:R`x^2-2x^2+4x^2=3\ \Rightarrow\ x=\pm1`, nota:''}
   ], res:R`$(1,-2)$ y $(-1,2)$`, ver:'Tangente a una curva implícita'},
  {tipo:'alt', q:R`Derivando respecto de $x$, ¿cuánto es $\dfrac{d}{dx}\left(y^2\right)$?`, op:[R`$2y$`,R`$2y\,y'$`,R`$2x$`,R`$y'^2$`], ok:1,
   exp:R`$y$ es función de $x$, así que se aplica la regla de la cadena: $2y$ por la derivada de adentro, $y'$.`, ver:'El procedimiento'}
]);
})();

/* Ejercicios de Ecuaciones Diferenciales. Formato en assets/app/practicar.js. */
(()=>{
const R=String.raw, E=Math.E;

/* ---------------- Unidad I ---------------- */
registrarPractica('intro',[
  {tipo:'alt', q:R`¿Cuál es el orden de $y'''+x^2(y')^4=\operatorname{sen}x$?`, op:[R`3`,R`4`,R`2`,R`1`], ok:0,
   pistas:[R`El orden lo da la derivada más alta, no la potencia.`], pasos:[{tex:R`y'''\ \Rightarrow\ \text{orden }3`, nota:'El exponente 4 afecta a y′, pero no cambia el orden.'}], ver:'Clasificar'},
  {tipo:'alt', q:R`¿Cuál de estas ecuaciones es lineal?`, op:[R`$x^2y''+xy'+y=e^x$`,R`$y''+y\,y'=0$`,R`$y'=\operatorname{sen}y$`,R`$y''+y^2=x$`], ok:0,
   pistas:[R`Busca productos entre $y$ y sus derivadas, potencias de $y$ o funciones de $y$.`],
   pasos:[{tex:R`x^2y''+xy'+y=e^x`, nota:'Los coeficientes pueden depender de x. Lo que no puede pasar es y·y′, y² o sen y.'}], ver:'Clasificar'},
  {tipo:'alt', q:R`¿Es $y=e^{2x}$ solución de $y''-3y'+2y=0$?`, op:[R`Sí`,R`No`], ok:0,
   pistas:[R`Reemplaza $y$, $y'=2e^{2x}$ e $y''=4e^{2x}$.`], pasos:[{tex:R`4e^{2x}-6e^{2x}+2e^{2x}=0`, nota:'Se cumple para todo x.'}], ver:'Clasificar'},
  {tipo:'num', q:R`La familia $y=Ce^{3x}$ resuelve $y'=3y$. ¿Qué valor de $C$ cumple $y(0)=5$?`, ok:5, tol:0.001,
   pistas:[R`Evalúa en $x=0$.`], pasos:[{tex:R`y(0)=Ce^0=C=5`, nota:''}], ver:'Problema de valor inicial'},
  {tipo:'alt', q:R`Para $y'=\sqrt{y}$ con $y(0)=0$, ¿garantiza el teorema de existencia y unicidad una solución única?`, op:[R`No, porque $\partial f/\partial y$ no es continua en $y=0$`,R`Sí, porque $f$ es continua`,R`Sí, porque la ecuación es separable`,R`No, porque no existe solución`], ok:0,
   pistas:[R`Calcula $\partial f/\partial y$ para $f=\sqrt y$.`],
   pasos:[{tex:R`\frac{\partial f}{\partial y}=\frac{1}{2\sqrt y}`, nota:'No es continua en y = 0. De hecho y = 0 e y = x²/4 son dos soluciones distintas con y(0) = 0.'}], ver:'Problema de valor inicial'},
]);

registrarPractica('separables',[
  {tipo:'des', q:R`Resuelve $y'=xy$ con $y(0)=2$.`,
   pistas:[R`Separa: $\dfrac{dy}{y}=x\,dx$.`],
   pasos:[{tex:R`\ln|y|=\frac{x^2}{2}+C\ \Rightarrow\ y=Ae^{x^2/2}`, nota:''},{tex:R`y(0)=A=2`, nota:''}],
   res:R`$y=2e^{x^2/2}$`, lab:{modo:'campo', f:'x*y', texto:'x·y', x0:0, y0:2, xf:1, ventana:[-2,2,-1,6]}, ver:'El método'},
  {tipo:'num', q:R`Si $y'=xy$ e $y(0)=2$, ¿cuánto vale $y(1)$?`, ok:2*Math.exp(0.5), tol:0.005,
   pistas:[R`La solución es $y=2e^{x^2/2}$.`], pasos:[{tex:R`y(1)=2e^{1/2}\approx3{,}2974`, nota:''}],
   lab:{modo:'campo', f:'x*y', texto:'x·y', x0:0, y0:2, xf:1, h:0.25, ventana:[-2,2,-1,6]}, ver:'Ejemplo'},
  {tipo:'des', q:R`Resuelve $\dfrac{dy}{dx}=\dfrac{x}{y}$ con $y(0)=3$.`,
   pistas:[R`$y\,dy=x\,dx$.`],
   pasos:[{tex:R`\frac{y^2}{2}=\frac{x^2}{2}+C\ \Rightarrow\ y^2=x^2+K`, nota:''},{tex:R`9=0+K\ \Rightarrow\ y=\sqrt{x^2+9}`, nota:'Se toma la raíz positiva porque y(0) = 3 > 0.'}],
   res:R`$y=\sqrt{x^2+9}$`, ver:'El método'},
  {tipo:'num', q:R`Resuelve $y'=y^2$ con $y(0)=1$. ¿En qué valor de $x$ la solución se va a infinito?`, ok:1, tol:0.001,
   pistas:[R`$\dfrac{dy}{y^2}=dx\ \Rightarrow\ -\dfrac1y=x+C$.`],
   pasos:[{tex:R`-\frac1y=x-1\ \Rightarrow\ y=\frac{1}{1-x}`, nota:''},{tex:R`x\to1`, nota:'La solución explota en un tiempo finito, aunque la ecuación se vea inofensiva.'}],
   lab:{modo:'campo', f:'y^2', texto:'y²', x0:0, y0:1, xf:0.5, ventana:[-2,1.5,-1,6]}, ver:'El método'},
  {tipo:'alt', q:R`Al separar $y'=x(y-4)$ dividiendo por $y-4$, ¿qué solución se puede perder?`, op:[R`$y=4$`,R`$y=0$`,R`$x=0$`,R`Ninguna`], ok:0,
   pistas:[R`¿Para qué $y$ es cero lo que divides?`], pasos:[{tex:R`y-4=0\ \Rightarrow\ y\equiv4`, nota:'Es una solución constante (de equilibrio) y cumple la ecuación.'}], ver:'El método'},
]);

registrarPractica('lineales',[
  {tipo:'des', q:R`Resuelve $y'+2y=4$ con $y(0)=0$.`,
   pistas:[R`$\mu=e^{2x}$.`,R`$(e^{2x}y)'=4e^{2x}$.`],
   pasos:[{tex:R`e^{2x}y=2e^{2x}+C\ \Rightarrow\ y=2+Ce^{-2x}`, nota:''},{tex:R`0=2+C\ \Rightarrow\ y=2-2e^{-2x}`, nota:''}],
   res:R`$y=2-2e^{-2x}$`, lab:{modo:'campo', f:'4-2y', texto:'4 − 2y', x0:0, y0:0, xf:1, ventana:[-0.5,3,-1,4]}, ver:'Factor integrante'},
  {tipo:'num', q:R`Con $y'+2y=4$ e $y(0)=0$, ¿a qué valor tiende $y$ cuando $x\to\infty$?`, ok:2, tol:0.001,
   pistas:[R`La solución es $y=2-2e^{-2x}$.`], pasos:[{tex:R`e^{-2x}\to0\ \Rightarrow\ y\to2`, nota:'También se ve en el campo: y = 2 es el equilibrio, donde y′ = 0.'}],
   lab:{modo:'campo', f:'4-2y', texto:'4 − 2y', x0:0, y0:0, xf:3, ventana:[-0.5,3,-1,4]}, ver:'Factor integrante'},
  {tipo:'alt', q:R`¿Cuál es el factor integrante de $xy'+2y=x^2$ (con $x>0$)?`, op:[R`$x^2$`,R`$e^{2x}$`,R`$x$`,R`$e^{x^2}$`], ok:0,
   pistas:[R`Primero divide por $x$: $y'+\dfrac2x y=x$.`], pasos:[{tex:R`\mu=e^{\int 2/x\,dx}=e^{2\ln x}=x^2`, nota:''}], ver:'Factor integrante'},
  {tipo:'des', q:R`Resuelve $xy'+2y=x^2$ para $x>0$.`,
   pistas:[R`Con $\mu=x^2$ queda $(x^2y)'=x^3$.`],
   pasos:[{tex:R`x^2y=\frac{x^4}{4}+C`, nota:''},{tex:R`y=\frac{x^2}{4}+\frac{C}{x^2}`, nota:''}], res:R`$y=\dfrac{x^2}{4}+\dfrac{C}{x^2}$`, ver:'Factor integrante'},
  {tipo:'num', q:R`Resuelve $y'-y=e^{x}$ con $y(0)=1$ y calcula $y(1)$.`, ok:2*E, tol:0.005,
   pistas:[R`$\mu=e^{-x}$ y $(e^{-x}y)'=1$.`],
   pasos:[{tex:R`e^{-x}y=x+C\ \Rightarrow\ y=(x+1)e^x`, nota:'Con y(0) = 1 sale C = 1.'},{tex:R`y(1)=2e\approx5{,}4366`, nota:''}],
   lab:{modo:'campo', f:'y+exp(x)', texto:'y + eˣ', x0:0, y0:1, xf:1, h:0.25, ventana:[-1,1.5,-1,7]}, ver:'Factor integrante'},
]);

registrarPractica('exactas',[
  {tipo:'alt', q:R`¿Es exacta $(2xy+3)\,dx+(x^2+4y)\,dy=0$?`, op:[R`Sí`,R`No`], ok:0,
   pistas:[R`Compara $M_y$ con $N_x$.`], pasos:[{tex:R`M_y=2x,\qquad N_x=2x`, nota:'Son iguales.'}], ver:'Criterio y solución'},
  {tipo:'des', q:R`Resuelve $(2xy+3)\,dx+(x^2+4y)\,dy=0$.`,
   pistas:[R`Integra $M$ en $x$: $F=x^2y+3x+h(y)$.`,R`Deriva en $y$ y compara con $N$.`],
   pasos:[{tex:R`F_y=x^2+h'(y)=x^2+4y\ \Rightarrow\ h=2y^2`, nota:''},{tex:R`F=x^2y+3x+2y^2`, nota:''}], res:R`$x^2y+3x+2y^2=C$`, ver:'Criterio y solución'},
  {tipo:'num', q:R`Para $(2xy+3)\,dx+(x^2+4y)\,dy=0$ con $y(1)=1$, ¿cuánto vale la constante $C$ de $x^2y+3x+2y^2=C$?`, ok:6, tol:0.001,
   pistas:[R`Reemplaza $x=1$, $y=1$.`], pasos:[{tex:R`1+3+2=6`, nota:''}], ver:'Criterio y solución'},
  {tipo:'alt', q:R`$(3xy+y^2)\,dx+(x^2+xy)\,dy=0$ no es exacta. ¿Qué factor integrante la vuelve exacta?`, op:[R`$\mu=x$`,R`$\mu=y$`,R`$\mu=e^x$`,R`$\mu=1/x$`], ok:0,
   pistas:[R`$M_y=3x+2y$ y $N_x=2x+y$.`,R`Calcula $\dfrac{M_y-N_x}{N}$.`],
   pasos:[{tex:R`\frac{(3x+2y)-(2x+y)}{x^2+xy}=\frac{x+y}{x(x+y)}=\frac1x`, nota:'Solo depende de x.'},{tex:R`\mu=e^{\int dx/x}=x`, nota:''}], ver:'Si no es exacta'},
  {tipo:'num', q:R`¿Qué valor de $k$ hace exacta a $(y^2+kxy)\,dx+(2xy+x^2)\,dy=0$?`, ok:2, tol:0.001,
   pistas:[R`$M_y=2y+kx$ y $N_x=2y+2x$.`], pasos:[{tex:R`2y+kx=2y+2x\ \Rightarrow\ k=2`, nota:''}], ver:'Criterio y solución'},
]);

registrarPractica('sustituciones',[
  {tipo:'alt', q:R`¿Qué sustitución conviene para $y'=\dfrac{x^2+y^2}{xy}$?`, op:[R`$y=vx$`,R`$w=y^{-1}$`,R`$w=y^2$`,R`$u=x+y$`], ok:0,
   pistas:[R`Divide arriba y abajo por $x^2$.`], pasos:[{tex:R`y'=\frac{1+(y/x)^2}{y/x}`, nota:'Solo depende de y/x, así que es homogénea.'}], ver:'Homogénea'},
  {tipo:'des', q:R`Resuelve $y'=\dfrac{x^2+y^2}{xy}$ con la sustitución $y=vx$.`,
   pistas:[R`$v+xv'=\dfrac{1+v^2}{v}=\dfrac1v+v$.`],
   pasos:[{tex:R`xv'=\frac1v\ \Rightarrow\ v\,dv=\frac{dx}{x}`, nota:''},{tex:R`\frac{v^2}{2}=\ln|x|+C\ \Rightarrow\ y^2=2x^2(\ln|x|+C)`, nota:''}],
   res:R`$y^2=2x^2(\ln|x|+C)$`, ver:'Homogénea'},
  {tipo:'alt', q:R`En la ecuación de Bernoulli $y'+y=xy^3$, ¿qué cambio de variable la vuelve lineal?`, op:[R`$w=y^{-2}$`,R`$w=y^3$`,R`$w=y^{-3}$`,R`$y=vx$`], ok:0,
   pistas:[R`$w=y^{1-n}$ con $n=3$.`], pasos:[{tex:R`w=y^{1-3}=y^{-2}`, nota:''}], ver:'Bernoulli'},
  {tipo:'des', q:R`Con $w=y^{-2}$, ¿en qué ecuación lineal se transforma $y'+y=xy^3$?`,
   pistas:[R`$w'+(1-n)Pw=(1-n)Q$ con $n=3$, $P=1$, $Q=x$.`],
   pasos:[{tex:R`w'-2w=-2x`, nota:'Ahora se resuelve con el factor integrante e^(−2x).'}], res:R`$w'-2w=-2x$`, ver:'Bernoulli'},
  {tipo:'num', q:R`En la ecuación de Bernoulli $y'+P(x)y=Q(x)y^n$, ¿para qué valor de $n$ distinto de 0 la ecuación ya es lineal?`, ok:1, tol:0,
   pistas:[R`Si $n=1$, el lado derecho es $Q y$.`], pasos:[{tex:R`y'+(P-Q)y=0`, nota:'Con n = 1 basta pasar el término al otro lado.'}], ver:'Bernoulli'},
]);

registrarPractica('modelos',[
  {tipo:'num', q:R`Una población crece según $P'=kP$. Se duplica en 5 años. ¿Cuánto vale $k$?`, ok:Math.log(2)/5, tol:0.0005,
   pistas:[R`$2P_0=P_0e^{5k}$.`], pasos:[{tex:R`e^{5k}=2\ \Rightarrow\ k=\frac{\ln2}{5}\approx0{,}1386`, nota:''}], ver:'Los clásicos'},
  {tipo:'num', q:R`Un isótopo tiene vida media de 10 años. ¿Qué fracción queda después de 25 años?`, ok:Math.pow(0.5,2.5), tol:0.001,
   pistas:[R`Queda $(1/2)^{t/10}$.`], pasos:[{tex:R`\left(\tfrac12\right)^{2{,}5}\approx0{,}1768`, nota:''}], ver:'Los clásicos'},
  {tipo:'num', q:R`Un café a 90 °C se deja en una pieza a 20 °C. A los 10 minutos está a 60 °C. ¿A qué temperatura está a los 20 minutos?`, ok:20+70*(40/70)**2, tol:0.05, unidad:'°C',
   pistas:[R`$T=20+70e^{-kt}$.`,R`A los 10 min, $e^{-10k}=\tfrac{40}{70}=\tfrac47$.`],
   pasos:[{tex:R`T(20)=20+70\left(\tfrac47\right)^2=20+\frac{160}{7}\approx42{,}86`, nota:''}], ver:'Los clásicos'},
  {tipo:'num', q:R`Un estanque tiene 100 L de agua pura. Entra salmuera con 2 g/L a 5 L/min y sale mezcla a 5 L/min. ¿Cuántos gramos de sal hay a los 20 minutos?`, ok:200*(1-Math.exp(-1)), tol:0.1, unidad:'g',
   pistas:[R`$A'=10-\dfrac{5A}{100}$ y $A(0)=0$.`],
   pasos:[{tex:R`A=200\left(1-e^{-t/20}\right)`, nota:'El equilibrio es 200 g, cuando la concentración del estanque iguala la que entra.'},{tex:R`A(20)=200(1-e^{-1})\approx126{,}4`, nota:''}],
   lab:{modo:'campo', f:'10-0.05y', texto:'10 − 0,05y', x0:0, y0:0, xf:20, h:1, ventana:[0,80,0,250]}, ver:'Mezclas'},
  {tipo:'num', q:R`En la logística $P'=0{,}5P\left(1-\dfrac{P}{1000}\right)$ con $P(0)=100$, ¿cuánto vale $P$ en $t=4$?`, ok:1000/(1+9*Math.exp(-2)), tol:0.5,
   pistas:[R`$P=\dfrac{K}{1+Ae^{-rt}}$ con $A=\dfrac{1000-100}{100}=9$.`], pasos:[{tex:R`P(4)=\frac{1000}{1+9e^{-2}}\approx450{,}9`, nota:''}],
   lab:{modo:'campo', f:'0.5y(1-y/1000)', texto:'0,5y(1 − y/1000)', x0:0, y0:100, xf:4, h:0.5, ventana:[0,20,0,1200]}, ver:'Los clásicos'},
]);

registrarPractica('euler',[
  {tipo:'num', q:R`Usa Euler con $h=0{,}1$ para $y'=x+y$, $y(0)=1$. ¿Cuánto vale $y_1$?`, ok:1.1, tol:0.0005,
   pistas:[R`$y_1=y_0+h\,f(x_0,y_0)$.`], pasos:[{tex:R`y_1=1+0{,}1\,(0+1)=1{,}1`, nota:''}],
   lab:{modo:'campo', f:'x+y', texto:'x + y', x0:0, y0:1, xf:0.2, h:0.1, ventana:[-1,1,-1,3]}, ver:'La fórmula'},
  {tipo:'num', q:R`Sigue con Euler ($h=0{,}1$, $y'=x+y$, $y(0)=1$). ¿Cuánto vale $y_2\approx y(0{,}2)$?`, ok:1.22, tol:0.0005,
   pistas:[R`$x_1=0{,}1$ e $y_1=1{,}1$.`], pasos:[{tex:R`y_2=1{,}1+0{,}1\,(0{,}1+1{,}1)=1{,}22`, nota:'La solución exacta es 2eˣ − x − 1, que en 0,2 da 1,2428. Euler queda por debajo porque la solución es convexa.'}],
   lab:{modo:'campo', f:'x+y', texto:'x + y', x0:0, y0:1, xf:0.2, h:0.1, ventana:[-1,1,-1,3]}, ver:'La fórmula'},
  {tipo:'num', q:R`Usa Euler con $h=0{,}5$ para $y'=-2y$, $y(0)=1$. ¿Cuánto vale la aproximación de $y(1)$?`, ok:0, tol:0.0005,
   pistas:[R`Cada paso multiplica por $1+h(-2)$.`], pasos:[{tex:R`y_{n+1}=y_n(1-2\cdot0{,}5)=0`, nota:'Con este paso Euler da 0 de inmediato. La solución real es e⁻² ≈ 0,135: un paso grande puede dar resultados malos.'}],
   lab:{modo:'campo', f:'-2y', texto:'−2y', x0:0, y0:1, xf:1, h:0.5, ventana:[-0.5,3,-0.5,1.5]}, ver:'La fórmula'},
  {tipo:'alt', q:R`Si el error de Euler en $x=1$ es 0,08 con $h=0{,}1$, ¿qué error esperas con $h=0{,}05$?`, op:[R`Cerca de 0,04`,R`Cerca de 0,02`,R`Cerca de 0,16`,R`El mismo`], ok:0,
   pistas:[R`El error global de Euler es proporcional a $h$.`], pasos:[{tex:R`E\approx Ch\ \Rightarrow\ \tfrac12E`, nota:'Por eso se dice que Euler es de orden 1.'}], ver:'La fórmula'},
]);

/* ---------------- Unidad II ---------------- */
registrarPractica('caracteristica',[
  {tipo:'des', q:R`Resuelve $y''-5y'+6y=0$.`,
   pistas:[R`$r^2-5r+6=0$.`], pasos:[{tex:R`(r-2)(r-3)=0`, nota:''},{tex:R`y=C_1e^{2x}+C_2e^{3x}`, nota:''}], res:R`$y=C_1e^{2x}+C_2e^{3x}$`,
   lab:{modo:'segundo', a:1, b:-5, c:6, y0:1, v0:0, T:1.5}, ver:'Los tres casos'},
  {tipo:'des', q:R`Resuelve $y''+4y'+4y=0$ con $y(0)=1$, $y'(0)=0$.`,
   pistas:[R`$r^2+4r+4=(r+2)^2$: raíz doble.`],
   pasos:[{tex:R`y=(C_1+C_2x)e^{-2x}`, nota:''},{tex:R`y(0)=C_1=1,\quad y'(0)=-2C_1+C_2=0\Rightarrow C_2=2`, nota:''}], res:R`$y=(1+2x)e^{-2x}$`,
   lab:{modo:'segundo', a:1, b:4, c:4, y0:1, v0:0, T:5}, ver:'Los tres casos'},
  {tipo:'des', q:R`Resuelve $y''+2y'+5y=0$.`,
   pistas:[R`$r=\dfrac{-2\pm\sqrt{4-20}}{2}$.`], pasos:[{tex:R`r=-1\pm2i`, nota:''},{tex:R`y=e^{-x}(C_1\cos2x+C_2\operatorname{sen}2x)`, nota:''}],
   res:R`$y=e^{-x}(C_1\cos2x+C_2\operatorname{sen}2x)$`, lab:{modo:'segundo', a:1, b:2, c:5, y0:1, v0:0, T:8}, ver:'Los tres casos'},
  {tipo:'num', q:R`Resuelve $y''+9y=0$ con $y(0)=0$, $y'(0)=6$. ¿Cuánto vale la amplitud de la oscilación?`, ok:2, tol:0.001,
   pistas:[R`$y=C_1\cos3x+C_2\operatorname{sen}3x$.`], pasos:[{tex:R`C_1=0,\quad 3C_2=6\Rightarrow y=2\operatorname{sen}3x`, nota:''}],
   lab:{modo:'segundo', a:1, b:0, c:9, y0:0, v0:6, T:6}, ver:'Los tres casos'},
  {tipo:'des', q:R`Resuelve la ecuación de Euler-Cauchy $x^2y''-2xy'+2y=0$ para $x>0$.`,
   pistas:[R`Con $y=x^m$: $m(m-1)-2m+2=0$.`], pasos:[{tex:R`m^2-3m+2=0\Rightarrow m=1,\ 2`, nota:''},{tex:R`y=C_1x+C_2x^2`, nota:''}], res:R`$y=C_1x+C_2x^2$`, ver:'Euler-Cauchy y reducción de orden'},
  {tipo:'num', q:R`Calcula el wronskiano $W(e^{x},e^{2x})$ en $x=0$.`, ok:1, tol:0.001,
   pistas:[R`$W=y_1y_2'-y_1'y_2$.`], pasos:[{tex:R`W=e^x\cdot2e^{2x}-e^x\cdot e^{2x}=e^{3x}`, nota:''},{tex:R`W(0)=1`, nota:'No es cero, así que son independientes.'}], ver:'Euler-Cauchy y reducción de orden'},
]);

registrarPractica('particular',[
  {tipo:'num', q:R`Para $y''-y=2$, la particular es constante, $y_p=A$. ¿Cuánto vale $A$?`, ok:-2, tol:0.001,
   pistas:[R`Reemplaza $y_p=A$: $y_p''=0$.`], pasos:[{tex:R`0-A=2\ \Rightarrow\ A=-2`, nota:''}], ver:'Coeficientes indeterminados'},
  {tipo:'num', q:R`Para $y''+y=3e^{2x}$, prueba $y_p=Ae^{2x}$. ¿Cuánto vale $A$?`, ok:0.6, tol:0.001,
   pistas:[R`$y_p''=4Ae^{2x}$.`], pasos:[{tex:R`4A+A=3\ \Rightarrow\ A=\tfrac35`, nota:''}], ver:'Coeficientes indeterminados'},
  {tipo:'alt', q:R`Para $y''-3y'+2y=e^{x}$, ¿qué forma tiene $y_p$?`, op:[R`$Axe^{x}$`,R`$Ae^{x}$`,R`$Ax^2e^{x}$`,R`$A\cos x+B\operatorname{sen}x$`], ok:0,
   pistas:[R`Las raíces características son 1 y 2.`], pasos:[{tex:R`e^x\ \text{ya es solución de la homogénea}`, nota:'Por la regla de duplicación se multiplica por x.'}], ver:'Coeficientes indeterminados'},
  {tipo:'des', q:R`Encuentra $y_p$ para $y''+y'=\cos x$.`,
   pistas:[R`Prueba $y_p=A\cos x+B\operatorname{sen}x$.`],
   pasos:[{tex:R`y_p''+y_p'=(-A+B)\cos x+(-A-B)\operatorname{sen}x`, nota:''},{tex:R`-A+B=1,\ -A-B=0\Rightarrow A=-\tfrac12,\ B=\tfrac12`, nota:''}],
   res:R`$y_p=\tfrac12(\operatorname{sen}x-\cos x)$`, ver:'Coeficientes indeterminados'},
  {tipo:'des', q:R`Usa variación de parámetros para hallar $y_p$ en $y''+y=\sec x$.`,
   pistas:[R`$y_1=\cos x$, $y_2=\operatorname{sen}x$ y $W=1$.`],
   pasos:[{tex:R`u_1=-\int\operatorname{sen}x\sec x\,dx=\ln|\cos x|`, nota:''},{tex:R`u_2=\int\cos x\sec x\,dx=x`, nota:''},{tex:R`y_p=\cos x\ln|\cos x|+x\operatorname{sen}x`, nota:''}],
   res:R`$y_p=\cos x\ln|\cos x|+x\operatorname{sen}x$`, ver:'Variación de parámetros'},
]);

registrarPractica('vibraciones',[
  {tipo:'alt', q:R`Un resorte tiene $m=1$, $k=4$ y $c=5$. ¿Qué régimen tiene?`, op:[R`Sobreamortiguado`,R`Crítico`,R`Subamortiguado`,R`Sin amortiguar`], ok:0,
   pistas:[R`Compara $c^2$ con $4mk$.`], pasos:[{tex:R`c^2=25>4mk=16`, nota:'Vuelve al equilibrio sin oscilar.'}], lab:{modo:'segundo', a:1, b:5, c:4, y0:1, v0:0, T:8}, ver:'El modelo'},
  {tipo:'num', q:R`Con $m=1$ y $k=4$, ¿qué amortiguamiento $c$ da el caso crítico?`, ok:4, tol:0.001,
   pistas:[R`$c^2=4mk$.`], pasos:[{tex:R`c=\sqrt{16}=4`, nota:''}], lab:{modo:'segundo', a:1, b:4, c:4, y0:1, v0:0, T:8}, ver:'El modelo'},
  {tipo:'num', q:R`Una masa de 2 kg cuelga de un resorte con $k=50$ N/m, sin amortiguar. ¿Cuál es su frecuencia angular $\omega_0$?`, ok:5, tol:0.001, unidad:'rad/s',
   pistas:[R`$\omega_0=\sqrt{k/m}$.`], pasos:[{tex:R`\sqrt{50/2}=5`, nota:'El período es 2π/5 ≈ 1,26 s.'}], lab:{modo:'segundo', a:2, b:0, c:50, y0:1, v0:0, T:5}, ver:'El modelo'},
  {tipo:'num', q:R`Para $x''+9x=\cos\omega t$ sin amortiguar, ¿qué $\omega$ produce resonancia?`, ok:3, tol:0.001,
   pistas:[R`Resonancia cuando $\omega=\omega_0$.`], pasos:[{tex:R`\omega_0=\sqrt9=3`, nota:''}], lab:{modo:'segundo', a:1, b:0, c:9, y0:0, v0:0, forz:'cos', F:1, w:3, T:20}, ver:'Resonancia'},
  {tipo:'alt', q:R`En el caso subamortiguado, ¿qué pasa con la oscilación a medida que crece $t$?`, op:[R`Oscila con amplitud que decae como $e^{-ct/2m}$`,R`Oscila con amplitud constante`,R`No oscila`,R`La amplitud crece`], ok:0,
   pistas:[R`Las raíces son $\alpha\pm\beta i$ con $\alpha=-c/2m$.`], pasos:[{tex:R`x=e^{-ct/2m}(C_1\cos\beta t+C_2\operatorname{sen}\beta t)`, nota:''}],
   lab:{modo:'segundo', a:1, b:0.5, c:4, y0:1, v0:0, T:16}, ver:'El modelo'},
]);

/* ---------------- Unidad III ---------------- */
registrarPractica('laplace',[
  {tipo:'alt', q:R`¿Cuánto es $\mathcal L\{e^{3t}\}$?`, op:[R`$\dfrac1{s-3}$`,R`$\dfrac1{s+3}$`,R`$\dfrac3{s}$`,R`$\dfrac{s}{s^2+9}$`], ok:0,
   pistas:[R`$\mathcal L\{e^{at}\}=\dfrac1{s-a}$.`], pasos:[{tex:R`\int_0^\infty e^{-st}e^{3t}dt=\frac{1}{s-3},\ s>3`, nota:''}], ver:'Definición y tabla'},
  {tipo:'num', q:R`Calcula $\mathcal L\{t^2\}$ evaluada en $s=2$.`, ok:0.25, tol:0.001,
   pistas:[R`$\mathcal L\{t^n\}=\dfrac{n!}{s^{n+1}}$.`], pasos:[{tex:R`\frac{2}{s^3}\Big|_{s=2}=\frac28=0{,}25`, nota:''}], ver:'Definición y tabla'},
  {tipo:'alt', q:R`¿Cuánto es $\mathcal L\{e^{-t}\operatorname{sen}2t\}$?`, op:[R`$\dfrac{2}{(s+1)^2+4}$`,R`$\dfrac{2}{(s-1)^2+4}$`,R`$\dfrac{s+1}{(s+1)^2+4}$`,R`$\dfrac{2}{s^2+4}$`], ok:0,
   pistas:[R`Traslación en $s$: cambia $s$ por $s+1$.`], pasos:[{tex:R`\mathcal L\{\operatorname{sen}2t\}=\frac2{s^2+4}\ \to\ \frac{2}{(s+1)^2+4}`, nota:''}], ver:'Propiedades'},
  {tipo:'alt', q:R`Si $y(0)=2$ e $y'(0)=-1$, ¿cuánto es $\mathcal L\{y''\}$?`, op:[R`$s^2Y-2s+1$`,R`$s^2Y-2s-1$`,R`$s^2Y+2s-1$`,R`$s^2Y-2$`], ok:0,
   pistas:[R`$\mathcal L\{y''\}=s^2Y-sy(0)-y'(0)$.`], pasos:[{tex:R`s^2Y-2s-(-1)=s^2Y-2s+1`, nota:''}], ver:'Propiedades'},
  {tipo:'num', q:R`Calcula $\mathcal L\{3+\cos2t\}$ en $s=1$.`, ok:3.2, tol:0.001,
   pistas:[R`Usa linealidad: $\dfrac3s+\dfrac{s}{s^2+4}$.`], pasos:[{tex:R`3+\frac{1}{5}=3{,}2`, nota:''}], ver:'Definición y tabla'},
]);

registrarPractica('laplace-pvi',[
  {tipo:'des', q:R`Calcula $\mathcal L^{-1}\left\{\dfrac{1}{s(s+1)}\right\}$.`,
   pistas:[R`Fracciones parciales: $\dfrac1s-\dfrac1{s+1}$.`], pasos:[{tex:R`\frac{1}{s(s+1)}=\frac1s-\frac1{s+1}`, nota:''},{tex:R`1-e^{-t}`, nota:''}], res:R`$1-e^{-t}$`, ver:'Receta'},
  {tipo:'des', q:R`Calcula $\mathcal L^{-1}\left\{\dfrac{s+2}{s^2+4s+13}\right\}$.`,
   pistas:[R`Completa el cuadrado: $(s+2)^2+9$.`], pasos:[{tex:R`\frac{s+2}{(s+2)^2+3^2}`, nota:''},{tex:R`e^{-2t}\cos3t`, nota:''}], res:R`$e^{-2t}\cos3t$`, ver:'Receta'},
  {tipo:'des', q:R`Resuelve con Laplace $y'+y=0$, $y(0)=3$.`,
   pistas:[R`$sY-3+Y=0$.`], pasos:[{tex:R`Y=\frac{3}{s+1}`, nota:''},{tex:R`y=3e^{-t}`, nota:''}], res:R`$y=3e^{-t}$`, ver:'Receta'},
  {tipo:'des', q:R`Resuelve con Laplace $y''+y=0$, $y(0)=1$, $y'(0)=2$.`,
   pistas:[R`$s^2Y-s-2+Y=0$.`], pasos:[{tex:R`Y=\frac{s+2}{s^2+1}=\frac{s}{s^2+1}+\frac{2}{s^2+1}`, nota:''},{tex:R`y=\cos t+2\operatorname{sen}t`, nota:''}],
   res:R`$y=\cos t+2\operatorname{sen}t$`, lab:{modo:'segundo', a:1, b:0, c:1, y0:1, v0:2, T:12}, ver:'Receta'},
  {tipo:'num', q:R`Resuelve con Laplace $y''-y=0$, $y(0)=0$, $y'(0)=1$, y calcula $y(1)$.`, ok:Math.sinh(1), tol:0.001,
   pistas:[R`$Y=\dfrac{1}{s^2-1}=\dfrac12\left(\dfrac1{s-1}-\dfrac1{s+1}\right)$.`], pasos:[{tex:R`y=\frac{e^t-e^{-t}}{2}=\operatorname{senh}t`, nota:''},{tex:R`y(1)\approx1{,}1752`, nota:''}], ver:'Receta'},
]);

registrarPractica('escalon',[
  {tipo:'alt', q:R`¿Cuánto es $\mathcal L\{u(t-2)\}$?`, op:[R`$\dfrac{e^{-2s}}{s}$`,R`$\dfrac{e^{2s}}{s}$`,R`$\dfrac1{s-2}$`,R`$e^{-2s}$`], ok:0,
   pistas:[R`$\mathcal L\{u(t-a)\}=\dfrac{e^{-as}}{s}$.`], pasos:[{tex:R`a=2\ \Rightarrow\ \frac{e^{-2s}}{s}`, nota:''}], ver:'Escalón'},
  {tipo:'alt', q:R`¿Cómo se escribe con escalones la función que vale 0 para $t<3$ y $t-3$ para $t\ge3$?`, op:[R`$(t-3)\,u(t-3)$`,R`$t\,u(t-3)$`,R`$(t-3)\,u(t)$`,R`$u(t-3)-3$`], ok:0,
   pistas:[R`Es la rampa $t$ corrida 3 unidades.`], pasos:[{tex:R`f(t-3)u(t-3)\ \text{con}\ f(t)=t`, nota:'Su transformada es e^(−3s)/s².'}], ver:'Escalón'},
  {tipo:'des', q:R`Calcula $\mathcal L^{-1}\left\{\dfrac{e^{-s}}{s^2}\right\}$.`,
   pistas:[R`$\mathcal L^{-1}\{1/s^2\}=t$ y $e^{-s}$ corre en 1.`], pasos:[{tex:R`(t-1)\,u(t-1)`, nota:''}], res:R`$(t-1)\,u(t-1)$`, ver:'Escalón'},
  {tipo:'des', q:R`Resuelve $y''+y=\delta(t-2)$ con $y(0)=0$, $y'(0)=0$.`,
   pistas:[R`$(s^2+1)Y=e^{-2s}$.`], pasos:[{tex:R`Y=\frac{e^{-2s}}{s^2+1}`, nota:''},{tex:R`y=\operatorname{sen}(t-2)\,u(t-2)`, nota:'El resorte está quieto hasta el golpe en t = 2 y después oscila.'}],
   res:R`$y=\operatorname{sen}(t-2)\,u(t-2)$`, lab:{modo:'segundo', a:1, b:0, c:1, y0:0, v0:0, forz:'impulso', F:1, t0:2, T:14}, ver:'Impulso y convolución'},
  {tipo:'num', q:R`Resuelve $y'=u(t-1)$ con $y(0)=0$ y calcula $y(3)$.`, ok:2, tol:0.001,
   pistas:[R`$sY=\dfrac{e^{-s}}{s}$.`], pasos:[{tex:R`Y=\frac{e^{-s}}{s^2}\ \Rightarrow\ y=(t-1)u(t-1)`, nota:''},{tex:R`y(3)=2`, nota:''}], ver:'Escalón'},
  {tipo:'num', q:R`Calcula la convolución $(1*t)(t)=\int_0^t 1\cdot(t-\tau)\,d\tau$ en $t=2$.`, ok:2, tol:0.001,
   pistas:[R`También sale con $\mathcal L^{-1}\{\tfrac1s\cdot\tfrac1{s^2}\}=\tfrac{t^2}{2}$.`], pasos:[{tex:R`\int_0^t(t-\tau)\,d\tau=\frac{t^2}{2}\Big|_{t=2}=2`, nota:''}], ver:'Impulso y convolución'},
]);

/* ---------------- Unidad IV ---------------- */
registrarPractica('sistemas',[
  {tipo:'des', q:R`Encuentra los valores propios de $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ y clasifica el origen.`,
   pistas:[R`$\lambda^2-2\lambda-3=0$.`], pasos:[{tex:R`(\lambda-3)(\lambda+1)=0\ \Rightarrow\ \lambda=3,\ -1`, nota:''},{tex:R`\text{signos opuestos: punto silla}`, nota:''}],
   res:R`$\lambda=3$ y $\lambda=-1$, punto silla`, lab:{modo:'fase', A:[1,2,2,1], x:1, y:-0.8}, ver:'Clasificar el origen'},
  {tipo:'des', q:R`Resuelve $\mathbf x'=\begin{pmatrix}1&2\\2&1\end{pmatrix}\mathbf x$.`,
   pistas:[R`$\lambda=3$ con $\mathbf v=(1,1)$ y $\lambda=-1$ con $\mathbf v=(1,-1)$.`],
   pasos:[{tex:R`\mathbf x=C_1e^{3t}\begin{pmatrix}1\\1\end{pmatrix}+C_2e^{-t}\begin{pmatrix}1\\-1\end{pmatrix}`, nota:''}],
   res:R`$\mathbf x=C_1e^{3t}(1,1)+C_2e^{-t}(1,-1)$`, lab:{modo:'fase', A:[1,2,2,1], x:1, y:-1}, ver:'Solución con valores propios'},
  {tipo:'alt', q:R`¿Qué tipo de punto de equilibrio tiene $A=\begin{pmatrix}0&1\\-4&0\end{pmatrix}$?`, op:[R`Centro`,R`Foco estable`,R`Nodo inestable`,R`Punto silla`], ok:0,
   pistas:[R`Traza 0 y determinante 4.`], pasos:[{tex:R`\lambda^2+4=0\ \Rightarrow\ \lambda=\pm2i`, nota:'Imaginarios puros: órbitas cerradas.'}], lab:{modo:'fase', A:[0,1,-4,0], x:1, y:0}, ver:'Clasificar el origen'},
  {tipo:'alt', q:R`¿Qué tipo de equilibrio tiene $A=\begin{pmatrix}-1&2\\-2&-1\end{pmatrix}$?`, op:[R`Foco estable`,R`Foco inestable`,R`Centro`,R`Nodo estable`], ok:0,
   pistas:[R`Traza $-2$ y determinante 5.`], pasos:[{tex:R`\lambda=-1\pm2i`, nota:'Parte real negativa: la espiral se cierra hacia el origen.'}], lab:{modo:'fase', A:[-1,2,-2,-1], x:2, y:0}, ver:'Clasificar el origen'},
  {tipo:'alt', q:R`Si $\det A<0$, el origen es…`, op:[R`Un punto silla`,R`Un nodo estable`,R`Un centro`,R`Depende de la traza`], ok:0,
   pistas:[R`El determinante es el producto de los valores propios.`], pasos:[{tex:R`\lambda_1\lambda_2<0`, nota:'Los valores propios son reales y de signos opuestos.'}], ver:'Clasificar el origen'},
  {tipo:'num', q:R`Escribe $y''+3y'+2y=0$ como sistema con $x_1=y$, $x_2=y'$. ¿Cuánto vale el determinante de la matriz del sistema?`, ok:2, tol:0.001,
   pistas:[R`$x_1'=x_2$ y $x_2'=-2x_1-3x_2$.`], pasos:[{tex:R`A=\begin{pmatrix}0&1\\-2&-3\end{pmatrix},\quad \det A=0\cdot(-3)-1\cdot(-2)=2`, nota:'Sus valores propios, −1 y −2, son las raíces características: es un nodo estable.'}],
   lab:{modo:'fase', A:[0,1,-2,-3], x:1, y:1}, ver:'Solución con valores propios'},
]);
})();

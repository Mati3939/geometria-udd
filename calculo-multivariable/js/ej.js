/* Ejercicios de Cálculo Multivariable. Formato en assets/app/practicar.js. */
(()=>{
const R=String.raw, PI=Math.PI;

/* ---------------- Unidad I ---------------- */
registrarPractica('vectores',[
  {tipo:'num', q:R`Calcula $\vec u\cdot\vec v$ para $\vec u=(1,2,2)$ y $\vec v=(3,0,4)$.`, ok:11, tol:0.001,
   pistas:[R`Multiplica componente a componente y suma.`], pasos:[{tex:R`1\cdot3+2\cdot0+2\cdot4=11`, nota:''}], ver:'Productos'},
  {tipo:'num', q:R`¿Qué ángulo forman $(1,1,0)$ y $(1,0,1)$? Responde en grados.`, ok:60, tol:0.1, unidad:'°',
   pistas:[R`$\cos\theta=\dfrac{\vec u\cdot\vec v}{|\vec u||\vec v|}$.`],
   pasos:[{tex:R`\cos\theta=\frac{1}{\sqrt2\sqrt2}=\frac12\ \Rightarrow\ \theta=60^\circ`, nota:''}], ver:'Productos'},
  {tipo:'num', q:R`Calcula el área del paralelogramo generado por $(1,2,0)$ y $(3,1,0)$.`, ok:5, tol:0.001,
   pistas:[R`Es $|\vec u\times\vec v|$.`],
   pasos:[{tex:R`\vec u\times\vec v=(0,\ 0,\ 1\cdot1-2\cdot3)=(0,0,-5)`, nota:''},{tex:R`|\vec u\times\vec v|=5`, nota:''}], ver:'Productos'},
  {tipo:'des', q:R`Encuentra la ecuación del plano que pasa por $P(1,0,0)$, $Q(0,2,0)$ y $R(0,0,3)$.`,
   pistas:[R`La normal es $\vec{PQ}\times\vec{PR}$.`,R`$\vec{PQ}=(-1,2,0)$ y $\vec{PR}=(-1,0,3)$.`],
   pasos:[{tex:R`\vec n=(-1,2,0)\times(-1,0,3)=(6,\ 3,\ 2)`, nota:''},{tex:R`6(x-1)+3y+2z=0\ \Rightarrow\ 6x+3y+2z=6`, nota:'Se comprueba con los tres puntos: 6, 6 y 6.'}],
   res:R`$6x+3y+2z=6$`, ver:'Rectas y planos'},
  {tipo:'num', q:R`¿A qué distancia está el punto $(1,1,1)$ del plano $x+2y+2z=11$?`, ok:2, tol:0.001,
   pistas:[R`$d=\dfrac{|ax_1+by_1+cz_1-d|}{\sqrt{a^2+b^2+c^2}}$.`],
   pasos:[{tex:R`\frac{|1+2+2-11|}{\sqrt{1+4+4}}=\frac{6}{3}=2`, nota:''}], ver:'Rectas y planos'},
  {tipo:'alt', q:R`¿Cuánto vale $\hat\imath\times\hat\jmath$?`, op:[R`$\hat k$`,R`$-\hat k$`,R`$0$`,R`$1$`], ok:0,
   exp:R`Regla de la mano derecha. Al revés, $\hat\jmath\times\hat\imath=-\hat k$: el producto cruz no conmuta.`, ver:'Productos'}
]);

registrarPractica('cuadricas',[
  {tipo:'alt', q:R`¿Qué superficie es $x^2+y^2-z^2=1$?`, op:['Hiperboloide de una hoja','Hiperboloide de dos hojas','Cono','Elipsoide'], ok:0,
   exp:R`Dos signos más y uno menos, igualado a 1. Los cortes $z=k$ son circunferencias que nunca se cierran a un punto.`, ver:'Las seis'},
  {tipo:'alt', q:R`¿Qué superficie es $x^2+y^2-z^2=-1$?`, op:['Hiperboloide de dos hojas','Hiperboloide de una hoja','Cono','Paraboloide'], ok:0,
   exp:R`Equivale a $z^2-x^2-y^2=1$: hace falta $|z|\ge1$, así que quedan dos piezas separadas.`, ver:'Las seis'},
  {tipo:'alt', q:R`¿Qué superficie es $z=x^2-y^2$?`, op:['Paraboloide hiperbólico (silla)','Paraboloide elíptico','Cono','Hiperboloide de una hoja'], ok:0,
   exp:R`Sube en la dirección $x$ y baja en la dirección $y$. Las curvas de nivel son hipérbolas.`, ver:'Las seis',
   lab:{modo:'superficie', f:'x^2-y^2', x:0, y:0}},
  {tipo:'alt', q:R`¿Qué superficie es $z^2=x^2+y^2$?`, op:['Cono','Paraboloide','Esfera','Cilindro'], ok:0,
   exp:R`Cada corte $z=k$ es una circunferencia de radio $|k|$: crece en línea recta con la altura.`, ver:'Las seis'},
  {tipo:'alt', q:R`¿Qué superficie es $\frac{x^2}{4}+\frac{y^2}{9}+z^2=1$?`, op:['Elipsoide','Hiperboloide de una hoja','Cono elíptico','Paraboloide elíptico'], ok:0,
   exp:R`Tres cuadrados con signo más, igualado a 1. Sus semiejes son 2, 3 y 1.`, ver:'Las seis'}
]);

registrarPractica('curvas',[
  {tipo:'num', q:R`Calcula el largo de la hélice $\vec r(t)=(\cos t,\ \operatorname{sen}t,\ t)$ entre $t=0$ y $t=2\pi$. Da dos decimales.`, ok:2*PI*Math.SQRT2, tol:0.01,
   pistas:[R`$|\vec r\,{}'(t)|=\sqrt{\operatorname{sen}^2t+\cos^2t+1}$.`],
   pasos:[{tex:R`|\vec r\,{}'(t)|=\sqrt2`, nota:'La rapidez es constante.'},{tex:R`L=\int_0^{2\pi}\sqrt2\,dt=2\sqrt2\,\pi\approx8{,}89`, nota:''}], ver:'Derivar y medir'},
  {tipo:'num', q:R`¿Cuál es la curvatura de una circunferencia de radio 3? Da tres decimales.`, ok:1/3, tol:0.002,
   pistas:[R`$\kappa=1/R$.`], pasos:[{tex:R`\kappa=\tfrac13\approx0{,}333`, nota:'Mientras más grande el radio, menos dobla.'}], ver:'Triedro de Frenet',
   lab:{modo:'curva', curva:'circ', t:1}},
  {tipo:'num', q:R`Calcula la curvatura de $\vec r(t)=(\cos t,\ \operatorname{sen}t,\ t)$.`, ok:0.5, tol:0.002,
   pistas:[R`$\kappa=\dfrac{|\vec r\,{}'\times\vec r\,{}''|}{|\vec r\,{}'|^3}$.`,R`$\vec r\,{}'=(-\operatorname{sen}t,\cos t,1)$ y $\vec r\,{}''=(-\cos t,-\operatorname{sen}t,0)$.`],
   pasos:[{tex:R`\vec r\,{}'\times\vec r\,{}''=(\operatorname{sen}t,\ -\cos t,\ 1),\quad |\vec r\,{}'\times\vec r\,{}''|=\sqrt2`, nota:''},{tex:R`\kappa=\frac{\sqrt2}{(\sqrt2)^3}=\frac12`, nota:''}], ver:'Triedro de Frenet',
   lab:{modo:'curva', curva:'helice', t:1}},
  {tipo:'alt', q:R`¿Cuál es la velocidad de $\vec r(t)=(t,\ t^2,\ t^3)$ en $t=1$?`, op:[R`$(1,2,3)$`,R`$(1,1,1)$`,R`$(0,2,6)$`,R`$(1,2,1)$`], ok:0,
   exp:R`$\vec r\,{}'(t)=(1,\ 2t,\ 3t^2)$, que en $t=1$ da $(1,2,3)$.`, ver:'Derivar y medir'},
  {tipo:'alt', q:R`¿Cuál es el vector tangente unitario de $\vec r(t)=(t,\ t^2)$ en $t=1$?`, op:[R`$\tfrac{1}{\sqrt5}(1,2)$`,R`$(1,2)$`,R`$\tfrac{1}{\sqrt2}(1,1)$`,R`$\tfrac{1}{\sqrt5}(2,1)$`], ok:0,
   exp:R`$\vec r\,{}'(1)=(1,2)$ y su largo es $\sqrt5$.`, ver:'Triedro de Frenet'},
  {tipo:'alt', q:R`¿Cómo se obtiene el vector binormal?`, op:[R`$\vec B=\vec T\times\vec N$`,R`$\vec B=\vec N\times\vec T$`,R`$\vec B=\vec T+\vec N$`,R`$\vec B=\vec T\,{}'$`], ok:0,
   exp:R`Así $\vec T,\vec N,\vec B$ forman una base ortonormal con la orientación de la mano derecha.`, ver:'Triedro de Frenet'}
]);

/* ---------------- Unidad II ---------------- */
registrarPractica('limites',[
  {tipo:'alt', q:R`¿Existe $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy}{x^2+y^2}$?`, op:['No: por y = mx da m/(1 + m²), que depende de m','Sí, vale 0','Sí, vale 1/2','Sí, vale 1'], ok:0,
   exp:R`Por $y=x$ da $\tfrac12$ y por $y=0$ da 0: dos caminos, dos valores.`, ver:'Para mostrar que no existe'},
  {tipo:'alt', q:R`¿Cuánto vale $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^2+y^2}$?`, op:['0','No existe','1','1/2'], ok:0,
   exp:R`En polares queda $r\cos^2\theta\operatorname{sen}\theta$, y $|r\cos^2\theta\operatorname{sen}\theta|\le r\to0$.`, ver:'Para mostrar que existe'},
  {tipo:'alt', q:R`¿Existe $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2-y^2}{x^2+y^2}$?`, op:['No: por el eje x da 1 y por el eje y da −1','Sí, vale 0','Sí, vale 1','Sí, vale −1'], ok:0,
   exp:R`Con $y=0$ queda $x^2/x^2=1$ y con $x=0$ queda $-1$.`, ver:'Para mostrar que no existe'},
  {tipo:'alt', q:R`Para $\dfrac{x^2y}{x^4+y^2}$, todas las rectas $y=mx$ dan límite 0 en el origen. ¿Qué se puede concluir?`, op:['Nada todavía: por y = x² da 1/2, así que no existe','Que el límite es 0','Que el límite es 1/2','Que la función es continua'], ok:0,
   exp:R`Con $y=x^2$: $\dfrac{x^4}{x^4+x^4}=\tfrac12$. Probar rectas no basta para afirmar que existe.`, ver:'Para mostrar que no existe'},
  {tipo:'num', q:R`Calcula $\displaystyle\lim_{(x,y)\to(1,2)}(x^2+xy)$.`, ok:3, tol:0.001,
   pistas:['Es un polinomio: es continuo y basta reemplazar.'], pasos:[{tex:R`1+1\cdot2=3`, nota:''}], ver:'Para mostrar que existe'}
]);

registrarPractica('parciales',[
  {tipo:'num', q:R`Para $f(x,y)=x^2y+3xy^2$, calcula $f_x(1,2)$.`, ok:16, tol:0.001,
   pistas:[R`Deriva en $x$ dejando $y$ fija: $f_x=2xy+3y^2$.`], pasos:[{tex:R`2\cdot1\cdot2+3\cdot4=16`, nota:''}], ver:'Parciales',
   lab:{modo:'nivel', f:'x^2*y+3x*y^2', x:1, y:2}},
  {tipo:'num', q:R`Con la misma $f$, calcula $f_y(1,2)$.`, ok:13, tol:0.001,
   pistas:[R`$f_y=x^2+6xy$.`], pasos:[{tex:R`1+6\cdot1\cdot2=13`, nota:''}], ver:'Parciales'},
  {tipo:'alt', q:R`¿Cuánto vale $f_{xy}$ para $f=x^3y^2$?`, op:[R`$6x^2y$`,R`$3x^2y^2$`,R`$6xy$`,R`$2x^3y$`], ok:0,
   exp:R`$f_x=3x^2y^2$ y luego en $y$: $6x^2y$. Por Clairaut, $f_{yx}$ da lo mismo.`, ver:'Parciales'},
  {tipo:'num', q:R`Sea $z=xy$ con $x=t^2$ e $y=t^3$. Usa la regla de la cadena para calcular $\frac{dz}{dt}$ en $t=1$.`, ok:5, tol:0.001,
   pistas:[R`$\frac{dz}{dt}=z_x\,x'+z_y\,y'=y\cdot2t+x\cdot3t^2$.`],
   pasos:[{tex:R`1\cdot2+1\cdot3=5`, nota:'Comprobación: z = t⁵, cuya derivada en 1 es 5.'}], ver:'Regla de la cadena y diferencial'},
  {tipo:'num', q:R`Usa la aproximación lineal de $f(x,y)=\sqrt{x^2+y^2}$ en $(3,4)$ para estimar $f(3{,}1;\ 3{,}9)$. Da dos decimales.`, ok:4.98, tol:0.005,
   pistas:[R`$f(3,4)=5$, $f_x=x/f$, $f_y=y/f$.`],
   pasos:[{tex:R`f_x=\tfrac35,\quad f_y=\tfrac45`, nota:''},{tex:R`5+\tfrac35(0{,}1)+\tfrac45(-0{,}1)=5-0{,}02=4{,}98`, nota:'El valor real es 4,982.'}], ver:'Regla de la cadena y diferencial'},
  {tipo:'alt', q:R`¿Cuál es la diferencial de $z=x^2y$?`, op:[R`$dz=2xy\,dx+x^2\,dy$`,R`$dz=2x\,dx+dy$`,R`$dz=2xy\,dx\,dy$`,R`$dz=x^2\,dx+2xy\,dy$`], ok:0,
   exp:R`$dz=z_x\,dx+z_y\,dy$ con $z_x=2xy$ y $z_y=x^2$.`, ver:'Regla de la cadena y diferencial'}
]);

registrarPractica('gradiente',[
  {tipo:'num', q:R`Para $f=x^2+2y^2$ en $(1,1)$, calcula la derivada direccional en la dirección $\vec u=(1,0)$.`, ok:2, tol:0.001,
   pistas:[R`$\nabla f=(2x,4y)$.`], pasos:[{tex:R`\nabla f(1,1)=(2,4),\qquad (2,4)\cdot(1,0)=2`, nota:''}], ver:'Gradiente y derivada direccional',
   lab:{modo:'nivel', f:'x^2+2y^2', x:1, y:1, ang:0}},
  {tipo:'num', q:R`Con la misma $f$ y el mismo punto, ¿cuál es la mayor tasa de crecimiento? Da tres decimales.`, ok:Math.sqrt(20), tol:0.002,
   pistas:[R`Es $|\nabla f|$.`], pasos:[{tex:R`|(2,4)|=\sqrt{20}\approx4{,}472`, nota:'Se alcanza en la dirección de (2, 4).'}], ver:'Gradiente y derivada direccional',
   lab:{modo:'nivel', f:'x^2+2y^2', x:1, y:1, ang:63}},
  {tipo:'num', q:R`Para $f=xy^2$ en $(2,1)$, calcula la derivada direccional hacia el punto $(3,2)$. Da tres decimales.`, ok:5/Math.SQRT2, tol:0.002,
   pistas:[R`La dirección es $(3,2)-(2,1)=(1,1)$; hay que hacerla unitaria.`,R`$\nabla f=(y^2,\ 2xy)$.`],
   pasos:[{tex:R`\vec u=\tfrac{1}{\sqrt2}(1,1),\qquad \nabla f(2,1)=(1,4)`, nota:''},{tex:R`D_{\vec u}f=\frac{1+4}{\sqrt2}\approx3{,}536`, nota:''}], ver:'Gradiente y derivada direccional'},
  {tipo:'alt', q:R`¿En qué dirección decrece más rápido $f$?`, op:[R`$-\nabla f$`,R`$\nabla f$`,R`Perpendicular a $\nabla f$`,R`Depende del punto, no del gradiente`], ok:0,
   exp:R`$D_{\vec u}f=|\nabla f|\cos\theta$ es mínimo con $\theta=180^\circ$. Perpendicular al gradiente, la derivada direccional es 0: ahí se sigue la curva de nivel.`, ver:'Gradiente y derivada direccional'},
  {tipo:'des', q:R`Encuentra el plano tangente a $z=x^2+y^2$ en el punto $(1,2,5)$.`,
   pistas:[R`$f_x=2x$ y $f_y=2y$.`],
   pasos:[{tex:R`f_x(1,2)=2,\qquad f_y(1,2)=4`, nota:''},{tex:R`z=5+2(x-1)+4(y-2)\ \Rightarrow\ z=2x+4y-5`, nota:''}],
   res:R`$z=2x+4y-5$`, ver:'Plano tangente', lab:{modo:'superficie', f:'x^2+y^2', x:1, y:2}},
  {tipo:'alt', q:R`¿Qué relación hay entre $\nabla f(x_0,y_0)$ y la curva de nivel que pasa por $(x_0,y_0)$?`, op:['Son perpendiculares','Son paralelos','El gradiente es tangente a la curva','No hay relación'], ok:0,
   exp:R`A lo largo de la curva de nivel $f$ no cambia, así que $\nabla f\cdot\vec T=0$.`, ver:'Gradiente y derivada direccional', lab:{modo:'nivel', f:'x^2+2y^2', x:1, y:1}}
]);

registrarPractica('optimizacion',[
  {tipo:'alt', q:R`¿Qué tipo de punto crítico tiene $f=x^2+y^2-2x$?`, op:['Mínimo en (1, 0)','Máximo en (1, 0)','Silla en (1, 0)','Mínimo en (0, 0)'], ok:0,
   exp:R`$\nabla f=(2x-2,\ 2y)=\vec0$ en $(1,0)$. $D=2\cdot2-0=4>0$ y $f_{xx}=2>0$.`, ver:'Extremos libres'},
  {tipo:'alt', q:R`¿Qué es el origen para $f=x^2-y^2$?`, op:['Punto silla','Mínimo','Máximo','No es punto crítico'], ok:0,
   exp:R`$D=f_{xx}f_{yy}-f_{xy}^2=2\cdot(-2)-0=-4<0$.`, ver:'Extremos libres', lab:{modo:'superficie', f:'x^2-y^2', x:0, y:0}},
  {tipo:'num', q:R`$f=x^3-3x+y^2$ tiene puntos críticos en $(\pm1,0)$. ¿Cuánto vale $f$ en su mínimo local?`, ok:-2, tol:0.001,
   pistas:[R`$f_{xx}=6x$, $f_{yy}=2$, $f_{xy}=0$.`,R`En $(1,0)$, $D=12>0$ y $f_{xx}>0$. En $(-1,0)$, $D=-12<0$.`],
   pasos:[{tex:R`f(1,0)=1-3+0=-2`, nota:'(−1, 0) es punto silla.'}], ver:'Extremos libres'},
  {tipo:'num', q:R`Usa Lagrange para encontrar el máximo de $x+y$ sobre $x^2+y^2=1$. Da tres decimales.`, ok:Math.SQRT2, tol:0.002,
   pistas:[R`$(1,1)=\lambda(2x,2y)$ da $x=y$.`],
   pasos:[{tex:R`x=y,\ \ 2x^2=1\ \Rightarrow\ x=y=\pm\tfrac{1}{\sqrt2}`, nota:''},{tex:R`f=\sqrt2\approx1{,}414\ \text{(máximo)},\quad -\sqrt2\ \text{(mínimo)}`, nota:''}], ver:'Lagrange',
   lab:{modo:'lagrange', f:'x+y', restr:'circ', t:0.79}},
  {tipo:'num', q:R`Encuentra el mínimo de $x^2+y^2$ sobre la recta $x+y=2$.`, ok:2, tol:0.001,
   pistas:[R`$(2x,2y)=\lambda(1,1)$ da $x=y$.`], pasos:[{tex:R`x=y=1,\qquad f=2`, nota:'Es el cuadrado de la distancia del origen a la recta.'}], ver:'Lagrange',
   lab:{modo:'lagrange', f:'x^2+y^2', restr:'recta', t:0}},
  {tipo:'num', q:R`Encuentra el máximo de $xy$ sobre la elipse $\frac{x^2}{4}+y^2=1$.`, ok:1, tol:0.001,
   pistas:[R`$(y,x)=\lambda(x/2,\ 2y)$.`,R`De ahí $x^2=4y^2$.`],
   pasos:[{tex:R`x^2=4y^2,\ \ \tfrac{4y^2}{4}+y^2=1\ \Rightarrow\ y^2=\tfrac12,\ x^2=2`, nota:''},{tex:R`xy=\sqrt2\cdot\tfrac{1}{\sqrt2}=1`, nota:'Con signos iguales.'}], ver:'Lagrange',
   lab:{modo:'lagrange', f:'x*y', restr:'elipse', t:0.79}}
]);

/* ---------------- Unidad III ---------------- */
registrarPractica('dobles',[
  {tipo:'num', q:R`Calcula $\displaystyle\int_0^1\!\!\int_0^{x}xy\,dy\,dx$. Da tres decimales.`, ok:0.125, tol:0.001,
   pistas:[R`Primero en $y$: $\int_0^x xy\,dy=\tfrac{x^3}{2}$.`], pasos:[{tex:R`\int_0^1\frac{x^3}{2}dx=\frac18=0{,}125`, nota:''}], ver:'Fubini y regiones',
   lab:{modo:'doble', f:'x*y', g1:'0', g2:'x', a:0, b:1}},
  {tipo:'num', q:R`Calcula $\displaystyle\int_0^2\!\!\int_0^1(x+y)\,dy\,dx$.`, ok:3, tol:0.001,
   pistas:[R`$\int_0^1(x+y)\,dy=x+\tfrac12$.`], pasos:[{tex:R`\int_0^2\Big(x+\tfrac12\Big)dx=2+1=3`, nota:''}], ver:'Fubini y regiones',
   lab:{modo:'doble', f:'x+y', g1:'0', g2:'1', a:0, b:2}},
  {tipo:'alt', q:R`¿Cómo queda $\displaystyle\int_0^1\!\!\int_x^1 f\,dy\,dx$ al cambiar el orden?`, op:[R`$\int_0^1\!\int_0^y f\,dx\,dy$`,R`$\int_0^1\!\int_y^1 f\,dx\,dy$`,R`$\int_0^1\!\int_0^1 f\,dx\,dy$`,R`$\int_x^1\!\int_0^1 f\,dx\,dy$`], ok:0,
   exp:R`La región es el triángulo $0\le x\le y\le1$: para cada $y$, $x$ va de 0 a $y$.`, ver:'Fubini y regiones'},
  {tipo:'num', q:R`Calcula en polares el área del disco $x^2+y^2\le4$. Da dos decimales.`, ok:4*PI, tol:0.01,
   pistas:[R`$\int_0^{2\pi}\!\int_0^2 r\,dr\,d\theta$.`], pasos:[{tex:R`2\pi\cdot\tfrac{2^2}{2}=4\pi\approx12{,}57`, nota:''}], ver:'Polares',
   lab:{modo:'doble', f:'1', sistema:'polar', R:'2'}},
  {tipo:'num', q:R`Calcula $\displaystyle\iint_{x^2+y^2\le1}(x^2+y^2)\,dA$. Da tres decimales.`, ok:PI/2, tol:0.002,
   pistas:[R`En polares el integrando es $r^2$ y $dA=r\,dr\,d\theta$.`], pasos:[{tex:R`\int_0^{2\pi}\!\int_0^1 r^3\,dr\,d\theta=2\pi\cdot\tfrac14=\tfrac\pi2\approx1{,}571`, nota:''}], ver:'Polares',
   lab:{modo:'doble', f:'x^2+y^2', sistema:'polar', R:'1'}},
  {tipo:'num', q:R`Calcula $\displaystyle\iint_{x^2+y^2\le1}e^{-(x^2+y^2)}\,dA$. Da tres decimales.`, ok:PI*(1-Math.exp(-1)), tol:0.002,
   pistas:[R`En polares: $\int_0^{2\pi}\!\int_0^1 e^{-r^2}r\,dr\,d\theta$.`,R`Sustituye $u=r^2$.`],
   pasos:[{tex:R`\int_0^1e^{-r^2}r\,dr=\tfrac12(1-e^{-1})`, nota:''},{tex:R`2\pi\cdot\tfrac12(1-e^{-1})=\pi(1-e^{-1})\approx1{,}986`, nota:'Sin polares no tiene primitiva elemental.'}], ver:'Polares',
   lab:{modo:'doble', f:'exp(-(x^2+y^2))', sistema:'polar', R:'1'}}
]);

registrarPractica('triples',[
  {tipo:'num', q:R`Usa cilíndricas para el volumen del cilindro de radio 1 y altura 2. Da tres decimales.`, ok:2*PI, tol:0.002,
   pistas:[R`$\int_0^{2\pi}\!\int_0^1\!\int_0^2 r\,dz\,dr\,d\theta$.`], pasos:[{tex:R`2\pi\cdot\tfrac12\cdot2=2\pi\approx6{,}283`, nota:''}], ver:'Cambios de coordenadas'},
  {tipo:'num', q:R`Usa esféricas para el volumen de la esfera de radio 2. Da dos decimales.`, ok:32*PI/3, tol:0.01,
   pistas:[R`$\int_0^{2\pi}\!\int_0^\pi\!\int_0^2\rho^2\operatorname{sen}\varphi\,d\rho\,d\varphi\,d\theta$.`],
   pasos:[{tex:R`2\pi\cdot2\cdot\tfrac83=\tfrac{32\pi}{3}\approx33{,}51`, nota:'La integral en φ de sen φ, de 0 a π, vale 2.'}], ver:'Cambios de coordenadas'},
  {tipo:'alt', q:'¿Cuál es el factor que acompaña a dV en coordenadas esféricas?', op:[R`$\rho^2\operatorname{sen}\varphi$`,R`$\rho$`,R`$\rho^2\cos\varphi$`,R`$\rho\operatorname{sen}\varphi$`], ok:0,
   exp:R`$dV=\rho^2\operatorname{sen}\varphi\,d\rho\,d\varphi\,d\theta$, con $\varphi$ medido desde el eje $z$.`, ver:'Cambios de coordenadas'},
  {tipo:'alt', q:'¿Cuál es el factor en coordenadas cilíndricas?', op:[R`$r$`,R`$r^2$`,R`$1$`,R`$r\operatorname{sen}\theta$`], ok:0,
   exp:R`$dV=r\,dr\,d\theta\,dz$: el mismo de polares, más $dz$.`, ver:'Cambios de coordenadas'},
  {tipo:'num', q:R`¿A qué altura está el centro de masa de una semiesfera sólida homogénea de radio 1 apoyada en el plano $xy$? Da tres decimales.`, ok:0.375, tol:0.002,
   pistas:[R`$\bar z=\frac{1}{V}\iiint z\,dV$ con $V=\tfrac23\pi$.`,R`En esféricas, $z=\rho\cos\varphi$ y $\varphi$ va de 0 a $\pi/2$.`],
   pasos:[{tex:R`\iiint z\,dV=\int_0^{2\pi}\!\int_0^{\pi/2}\!\int_0^1\rho^3\cos\varphi\operatorname{sen}\varphi\,d\rho\,d\varphi\,d\theta=2\pi\cdot\tfrac12\cdot\tfrac14=\tfrac\pi4`, nota:''},
          {tex:R`\bar z=\frac{\pi/4}{2\pi/3}=\frac38=0{,}375`, nota:''}], ver:'Aplicaciones'},
  {tipo:'num', q:R`Calcula $\displaystyle\iiint_{[0,1]^3}xyz\,dV$. Da tres decimales.`, ok:0.125, tol:0.001,
   pistas:[R`Se separa en tres integrales iguales.`], pasos:[{tex:R`\Big(\int_0^1x\,dx\Big)^3=\Big(\tfrac12\Big)^3=\tfrac18`, nota:''}], ver:'Aplicaciones'}
]);

/* ---------------- Unidad IV ---------------- */
registrarPractica('linea',[
  {tipo:'num', q:R`Calcula el trabajo de $\vec F=(-y,\ x)$ al recorrer la circunferencia unitaria en sentido antihorario. Da tres decimales.`, ok:2*PI, tol:0.002,
   pistas:[R`$\vec r(t)=(\cos t,\operatorname{sen}t)$, $\vec r\,{}'=(-\operatorname{sen}t,\cos t)$.`],
   pasos:[{tex:R`\vec F\cdot\vec r\,{}'=\operatorname{sen}^2t+\cos^2t=1`, nota:''},{tex:R`\int_0^{2\pi}1\,dt=2\pi\approx6{,}283`, nota:''}], ver:'Integral de línea',
   lab:{modo:'campo', P:'-y', Q:'x', camino:'circ'}},
  {tipo:'alt', q:R`¿Es conservativo $\vec F=(2xy,\ x^2)$?`, op:[R`Sí: $P_y=2x=Q_x$, y $\varphi=x^2y$`,R`No: $P_y\ne Q_x$`,R`Sí, con $\varphi=xy^2$`,R`Solo en el primer cuadrante`], ok:0,
   exp:R`$\nabla(x^2y)=(2xy,\ x^2)$.`, ver:'Campos conservativos'},
  {tipo:'num', q:R`Con $\vec F=(2xy,\ x^2)$, calcula $\int_C\vec F\cdot d\vec r$ por cualquier camino de $(0,0)$ a $(1,2)$.`, ok:2, tol:0.001,
   pistas:[R`Usa la función potencial $\varphi=x^2y$.`], pasos:[{tex:R`\varphi(1,2)-\varphi(0,0)=2-0=2`, nota:'No hace falta parametrizar.'}], ver:'Campos conservativos'},
  {tipo:'num', q:R`Calcula $\int_C\vec F\cdot d\vec r$ para $\vec F=(y,\ x)$ sobre la parábola $y=x^2$ de $(0,0)$ a $(1,1)$.`, ok:1, tol:0.001,
   pistas:[R`$\vec F=\nabla(xy)$.`], pasos:[{tex:R`\varphi=xy:\quad \varphi(1,1)-\varphi(0,0)=1`, nota:''}], ver:'Campos conservativos',
   lab:{modo:'campo', P:'y', Q:'x', camino:'parab'}},
  {tipo:'num', q:R`Calcula $\int_C\vec F\cdot d\vec r$ para $\vec F=(x,\ y)$ sobre el segmento de $(0,0)$ a $(1,2)$. Da un decimal.`, ok:2.5, tol:0.001,
   pistas:[R`$\vec F=\nabla\big(\tfrac{x^2+y^2}{2}\big)$.`], pasos:[{tex:R`\tfrac{1+4}{2}-0=2{,}5`, nota:''}], ver:'Campos conservativos',
   lab:{modo:'campo', P:'x', Q:'y', camino:'seg'}},
  {tipo:'alt', q:'¿Cuánto vale la integral de un campo conservativo sobre una curva cerrada?', op:['0','Depende del largo de la curva','El doble del área encerrada','No se puede saber'], ok:0,
   exp:'El punto inicial y el final coinciden, así que φ(final) − φ(inicio) = 0.', ver:'Campos conservativos'}
]);

registrarPractica('green',[
  {tipo:'num', q:R`Usa Green para calcular $\oint_C(-y\,dx+x\,dy)$ sobre la elipse $\frac{x^2}{4}+y^2=1$ en sentido antihorario. Da dos decimales.`, ok:4*PI, tol:0.01,
   pistas:[R`$Q_x-P_y=1-(-1)=2$.`,R`El área de una elipse de semiejes $a,b$ es $\pi ab$.`],
   pasos:[{tex:R`\iint_D2\,dA=2\cdot\pi\cdot2\cdot1=4\pi\approx12{,}57`, nota:''}], ver:'El teorema',
   lab:{modo:'campo', P:'-y', Q:'x', camino:'elipse'}},
  {tipo:'num', q:R`Calcula $\oint_C xy\,dx+x^2\,dy$ sobre el triángulo de vértices $(0,0)$, $(1,0)$, $(0,1)$, antihorario. Da tres decimales.`, ok:1/6, tol:0.002,
   pistas:[R`$Q_x-P_y=2x-x=x$.`], pasos:[{tex:R`\int_0^1\!\int_0^{1-x}x\,dy\,dx=\int_0^1x(1-x)\,dx=\tfrac16\approx0{,}167`, nota:''}], ver:'El teorema',
   lab:{modo:'campo', P:'x*y', Q:'x^2', camino:'tri'}},
  {tipo:'alt', q:'¿En qué sentido hay que recorrer el borde para usar Green tal cual?', op:['Antihorario: la región queda a la izquierda','Horario','Cualquiera, da lo mismo','Desde el punto más bajo'], ok:0,
   exp:'Si se recorre al revés, el resultado cambia de signo.', ver:'El teorema'},
  {tipo:'num', q:R`Calcula $\oint_C x^2\,dx+y^2\,dy$ sobre cualquier curva cerrada simple.`, ok:0, tol:0.001,
   pistas:[R`$Q_x-P_y$.`], pasos:[{tex:R`\frac{\partial(y^2)}{\partial x}-\frac{\partial(x^2)}{\partial y}=0`, nota:'Es un campo conservativo.'}], ver:'El teorema'},
  {tipo:'alt', q:'¿Qué integral da el área de la región encerrada por C?', op:[R`$\tfrac12\oint_C x\,dy-y\,dx$`,R`$\oint_C x\,dx+y\,dy$`,R`$\oint_C dx$`,R`$\tfrac12\oint_C x\,dx$`], ok:0,
   exp:R`Con $P=-\tfrac y2$ y $Q=\tfrac x2$, $Q_x-P_y=1$.`, ver:'El teorema'}
]);

registrarPractica('stokes',[
  {tipo:'num', q:R`Calcula la divergencia de $\vec F=(x^2,\ y^2,\ z^2)$ en $(1,1,1)$.`, ok:6, tol:0.001,
   pistas:[R`$\operatorname{div}\vec F=P_x+Q_y+R_z$.`], pasos:[{tex:R`2x+2y+2z=6`, nota:''}], ver:'Rotacional y divergencia'},
  {tipo:'alt', q:R`¿Cuál es el rotacional de $\vec F=(-y,\ x,\ 0)$?`, op:[R`$(0,0,2)$`,R`$(0,0,0)$`,R`$(0,0,-2)$`,R`$(1,1,0)$`], ok:0,
   exp:R`La componente $z$ es $Q_x-P_y=1-(-1)=2$. Las otras dos son 0.`, ver:'Rotacional y divergencia', lab:{modo:'campo', P:'-y', Q:'x', camino:'circ'}},
  {tipo:'num', q:R`Usa el teorema de la divergencia para el flujo de $\vec F=(x,y,z)$ hacia afuera de la esfera de radio 1. Da tres decimales.`, ok:4*PI, tol:0.002,
   pistas:[R`$\operatorname{div}\vec F=3$.`], pasos:[{tex:R`\iiint_E3\,dV=3\cdot\tfrac43\pi=4\pi\approx12{,}566`, nota:''}], ver:'Stokes y Gauss'},
  {tipo:'num', q:R`¿Y el flujo del mismo campo a través de la esfera de radio 2? Da dos decimales.`, ok:32*PI, tol:0.01,
   pistas:[R`Volumen de la esfera de radio 2: $\tfrac{32\pi}{3}$.`], pasos:[{tex:R`3\cdot\tfrac{32\pi}{3}=32\pi\approx100{,}53`, nota:''}], ver:'Stokes y Gauss'},
  {tipo:'alt', q:R`¿Cuál de estas igualdades se cumple siempre (con funciones suaves)?`, op:[R`$\operatorname{rot}(\nabla f)=\vec0$`,R`$\operatorname{div}(\nabla f)=0$`,R`$\operatorname{rot}\vec F=\operatorname{div}\vec F$`,R`$\nabla(\operatorname{div}\vec F)=\vec0$`], ok:0,
   exp:R`Un gradiente no tiene rotacional. También $\operatorname{div}(\operatorname{rot}\vec F)=0$. $\operatorname{div}(\nabla f)$ es el laplaciano, que en general no es 0.`, ver:'Rotacional y divergencia'},
  {tipo:'alt', q:'¿Qué relaciona el teorema de Stokes?', op:['La circulación por el borde de una superficie con el flujo del rotacional a través de ella','El flujo por una superficie cerrada con la divergencia en el volumen','Una integral de línea con la función potencial','El área de una región con su borde en el plano'], ok:0,
   exp:'La segunda opción es Gauss y la última es Green, que es el caso plano de Stokes.', ver:'Stokes y Gauss'}
]);
})();

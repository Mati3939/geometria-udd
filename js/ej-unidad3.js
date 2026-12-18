/* Práctica de la Unidad III · Rectas y planos en el espacio.
   Formato en assets/app/practica.js. R`…` es String.raw. */
(()=>{
const R=String.raw;

registrarPractica('vectores-espacio',[
  {tipo:'num', q:R`¿Cuánto mide $\|(2,-1,2)\|$?`, ok:3, tol:0.001,
   exp:R`$\sqrt{2^2+(-1)^2+2^2}=\sqrt9=3$. Es Pitágoras con una componente más.`,
   ver:'Producto por un escalar y norma'},
  {tipo:'alt', q:R`¿Cuánto es $\hat\imath\times\hat\jmath$, o sea $(1,0,0)\times(0,1,0)$?`,
   op:[R`$(0,0,1)$`,R`$(0,0,-1)$`,R`$0$ (el número cero)`,R`$(1,1,0)$`], ok:0,
   exp:R`Por la regla de la mano derecha, de $x$ hacia $y$ el pulgar apunta a $+z$. El producto cruz da un <b>vector</b>, no un número.`,
   ver:'Producto cruz'},
  {tipo:'alt', q:R`¿Qué propiedad tiene siempre $\vec u\times\vec v$?`,
   op:[R`Es perpendicular a $\vec u$ y a $\vec v$`,R`Es paralelo a $\vec u+\vec v$`,R`Su norma es $\vec u\cdot\vec v$`,R`Es igual a $\vec v\times\vec u$`], ok:0,
   exp:R`Por construcción $(\vec u\times\vec v)\cdot\vec u=0$ y $(\vec u\times\vec v)\cdot\vec v=0$. Por eso sirve para encontrar la normal de un plano.`,
   ver:'Producto cruz'},
  {tipo:'alt', q:R`¿Qué relación hay entre $\vec v\times\vec u$ y $\vec u\times\vec v$?`,
   op:[R`$\vec v\times\vec u=-(\vec u\times\vec v)$`,R`Son iguales`,R`Son perpendiculares`,R`$\vec v\times\vec u=2(\vec u\times\vec v)$`], ok:0,
   exp:'El producto cruz no es conmutativo: al cambiar el orden, la mano derecha apunta al otro lado. Mismo largo, sentido contrario.',
   ver:'Producto cruz'},
  {tipo:'num', q:R`¿Cuál es el área del paralelogramo formado por $\vec u=(1,2,0)$ y $\vec v=(3,1,0)$?`, ok:5, tol:0.001,
   exp:R`$\vec u\times\vec v=(0,0,1\cdot1-2\cdot3)=(0,0,-5)$, y el área es su norma: $5$.`,
   ver:'Producto cruz'},
  {tipo:'des', q:R`Calcula $\vec u\times\vec v$ para $\vec u=(1,2,3)$ y $\vec v=(2,0,1)$, y comprueba que es perpendicular a los dos.`,
   pasos:[
     {tex:R`\vec u\times\vec v=(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1)`, nota:'Fórmula por componentes.'},
     {tex:R`=(2\cdot1-3\cdot0,\ 3\cdot2-1\cdot1,\ 1\cdot0-2\cdot2)=(2,5,-4)`, nota:'Se reemplaza con cuidado de los signos.'},
     {tex:R`(2,5,-4)\cdot(1,2,3)=2+10-12=0`, nota:'Perpendicular a u.'},
     {tex:R`(2,5,-4)\cdot(2,0,1)=4+0-4=0`, nota:R`Perpendicular a v. El área del paralelogramo es $\sqrt{4+25+16}=3\sqrt5$.`}
   ], res:R`$\vec u\times\vec v=(2,5,-4)$`}
]);

registrarPractica('plano',[
  {tipo:'alt', q:R`¿Cuál es un vector normal del plano $2x-y+3z=6$?`,
   op:[R`$(2,-1,3)$`,R`$(2,-1,6)$`,R`$(6,6,6)$`,R`$(1,-1,1)$`], ok:0,
   exp:R`En $ax+by+cz=d$ los coeficientes de $x$, $y$ y $z$ forman la normal: $\vec n=(a,b,c)$. El $d$ no es parte de la normal.`,
   ver:'La ecuación cartesiana y el vector normal'},
  {tipo:'alt', q:R`¿Cuál es el plano que pasa por $(1,2,3)$ y tiene normal $(1,1,1)$?`,
   op:[R`$x+y+z=6$`,R`$x+y+z=1$`,R`$x+2y+3z=3$`,R`$x+y+z=0$`], ok:0,
   exp:R`$1(x-1)+1(y-2)+1(z-3)=0$, o sea $x+y+z=6$. Comprobación: $1+2+3=6$.`,
   ver:'Un punto y un vector normal'},
  {tipo:'num', q:R`¿En qué valor de $x$ corta el plano $2x+3y+6z=12$ al eje $x$?`, ok:6, tol:0.001,
   exp:R`En el eje $x$ se cumple $y=z=0$, así que $2x=12$ y $x=6$.`,
   ver:'Las trazas'},
  {tipo:'alt', q:R`¿Cuál de estos puntos está en el plano $2x-y+3z=6$?`,
   op:[R`$(3,0,0)$`,R`$(0,6,0)$`,R`$(1,1,1)$`,R`$(0,0,3)$`], ok:0,
   exp:R`Se reemplaza: $2\cdot3-0+0=6$. Los otros dan $-6$, $4$ y $9$.`},
  {tipo:'alt', q:'¿Por qué tres puntos alineados no sirven para definir un plano?',
   op:['Porque por una recta pasan infinitos planos','Porque el producto cruz da un vector demasiado grande','Porque tres puntos nunca bastan, hacen falta cuatro','Sí sirven, siempre definen un plano único'], ok:0,
   exp:R`Si los puntos están en una recta, $\vec{AB}$ y $\vec{AC}$ son paralelos y su producto cruz es $\vec 0$: no hay normal. Cualquier plano que contenga esa recta sirve.`,
   ver:'El plano por tres puntos'},
  {tipo:'des', q:R`Encuentra la ecuación del plano que pasa por $A=(1,0,0)$, $B=(0,2,0)$ y $C=(0,0,3)$.`,
   pasos:[
     {tex:R`\vec{AB}=(-1,2,0),\qquad \vec{AC}=(-1,0,3)`, nota:'Dos vectores dentro del plano.'},
     {tex:R`\vec n=\vec{AB}\times\vec{AC}=(2\cdot3-0\cdot0,\ 0\cdot(-1)-(-1)\cdot3,\ (-1)\cdot0-2\cdot(-1))=(6,3,2)`, nota:'El producto cruz es perpendicular a los dos, así que es normal al plano.'},
     {tex:R`6(x-1)+3(y-0)+2(z-0)=0`, nota:'Punto A y normal.'},
     {tex:R`6x+3y+2z=6`, nota:'Comprobación: B da 6 y C da 6.'}
   ], res:R`$6x+3y+2z=6$`}
]);

registrarPractica('recta-espacio',[
  {tipo:'alt', q:R`¿Cuál es un vector director de la recta que pasa por $(1,2,3)$ y $(3,3,5)$?`,
   op:[R`$(2,1,2)$`,R`$(4,5,8)$`,R`$(1,2,3)$`,R`$(3,3,5)$`], ok:0,
   exp:R`Se restan los dos puntos: $(3-1,\ 3-2,\ 5-3)=(2,1,2)$. Sumarlos, o usar uno de los puntos, no da una dirección.`,
   ver:'La recta que pasa por dos puntos'},
  {tipo:'alt', q:R`¿Cuál de estos puntos está en $(x,y,z)=(1,0,2)+t(1,-1,3)$?`,
   op:[R`$(3,-2,8)$`,R`$(2,1,5)$`,R`$(1,-1,3)$`,R`$(4,-3,10)$`], ok:0,
   exp:R`Con $t=2$: $(1+2,\ 0-2,\ 2+6)=(3,-2,8)$. En los otros no hay un mismo $t$ que funcione en las tres coordenadas.`,
   ver:'ecuación vectorial'},
  {tipo:'alt', q:R`¿Cómo se escribe en forma simétrica la recta por $(1,4,2)$ con director $(2,0,-1)$?`,
   op:[R`$\dfrac{x-1}{2}=\dfrac{z-2}{-1},\ \ y=4$`,R`$\dfrac{x-1}{2}=\dfrac{y-4}{0}=\dfrac{z-2}{-1}$`,R`$\dfrac{x-1}{2}=\dfrac{z-2}{-1}$, sin más`,R`$\dfrac{x-2}{1}=\dfrac{z+1}{2},\ \ y=0$`], ok:0,
   exp:R`No se puede dividir por cero. Como la componente $y$ del director es 0, la $y$ no cambia nunca: se escribe aparte, $y=4$. Si se omite, la ecuación describe un plano y no una recta.`,
   ver:'Cuando una componente del director es cero'},
  {tipo:'num', q:R`En la recta $x=2+t$, $y=-1+3t$, $z=4-2t$, ¿cuánto vale $z$ cuando $x=5$?`, ok:-2, tol:0.001,
   exp:R`$x=5$ pide $t=3$, y entonces $z=4-6=-2$.`,
   ver:'Tres formas'},
  {tipo:'des', q:R`Escribe la recta que pasa por $A=(2,-1,0)$ y $B=(4,1,3)$ en forma vectorial, paramétrica y simétrica.`,
   pasos:[
     {tex:R`\vec v=B-A=(2,2,3)`, nota:'El director sale de restar los puntos.'},
     {tex:R`(x,y,z)=(2,-1,0)+t(2,2,3)`, nota:'Forma vectorial con A como punto de paso.'},
     {tex:R`x=2+2t,\quad y=-1+2t,\quad z=3t`, nota:'Paramétricas.'},
     {tex:R`\frac{x-2}{2}=\frac{y+1}{2}=\frac{z}{3}`, nota:'Simétrica: se despeja t de cada una. Con t = 1 se obtiene B.'}
   ], res:R`$\dfrac{x-2}{2}=\dfrac{y+1}{2}=\dfrac z3$`}
]);

registrarPractica('distancias-espacio',[
  {tipo:'num', q:R`¿Cuál es la distancia entre $(1,2,3)$ y $(4,6,15)$?`, ok:13, tol:0.001,
   exp:R`$\sqrt{3^2+4^2+12^2}=\sqrt{169}=13$.`,
   ver:'Distancia entre dos puntos'},
  {tipo:'num', q:R`¿Cuál es la distancia del punto $(1,1,1)$ al plano $2x+y-2z=-6$? Escríbela con tres decimales.`, ok:7/3, tol:0.002,
   exp:R`$d=\dfrac{|2+1-2-(-6)|}{\sqrt{4+1+4}}=\dfrac{7}{3}\approx2{,}333$.`,
   ver:'Distancia de un punto a un plano'},
  {tipo:'num', q:R`¿Cuál es la distancia entre los planos $2x+y+2z=3$ y $2x+y+2z=9$?`, ok:2, tol:0.001,
   exp:R`Son paralelos (misma normal), así que $d=\dfrac{|9-3|}{\sqrt{4+1+4}}=\dfrac63=2$.`,
   ver:'Distancia entre planos paralelos'},
  {tipo:'alt', q:R`¿Cómo se calcula la distancia de un punto $Q$ a una recta con punto $P_0$ y director $\vec v$?`,
   op:[R`$\dfrac{\|\vec v\times\overrightarrow{P_0Q}\|}{\|\vec v\|}$`,R`$\dfrac{|\vec v\cdot\overrightarrow{P_0Q}|}{\|\vec v\|}$`,R`$\|\overrightarrow{P_0Q}\|$`,R`$\|\vec v\times\overrightarrow{P_0Q}\|$`], ok:0,
   exp:R`El producto cruz da el área del paralelogramo, y la altura (la distancia) es el área dividida por la base $\|\vec v\|$. Con el producto punto se obtiene la parte <b>a lo largo</b> de la recta, no la perpendicular.`,
   ver:'Distancia de un punto a una recta'},
  {tipo:'alt', q:'Dos rectas se cruzan (no se cortan y no son paralelas). ¿Qué fórmula da la distancia entre ellas?',
   op:[R`$\dfrac{|\overrightarrow{P_1P_2}\cdot(\vec v_1\times\vec v_2)|}{\|\vec v_1\times\vec v_2\|}$`,R`$\|\overrightarrow{P_1P_2}\|$`,R`$\dfrac{\|\vec v_1\times\vec v_2\|}{\|\overrightarrow{P_1P_2}\|}$`,'Es cero, porque las rectas siempre se cortan'], ok:0,
   exp:R`$\vec v_1\times\vec v_2$ es perpendicular a las dos rectas, y la distancia es la proyección de $\overrightarrow{P_1P_2}$ sobre esa dirección.`,
   ver:'se cruzan'},
  {tipo:'des', q:R`Calcula la distancia del punto $Q=(1,2,-1)$ a la recta $(x,y,z)=t(1,1,0)$.`,
   pasos:[
     {tex:R`P_0=(0,0,0),\quad \vec v=(1,1,0),\quad \overrightarrow{P_0Q}=(1,2,-1)`, nota:'Datos de la recta y vector al punto.'},
     {tex:R`\vec v\times\overrightarrow{P_0Q}=(1\cdot(-1)-0\cdot2,\ 0\cdot1-1\cdot(-1),\ 1\cdot2-1\cdot1)=(-1,1,1)`, nota:'Producto cruz.'},
     {tex:R`\|(-1,1,1)\|=\sqrt3,\qquad \|\vec v\|=\sqrt2`, nota:'Las dos normas.'},
     {tex:R`d=\frac{\sqrt3}{\sqrt2}=\frac{\sqrt6}{2}\approx1{,}22`, nota:'Área dividida por base.'}
   ], res:R`$d=\tfrac{\sqrt6}{2}\approx1{,}22$`}
]);

registrarPractica('paralelismo-espacio',[
  {tipo:'alt', q:'Dos rectas en el espacio no se cortan y tampoco son paralelas. ¿Cómo se llaman?',
   op:['Rectas que se cruzan','Rectas secantes','Rectas coincidentes','Eso no puede pasar'], ok:0,
   exp:'En el plano no puede pasar, pero en el espacio sí: van en direcciones distintas y a «alturas» distintas. Por eso en el espacio son cuatro casos y no tres.',
   ver:'cuatro casos'},
  {tipo:'alt', q:R`Una recta tiene director $\vec v$ y un plano tiene normal $\vec n$. Si $\vec v\cdot\vec n=0$, ¿qué se puede afirmar?`,
   op:['La recta es paralela al plano o está contenida en él','La recta es perpendicular al plano','La recta corta al plano en un punto','La recta y el plano no tienen relación'], ok:0,
   exp:R`Si el director es perpendicular a la normal, la recta va «a lo largo» del plano. Para saber si está dentro o es paralela se prueba si un punto de la recta cumple la ecuación del plano.`,
   ver:'recta y un plano'},
  {tipo:'alt', q:R`¿Cómo son los planos con normales $(1,2,-1)$ y $(2,4,-2)$?`,
   op:['Paralelos (o coincidentes)','Perpendiculares','Secantes, en un ángulo cualquiera','No se puede saber nada sin la ecuación'], ok:0,
   exp:R`$(2,4,-2)=2(1,2,-1)$: las normales son paralelas, y entonces los planos también. Si además comparten un punto, son el mismo plano.`,
   ver:'entre dos planos'},
  {tipo:'num', q:R`¿Cuántos grados mide el ángulo entre rectas con directores $(1,0,0)$ y $(1,1,0)$?`, ok:45, tol:0.5, unidad:'°',
   exp:R`$\cos\theta=\dfrac{|1|}{1\cdot\sqrt2}$, así que $\theta=45^\circ$.`,
   ver:'Ángulo entre dos rectas'},
  {tipo:'alt', q:R`¿Cómo son los planos $x+y+z=1$ y $x-y=0$?`,
   op:['Perpendiculares','Paralelos','Coincidentes','Secantes, pero no perpendiculares'], ok:0,
   exp:R`$(1,1,1)\cdot(1,-1,0)=1-1+0=0$: las normales son perpendiculares, y por eso los planos también.`,
   ver:'entre dos planos'},
  {tipo:'des', q:R`Determina la posición relativa de $r_1:(x,y,z)=(1,0,0)+t(1,1,0)$ y $r_2:(x,y,z)=(0,1,1)+s(1,-1,0)$.`,
   pasos:[
     {tex:R`(1,1,0)\neq k(1,-1,0)`, nota:'Los directores no son paralelos: las rectas no son paralelas ni coincidentes.'},
     {tex:R`1+t=s,\qquad t=1-s,\qquad 0=1`, nota:'Se igualan coordenada a coordenada para buscar un punto común.'},
     {tex:R`0=1\ \text{es imposible}`, nota:'La tercera ecuación no se cumple para ningún t, s: no se cortan.'},
     {tex:R`\text{no paralelas y sin punto común}\ \Rightarrow\ \text{se cruzan}`, nota:'Es el cuarto caso, que solo existe en el espacio.'}
   ], res:'Las rectas se cruzan.'}
]);

registrarPractica('rectas-planos',[
  {tipo:'num', q:R`La recta $(x,y,z)=(1,2,0)+t(1,0,2)$ corta al plano $x+y+z=9$. ¿Para qué valor de $t$?`, ok:2, tol:0.001,
   exp:R`Se reemplaza la recta en el plano: $(1+t)+2+2t=9$, o sea $3+3t=9$ y $t=2$. El punto es $(3,2,4)$.`,
   ver:'Intersección entre una recta y un plano'},
  {tipo:'alt', q:'¿Qué figura es la intersección de dos planos que no son paralelos?',
   op:['Una recta','Un punto','Un plano','Dos rectas'], ok:0,
   exp:R`Dos planos que no son paralelos se cortan en una recta, cuyo director es $\vec n_1\times\vec n_2$.`,
   ver:'Intersección de dos planos'},
  {tipo:'alt', q:R`¿Cómo se calcula el ángulo $\varphi$ entre una recta (director $\vec v$) y un plano (normal $\vec n$)?`,
   op:[R`$\sen\varphi=\dfrac{|\vec v\cdot\vec n|}{\|\vec v\|\|\vec n\|}$`,R`$\cos\varphi=\dfrac{|\vec v\cdot\vec n|}{\|\vec v\|\|\vec n\|}$`,R`$\tan\varphi=\vec v\cdot\vec n$`,R`$\varphi=\vec v\times\vec n$`], ok:0,
   exp:R`El producto punto da el ángulo con la <b>normal</b>, que es el complemento del ángulo con el plano. Por eso aparece el seno en vez del coseno.`,
   ver:'Ángulo entre una recta y un plano'},
  {tipo:'alt', q:R`¿Cuál es el vector director de la recta en que se cortan dos planos de normales $\vec n_1$ y $\vec n_2$?`,
   op:[R`$\vec n_1\times\vec n_2$`,R`$\vec n_1+\vec n_2$`,R`$\vec n_1\cdot\vec n_2$`,R`$\vec n_1$`], ok:0,
   exp:'La recta está en los dos planos, así que es perpendicular a las dos normales. El producto cruz da justo un vector perpendicular a ambas.',
   ver:'Intersección de dos planos'},
  {tipo:'num', q:R`¿Cuántos grados mide el ángulo entre la recta de director $(0,0,1)$ y el plano $z=0$?`, ok:90, tol:0.5, unidad:'°',
   exp:R`El director es paralelo a la normal $(0,0,1)$, así que $\sen\varphi=1$ y la recta es perpendicular al plano.`},
  {tipo:'des', q:R`Encuentra la recta de intersección de los planos $x+y+z=6$ y $x-y=0$.`,
   pasos:[
     {tex:R`\vec v=(1,1,1)\times(1,-1,0)=(1\cdot0-1\cdot(-1),\ 1\cdot1-1\cdot0,\ 1\cdot(-1)-1\cdot1)=(1,1,-2)`, nota:'El director es el producto cruz de las normales.'},
     {tex:R`x=0\ \Rightarrow\ y=0,\ z=6`, nota:'Se busca un punto común fijando una coordenada: P₀ = (0, 0, 6).'},
     {tex:R`(x,y,z)=(0,0,6)+t(1,1,-2)`, nota:'Punto y director.'},
     {tex:R`t+t+(6-2t)=6\ \checkmark\qquad t-t=0\ \checkmark`, nota:'Comprobación en los dos planos.'}
   ], res:R`$(x,y,z)=(0,0,6)+t(1,1,-2)$`}
]);
})();

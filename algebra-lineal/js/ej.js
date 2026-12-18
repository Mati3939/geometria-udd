/* Ejercicios de Álgebra Lineal. Formato en assets/app/practicar.js. */
(()=>{
const R=String.raw;
const pm=R`\begin{bmatrix}`, fm=R`\end{bmatrix}`;

registrarPractica('matrices',[
  {tipo:'des', q:R`Calcula la inversa de $A=\begin{bmatrix}1&0&2\\2&1&3\\0&1&1\end{bmatrix}$ por Gauss-Jordan.`,
   pistas:[R`Escribe $[A\,|\,I]$ y haz ceros bajo el primer pivote con $F_2\to F_2-2F_1$.`,R`Después $F_3\to F_3-F_2$ deja un 2 en la posición $(3,3)$.`],
   pasos:[
     {tex:R`F_2\to F_2-2F_1:\quad [\,0\ \ 1\ \ {-1}\ |\ {-2}\ \ 1\ \ 0\,]`, nota:''},
     {tex:R`F_3\to F_3-F_2:\quad [\,0\ \ 0\ \ 2\ |\ 2\ \ {-1}\ \ 1\,]\ \Rightarrow\ F_3\to\tfrac12F_3`, nota:''},
     {tex:R`F_2\to F_2+F_3,\qquad F_1\to F_1-2F_3`, nota:'Ceros sobre el último pivote.'},
     {tex:R`A^{-1}=\begin{bmatrix}-1&1&-1\\-1&\tfrac12&\tfrac12\\1&-\tfrac12&\tfrac12\end{bmatrix}`, nota:R`Comprobación: $AA^{-1}=I$.`}
   ], res:R`$A^{-1}=\begin{bmatrix}-1&1&-1\\-1&\tfrac12&\tfrac12\\1&-\tfrac12&\tfrac12\end{bmatrix}$`,
   lab:{modo:'gauss', M:'1 0 2\n2 1 3\n0 1 1', tarea:'inversa'}, ver:'Inversa por Gauss'},
  {tipo:'des', q:R`Calcula la inversa de $\begin{bmatrix}2&1\\5&3\end{bmatrix}$.`,
   pistas:[R`Para 2×2: intercambia la diagonal, cambia el signo de la otra y divide por el determinante.`],
   pasos:[
     {tex:R`\det=2\cdot3-1\cdot5=1`, nota:''},
     {tex:R`A^{-1}=\frac11\begin{bmatrix}3&-1\\-5&2\end{bmatrix}`, nota:''}
   ], res:R`$\begin{bmatrix}3&-1\\-5&2\end{bmatrix}$`, lab:{modo:'gauss', M:'2 1\n5 3', tarea:'inversa'}, ver:'Inversa por Gauss'},
  {tipo:'num', q:R`Si $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$ y $B=\begin{bmatrix}2&0\\1&-1\end{bmatrix}$, ¿cuál es la entrada $(2,1)$ de $AB$?`, ok:10, tol:0.001,
   pistas:[R`Es la fila 2 de $A$ por la columna 1 de $B$.`],
   pasos:[{tex:R`(3,4)\cdot(2,1)=6+4=10`, nota:''}], ver:'Producto de matrices'},
  {tipo:'alt', q:R`Si $A$ es $2\times3$ y $B$ es $3\times4$, ¿qué tamaño tiene $AB$?`, op:[R`$2\times4$`,R`$3\times3$`,R`$4\times2$`,'No se puede multiplicar'], ok:0,
   exp:R`Las columnas de $A$ (3) coinciden con las filas de $B$ (3). El resultado tiene las filas de $A$ y las columnas de $B$.`, ver:'Producto de matrices'},
  {tipo:'alt', q:R`¿A qué es igual $(AB)^T$?`, op:[R`$B^TA^T$`,R`$A^TB^T$`,R`$AB$`,R`$BA$`], ok:0,
   exp:R`La transpuesta de un producto invierte el orden, igual que la inversa.`, ver:'Transpuesta'},
  {tipo:'alt', q:R`¿Cuál de estas matrices es antisimétrica?`, op:[R`$\begin{bmatrix}0&3\\-3&0\end{bmatrix}$`,R`$\begin{bmatrix}1&3\\-3&1\end{bmatrix}$`,R`$\begin{bmatrix}0&3\\3&0\end{bmatrix}$`,R`$\begin{bmatrix}1&0\\0&-1\end{bmatrix}$`], ok:0,
   exp:R`Antisimétrica significa $A^T=-A$: la diagonal tiene que ser cero y $a_{ij}=-a_{ji}$.`, ver:'Transpuesta'}
]);

registrarPractica('determinantes',[
  {tipo:'num', q:R`Calcula $\det\begin{bmatrix}2&0&0&1\\0&1&0&0\\1&0&3&0\\0&2&0&1\end{bmatrix}$.`, ok:6, tol:0.001,
   pistas:[R`La fila 2 tiene un solo número distinto de cero: desarrolla por ella.`,R`El signo de la posición $(2,2)$ es $+$.`],
   pasos:[
     {tex:R`\det A=1\cdot(+1)\begin{vmatrix}2&0&1\\1&3&0\\0&0&1\end{vmatrix}`, nota:'Desarrollo por la fila 2.'},
     {tex:R`\begin{vmatrix}2&0&1\\1&3&0\\0&0&1\end{vmatrix}=1\cdot\begin{vmatrix}2&0\\1&3\end{vmatrix}=6`, nota:'Ahora por la fila 3.'}
   ], lab:{modo:'gauss', M:'2 0 0 1\n0 1 0 0\n1 0 3 0\n0 2 0 1', tarea:'det'}, ver:'cofactores'},
  {tipo:'num', q:R`Calcula $\det\begin{bmatrix}1&2&0\\3&1&2\\0&1&1\end{bmatrix}$.`, ok:-7, tol:0.001,
   pistas:[R`Desarrolla por la primera fila: tiene un cero.`],
   pasos:[
     {tex:R`1\begin{vmatrix}1&2\\1&1\end{vmatrix}-2\begin{vmatrix}3&2\\0&1\end{vmatrix}+0=1(-1)-2(3)`, nota:''},
     {tex:R`=-7`, nota:''}
   ], lab:{modo:'gauss', M:'1 2 0\n3 1 2\n0 1 1', tarea:'det'}, ver:'cofactores'},
  {tipo:'num', q:R`$A$ es $3\times3$ y $\det A=3$. ¿Cuánto vale $\det(2A)$?`, ok:24, tol:0.001,
   pistas:[R`Multiplicar la matriz por 2 multiplica cada una de las 3 filas por 2.`],
   pasos:[{tex:R`\det(2A)=2^3\det A=8\cdot3=24`, nota:''}], ver:'Propiedades'},
  {tipo:'num', q:R`Si $\det A=4$ y $\det B=-2$ (ambas $n\times n$), ¿cuánto vale $\det(A^2B^T)$?`, ok:-32, tol:0.001,
   pistas:[R`El determinante de un producto es el producto de los determinantes, y la transpuesta no lo cambia.`],
   pasos:[{tex:R`\det(A)^2\det(B)=16\cdot(-2)=-32`, nota:''}], ver:'Propiedades'},
  {tipo:'alt', q:R`¿Qué le pasa al determinante si se intercambian dos filas?`, op:['Cambia de signo','No cambia','Se multiplica por 2','Se vuelve cero'], ok:0,
   exp:R`Cada intercambio cambia el signo. Sumar a una fila un múltiplo de otra no lo cambia.`, ver:'Operaciones de fila'},
  {tipo:'num', q:R`¿Para qué valor positivo de $k$ la matriz $\begin{bmatrix}k&2\\8&k\end{bmatrix}$ no es invertible?`, ok:4, tol:0.001,
   pistas:[R`No es invertible cuando su determinante es cero.`],
   pasos:[{tex:R`k^2-16=0\ \Rightarrow\ k=\pm4`, nota:'El positivo es 4.'}], ver:'Propiedades'}
]);

registrarPractica('sistemas',[
  {tipo:'des', q:R`Resuelve $\begin{cases}x+y+z=6\\2x-y+z=3\\x+2y-z=2\end{cases}$.`,
   pistas:[R`Escalona la matriz aumentada: $F_2\to F_2-2F_1$ y $F_3\to F_3-F_1$.`,R`Te queda $-3y-z=-9$ y $y-2z=-4$.`],
   pasos:[
     {tex:R`\left[\begin{array}{ccc|c}1&1&1&6\\0&-3&-1&-9\\0&1&-2&-4\end{array}\right]`, nota:'Primer pivote.'},
     {tex:R`y=2z-4\ \Rightarrow\ -3(2z-4)-z=-9\ \Rightarrow\ z=3`, nota:''},
     {tex:R`y=2,\qquad x=6-2-3=1`, nota:'Sustitución hacia atrás.'}
   ], res:R`$x=1,\ y=2,\ z=3$`, lab:{modo:'gauss', M:'1 1 1 | 6\n2 -1 1 | 3\n1 2 -1 | 2', tarea:'sistema'}, ver:'Gauss'},
  {tipo:'des', q:R`Discute según $k$ el sistema $\begin{cases}x+y+z=1\\x+ky+z=2\\x+y+kz=3\end{cases}$.`,
   pistas:[R`Calcula $\det A$ en función de $k$.`,R`$\det A=(k-1)^2$. Analiza aparte $k=1$.`],
   pasos:[
     {tex:R`\det A=\begin{vmatrix}1&1&1\\1&k&1\\1&1&k\end{vmatrix}=(k-1)^2`, nota:''},
     {tex:R`k\neq1:\ \operatorname{rg}A=\operatorname{rg}[A|b]=3`, nota:'Compatible determinado.'},
     {tex:R`k=1:\ x+y+z=1\ \text{y}\ x+y+z=2`, nota:R`Contradicción: $\operatorname{rg}A=1\neq\operatorname{rg}[A|b]$. Incompatible.`}
   ], res:R`Si $k\neq1$, compatible determinado. Si $k=1$, incompatible.`, lab:{modo:'gauss', M:'1 1 1 | 1\n1 1 1 | 2\n1 1 1 | 3', tarea:'sistema'}, ver:'Rouché'},
  {tipo:'num', q:R`Usa Cramer en $\begin{cases}2x+y=5\\x-3y=-1\end{cases}$. ¿Cuánto vale $x$?`, ok:2, tol:0.001,
   pistas:[R`$\det A=2(-3)-1\cdot1=-7$.`,R`$A_x$ es $A$ con la primera columna cambiada por $(5,-1)$.`],
   pasos:[{tex:R`x=\frac{\begin{vmatrix}5&1\\-1&-3\end{vmatrix}}{-7}=\frac{-15+1}{-7}=2`, nota:''}],
   lab:{modo:'gauss', M:'2 1 | 5\n1 -3 | -1', tarea:'sistema'}, ver:'Cramer'},
  {tipo:'alt', q:R`Un sistema tiene $\operatorname{rg}A=2$ y $\operatorname{rg}[A|b]=3$. ¿Cómo es?`, op:['Incompatible','Compatible determinado','Compatible indeterminado','Depende del número de incógnitas'], ok:0,
   exp:R`Si los rangos son distintos, aparece una fila $0=c$ con $c\neq0$: no hay solución.`, ver:'Rouché'},
  {tipo:'alt', q:R`Un sistema homogéneo $Ax=0$ con $A$ cuadrada y $\det A\neq0$, ¿qué soluciones tiene?`, op:['Solo la trivial','Infinitas','Ninguna','Depende de b'], ok:0,
   exp:R`Un homogéneo siempre tiene la solución $x=0$. Con $\det A\neq0$ la solución es única, así que es solo esa.`, ver:'Rouché'},
  {tipo:'num', q:R`¿Cuál es el rango de $\begin{bmatrix}1&2&3\\2&4&6\\1&0&1\end{bmatrix}$?`, ok:2, tol:0.001,
   pistas:[R`Fíjate en la relación entre la fila 1 y la fila 2.`],
   pasos:[{tex:R`F_2=2F_1\ \Rightarrow\ \text{quedan 2 filas independientes}`, nota:R`$F_1$ y $F_3$ no son proporcionales.`}],
   lab:{modo:'gauss', M:'1 2 3\n2 4 6\n1 0 1', tarea:'ferf'}, ver:'Gauss'}
]);

registrarPractica('subespacios',[
  {tipo:'des', q:R`Demuestra que $W=\{(x,y,z)\in\mathbb R^3:\ x-2y+z=0\}$ es subespacio de $\mathbb R^3$.`,
   pistas:[R`Revisa las tres condiciones: cero, suma y producto por escalar.`,R`Toma $u=(x_1,y_1,z_1)$ y $v=(x_2,y_2,z_2)$ en $W$ y suma sus ecuaciones.`],
   pasos:[
     {tex:R`0-2\cdot0+0=0\ \Rightarrow\ 0\in W`, nota:''},
     {tex:R`(x_1+x_2)-2(y_1+y_2)+(z_1+z_2)=0+0=0`, nota:R`$u+v\in W$.`},
     {tex:R`\alpha x_1-2\alpha y_1+\alpha z_1=\alpha\cdot0=0`, nota:R`$\alpha u\in W$.`}
   ], res:R`Cumple las tres condiciones: es subespacio (un plano por el origen).`, ver:'Criterio'},
  {tipo:'alt', q:R`¿Cuál de estos conjuntos es subespacio de $\mathbb R^2$?`, op:[R`$\{(x,y):y=3x\}$`,R`$\{(x,y):y=3x+1\}$`,R`$\{(x,y):xy=0\}$`,R`$\{(x,y):x\ge0\}$`], ok:0,
   exp:R`$y=3x+1$ no contiene al cero. En $xy=0$ la suma falla: $(1,0)+(0,1)$. En $x\ge0$ falla el producto por $-1$.`, ver:'Criterio'},
  {tipo:'alt', q:R`¿Es $W=\{A\in M_2(\mathbb R):\det A=0\}$ un subespacio?`, op:['No, la suma de dos de ellas puede tener determinante distinto de 0','Sí, porque contiene a la matriz nula','Sí, porque es cerrado bajo producto por escalar','No, porque no contiene a la matriz nula'], ok:0,
   exp:R`$\begin{bmatrix}1&0\\0&0\end{bmatrix}+\begin{bmatrix}0&0\\0&1\end{bmatrix}=I$, y $\det I=1$. Falla la suma.`, ver:'Ejemplos'},
  {tipo:'des', q:R`Escribe $A=\begin{bmatrix}1&4\\2&3\end{bmatrix}$ como suma de una matriz simétrica y una antisimétrica.`,
   pistas:[R`$S=\tfrac12(A+A^T)$ y $K=\tfrac12(A-A^T)$.`],
   pasos:[
     {tex:R`S=\tfrac12\begin{bmatrix}2&6\\6&6\end{bmatrix}=\begin{bmatrix}1&3\\3&3\end{bmatrix}`, nota:''},
     {tex:R`K=\tfrac12\begin{bmatrix}0&2\\-2&0\end{bmatrix}=\begin{bmatrix}0&1\\-1&0\end{bmatrix}`, nota:R`Comprobación: $S+K=A$.`}
   ], res:R`$S=\begin{bmatrix}1&3\\3&3\end{bmatrix}$, $K=\begin{bmatrix}0&1\\-1&0\end{bmatrix}$`, ver:'Suma, intersección'},
  {tipo:'num', q:R`$W_1$ y $W_2$ son dos planos de $\mathbb R^3$ que se cortan en una recta. ¿Cuál es $\dim(W_1+W_2)$?`, ok:3, tol:0.001,
   pistas:[R`Usa $\dim(W_1+W_2)=\dim W_1+\dim W_2-\dim(W_1\cap W_2)$.`],
   pasos:[{tex:R`2+2-1=3`, nota:R`La suma es todo $\mathbb R^3$.`}], ver:'Suma, intersección'},
  {tipo:'alt', q:R`¿Por qué las soluciones de $Ax=b$ con $b\neq0$ no forman un subespacio?`, op:['Porque no contienen al vector cero','Porque son infinitas','Porque A no es cuadrada','Sí forman un subespacio'], ok:0,
   exp:R`$A\cdot0=0\neq b$, así que el cero no es solución.`, ver:'Ejemplos'}
]);

registrarPractica('bases',[
  {tipo:'des', q:R`¿Son linealmente independientes $(1,2,1)$, $(0,1,3)$ y $(2,5,5)$?`,
   pistas:[R`Son 3 vectores en $\mathbb R^3$: calcula el determinante con ellos como columnas.`],
   pasos:[
     {tex:R`\begin{vmatrix}1&0&2\\2&1&5\\1&3&5\end{vmatrix}=1(5-15)-0+2(6-1)=0`, nota:''},
     {tex:R`(2,5,5)=2(1,2,1)+(0,1,3)`, nota:'Por eso son dependientes.'}
   ], res:'No: son linealmente dependientes.', lab:{modo:'gauss', M:'1 0 2\n2 1 5\n1 3 5', tarea:'det'}, ver:'Independencia'},
  {tipo:'num', q:R`¿Para qué valor positivo de $k$ los vectores $(1,k)$ y $(k,4)$ son linealmente dependientes?`, ok:2, tol:0.001,
   pistas:[R`Dos vectores de $\mathbb R^2$ son dependientes si el determinante que forman es cero.`],
   pasos:[{tex:R`\begin{vmatrix}1&k\\k&4\end{vmatrix}=4-k^2=0\ \Rightarrow\ k=\pm2`, nota:''}], ver:'Independencia'},
  {tipo:'des', q:R`Encuentra una base y la dimensión de $W=\{(x,y,z,w):\ x+y-z=0,\ y+w=0\}$.`,
   pistas:[R`Despeja dos variables en función de las otras: $w=-y$ y $x=z-y$.`,R`Escribe el vector general y sepáralo por $y$ y por $z$.`],
   pasos:[
     {tex:R`(x,y,z,w)=(z-y,\ y,\ z,\ -y)`, nota:''},
     {tex:R`=y(-1,1,0,-1)+z(1,0,1,0)`, nota:'Dos vectores independientes.'}
   ], res:R`Base $\{(-1,1,0,-1),\ (1,0,1,0)\}$, $\dim W=2$.`, ver:'Base y dimensión'},
  {tipo:'num', q:R`¿Cuál es la dimensión del subespacio de las matrices simétricas $3\times3$?`, ok:6, tol:0.001,
   pistas:[R`Una simétrica queda determinada por la diagonal y lo que está sobre ella.`],
   pasos:[{tex:R`3+2+1=6`, nota:'3 entradas en la diagonal y 3 sobre ella.'}], ver:'Base y dimensión'},
  {tipo:'des', q:R`Escribe $(3,5)$ como combinación lineal de $(1,1)$ y $(1,-1)$.`,
   pistas:[R`Plantea $a(1,1)+b(1,-1)=(3,5)$.`],
   pasos:[
     {tex:R`a+b=3,\qquad a-b=5`, nota:''},
     {tex:R`a=4,\quad b=-1`, nota:''}
   ], res:R`$(3,5)=4(1,1)-(1,-1)$`, lab:{modo:'gauss', M:'1 1 | 3\n1 -1 | 5', tarea:'sistema'}, ver:'Combinación lineal'},
  {tipo:'alt', q:R`Cuatro vectores de $\mathbb R^3$...`, op:['siempre son linealmente dependientes','siempre generan R³','pueden ser una base','son independientes si ninguno es cero'], ok:0,
   exp:R`En un espacio de dimensión 3 no puede haber más de 3 vectores independientes.`, ver:'Base y dimensión'}
]);

registrarPractica('producto-interior',[
  {tipo:'des', q:R`Calcula la proyección ortogonal de $v=(3,4)$ sobre $w=(1,2)$.`,
   pistas:[R`$\operatorname{proy}_wv=\frac{\langle v,w\rangle}{\langle w,w\rangle}w$.`],
   pasos:[
     {tex:R`\langle v,w\rangle=3+8=11,\qquad \langle w,w\rangle=5`, nota:''},
     {tex:R`\operatorname{proy}_wv=\tfrac{11}{5}(1,2)=\left(\tfrac{11}5,\tfrac{22}5\right)`, nota:''}
   ], res:R`$\left(\tfrac{11}5,\tfrac{22}5\right)$`, ver:'Proyección ortogonal'},
  {tipo:'num', q:R`¿Cuál es el ángulo, en grados, entre $u=(1,0,1)$ y $v=(0,1,1)$?`, ok:60, tol:0.1, unidad:'°',
   pistas:[R`$\cos\theta=\frac{u\cdot v}{\|u\|\|v\|}$.`],
   pasos:[{tex:R`\cos\theta=\frac{1}{\sqrt2\cdot\sqrt2}=\frac12\ \Rightarrow\ \theta=60^\circ`, nota:''}], ver:'Producto interior y norma'},
  {tipo:'num', q:R`¿Para qué $k$ son ortogonales $(1,k,2)$ y $(3,-1,1)$?`, ok:5, tol:0.001,
   pistas:[R`Ortogonales: producto interior igual a cero.`],
   pasos:[{tex:R`3-k+2=0\ \Rightarrow\ k=5`, nota:''}], ver:'Ortogonalidad'},
  {tipo:'num', q:R`¿Cuál es la norma de $(2,-1,2)$?`, ok:3, tol:0.001,
   pistas:[R`$\|v\|=\sqrt{v\cdot v}$.`], pasos:[{tex:R`\sqrt{4+1+4}=3`, nota:''}], ver:'Producto interior y norma'},
  {tipo:'num', q:R`Con $\langle p,q\rangle=\int_0^1p(x)q(x)\,dx$, calcula $\langle x,\,1\rangle$.`, ok:0.5, tol:0.001,
   pistas:[R`Es $\int_0^1x\,dx$.`], pasos:[{tex:R`\int_0^1x\,dx=\tfrac12`, nota:''}], ver:'Producto interior y norma'},
  {tipo:'des', q:R`Encuentra una base de $W^\perp$ si $W=\langle(1,1,0)\rangle$ en $\mathbb R^3$.`,
   pistas:[R`$W^\perp$ son los $(x,y,z)$ con $x+y=0$.`],
   pasos:[
     {tex:R`x+y=0\ \Rightarrow\ (x,-x,z)=x(1,-1,0)+z(0,0,1)`, nota:''},
     {tex:R`\dim W+\dim W^\perp=1+2=3`, nota:'Comprobación.'}
   ], res:R`$\{(1,-1,0),\ (0,0,1)\}$`, ver:'Ortogonalidad'}
]);

registrarPractica('gram-schmidt',[
  {tipo:'des', q:R`Aplica Gram-Schmidt a $v_1=(1,1,0)$, $v_2=(1,0,1)$, $v_3=(0,1,1)$.`,
   pistas:[R`$w_1=v_1$. Para $w_2$ resta a $v_2$ su proyección sobre $w_1$.`,R`Puedes multiplicar $w_2$ por 2 para quitar fracciones: $w_2=(1,-1,2)$.`],
   pasos:[
     {tex:R`w_1=(1,1,0)`, nota:''},
     {tex:R`w_2=(1,0,1)-\tfrac12(1,1,0)=\left(\tfrac12,-\tfrac12,1\right)\ \sim\ (1,-1,2)`, nota:''},
     {tex:R`w_3=(0,1,1)-\tfrac12(1,1,0)-\tfrac16(1,-1,2)=\left(-\tfrac23,\tfrac23,\tfrac23\right)\ \sim\ (-1,1,1)`, nota:R`Comprobación: $w_3\cdot w_1=0$ y $w_3\cdot w_2=0$.`}
   ], res:R`Base ortogonal $\{(1,1,0),\ (1,-1,2),\ (-1,1,1)\}$`, ver:'El proceso'},
  {tipo:'des', q:R`Ortogonaliza $v_1=(1,1,0)$ y $v_2=(1,0,1)$.`,
   pistas:[R`$\frac{\langle v_2,w_1\rangle}{\langle w_1,w_1\rangle}=\frac12$.`],
   pasos:[{tex:R`w_2=(1,0,1)-\tfrac12(1,1,0)=\left(\tfrac12,-\tfrac12,1\right)`, nota:''}],
   res:R`$\{(1,1,0),\ (1,-1,2)\}$ (con $w_2$ multiplicado por 2)`, ver:'El proceso'},
  {tipo:'num', q:R`Con $v_1=(1,2)$ y $v_2=(3,1)$, Gram-Schmidt da $w_2=v_2-c\,v_1$. ¿Cuál es la primera componente de $w_2$?`, ok:2, tol:0.001,
   pistas:[R`$c=\frac{\langle v_2,v_1\rangle}{\langle v_1,v_1\rangle}=\frac55$.`],
   pasos:[{tex:R`w_2=(3,1)-1\cdot(1,2)=(2,-1)`, nota:R`Comprobación: $(2,-1)\cdot(1,2)=0$.`}], ver:'El proceso'},
  {tipo:'des', q:R`Encuentra una base ortonormal a partir de $(3,4)$ y $(1,0)$.`,
   pistas:[R`Primero ortogonaliza, después divide cada vector por su norma.`],
   pasos:[
     {tex:R`w_2=(1,0)-\tfrac{3}{25}(3,4)=\left(\tfrac{16}{25},-\tfrac{12}{25}\right)`, nota:''},
     {tex:R`\tfrac{(3,4)}{5}=\left(\tfrac35,\tfrac45\right),\qquad \tfrac{w_2}{\|w_2\|}=\left(\tfrac45,-\tfrac35\right)`, nota:R`$\|w_2\|=\tfrac{20}{25}$.`}
   ], res:R`$\left\{\left(\tfrac35,\tfrac45\right),\ \left(\tfrac45,-\tfrac35\right)\right\}$`, ver:'El proceso'},
  {tipo:'alt', q:R`Al aplicar Gram-Schmidt, uno de los $w_i$ da el vector cero. ¿Qué significa?`, op:['Los vectores originales eran linealmente dependientes','Hubo un error de cálculo seguro','La base ya era ortogonal','Hay que normalizar antes'], ok:0,
   exp:R`$w_i=0$ quiere decir que $v_i$ era combinación de los anteriores.`, ver:'Consejos'}
]);

registrarPractica('transformaciones',[
  {tipo:'alt', q:R`¿Cuál de estas es una transformación lineal de $\mathbb R^2$ en $\mathbb R^2$?`, op:[R`$T(x,y)=(2x-y,\ 3y)$`,R`$T(x,y)=(x+1,\ y)$`,R`$T(x,y)=(xy,\ x)$`,R`$T(x,y)=(x^2,\ y)$`], ok:0,
   exp:R`Las otras fallan: $(x+1,y)$ no manda el cero al cero, y $xy$ y $x^2$ no respetan la suma.`, ver:'Definición'},
  {tipo:'des', q:R`Encuentra la matriz de $T(x,y,z)=(x+2z,\ y-z)$.`,
   pistas:[R`Las columnas son $T(e_1)$, $T(e_2)$ y $T(e_3)$.`],
   pasos:[
     {tex:R`T(1,0,0)=(1,0),\quad T(0,1,0)=(0,1),\quad T(0,0,1)=(2,-1)`, nota:''},
     {tex:R`[T]=\begin{bmatrix}1&0&2\\0&1&-1\end{bmatrix}`, nota:''}
   ], res:R`$\begin{bmatrix}1&0&2\\0&1&-1\end{bmatrix}$`, ver:'Matriz asociada'},
  {tipo:'num', q:R`$T$ es lineal con $T(1,0)=(2,1)$ y $T(0,1)=(-1,3)$. ¿Cuál es la segunda componente de $T(1,1)$?`, ok:4, tol:0.001,
   pistas:[R`$T(1,1)=T(1,0)+T(0,1)$ por linealidad.`],
   pasos:[{tex:R`T(1,1)=(2,1)+(-1,3)=(1,4)`, nota:''}],
   lab:{modo:'plano', A:[[2,-1],[1,3]], v:[1,1]}, ver:'Matriz asociada'},
  {tipo:'num', q:R`$T$ tiene matriz $\begin{bmatrix}3&1\\1&2\end{bmatrix}$. ¿Qué área tiene la imagen del cuadrado unitario?`, ok:5, tol:0.001,
   pistas:[R`El área se multiplica por $|\det[T]|$.`],
   pasos:[{tex:R`|\det|=|6-1|=5`, nota:''}], lab:{modo:'plano', A:[[3,1],[1,2]], v:[1,0]}, ver:'Transformaciones del plano'},
  {tipo:'des', q:R`Escribe la matriz de la rotación en $90^\circ$ y calcula la imagen de $(2,1)$.`,
   pistas:[R`$\cos90^\circ=0$ y $\sen90^\circ=1$.`],
   pasos:[
     {tex:R`R=\begin{bmatrix}0&-1\\1&0\end{bmatrix}`, nota:''},
     {tex:R`R\begin{bmatrix}2\\1\end{bmatrix}=\begin{bmatrix}-1\\2\end{bmatrix}`, nota:''}
   ], res:R`$(-1,2)$`, lab:{modo:'plano', A:[[0,-1],[1,0]], v:[2,1]}, ver:'Transformaciones del plano'},
  {tipo:'alt', q:R`Si $T(0)\neq0$, entonces $T$...`, op:['no es lineal','es lineal pero no inyectiva','es lineal pero no sobreyectiva','puede ser lineal'], ok:0,
   exp:R`Toda transformación lineal cumple $T(0)=T(0\cdot v)=0\cdot T(v)=0$.`, ver:'Definición'}
]);

registrarPractica('nucleo-imagen',[
  {tipo:'des', q:R`Para $T(x,y,z)=(x+y,\ y-z)$, encuentra el núcleo y la imagen. ¿Es inyectiva? ¿Sobreyectiva?`,
   pistas:[R`El núcleo sale de resolver $x+y=0$ y $y-z=0$.`,R`Usa el teorema de la dimensión para la imagen.`],
   pasos:[
     {tex:R`x=-y,\ z=y\ \Rightarrow\ \operatorname{Nu}T=\langle(-1,1,1)\rangle`, nota:R`$\dim\operatorname{Nu}T=1$.`},
     {tex:R`\dim\operatorname{Im}T=3-1=2\ \Rightarrow\ \operatorname{Im}T=\mathbb R^2`, nota:''}
   ], res:R`$\operatorname{Nu}T=\langle(-1,1,1)\rangle$, $\operatorname{Im}T=\mathbb R^2$. Sobreyectiva, no inyectiva.`,
   lab:{modo:'gauss', M:'1 1 0\n0 1 -1', tarea:'ferf'}, ver:'Teorema de la dimensión'},
  {tipo:'des', q:R`Para la matriz $\begin{bmatrix}1&2&1\\2&4&0\\3&6&1\end{bmatrix}$, da una base del núcleo y de la imagen.`,
   pistas:[R`La columna 2 es el doble de la columna 1.`,R`Escalona: las columnas con pivote de la matriz original generan la imagen.`],
   pasos:[
     {tex:R`x+2y+z=0,\quad 2x+4y=0\ \Rightarrow\ x=-2y,\ z=0`, nota:''},
     {tex:R`\operatorname{Nu}=\langle(-2,1,0)\rangle,\qquad \operatorname{Im}=\langle(1,2,3),\ (1,0,1)\rangle`, nota:'Pivotes en las columnas 1 y 3.'}
   ], res:R`$\operatorname{Nu}=\langle(-2,1,0)\rangle$, $\operatorname{Im}=\langle(1,2,3),(1,0,1)\rangle$`,
   lab:{modo:'gauss', M:'1 2 1\n2 4 0\n3 6 1', tarea:'ferf'}, ver:'Núcleo e imagen'},
  {tipo:'num', q:R`$T:\mathbb R^5\to\mathbb R^3$ es sobreyectiva. ¿Cuál es la dimensión de su núcleo?`, ok:2, tol:0.001,
   pistas:[R`$\dim\operatorname{Im}T=3$.`], pasos:[{tex:R`5=\dim\operatorname{Nu}+3\ \Rightarrow\ \dim\operatorname{Nu}=2`, nota:''}], ver:'Teorema de la dimensión'},
  {tipo:'alt', q:R`$T:\mathbb R^3\to\mathbb R^3$ tiene núcleo $\{0\}$. Entonces $T$ es...`, op:['biyectiva','inyectiva pero no sobreyectiva','sobreyectiva pero no inyectiva','ni inyectiva ni sobreyectiva'], ok:0,
   exp:R`Núcleo cero: inyectiva. Con la misma dimensión en ambos lados, la imagen tiene dimensión 3: también sobreyectiva.`, ver:'Teorema de la dimensión'},
  {tipo:'num', q:R`¿Qué dimensión tiene la imagen de la transformación con matriz $\begin{bmatrix}1&1&0&0\\2&2&0&0\end{bmatrix}$?`, ok:1, tol:0.001,
   pistas:[R`Es el rango de la matriz.`], pasos:[{tex:R`F_2=2F_1\ \Rightarrow\ \operatorname{rg}=1`, nota:''}], ver:'Núcleo e imagen'}
]);

registrarPractica('autovalores',[
  {tipo:'des', q:R`Encuentra los autovalores y autovectores de $A=\begin{bmatrix}4&1\\2&3\end{bmatrix}$.`,
   pistas:[R`$p(\lambda)=\lambda^2-\operatorname{tr}(A)\lambda+\det A=\lambda^2-7\lambda+10$.`,R`Para cada $\lambda$, resuelve $(A-\lambda I)v=0$.`],
   pasos:[
     {tex:R`\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)=0`, nota:''},
     {tex:R`\lambda=5:\ \begin{bmatrix}-1&1\\2&-2\end{bmatrix}v=0\ \Rightarrow\ v=(1,1)`, nota:''},
     {tex:R`\lambda=2:\ \begin{bmatrix}2&1\\2&1\end{bmatrix}v=0\ \Rightarrow\ v=(1,-2)`, nota:''}
   ], res:R`$\lambda=5$ con $(1,1)$ y $\lambda=2$ con $(1,-2)$`, lab:{modo:'plano', A:[[4,1],[2,3]], v:[1,1]}, ver:'Definición'},
  {tipo:'num', q:R`¿Cuál es el mayor autovalor de $\begin{bmatrix}2&0&0\\1&3&0\\4&5&7\end{bmatrix}$?`, ok:7, tol:0.001,
   pistas:[R`Es triangular.`], pasos:[{tex:R`\lambda\in\{2,3,7\}`, nota:'En una triangular los autovalores son la diagonal.'}], ver:'Atajos'},
  {tipo:'num', q:R`Una matriz $2\times2$ tiene traza 6 y determinante 8. ¿Cuál es su mayor autovalor?`, ok:4, tol:0.001,
   pistas:[R`$\lambda^2-6\lambda+8=0$.`], pasos:[{tex:R`(\lambda-4)(\lambda-2)=0`, nota:''}], ver:'Atajos'},
  {tipo:'alt', q:R`Si $Av=3v$, ¿cuánto es $A^2v$?`, op:[R`$9v$`,R`$6v$`,R`$3v$`,R`$v$`], ok:0,
   exp:R`$A^2v=A(3v)=3Av=9v$.`, ver:'Definición'},
  {tipo:'alt', q:R`¿Qué autovalores reales tiene la rotación en $90^\circ$?`, op:['Ninguno','1 y −1','0','1 doble'], ok:0,
   exp:R`Ninguna dirección queda igual al girar $90^\circ$. Su polinomio es $\lambda^2+1$, sin raíces reales.`, lab:{modo:'plano', A:[[0,-1],[1,0]], v:[1,1]}, ver:'Definición'},
  {tipo:'num', q:R`¿Para qué $k$ la matriz $\begin{bmatrix}1&2\\3&k\end{bmatrix}$ tiene a 0 como autovalor?`, ok:6, tol:0.001,
   pistas:[R`$\lambda=0$ es autovalor si y solo si $\det A=0$.`], pasos:[{tex:R`k-6=0\ \Rightarrow\ k=6`, nota:''}], ver:'Atajos'}
]);

registrarPractica('diagonalizacion',[
  {tipo:'des', q:R`Diagonaliza $A=\begin{bmatrix}4&1\\2&3\end{bmatrix}$: encuentra $P$ y $D$ con $A=PDP^{-1}$.`,
   pistas:[R`Los autovalores son 5 y 2, con autovectores $(1,1)$ y $(1,-2)$.`],
   pasos:[{tex:R`P=\begin{bmatrix}1&1\\1&-2\end{bmatrix},\qquad D=\begin{bmatrix}5&0\\0&2\end{bmatrix}`, nota:'Columnas de P en el mismo orden que D.'}],
   res:R`$P=\begin{bmatrix}1&1\\1&-2\end{bmatrix}$, $D=\begin{bmatrix}5&0\\0&2\end{bmatrix}$`, lab:{modo:'plano', A:[[4,1],[2,3]], v:[1,-2]}, ver:'Diagonalizar'},
  {tipo:'des', q:R`¿Es diagonalizable $A=\begin{bmatrix}2&0&0\\0&3&1\\0&0&3\end{bmatrix}$?`,
   pistas:[R`Es triangular: autovalores 2 (simple) y 3 (doble).`,R`Calcula $m_g(3)=3-\operatorname{rg}(A-3I)$.`],
   pasos:[
     {tex:R`A-3I=\begin{bmatrix}-1&0&0\\0&0&1\\0&0&0\end{bmatrix},\quad \operatorname{rg}=2`, nota:''},
     {tex:R`m_g(3)=1<m_a(3)=2`, nota:''}
   ], res:'No es diagonalizable.', lab:{modo:'gauss', M:'-1 0 0\n0 0 1\n0 0 0', tarea:'ferf'}, ver:'Multiplicidades'},
  {tipo:'alt', q:R`¿Es diagonalizable $\begin{bmatrix}2&1\\0&2\end{bmatrix}$?`, op:['No: tiene un solo autovector independiente','Sí: es triangular','Sí: su determinante no es cero','No: no tiene autovalores'], ok:0,
   exp:R`$\lambda=2$ doble, pero $A-2I$ tiene rango 1: $m_g=1<2$.`, lab:{modo:'plano', A:[[2,1],[0,2]], v:[1,0]}, ver:'Multiplicidades'},
  {tipo:'num', q:R`$A=PDP^{-1}$ con $D=\begin{bmatrix}2&0\\0&-1\end{bmatrix}$. ¿Cuánto vale la traza de $A^4$?`, ok:17, tol:0.001,
   pistas:[R`$A^4=PD^4P^{-1}$ tiene los mismos autovalores que $D^4$.`], pasos:[{tex:R`2^4+(-1)^4=16+1=17`, nota:''}], ver:'Diagonalizar'},
  {tipo:'alt', q:R`Una matriz $3\times3$ tiene autovalores 1, 2 y 3. ¿Es diagonalizable?`, op:['Sí, siempre','No, nunca','Solo si es simétrica','Depende de sus autovectores'], ok:0,
   exp:R`Autovalores distintos dan autovectores independientes: hay 3, una base.`, ver:'Multiplicidades'},
  {tipo:'num', q:R`¿Cuál es el producto de los autovalores de $\begin{bmatrix}1&2\\2&1\end{bmatrix}$?`, ok:-3, tol:0.001,
   pistas:[R`El producto de los autovalores es el determinante.`], pasos:[{tex:R`1-4=-3`, nota:R`Son $3$ y $-1$.`}], lab:{modo:'plano', A:[[1,2],[2,1]], v:[1,1]}, ver:'Multiplicidades'}
]);
})();

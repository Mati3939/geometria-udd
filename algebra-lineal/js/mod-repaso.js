/* Repaso de Álgebra Lineal: un registerModule por tema, en el orden del curso. */
(()=>{const R=String.raw;

/* ---------------- Unidad I · Matrices y sistemas ---------------- */
registerModule({id:'matrices', title:'Matrices e inversa', unidad:'I',
  lead:'Operaciones con matrices, producto, transpuesta e inversa por Gauss-Jordan.',
  build(sec){
    tarjeta(sec,'Producto de matrices',[
      R`$AB$ existe si el número de columnas de $A$ es igual al número de filas de $B$. La entrada $(i,j)$ es la fila $i$ de $A$ por la columna $j$ de $B$.`,
      {f:R`A_{m\times n}B_{n\times p}=C_{m\times p},\qquad c_{ij}=\sum_{k=1}^{n}a_{ik}b_{kj}`},
      {nota:R`En general $AB\neq BA$. Sí se cumplen $(AB)C=A(BC)$ y $A(B+C)=AB+AC$.`}
    ]);
    tarjeta(sec,'Transpuesta y matrices especiales',[
      {f:R`(A^T)_{ij}=a_{ji}\qquad (AB)^T=B^TA^T\qquad (A^T)^T=A`},
      {lista:[R`<b>Simétrica:</b> $A^T=A$. <b>Antisimétrica:</b> $A^T=-A$ (diagonal de ceros).`,R`<b>Triangular:</b> ceros arriba o abajo de la diagonal. Su determinante es el producto de la diagonal.`,R`<b>Identidad</b> $I$: unos en la diagonal, $AI=IA=A$.`]}
    ]);
    tarjeta(sec,'Inversa por Gauss-Jordan',[
      R`$A$ es invertible si existe $A^{-1}$ con $AA^{-1}=A^{-1}A=I$. Se escribe $[A\,|\,I]$ y se hacen operaciones elementales hasta llegar a $[I\,|\,A^{-1}]$.`,
      {f:R`[A\,|\,I]\ \xrightarrow{\text{op. elementales}}\ [I\,|\,A^{-1}]\qquad (AB)^{-1}=B^{-1}A^{-1}`},
      {f:R`\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}`},
      {nota:R`Si al escalonar aparece una fila de ceros en el lado izquierdo, $A$ no es invertible.`}
    ]);
  }});

registerModule({id:'determinantes', title:'Determinantes', unidad:'I',
  lead:'Cofactores, propiedades y cómo cambia el determinante con las operaciones de fila.',
  build(sec){
    tarjeta(sec,'Desarrollo por cofactores',[
      R`Se elige una fila o columna (mejor la que tenga más ceros) y se suma cada entrada por su cofactor.`,
      {f:R`\det A=\sum_{j=1}^{n}a_{ij}C_{ij},\qquad C_{ij}=(-1)^{i+j}M_{ij}`},
      {f:R`\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc`},
      {nota:R`$M_{ij}$ es el menor: el determinante de la matriz sin la fila $i$ ni la columna $j$. El signo $(-1)^{i+j}$ sigue un tablero de ajedrez que parte con $+$.`}
    ]);
    tarjeta(sec,'Operaciones de fila y determinante',[
      {lista:[R`Intercambiar dos filas cambia el signo.`,R`Multiplicar una fila por $k$ multiplica el determinante por $k$.`,R`Sumar a una fila un múltiplo de otra no lo cambia.`]},
      {nota:R`Estrategia: hacer ceros con la tercera operación y después desarrollar por cofactores, o llegar a una triangular y multiplicar la diagonal.`}
    ]);
    tarjeta(sec,'Propiedades',[
      {f:R`\det(AB)=\det A\,\det B\qquad \det(A^T)=\det A\qquad \det(A^{-1})=\frac{1}{\det A}\qquad \det(kA)=k^n\det A`},
      {nota:R`$A$ es invertible si y solo si $\det A\neq0$. Una fila de ceros o dos filas proporcionales dan determinante cero.`}
    ]);
  }});

registerModule({id:'sistemas', title:'Sistemas de ecuaciones', unidad:'I',
  lead:'Gauss, rango, discusión de un sistema con parámetro y regla de Cramer.',
  build(sec){
    tarjeta(sec,'Gauss y forma escalonada',[
      R`Se escribe la matriz aumentada $[A\,|\,b]$ y se escalona con operaciones elementales. En la forma escalonada reducida (F.E.R.F.) cada pivote es 1 y es el único no nulo de su columna.`,
      {nota:R`El rango es el número de filas no nulas después de escalonar.`}
    ]);
    tarjeta(sec,'Teorema de Rouché-Frobenius',[
      R`Con $n$ incógnitas:`,
      {lista:[R`$\operatorname{rg}A\neq\operatorname{rg}[A|b]$: <b>incompatible</b>, sin solución.`,R`$\operatorname{rg}A=\operatorname{rg}[A|b]=n$: <b>compatible determinado</b>, solución única.`,R`$\operatorname{rg}A=\operatorname{rg}[A|b]<n$: <b>compatible indeterminado</b>, infinitas soluciones con $n-\operatorname{rg}A$ parámetros.`]},
      {nota:R`Con parámetro: si $A$ es cuadrada, primero se buscan los valores donde $\det A=0$. Para los demás valores el sistema es compatible determinado; esos valores se analizan aparte.`}
    ]);
    tarjeta(sec,'Regla de Cramer',[
      R`Si $A$ es cuadrada y $\det A\neq0$, cada incógnita es un cociente de determinantes.`,
      {f:R`x_i=\frac{\det A_i}{\det A}`},
      {nota:R`$A_i$ es $A$ con la columna $i$ reemplazada por $b$.`}
    ]);
  }});

/* ---------------- Unidad II · Espacios vectoriales ---------------- */
registerModule({id:'subespacios', title:'Subespacios', unidad:'II',
  lead:'Cómo demostrar que un conjunto es subespacio, y suma e intersección de subespacios.',
  build(sec){
    tarjeta(sec,'Criterio de subespacio',[
      R`$W\subseteq V$ es subespacio si cumple las tres:`,
      {lista:[R`$0\in W$.`,R`Si $u,v\in W$ entonces $u+v\in W$.`,R`Si $u\in W$ y $\alpha\in\mathbb R$ entonces $\alpha u\in W$.`]},
      {nota:R`Para mostrar que <b>no</b> es subespacio basta un contraejemplo, y lo más rápido es revisar si contiene al cero: $\{(x,y):x+y=1\}$ no lo contiene.`}
    ]);
    tarjeta(sec,'Ejemplos típicos',[
      {lista:[R`Las soluciones de un sistema <b>homogéneo</b> $Ax=0$ son siempre un subespacio.`,R`Rectas y planos que pasan por el origen son subespacios de $\mathbb R^3$.`,R`En $M_2(\mathbb R)$: las simétricas, las antisimétricas y las de traza cero son subespacios. Las invertibles no.`]}
    ]);
    tarjeta(sec,'Suma, intersección y suma directa',[
      {f:R`W_1+W_2=\{w_1+w_2\}\qquad \dim(W_1+W_2)=\dim W_1+\dim W_2-\dim(W_1\cap W_2)`},
      R`La suma es directa, $W_1\oplus W_2$, cuando $W_1\cap W_2=\{0\}$.`,
      {f:R`M_n(\mathbb R)=\text{Sim}\oplus\text{Antisim},\qquad A=\tfrac12(A+A^T)+\tfrac12(A-A^T)`}
    ]);
  }});

registerModule({id:'bases', title:'Independencia, base y dimensión', unidad:'II',
  lead:'Combinación lineal, conjunto generador, independencia lineal y bases.',
  build(sec){
    tarjeta(sec,'Combinación lineal y generadores',[
      R`$v$ es combinación lineal de $v_1,\dots,v_k$ si existen escalares con $v=\alpha_1v_1+\dots+\alpha_kv_k$. Se plantea el sistema y se ve si tiene solución.`,
      {f:R`\langle v_1,\dots,v_k\rangle=\{\alpha_1v_1+\dots+\alpha_kv_k\}`}
    ]);
    tarjeta(sec,'Independencia lineal',[
      R`Son linealmente independientes si la única forma de obtener el cero es con todos los escalares cero.`,
      {f:R`\alpha_1v_1+\dots+\alpha_kv_k=0\ \Rightarrow\ \alpha_1=\dots=\alpha_k=0`},
      {nota:R`En $\mathbb R^n$: se ponen los vectores como columnas y se calcula el rango. Son independientes si el rango es $k$. Con $n$ vectores en $\mathbb R^n$ basta ver que el determinante no es cero.`}
    ]);
    tarjeta(sec,'Base y dimensión',[
      R`Una base es un conjunto generador y linealmente independiente. Todas las bases tienen la misma cantidad de vectores: la dimensión.`,
      {f:R`\dim\mathbb R^n=n\qquad \dim M_{m\times n}=mn\qquad \dim P_n=n+1`},
      {nota:R`Para encontrar una base de un subespacio dado por ecuaciones: se despeja, se escribe el vector general y se separa por parámetros.`}
    ]);
  }});

/* ---------------- Unidad III · Producto interior ---------------- */
registerModule({id:'producto-interior', title:'Producto interior y proyección', unidad:'III',
  lead:'Producto interior, norma, ángulo, ortogonalidad y proyección ortogonal.',
  build(sec){
    tarjeta(sec,'Producto interior y norma',[
      R`Un producto interior es simétrico, lineal en cada lugar y positivo: $\langle v,v\rangle>0$ si $v\neq0$.`,
      {f:R`\langle u,v\rangle=u\cdot v=\sum u_iv_i\qquad \|v\|=\sqrt{\langle v,v\rangle}\qquad \cos\theta=\frac{\langle u,v\rangle}{\|u\|\,\|v\|}`},
      {nota:R`Otro ejemplo frecuente: $\langle A,B\rangle=\operatorname{tr}(B^TA)$ en matrices, o $\langle p,q\rangle=\int_0^1p(x)q(x)\,dx$ en polinomios.`}
    ]);
    tarjeta(sec,'Ortogonalidad',[
      R`$u$ y $v$ son ortogonales si $\langle u,v\rangle=0$. Un conjunto ortogonal de vectores no nulos es linealmente independiente.`,
      {f:R`W^{\perp}=\{v:\ \langle v,w\rangle=0\ \ \forall w\in W\}\qquad \dim W+\dim W^\perp=n`}
    ]);
    tarjeta(sec,'Proyección ortogonal',[
      {f:R`\operatorname{proy}_w v=\frac{\langle v,w\rangle}{\langle w,w\rangle}\,w`},
      R`Sobre un subespacio con base ortogonal $\{w_1,\dots,w_k\}$ se suman las proyecciones sobre cada $w_i$.`,
      {nota:R`$v-\operatorname{proy}_Wv$ es ortogonal a $W$, y la proyección es el punto de $W$ más cercano a $v$.`}
    ]);
  }});

registerModule({id:'gram-schmidt', title:'Gram-Schmidt', unidad:'III',
  lead:'Convertir una base cualquiera en una base ortogonal u ortonormal.',
  build(sec){
    tarjeta(sec,'El proceso',[
      R`A cada vector se le resta su proyección sobre los que ya se ortogonalizaron.`,
      {f:R`w_1=v_1\qquad w_2=v_2-\frac{\langle v_2,w_1\rangle}{\langle w_1,w_1\rangle}w_1`},
      {f:R`w_3=v_3-\frac{\langle v_3,w_1\rangle}{\langle w_1,w_1\rangle}w_1-\frac{\langle v_3,w_2\rangle}{\langle w_2,w_2\rangle}w_2`},
      {nota:R`Para una base ortonormal se divide cada $w_i$ por su norma al final. Comprobar: $\langle w_i,w_j\rangle=0$ para $i\neq j$.`}
    ]);
    tarjeta(sec,'Consejos',[
      {lista:[R`Se puede multiplicar un $w_i$ por un escalar para quitar fracciones: sigue siendo ortogonal a los demás.`,R`Si un $w_i$ da cero, el $v_i$ era combinación de los anteriores: el conjunto no era independiente.`]}
    ]);
  }});

/* ---------------- Unidad IV · Transformaciones lineales ---------------- */
registerModule({id:'transformaciones', title:'Transformaciones lineales', unidad:'IV',
  lead:'Qué es una transformación lineal y cómo se representa con una matriz.',
  build(sec){
    tarjeta(sec,'Definición',[
      R`$T:V\to W$ es lineal si respeta la suma y la multiplicación por escalar.`,
      {f:R`T(u+v)=T(u)+T(v)\qquad T(\alpha u)=\alpha\,T(u)`},
      {nota:R`Consecuencia útil: $T(0)=0$. Si $T(0)\neq0$, no es lineal. Por ejemplo $T(x,y)=(x+1,y)$ no lo es.`}
    ]);
    tarjeta(sec,'Matriz asociada',[
      R`En las bases canónicas, las columnas de la matriz son las imágenes de los vectores de la base.`,
      {f:R`[T]=\big[\,T(e_1)\ \ T(e_2)\ \cdots\ T(e_n)\,\big],\qquad T(x)=[T]\,x`},
      {nota:R`Composición: $[T\circ S]=[T][S]$. Si $[T]$ es invertible, $[T^{-1}]=[T]^{-1}$.`}
    ]);
    tarjeta(sec,'Transformaciones del plano',[
      {f:R`\text{rotación en }\theta:\ \begin{bmatrix}\cos\theta&-\sen\theta\\ \sen\theta&\cos\theta\end{bmatrix}\qquad \text{reflexión en el eje }x:\ \begin{bmatrix}1&0\\0&-1\end{bmatrix}`},
      {nota:R`$|\det[T]|$ es el factor por el que cambian las áreas; si es negativo, la figura se da vuelta.`}
    ]);
  }});

registerModule({id:'nucleo-imagen', title:'Núcleo e imagen', unidad:'IV',
  lead:'Núcleo, imagen, teorema de la dimensión, inyectividad y sobreyectividad.',
  build(sec){
    tarjeta(sec,'Núcleo e imagen',[
      {f:R`\operatorname{Nu}T=\{v:\ T(v)=0\}\qquad \operatorname{Im}T=\{T(v)\}=\langle\text{columnas de }[T]\rangle`},
      {nota:R`El núcleo se encuentra resolviendo $[T]x=0$. La imagen la generan las columnas de la matriz; una base son las columnas con pivote.`}
    ]);
    tarjeta(sec,'Teorema de la dimensión',[
      {f:R`\dim V=\dim\operatorname{Nu}T+\dim\operatorname{Im}T`},
      {lista:[R`<b>Inyectiva</b> si y solo si $\operatorname{Nu}T=\{0\}$.`,R`<b>Sobreyectiva</b> si $\operatorname{Im}T=W$, es decir $\dim\operatorname{Im}T=\dim W$.`,R`Si $\dim V=\dim W$, inyectiva y sobreyectiva son equivalentes.`]}
    ]);
  }});

/* ---------------- Unidad V · Autovalores ---------------- */
registerModule({id:'autovalores', title:'Autovalores y autovectores', unidad:'V',
  lead:'Polinomio característico, autovalores, autovectores y autoespacios.',
  build(sec){
    tarjeta(sec,'Definición',[
      R`$\lambda$ es autovalor de $A$ si existe $v\neq0$ con $Av=\lambda v$. Ese $v$ es un autovector: $A$ no lo gira, solo lo estira.`,
      {f:R`Av=\lambda v\iff (A-\lambda I)v=0\qquad p(\lambda)=\det(A-\lambda I)=0`},
      {nota:R`Los autovectores de $\lambda$ son las soluciones no nulas de $(A-\lambda I)v=0$; junto con el cero forman el autoespacio $E_\lambda$.`}
    ]);
    tarjeta(sec,'Atajos 2×2 y comprobaciones',[
      {f:R`\lambda_1+\lambda_2=\operatorname{tr}A\qquad \lambda_1\lambda_2=\det A\qquad p(\lambda)=\lambda^2-\operatorname{tr}(A)\lambda+\det A`},
      {nota:R`En cualquier tamaño la suma de los autovalores es la traza y el producto es el determinante. En una triangular, los autovalores son la diagonal.`}
    ]);
  }});

registerModule({id:'diagonalizacion', title:'Diagonalización', unidad:'V',
  lead:'Cuándo una matriz es diagonalizable y cómo se arman P y D.',
  build(sec){
    tarjeta(sec,'Diagonalizar',[
      R`$A$ ($n\times n$) es diagonalizable si tiene $n$ autovectores linealmente independientes. Se ponen como columnas de $P$ y los autovalores en $D$, en el mismo orden.`,
      {f:R`A=PDP^{-1}\qquad A^k=PD^kP^{-1}`}
    ]);
    tarjeta(sec,'Multiplicidades',[
      {lista:[R`<b>Algebraica</b> $m_a(\lambda)$: cuántas veces es raíz del polinomio característico.`,R`<b>Geométrica</b> $m_g(\lambda)=\dim E_\lambda=n-\operatorname{rg}(A-\lambda I)$.`,R`Siempre $1\le m_g\le m_a$. Es diagonalizable si y solo si $m_g=m_a$ para todos los autovalores.`]},
      {nota:R`Si los $n$ autovalores son distintos, es diagonalizable. Toda matriz simétrica real es diagonalizable, y con una $P$ ortogonal.`}
    ]);
  }});
})();

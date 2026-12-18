/* Repaso de Cálculo Multivariable: un registerModule por tema. */
(()=>{const R=String.raw;

/* ---------------- Unidad I ---------------- */
registerModule({id:'vectores', title:'Vectores, rectas y planos', unidad:'I',
  lead:'Producto punto, producto cruz y las ecuaciones de rectas y planos en el espacio.',
  build(sec){
    tarjeta(sec,'Productos',[
      {f:R`\vec u\cdot\vec v=u_1v_1+u_2v_2+u_3v_3=|\vec u||\vec v|\cos\theta`},
      {f:R`\vec u\times\vec v=\begin{vmatrix}\hat\imath&\hat\jmath&\hat k\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix},\qquad |\vec u\times\vec v|=\text{área del paralelogramo}`},
      {nota:R`El punto da un número (es 0 si son perpendiculares). El cruz da un vector perpendicular a los dos.`}
    ]);
    tarjeta(sec,'Rectas y planos',[
      {f:R`\text{recta: }(x,y,z)=P_0+t\,\vec v\qquad \text{plano: }a(x-x_0)+b(y-y_0)+c(z-z_0)=0`},
      {f:R`d\big(P,\ ax+by+cz=d\big)=\frac{|ax_1+by_1+cz_1-d|}{\sqrt{a^2+b^2+c^2}}`},
      {nota:R`Plano por tres puntos: la normal es $\vec{PQ}\times\vec{PR}$.`}
    ]);
  }});

registerModule({id:'cuadricas', title:'Superficies cuádricas', unidad:'I',
  lead:'Reconocerlas por los signos y las potencias.',
  build(sec){
    tarjeta(sec,'Las seis',[
      {lista:[R`<b>Elipsoide:</b> $\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1$.`,R`<b>Hiperboloide de una hoja:</b> dos más y un menos, $=1$.`,R`<b>Hiperboloide de dos hojas:</b> un más y dos menos, $=1$ (o $x^2+y^2-z^2=-1$).`,R`<b>Cono:</b> $z^2=x^2+y^2$.`,R`<b>Paraboloide elíptico:</b> $z=x^2+y^2$.`,R`<b>Paraboloide hiperbólico (silla):</b> $z=x^2-y^2$.`]},
      {nota:R`Para reconocerla, corta con planos $z=k$ y mira qué curvas salen (las trazas).`}
    ]);
  }});

registerModule({id:'curvas', title:'Curvas en el espacio', unidad:'I',
  lead:'Funciones vectoriales, largo de arco y el triedro de Frenet.',
  build(sec){
    tarjeta(sec,'Derivar y medir',[
      {f:R`\vec r(t)=(x(t),y(t),z(t)),\qquad \vec v=\vec r\,{}'(t),\qquad L=\int_a^b|\vec r\,{}'(t)|\,dt`}
    ]);
    tarjeta(sec,'Triedro de Frenet',[
      {f:R`\vec T=\frac{\vec r\,{}'}{|\vec r\,{}'|},\qquad \vec N=\frac{\vec T\,{}'}{|\vec T\,{}'|},\qquad \vec B=\vec T\times\vec N`},
      {f:R`\kappa=\frac{|\vec r\,{}'\times\vec r\,{}''|}{|\vec r\,{}'|^3}`},
      {nota:R`Una circunferencia de radio $R$ tiene curvatura $1/R$. La hélice $(\cos t,\ \operatorname{sen}t,\ t)$ tiene $\kappa=\tfrac12$.`}
    ]);
  }});

/* ---------------- Unidad II ---------------- */
registerModule({id:'limites', title:'Límites y continuidad', unidad:'II',
  lead:'Cuándo un límite en dos variables existe y cuándo no.',
  build(sec){
    tarjeta(sec,'Para mostrar que no existe',[
      R`Basta encontrar dos caminos hacia el punto que den valores distintos. Por ejemplo, rectas $y=mx$: si el resultado depende de $m$, el límite no existe.`,
      {f:R`\lim_{(x,y)\to(0,0)}\frac{xy}{x^2+y^2}:\quad y=mx\ \Rightarrow\ \frac{m}{1+m^2}\ \text{depende de } m`},
      {nota:R`Que todas las rectas den lo mismo no basta: $\frac{x^2y}{x^4+y^2}$ da 0 por rectas y $\tfrac12$ por $y=x^2$.`}
    ]);
    tarjeta(sec,'Para mostrar que existe',[
      R`Pasar a polares $x=r\cos\theta,\ y=r\operatorname{sen}\theta$ y acotar: si queda $r$ por algo acotado, tiende a 0 (sándwich).`,
      {f:R`\frac{x^2y}{x^2+y^2}=r\cos^2\theta\operatorname{sen}\theta\ \to\ 0`}
    ]);
  }});

registerModule({id:'parciales', title:'Derivadas parciales', unidad:'II',
  lead:'Derivar en una variable dejando fijas las demás, regla de la cadena y diferenciales.',
  build(sec){
    tarjeta(sec,'Parciales',[
      R`$f_x$ se calcula tratando $y$ como constante, y $f_y$ al revés. Clairaut: si son continuas, $f_{xy}=f_{yx}$.`,
      {f:R`f=x^3y^2:\quad f_x=3x^2y^2,\quad f_y=2x^3y,\quad f_{xy}=f_{yx}=6x^2y`}
    ]);
    tarjeta(sec,'Regla de la cadena y diferencial',[
      {f:R`z=f(x(t),y(t))\ \Rightarrow\ \frac{dz}{dt}=f_x\frac{dx}{dt}+f_y\frac{dy}{dt}`},
      {f:R`dz=f_x\,dx+f_y\,dy,\qquad f(x_0+\Delta x,\,y_0+\Delta y)\approx f(x_0,y_0)+f_x\Delta x+f_y\Delta y`}
    ]);
  }});

registerModule({id:'gradiente', title:'Gradiente y plano tangente', unidad:'II',
  lead:'Hacia dónde crece más rápido una función y el plano que mejor la aproxima.',
  build(sec){
    tarjeta(sec,'Gradiente y derivada direccional',[
      {f:R`\nabla f=(f_x,f_y),\qquad D_{\vec u}f=\nabla f\cdot\vec u\quad(|\vec u|=1)`},
      {lista:[R`La máxima subida es $|\nabla f|$, en la dirección de $\nabla f$. La máxima bajada, en $-\nabla f$.`,R`$\nabla f$ es perpendicular a la curva de nivel que pasa por el punto.`,R`Si la dirección viene como un vector no unitario, primero hay que dividirlo por su largo.`]}
    ]);
    tarjeta(sec,'Plano tangente',[
      {f:R`z=f(x_0,y_0)+f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)`},
      {nota:R`Para una superficie $F(x,y,z)=0$, la normal es $\nabla F$.`}
    ]);
  }});

registerModule({id:'optimizacion', title:'Máximos, mínimos y Lagrange', unidad:'II',
  lead:'Puntos críticos, criterio de la segunda derivada y extremos con restricción.',
  build(sec){
    tarjeta(sec,'Extremos libres',[
      R`Puntos críticos: $\nabla f=\vec 0$. Luego el criterio con $D=f_{xx}f_{yy}-f_{xy}^2$:`,
      {lista:[R`$D>0$ y $f_{xx}>0$: mínimo local.`,R`$D>0$ y $f_{xx}<0$: máximo local.`,R`$D<0$: punto silla.`,R`$D=0$: el criterio no decide.`]}
    ]);
    tarjeta(sec,'Lagrange',[
      {f:R`\nabla f=\lambda\nabla g,\qquad g(x,y)=c`},
      {nota:R`En el óptimo, la curva de nivel de $f$ toca a la restricción sin cruzarla. Se resuelve el sistema y se evalúa $f$ en cada candidato: el mayor es el máximo y el menor el mínimo.`}
    ]);
  }});

/* ---------------- Unidad III ---------------- */
registerModule({id:'dobles', title:'Integrales dobles', unidad:'III',
  lead:'Fubini, regiones generales y coordenadas polares.',
  build(sec){
    tarjeta(sec,'Fubini y regiones',[
      {f:R`\iint_D f\,dA=\int_a^b\!\!\int_{g_1(x)}^{g_2(x)}f(x,y)\,dy\,dx\qquad(\text{tipo I})`},
      {nota:R`Para cambiar el orden, dibuja la región y descríbela de nuevo. Ejemplo: $\int_0^1\!\int_x^1 f\,dy\,dx=\int_0^1\!\int_0^y f\,dx\,dy$.`}
    ]);
    tarjeta(sec,'Polares',[
      {f:R`\iint_D f\,dA=\int_\alpha^\beta\!\!\int_{0}^{R(\theta)}f(r\cos\theta,r\operatorname{sen}\theta)\,r\,dr\,d\theta`},
      {nota:R`No olvidar la $r$ extra. Conviene cuando aparece $x^2+y^2$ o la región es un disco o un sector.`}
    ]);
  }});

registerModule({id:'triples', title:'Integrales triples', unidad:'III',
  lead:'Cilíndricas, esféricas, masa y centro de masa.',
  build(sec){
    tarjeta(sec,'Cambios de coordenadas',[
      {f:R`\text{cilíndricas: } dV=r\,dr\,d\theta\,dz\qquad \text{esféricas: } dV=\rho^2\operatorname{sen}\varphi\,d\rho\,d\varphi\,d\theta`},
      {nota:R`En esféricas, $x=\rho\operatorname{sen}\varphi\cos\theta$, $y=\rho\operatorname{sen}\varphi\operatorname{sen}\theta$, $z=\rho\cos\varphi$, con $\varphi$ medido desde el eje $z$.`}
    ]);
    tarjeta(sec,'Aplicaciones',[
      {f:R`V=\iiint_E dV,\qquad m=\iiint_E\delta\,dV,\qquad \bar z=\frac{1}{m}\iiint_E z\,\delta\,dV`},
      {nota:R`Para una semiesfera sólida homogénea de radio $R$, $\bar z=\tfrac{3R}{8}$.`}
    ]);
  }});

/* ---------------- Unidad IV ---------------- */
registerModule({id:'linea', title:'Campos e integrales de línea', unidad:'IV',
  lead:'Trabajo a lo largo de una curva y campos conservativos.',
  build(sec){
    tarjeta(sec,'Integral de línea',[
      {f:R`\int_C\vec F\cdot d\vec r=\int_a^b\vec F(\vec r(t))\cdot\vec r\,{}'(t)\,dt`},
      {nota:R`Cambia de signo si se recorre al revés.`}
    ]);
    tarjeta(sec,'Campos conservativos',[
      R`$\vec F=(P,Q)$ es conservativo (en una región sin hoyos) si $P_y=Q_x$. Entonces existe $\varphi$ con $\nabla\varphi=\vec F$ y:`,
      {f:R`\int_C\vec F\cdot d\vec r=\varphi(\text{final})-\varphi(\text{inicio})`},
      {nota:R`No depende del camino, y sobre una curva cerrada da 0.`}
    ]);
  }});

registerModule({id:'green', title:'Teorema de Green', unidad:'IV',
  lead:'Una integral de línea cerrada como una integral doble.',
  build(sec){
    tarjeta(sec,'El teorema',[
      {f:R`\oint_C P\,dx+Q\,dy=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA`},
      {nota:R`C cerrada, simple y recorrida en sentido antihorario (la región queda a la izquierda).`},
      {f:R`\text{Área}(D)=\tfrac12\oint_C x\,dy-y\,dx`}
    ]);
  }});

registerModule({id:'stokes', title:'Rotacional, divergencia, Stokes y Gauss', unidad:'IV',
  lead:'Los teoremas que relacionan una región con su borde.',
  build(sec){
    tarjeta(sec,'Rotacional y divergencia',[
      {f:R`\operatorname{div}\vec F=\nabla\cdot\vec F=P_x+Q_y+R_z,\qquad \operatorname{rot}\vec F=\nabla\times\vec F`},
      {nota:R`Siempre $\operatorname{rot}(\nabla f)=\vec 0$ y $\operatorname{div}(\operatorname{rot}\vec F)=0$.`}
    ]);
    tarjeta(sec,'Stokes y Gauss',[
      {f:R`\text{Stokes: }\oint_C\vec F\cdot d\vec r=\iint_S(\operatorname{rot}\vec F)\cdot\vec n\,dS`},
      {f:R`\text{Gauss: }\iint_{\partial E}\vec F\cdot\vec n\,dS=\iiint_E\operatorname{div}\vec F\,dV`},
      {nota:R`El flujo de $(x,y,z)$ hacia afuera de una esfera de radio $R$ es $3\cdot\tfrac43\pi R^3=4\pi R^3$.`}
    ]);
  }});
})();

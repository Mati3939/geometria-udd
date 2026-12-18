/* Repaso de Ecuaciones Diferenciales: un registerModule por tema. */
(()=>{const R=String.raw;

/* ---------------- Unidad I ---------------- */
registerModule({id:'intro', title:'¿Qué es una EDO?', unidad:'I',
  lead:'Orden, linealidad, solución y problema de valor inicial.',
  build(sec){
    tarjeta(sec,'Clasificar',[
      {lista:[R`<b>Orden:</b> la derivada más alta que aparece.`,R`<b>Lineal:</b> $y$ y sus derivadas aparecen solo a la potencia 1, sin multiplicarse entre sí ni dentro de funciones como $\operatorname{sen}y$ o $e^y$.`,R`<b>Solución:</b> una función que, al reemplazarla, cumple la ecuación en un intervalo.`]},
      {f:R`a_n(x)y^{(n)}+\dots+a_1(x)y'+a_0(x)y=g(x)\qquad(\text{forma lineal})`}
    ]);
    tarjeta(sec,'Problema de valor inicial',[
      {f:R`y'=f(x,y),\qquad y(x_0)=y_0`},
      {nota:R`Si $f$ y $\partial f/\partial y$ son continuas cerca de $(x_0,y_0)$, existe una única solución en un intervalo alrededor de $x_0$.`},
      {nota:R`La solución general de una EDO de orden $n$ tiene $n$ constantes, y se fijan con $n$ condiciones iniciales.`}
    ]);
  }});

registerModule({id:'separables', title:'Variables separables', unidad:'I',
  lead:'Juntar las y a un lado y las x al otro, e integrar.',
  build(sec){
    tarjeta(sec,'El método',[
      {f:R`\frac{dy}{dx}=g(x)\,h(y)\ \Rightarrow\ \int\frac{dy}{h(y)}=\int g(x)\,dx+C`},
      {nota:R`Las raíces de $h(y)=0$ son soluciones constantes (de equilibrio) que se pierden al dividir. Revísalas aparte.`}
    ]);
    tarjeta(sec,'Ejemplo',[
      {f:R`y'=xy\ \Rightarrow\ \ln|y|=\tfrac{x^2}2+C\ \Rightarrow\ y=Ce^{x^2/2}`}
    ]);
  }});

registerModule({id:'lineales', title:'Lineales de primer orden', unidad:'I',
  lead:'El factor integrante convierte el lado izquierdo en una sola derivada.',
  build(sec){
    tarjeta(sec,'Factor integrante',[
      {f:R`y'+P(x)\,y=Q(x),\qquad \mu(x)=e^{\int P(x)\,dx}`},
      {f:R`(\mu y)'=\mu Q\ \Rightarrow\ y=\frac{1}{\mu}\left(\int \mu Q\,dx+C\right)`},
      {nota:R`Primero deja el coeficiente de $y'$ en 1. Si la ecuación es $xy'+2y=x^2$, divide por $x$ antes de buscar $P$.`}
    ]);
  }});

registerModule({id:'exactas', title:'Ecuaciones exactas', unidad:'I',
  lead:'Cuando M dx + N dy es la diferencial de una función.',
  build(sec){
    tarjeta(sec,'Criterio y solución',[
      {f:R`M\,dx+N\,dy=0\ \text{es exacta}\iff \frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}`},
      {f:R`F_x=M,\ F_y=N\ \Rightarrow\ \text{solución: }F(x,y)=C`},
      {nota:R`Integra $M$ en $x$, deriva el resultado en $y$ y compáralo con $N$ para hallar la parte que solo depende de $y$.`}
    ]);
    tarjeta(sec,'Si no es exacta',[
      {f:R`\frac{M_y-N_x}{N}\ \text{solo de }x\ \Rightarrow\ \mu(x)=e^{\int\frac{M_y-N_x}{N}dx}`},
      {f:R`\frac{N_x-M_y}{M}\ \text{solo de }y\ \Rightarrow\ \mu(y)=e^{\int\frac{N_x-M_y}{M}dy}`}
    ]);
  }});

registerModule({id:'sustituciones', title:'Homogéneas y Bernoulli', unidad:'I',
  lead:'Un cambio de variable que lleva a una separable o a una lineal.',
  build(sec){
    tarjeta(sec,'Homogénea',[
      {f:R`y'=F\!\left(\tfrac yx\right),\qquad y=vx,\quad y'=v+xv'`},
      {nota:R`Queda $xv'=F(v)-v$, que es separable. Se reconoce porque al cambiar $x\to tx$, $y\to ty$ la ecuación no cambia.`}
    ]);
    tarjeta(sec,'Bernoulli',[
      {f:R`y'+P(x)y=Q(x)\,y^n,\qquad w=y^{1-n}`},
      {f:R`w'+(1-n)P(x)\,w=(1-n)\,Q(x)`},
      {nota:R`Con $n=0$ o $n=1$ ya es lineal. Para otros $n$, el cambio la vuelve lineal en $w$.`}
    ]);
  }});

registerModule({id:'modelos', title:'Modelos de primer orden', unidad:'I',
  lead:'Crecimiento, enfriamiento, mezclas y logística.',
  build(sec){
    tarjeta(sec,'Los clásicos',[
      {lista:[R`<b>Crecimiento o decaimiento:</b> $P'=kP\Rightarrow P=P_0e^{kt}$. Vida media $=\frac{\ln2}{|k|}$.`,R`<b>Enfriamiento de Newton:</b> $T'=-k(T-T_a)\Rightarrow T=T_a+(T_0-T_a)e^{-kt}$.`,R`<b>Logística:</b> $P'=rP\left(1-\frac PK\right)\Rightarrow P=\dfrac{K}{1+Ae^{-rt}}$, con $A=\frac{K-P_0}{P_0}$.`]}
    ]);
    tarjeta(sec,'Mezclas',[
      {f:R`\frac{dA}{dt}=(\text{entra})-(\text{sale})=c_{in}\,r_{in}-\frac{A}{V(t)}\,r_{out}`},
      {nota:R`$A$ es la cantidad de sal, $V(t)=V_0+(r_{in}-r_{out})t$ el volumen. Si los caudales son iguales, el volumen es constante.`}
    ]);
  }});

registerModule({id:'euler', title:'Método de Euler', unidad:'I',
  lead:'Aproximar la solución avanzando con la pendiente.',
  build(sec){
    tarjeta(sec,'La fórmula',[
      {f:R`y_{n+1}=y_n+h\,f(x_n,y_n),\qquad x_{n+1}=x_n+h`},
      {nota:R`El error global es proporcional a $h$: con la mitad del paso, el error baja más o menos a la mitad. Si la solución es convexa, Euler queda por debajo.`}
    ]);
  }});

/* ---------------- Unidad II ---------------- */
registerModule({id:'caracteristica', title:'Homogéneas de coeficientes constantes', unidad:'II',
  lead:'La ecuación característica y sus tres casos.',
  build(sec){
    tarjeta(sec,'Los tres casos',[
      {f:R`ay''+by'+cy=0\ \Rightarrow\ ar^2+br+c=0`},
      {lista:[R`<b>Raíces reales distintas:</b> $y=C_1e^{r_1x}+C_2e^{r_2x}$.`,R`<b>Raíz doble:</b> $y=(C_1+C_2x)e^{rx}$.`,R`<b>Complejas $\alpha\pm\beta i$:</b> $y=e^{\alpha x}(C_1\cos\beta x+C_2\operatorname{sen}\beta x)$.`]}
    ]);
    tarjeta(sec,'Euler-Cauchy y reducción de orden',[
      {f:R`ax^2y''+bxy'+cy=0,\quad y=x^m\ \Rightarrow\ am(m-1)+bm+c=0`},
      {nota:R`Raíz doble: $y=(C_1+C_2\ln x)x^m$. Complejas $\alpha\pm\beta i$: $y=x^\alpha(C_1\cos(\beta\ln x)+C_2\operatorname{sen}(\beta\ln x))$.`},
      {f:R`y''+P y'+Q y=0,\ y_1\text{ conocida}\ \Rightarrow\ y_2=y_1\int\frac{e^{-\int P\,dx}}{y_1^2}\,dx`},
      {f:R`W(y_1,y_2)=y_1y_2'-y_1'y_2\ne0\iff\text{son independientes}`}
    ]);
  }});

registerModule({id:'particular', title:'Solución particular', unidad:'II',
  lead:'Coeficientes indeterminados y variación de parámetros.',
  build(sec){
    tarjeta(sec,'Coeficientes indeterminados',[
      {f:R`y=y_h+y_p`},
      {lista:[R`<b>$g$ polinomio de grado $n$:</b> prueba un polinomio de grado $n$.`,R`<b>$g=e^{kx}$:</b> prueba $Ae^{kx}$.`,R`<b>$g=\cos\omega x$ o $\operatorname{sen}\omega x$:</b> prueba $A\cos\omega x+B\operatorname{sen}\omega x$.`,R`<b>Regla de duplicación:</b> si tu prueba ya es solución de la homogénea, multiplícala por $x$ (o $x^2$ si hace falta).`]}
    ]);
    tarjeta(sec,'Variación de parámetros',[
      {f:R`y_p=-y_1\int\frac{y_2\,g}{W}\,dx+y_2\int\frac{y_1\,g}{W}\,dx\qquad(\text{con }a=1)`},
      {nota:R`Sirve para cualquier $g$, por ejemplo $\sec x$ o $\tan x$, donde los coeficientes indeterminados no funcionan.`}
    ]);
  }});

registerModule({id:'vibraciones', title:'Masa-resorte', unidad:'II',
  lead:'Amortiguamiento, regímenes y resonancia.',
  build(sec){
    tarjeta(sec,'El modelo',[
      {f:R`m\,x''+c\,x'+k\,x=F(t),\qquad \omega_0=\sqrt{k/m}`},
      {lista:[R`<b>Sobreamortiguado:</b> $c^2>4mk$, vuelve sin oscilar.`,R`<b>Crítico:</b> $c^2=4mk$, vuelve lo más rápido posible sin oscilar.`,R`<b>Subamortiguado:</b> $c^2<4mk$, oscila con amplitud que decae.`]}
    ]);
    tarjeta(sec,'Resonancia',[
      {nota:R`Sin amortiguamiento y con $F=F_0\cos\omega t$, si $\omega=\omega_0$ la solución particular es $\frac{F_0}{2m\omega_0}\,t\operatorname{sen}\omega_0t$ y la amplitud crece sin límite.`}
    ]);
  }});

/* ---------------- Unidad III ---------------- */
registerModule({id:'laplace', title:'Transformada de Laplace', unidad:'III',
  lead:'Definición, tabla y propiedades.',
  build(sec){
    tarjeta(sec,'Definición y tabla',[
      {f:R`\mathcal L\{f\}(s)=F(s)=\int_0^\infty e^{-st}f(t)\,dt`},
      {f:R`\mathcal L\{1\}=\tfrac1s,\quad \mathcal L\{t^n\}=\tfrac{n!}{s^{n+1}},\quad \mathcal L\{e^{at}\}=\tfrac1{s-a}`},
      {f:R`\mathcal L\{\operatorname{sen}bt\}=\tfrac{b}{s^2+b^2},\quad \mathcal L\{\cos bt\}=\tfrac{s}{s^2+b^2}`}
    ]);
    tarjeta(sec,'Propiedades',[
      {f:R`\mathcal L\{e^{at}f(t)\}=F(s-a)\qquad(\text{traslación en }s)`},
      {f:R`\mathcal L\{y'\}=sY-y(0),\qquad \mathcal L\{y''\}=s^2Y-sy(0)-y'(0)`},
      {f:R`\mathcal L\{t\,f(t)\}=-F'(s)`}
    ]);
  }});

registerModule({id:'laplace-pvi', title:'Inversa y PVI con Laplace', unidad:'III',
  lead:'Transformar, despejar Y(s), separar en fracciones parciales y volver.',
  build(sec){
    tarjeta(sec,'Receta',[
      {lista:[R`<b>1.</b> Aplica $\mathcal L$ a ambos lados usando las condiciones iniciales.`,R`<b>2.</b> Despeja $Y(s)$.`,R`<b>3.</b> Separa en fracciones parciales y completa cuadrados.`,R`<b>4.</b> Usa la tabla al revés para obtener $y(t)$.`]},
      {f:R`\mathcal L^{-1}\left\{\frac{s-a}{(s-a)^2+b^2}\right\}=e^{at}\cos bt,\qquad \mathcal L^{-1}\left\{\frac{b}{(s-a)^2+b^2}\right\}=e^{at}\operatorname{sen}bt`}
    ]);
  }});

registerModule({id:'escalon', title:'Escalón, impulso y convolución', unidad:'III',
  lead:'Forzamientos que se encienden o golpean en un instante.',
  build(sec){
    tarjeta(sec,'Escalón',[
      {f:R`\mathcal L\{u(t-a)\}=\frac{e^{-as}}{s},\qquad \mathcal L\{f(t-a)\,u(t-a)\}=e^{-as}F(s)`},
      {nota:R`Para escribir una función por tramos: $f(t)=g_1(t)+\big(g_2(t)-g_1(t)\big)u(t-a)$ cambia de $g_1$ a $g_2$ en $t=a$.`}
    ]);
    tarjeta(sec,'Impulso y convolución',[
      {f:R`\mathcal L\{\delta(t-a)\}=e^{-as},\qquad (f*g)(t)=\int_0^t f(\tau)g(t-\tau)\,d\tau`},
      {f:R`\mathcal L\{f*g\}=F(s)\,G(s)`},
      {nota:R`Un impulso de tamaño $F$ en un resorte de masa $m$ cambia la velocidad de golpe en $F/m$.`}
    ]);
  }});

/* ---------------- Unidad IV ---------------- */
registerModule({id:'sistemas', title:'Sistemas lineales', unidad:'IV',
  lead:'x′ = Ax con valores y vectores propios, y el plano de fase.',
  build(sec){
    tarjeta(sec,'Solución con valores propios',[
      {f:R`\mathbf x'=A\mathbf x,\qquad \det(A-\lambda I)=\lambda^2-(\operatorname{tr}A)\lambda+\det A=0`},
      {f:R`\lambda_1\ne\lambda_2\text{ reales: }\mathbf x=C_1e^{\lambda_1t}\mathbf v_1+C_2e^{\lambda_2t}\mathbf v_2`},
      {nota:R`Con $\lambda=\alpha\pm\beta i$ y vector propio $\mathbf a+i\mathbf b$, las soluciones reales son $e^{\alpha t}(\mathbf a\cos\beta t-\mathbf b\operatorname{sen}\beta t)$ y $e^{\alpha t}(\mathbf a\operatorname{sen}\beta t+\mathbf b\cos\beta t)$.`}
    ]);
    tarjeta(sec,'Clasificar el origen',[
      {lista:[R`<b>Reales del mismo signo:</b> nodo, estable si son negativos.`,R`<b>Reales de signo opuesto:</b> punto silla, siempre inestable.`,R`<b>Complejos con $\alpha\ne0$:</b> foco o espiral, estable si $\alpha<0$.`,R`<b>Imaginarios puros:</b> centro, órbitas cerradas.`]},
      {nota:R`Atajo: $\det A<0$ da silla. Si $\det A>0$, el signo de la traza decide la estabilidad y $\operatorname{tr}^2-4\det$ decide si es nodo o espiral.`}
    ]);
  }});
})();

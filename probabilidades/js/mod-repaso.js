/* Repaso de Probabilidades y Estadística: un registerModule por tema. */
(()=>{const R=String.raw;

/* ---------------- Unidad I ---------------- */
registerModule({id:'descriptiva', title:'Estadística descriptiva', unidad:'I',
  lead:'Resumir un conjunto de datos con centro, dispersión y posición.',
  build(sec){
    tarjeta(sec,'Centro y dispersión',[
      {f:R`\bar x=\frac1n\sum x_i,\qquad s^2=\frac{1}{n-1}\sum (x_i-\bar x)^2,\qquad s=\sqrt{s^2}`},
      {nota:R`La mediana es el valor del medio de los datos ordenados (con $n$ par, el promedio de los dos del medio). La moda es el valor que más se repite.`},
      {f:R`CV=\frac{s}{\bar x}\cdot100\%`}
    ]);
    tarjeta(sec,'Posición y forma',[
      {lista:[R`<b>Cuartiles:</b> $Q_1$ deja el 25 % de los datos abajo, $Q_2$ es la mediana y $Q_3$ deja el 75 %.`,R`<b>Rango intercuartílico:</b> $IQR=Q_3-Q_1$.`,R`<b>Atípicos:</b> fuera de $[Q_1-1{,}5\,IQR,\ Q_3+1{,}5\,IQR]$.`,R`<b>Asimetría:</b> si la media queda a la derecha de la mediana, la cola larga está a la derecha.`]},
      {nota:R`La media se mueve con los valores extremos y la mediana casi no. Por eso con datos muy asimétricos (sueldos, precios) se informa la mediana.`}
    ]);
  }});

registerModule({id:'probabilidad', title:'Probabilidad y conteo', unidad:'I',
  lead:'Espacio muestral, eventos, axiomas y cómo contar casos.',
  build(sec){
    tarjeta(sec,'Reglas básicas',[
      {f:R`P(A^c)=1-P(A),\qquad P(A\cup B)=P(A)+P(B)-P(A\cap B)`},
      {f:R`\text{casos equiprobables: }P(A)=\frac{\#A}{\#\Omega}`},
      {nota:R`Si $A$ y $B$ son excluyentes, $P(A\cap B)=0$ y la probabilidad de la unión es la suma.`}
    ]);
    tarjeta(sec,'Contar',[
      {f:R`P_n=n!,\qquad V^n_k=\frac{n!}{(n-k)!},\qquad \binom nk=\frac{n!}{k!\,(n-k)!}`},
      {lista:[R`<b>¿Importa el orden?</b> Sí: variaciones. No: combinaciones.`,R`<b>Con reposición:</b> $n^k$ maneras de elegir $k$ veces entre $n$.`,R`<b>Principio multiplicativo:</b> si hay $a$ formas de hacer una cosa y $b$ de hacer otra, hay $a\cdot b$ de hacer ambas.`]}
    ]);
  }});

registerModule({id:'condicional', title:'Probabilidad condicional y Bayes', unidad:'I',
  lead:'Actualizar una probabilidad cuando se sabe algo más.',
  build(sec){
    tarjeta(sec,'Condicional e independencia',[
      {f:R`P(A\mid B)=\frac{P(A\cap B)}{P(B)},\qquad P(A\cap B)=P(A\mid B)\,P(B)`},
      {f:R`A\text{ y }B\text{ independientes}\iff P(A\cap B)=P(A)\,P(B)`},
      {nota:R`Excluyentes no es lo mismo que independientes: dos eventos excluyentes con probabilidad positiva nunca son independientes.`}
    ]);
    tarjeta(sec,'Probabilidad total y Bayes',[
      {f:R`P(B)=\sum_i P(B\mid A_i)\,P(A_i)`},
      {f:R`P(A_j\mid B)=\frac{P(B\mid A_j)\,P(A_j)}{\sum_i P(B\mid A_i)\,P(A_i)}`},
      {nota:R`Los $A_i$ deben ser una partición: excluyentes y que cubran todo. En un árbol, multiplica por las ramas y suma las hojas que te sirven.`}
    ]);
  }});

/* ---------------- Unidad II ---------------- */
registerModule({id:'variables', title:'Variables aleatorias', unidad:'II',
  lead:'Función de probabilidad o densidad, distribución acumulada, esperanza y varianza.',
  build(sec){
    tarjeta(sec,'Discreta y continua',[
      {f:R`\text{discreta: }p(x)=P(X=x),\ \sum p(x)=1\qquad \text{continua: }P(a<X<b)=\int_a^b f(x)\,dx,\ \int f=1`},
      {f:R`F(x)=P(X\le x),\qquad f(x)=F'(x)`},
      {nota:R`En una continua $P(X=a)=0$, así que da lo mismo usar $<$ o $\le$.`}
    ]);
    tarjeta(sec,'Esperanza y varianza',[
      {f:R`E[X]=\sum x\,p(x)\ \ \text{o}\ \ \int x f(x)\,dx,\qquad V(X)=E[X^2]-E[X]^2`},
      {f:R`E[aX+b]=aE[X]+b,\qquad V(aX+b)=a^2V(X)`},
      {nota:R`La suma constante $b$ no cambia la varianza: solo corre la distribución.`}
    ]);
  }});

registerModule({id:'discretas', title:'Distribuciones discretas', unidad:'II',
  lead:'Binomial, Poisson, geométrica e hipergeométrica: cuándo usar cada una.',
  build(sec){
    tarjeta(sec,'Binomial y Poisson',[
      {f:R`X\sim B(n,p):\ P(X=k)=\binom nk p^k(1-p)^{n-k},\quad E=np,\quad V=np(1-p)`},
      {f:R`X\sim \text{Poisson}(\lambda):\ P(X=k)=\frac{e^{-\lambda}\lambda^k}{k!},\quad E=V=\lambda`},
      {nota:R`Binomial: número de éxitos en $n$ intentos independientes. Poisson: número de sucesos en un intervalo de tiempo o espacio, con tasa $\lambda$. Si el intervalo cambia, $\lambda$ cambia en proporción.`}
    ]);
    tarjeta(sec,'Geométrica e hipergeométrica',[
      {f:R`\text{Geométrica: }P(X=k)=(1-p)^{k-1}p,\ k=1,2,\dots,\quad E=\frac1p`},
      {f:R`\text{Hipergeométrica: }P(X=k)=\frac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}`},
      {nota:R`Geométrica: el intento en que llega el primer éxito. Hipergeométrica: como la binomial pero sin reposición (sacar de una urna finita).`}
    ]);
  }});

registerModule({id:'continuas', title:'Distribuciones continuas', unidad:'II',
  lead:'Uniforme, exponencial y normal, y cómo estandarizar.',
  build(sec){
    tarjeta(sec,'Uniforme y exponencial',[
      {f:R`U(a,b):\ f=\frac1{b-a},\quad E=\frac{a+b}2,\quad V=\frac{(b-a)^2}{12}`},
      {f:R`\text{Exp}(\lambda):\ f=\lambda e^{-\lambda x},\quad P(X>t)=e^{-\lambda t},\quad E=\frac1\lambda`},
      {nota:R`La exponencial no tiene memoria: $P(X>s+t\mid X>s)=P(X>t)$.`}
    ]);
    tarjeta(sec,'Normal',[
      {f:R`X\sim N(\mu,\sigma^2),\qquad Z=\frac{X-\mu}{\sigma}\sim N(0,1)`},
      {lista:[R`<b>Regla empírica:</b> entre $\mu\pm\sigma$ cae el 68 %, entre $\mu\pm2\sigma$ el 95 % y entre $\mu\pm3\sigma$ el 99,7 %.`,R`<b>Valores que se usan siempre:</b> $\Phi(1{,}645)=0{,}95$ y $\Phi(1{,}96)=0{,}975$.`,R`<b>Simetría:</b> $\Phi(-z)=1-\Phi(z)$.`]}
    ]);
  }});

/* ---------------- Unidad III ---------------- */
registerModule({id:'tcl', title:'Suma de variables y Teorema Central del Límite', unidad:'III',
  lead:'Por qué la normal aparece en todas partes.',
  build(sec){
    tarjeta(sec,'El promedio',[
      {f:R`E[\bar X]=\mu,\qquad V(\bar X)=\frac{\sigma^2}{n},\qquad \text{error estándar}=\frac{\sigma}{\sqrt n}`},
      {f:R`\bar X\approx N\!\left(\mu,\ \frac{\sigma^2}{n}\right)\quad\text{para }n\text{ grande (en la práctica }n\ge30)`},
      {nota:R`Vale aunque la población no sea normal. Para la suma: $\sum X_i\approx N(n\mu,\ n\sigma^2)$.`}
    ]);
    tarjeta(sec,'Aproximar la binomial',[
      {f:R`B(n,p)\approx N\big(np,\ np(1-p)\big)\quad\text{si }np\ge5\text{ y }n(1-p)\ge5`},
      {nota:R`Con corrección por continuidad, $P(X\le k)\approx\Phi\!\left(\frac{k+0{,}5-np}{\sqrt{np(1-p)}}\right)$.`}
    ]);
  }});

registerModule({id:'estimacion', title:'Estimación puntual', unidad:'III',
  lead:'Momentos, máxima verosimilitud y qué hace bueno a un estimador.',
  build(sec){
    tarjeta(sec,'Propiedades',[
      {f:R`\text{insesgado: }E[\hat\theta]=\theta,\qquad ECM(\hat\theta)=V(\hat\theta)+\text{sesgo}^2`},
      {nota:R`$\bar X$ es insesgado para $\mu$, y $S^2$ con $n-1$ es insesgado para $\sigma^2$. Con $n$ en el denominador queda sesgado hacia abajo.`}
    ]);
    tarjeta(sec,'Métodos',[
      {lista:[R`<b>Momentos:</b> iguala $E[X]$ con $\bar x$ (y si hace falta $E[X^2]$ con $\frac1n\sum x_i^2$) y despeja.`,R`<b>Máxima verosimilitud:</b> escribe $L(\theta)=\prod f(x_i;\theta)$, toma logaritmo, deriva e iguala a cero.`]},
      {f:R`\text{Exp}(\lambda):\ \hat\lambda_{MV}=\frac1{\bar x},\qquad \text{Poisson}(\lambda):\ \hat\lambda_{MV}=\bar x`}
    ]);
  }});

registerModule({id:'inferencia', title:'Intervalos de confianza y pruebas de hipótesis', unidad:'III',
  lead:'Decir algo de la población a partir de una muestra.',
  build(sec){
    tarjeta(sec,'Intervalos',[
      {f:R`\mu\ (\sigma\text{ conocida}):\ \bar x\pm z_{\alpha/2}\frac{\sigma}{\sqrt n}\qquad \mu\ (\sigma\text{ desconocida}):\ \bar x\pm t_{\alpha/2,\,n-1}\frac{s}{\sqrt n}`},
      {f:R`p:\ \hat p\pm z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}{n}},\qquad n=\left(\frac{z_{\alpha/2}\,\sigma}{E}\right)^2`},
      {nota:R`Para 95 %, $z_{0{,}025}=1{,}96$. Más confianza o menos datos dan un intervalo más ancho.`}
    ]);
    tarjeta(sec,'Pruebas',[
      {lista:[R`<b>1.</b> Plantea $H_0$ (con el igual) y $H_1$ (lo que se quiere mostrar).`,R`<b>2.</b> Calcula el estadístico, por ejemplo $z=\dfrac{\bar x-\mu_0}{\sigma/\sqrt n}$.`,R`<b>3.</b> Rechaza $H_0$ si el valor-p es menor que $\alpha$ (o si el estadístico cae en la región crítica).`]},
      {nota:R`Error tipo I: rechazar $H_0$ siendo cierta (probabilidad $\alpha$). Error tipo II: no rechazarla siendo falsa. No rechazar no prueba que $H_0$ sea cierta.`}
    ]);
  }});

registerModule({id:'conjuntas', title:'Distribuciones conjuntas', unidad:'III',
  lead:'Dos variables a la vez: marginales, covarianza y correlación.',
  build(sec){
    tarjeta(sec,'Marginales e independencia',[
      {f:R`p_X(x)=\sum_y p(x,y),\qquad X,Y\text{ independientes}\iff p(x,y)=p_X(x)\,p_Y(y)\ \forall x,y`}
    ]);
    tarjeta(sec,'Covarianza',[
      {f:R`\operatorname{Cov}(X,Y)=E[XY]-E[X]E[Y],\qquad \rho=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}\in[-1,1]`},
      {f:R`V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)`},
      {nota:R`Independientes implica covarianza cero, pero covarianza cero no implica independencia.`}
    ]);
  }});

registerModule({id:'regresion', title:'Regresión lineal y correlación', unidad:'III',
  lead:'La recta que mejor ajusta una nube de puntos.',
  build(sec){
    tarjeta(sec,'Mínimos cuadrados',[
      {f:R`S_{xy}=\sum(x_i-\bar x)(y_i-\bar y),\qquad S_{xx}=\sum(x_i-\bar x)^2`},
      {f:R`\hat y=b_0+b_1x,\qquad b_1=\frac{S_{xy}}{S_{xx}},\qquad b_0=\bar y-b_1\bar x`},
      {nota:R`La recta siempre pasa por $(\bar x,\bar y)$.`}
    ]);
    tarjeta(sec,'Qué tan bien ajusta',[
      {f:R`r=\frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}},\qquad R^2=r^2`},
      {nota:R`$R^2$ es la fracción de la variación de $y$ que explica la recta. Correlación no es causalidad, y $r$ solo mide relación lineal.`}
    ]);
  }});
})();

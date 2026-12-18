/* Repaso de Cálculo Integral: un registerModule por tema. */
(()=>{const R=String.raw;

/* ---------------- Unidad I · Técnicas de integración ---------------- */
registerModule({id:'primitivas', title:'Primitivas y sustitución', unidad:'I',
  lead:'Tabla de primitivas básicas y el cambio de variable.',
  build(sec){
    tarjeta(sec,'Primitivas básicas',[
      {f:R`\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\ (n\neq-1)\qquad \int\frac{dx}{x}=\ln|x|+C\qquad \int e^x\,dx=e^x+C`},
      {f:R`\int\sen x\,dx=-\cos x+C\qquad \int\cos x\,dx=\sen x+C\qquad \int\sec^2x\,dx=\tan x+C`},
      {f:R`\int\frac{dx}{1+x^2}=\arctan x+C\qquad \int\frac{dx}{\sqrt{1-x^2}}=\arcsen x+C\qquad \int a^x\,dx=\frac{a^x}{\ln a}+C`},
      {nota:R`Dos primitivas de la misma función pueden verse distintas y diferir solo en una constante: $\sen^2x$ y $-\cos^2x$ son ambas primitivas de $2\sen x\cos x$.`}
    ]);
    tarjeta(sec,'Sustitución',[
      R`Se busca una función $u$ cuya derivada aparezca, salvo constante, en el integrando.`,
      {f:R`\int f(g(x))\,g'(x)\,dx=\int f(u)\,du,\qquad u=g(x)`},
      {f:R`\int 2x\cos(x^2)\,dx\ \xrightarrow{u=x^2}\ \int\cos u\,du=\sen(x^2)+C`},
      {nota:R`En una integral definida, cambia también los límites: $x=a\mapsto u=g(a)$.`}
    ]);
  }});

registerModule({id:'partes', title:'Integración por partes', unidad:'I',
  lead:'Para productos de funciones de distinto tipo.',
  build(sec){
    tarjeta(sec,'La fórmula',[
      {f:R`\int u\,dv=uv-\int v\,du`},
      R`Para elegir $u$ sirve el orden <b>LIATE</b>: logarítmica, inversa trigonométrica, algebraica, trigonométrica, exponencial. La que aparece primero es $u$.`,
      {f:R`\int x e^x\,dx=xe^x-\int e^x\,dx=e^x(x-1)+C`}
    ]);
    tarjeta(sec,'Casos especiales',[
      {lista:[R`$\int\ln x\,dx$: se toma $u=\ln x$, $dv=dx$. Da $x\ln x-x+C$.`,R`$\int e^x\sen x\,dx$: se integra por partes dos veces y la integral original vuelve a aparecer; se despeja.`,R`Fórmula de reducción: $\int\sen^nx\,dx=-\frac{\sen^{n-1}x\cos x}{n}+\frac{n-1}{n}\int\sen^{n-2}x\,dx$.`]}
    ]);
  }});

registerModule({id:'fracciones-parciales', title:'Fracciones parciales', unidad:'I',
  lead:'Integrar funciones racionales descomponiéndolas en fracciones simples.',
  build(sec){
    tarjeta(sec,'Antes de empezar',[
      R`Si el grado del numerador es mayor o igual al del denominador, primero se divide. Después se factoriza el denominador.`
    ]);
    tarjeta(sec,'Los casos',[
      {f:R`\frac{1}{(x-a)(x-b)}=\frac{A}{x-a}+\frac{B}{x-b}\qquad \frac{1}{(x-a)^2}\to\frac{A}{x-a}+\frac{B}{(x-a)^2}`},
      {f:R`\frac{1}{(x-a)(x^2+bx+c)}\to\frac{A}{x-a}+\frac{Bx+C}{x^2+bx+c}`},
      {nota:R`Las constantes se encuentran multiplicando por el denominador y evaluando en las raíces, o igualando coeficientes.`}
    ]);
    tarjeta(sec,'Integrales que aparecen',[
      {f:R`\int\frac{dx}{x-a}=\ln|x-a|+C\qquad \int\frac{dx}{(x-a)^2}=-\frac{1}{x-a}+C\qquad \int\frac{dx}{x^2+a^2}=\frac1a\arctan\frac xa+C`}
    ]);
  }});

registerModule({id:'trigonometricas', title:'Integrales y sustituciones trigonométricas', unidad:'I',
  lead:'Potencias de seno y coseno, y raíces cuadradas con sustitución trigonométrica.',
  build(sec){
    tarjeta(sec,'Potencias de seno y coseno',[
      {lista:[R`Si una potencia es <b>impar</b>, se separa un factor y el resto se pasa con $\sen^2x+\cos^2x=1$. Ejemplo: $\sen^3x=(1-\cos^2x)\sen x$ y se usa $u=\cos x$.`,R`Si ambas son <b>pares</b>, se baja el grado con $\sen^2x=\frac{1-\cos2x}{2}$ y $\cos^2x=\frac{1+\cos2x}{2}$.`]}
    ]);
    tarjeta(sec,'Sustitución trigonométrica',[
      {f:R`\sqrt{a^2-x^2}:\ x=a\sen\theta\qquad \sqrt{a^2+x^2}:\ x=a\tan\theta\qquad \sqrt{x^2-a^2}:\ x=a\sec\theta`},
      {nota:R`Si aparece $x^2+bx+c$, primero se completa el cuadrado. Al final se vuelve a $x$ con un triángulo rectángulo.`}
    ]);
  }});

/* ---------------- Unidad II · Integral definida y aplicaciones ---------------- */
registerModule({id:'integral-definida', title:'Integral definida y TFC', unidad:'II',
  lead:'Sumas de Riemann, propiedades y el Teorema Fundamental del Cálculo.',
  build(sec){
    tarjeta(sec,'Sumas de Riemann',[
      {f:R`\int_a^bf(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^{n}f(x_i^*)\,\Delta x,\qquad \Delta x=\frac{b-a}{n}`},
      {nota:R`Con extremos derechos $x_i^*=a+i\Delta x$. La integral cuenta con signo: el área bajo el eje $x$ resta.`}
    ]);
    tarjeta(sec,'Teorema Fundamental del Cálculo',[
      {f:R`\int_a^bf(x)\,dx=F(b)-F(a)\qquad \frac{d}{dx}\int_a^{x}f(t)\,dt=f(x)`},
      {f:R`\frac{d}{dx}\int_a^{g(x)}f(t)\,dt=f(g(x))\,g'(x)`},
      {nota:R`Propiedades: $\int_a^b=-\int_b^a$, $\int_a^b+\int_b^c=\int_a^c$. Valor promedio: $\frac{1}{b-a}\int_a^bf$.`}
    ]);
  }});

registerModule({id:'area', title:'Área entre curvas', unidad:'II',
  lead:'La de arriba menos la de abajo, tramo por tramo.',
  build(sec){
    tarjeta(sec,'Fórmula',[
      {f:R`A=\int_a^b\big(f(x)-g(x)\big)\,dx\qquad\text{si } f\ge g\text{ en }[a,b]`},
      {nota:R`Pasos: encontrar los cortes resolviendo $f=g$, ver cuál queda arriba en cada tramo y sumar los tramos. Si las curvas se cruzan, hay que separar.`}
    ]);
    tarjeta(sec,'Integrar en y',[
      R`A veces conviene usar franjas horizontales: derecha menos izquierda.`,
      {f:R`A=\int_c^d\big(x_{\text{der}}(y)-x_{\text{izq}}(y)\big)\,dy`}
    ]);
  }});

registerModule({id:'volumen', title:'Volumen de revolución', unidad:'II',
  lead:'Discos, arandelas, cascarones y el teorema de Pappus.',
  build(sec){
    tarjeta(sec,'Discos y arandelas',[
      R`Girando en torno al eje $x$, cada corte perpendicular es un disco (o un anillo si hay hueco).`,
      {f:R`V=\pi\int_a^b f(x)^2\,dx\qquad V=\pi\int_a^b\big(R(x)^2-r(x)^2\big)\,dx`}
    ]);
    tarjeta(sec,'Cascarones cilíndricos',[
      R`Girando en torno al eje $y$ con franjas verticales:`,
      {f:R`V=2\pi\int_a^b x\,\big(f(x)-g(x)\big)\,dx`},
      {nota:R`Si el eje es la recta $x=k$, el radio del cascarón es $|x-k|$. Calcular por los dos métodos y comparar es una buena verificación.`}
    ]);
    tarjeta(sec,'Teorema de Pappus',[
      {f:R`V=2\pi\,\bar r\,A`},
      {nota:R`$A$ es el área de la región y $\bar r$ la distancia de su centroide al eje. El toro de radios $R$ y $r$: $V=2\pi R\cdot\pi r^2$.`}
    ]);
  }});

registerModule({id:'arco', title:'Longitud de arco y superficie', unidad:'II',
  lead:'Medir el largo de una curva y el área de una superficie de revolución.',
  build(sec){
    tarjeta(sec,'Longitud de arco',[
      {f:R`L=\int_a^b\sqrt{1+f'(x)^2}\,dx\qquad L=\int_{t_0}^{t_1}\sqrt{x'(t)^2+y'(t)^2}\,dt`},
      {nota:R`Suelen ser integrables las que quedan como cuadrado perfecto bajo la raíz.`}
    ]);
    tarjeta(sec,'Superficie de revolución',[
      {f:R`S=2\pi\int_a^b f(x)\sqrt{1+f'(x)^2}\,dx\qquad(\text{en torno al eje }x)`}
    ]);
  }});

/* ---------------- Unidad III · Polares, impropias y series ---------------- */
registerModule({id:'polares', title:'Polares y paramétricas', unidad:'III',
  lead:'Coordenadas polares, área en polares y curvas paramétricas.',
  build(sec){
    tarjeta(sec,'Coordenadas polares',[
      {f:R`x=r\cos\theta\qquad y=r\sen\theta\qquad r^2=x^2+y^2\qquad \tan\theta=\frac yx`},
      {f:R`A=\frac12\int_\alpha^\beta r(\theta)^2\,d\theta`},
      {nota:R`La cardioide $r=1+\cos\theta$ encierra $\frac{3\pi}{2}$.`}
    ]);
    tarjeta(sec,'Paramétricas',[
      {f:R`\frac{dy}{dx}=\frac{y'(t)}{x'(t)}\qquad A=\int y\,dx=\int y(t)\,x'(t)\,dt`}
    ]);
  }});

registerModule({id:'impropias', title:'Integrales impropias', unidad:'III',
  lead:'Integrales con un límite infinito o con una asíntota dentro del intervalo.',
  build(sec){
    tarjeta(sec,'Definición',[
      {f:R`\int_a^\infty f(x)\,dx=\lim_{t\to\infty}\int_a^tf(x)\,dx\qquad \int_0^1\frac{dx}{\sqrt x}=\lim_{t\to0^+}\int_t^1\frac{dx}{\sqrt x}`},
      {nota:R`Converge si el límite existe y es finito.`}
    ]);
    tarjeta(sec,'La regla p',[
      {f:R`\int_1^\infty\frac{dx}{x^p}\ \text{converge}\iff p>1\qquad \int_0^1\frac{dx}{x^p}\ \text{converge}\iff p<1`},
      {nota:R`Comparación: si $0\le f\le g$ y $\int g$ converge, $\int f$ también.`}
    ]);
  }});

registerModule({id:'series', title:'Series numéricas', unidad:'III',
  lead:'Convergencia de series: geométrica, p-series y los criterios.',
  build(sec){
    tarjeta(sec,'Series que hay que conocer',[
      {f:R`\sum_{n=0}^\infty ar^n=\frac{a}{1-r}\ \ (|r|<1)\qquad \sum_{n=1}^\infty\frac1{n^p}\ \text{converge}\iff p>1`},
      {nota:R`Criterio del término: si $a_n\not\to0$ la serie diverge. Si $a_n\to0$ no se puede concluir nada ($\sum\frac1n$ diverge).`}
    ]);
    tarjeta(sec,'Criterios',[
      {lista:[R`<b>Razón:</b> $L=\lim\left|\frac{a_{n+1}}{a_n}\right|$. Converge si $L<1$, diverge si $L>1$, nada si $L=1$.`,R`<b>Raíz:</b> lo mismo con $\lim\sqrt[n]{|a_n|}$.`,R`<b>Comparación y comparación al límite:</b> con una serie conocida.`,R`<b>Integral:</b> si $f$ es positiva y decreciente, $\sum f(n)$ y $\int f$ hacen lo mismo.`,R`<b>Leibniz:</b> $\sum(-1)^nb_n$ converge si $b_n$ decrece a 0.`]}
    ]);
  }});

registerModule({id:'taylor', title:'Series de potencias y Taylor', unidad:'III',
  lead:'Radio de convergencia y desarrollos de Taylor.',
  build(sec){
    tarjeta(sec,'Radio de convergencia',[
      R`$\sum c_n(x-a)^n$ converge si $|x-a|<R$. $R$ sale del criterio de la razón; los extremos se revisan aparte.`,
      {f:R`\frac1R=\lim_{n\to\infty}\left|\frac{c_{n+1}}{c_n}\right|`}
    ]);
    tarjeta(sec,'Serie de Taylor',[
      {f:R`f(x)=\sum_{n=0}^\infty\frac{f^{(n)}(a)}{n!}(x-a)^n`},
      {f:R`e^x=\sum\frac{x^n}{n!}\qquad \sen x=\sum\frac{(-1)^nx^{2n+1}}{(2n+1)!}\qquad \cos x=\sum\frac{(-1)^nx^{2n}}{(2n)!}`},
      {f:R`\frac1{1-x}=\sum x^n\ (|x|<1)\qquad \ln(1+x)=\sum_{n\ge1}\frac{(-1)^{n+1}x^n}{n}\qquad \arctan x=\sum\frac{(-1)^nx^{2n+1}}{2n+1}`},
      {nota:R`Se pueden derivar, integrar y sustituir: $e^{-x^2}=\sum\frac{(-1)^nx^{2n}}{n!}$.`}
    ]);
  }});
})();

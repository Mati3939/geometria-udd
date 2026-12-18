/* Repaso de Física: un registerModule por tema. Se usa g = 9,8 m/s². */
(()=>{const R=String.raw;

/* ---------------- Unidad I · Cinemática ---------------- */
registerModule({id:'vectores', title:'Magnitudes y vectores', unidad:'I',
  lead:'Unidades, conversión, componentes de un vector y paso de polares a cartesianas.',
  build(sec){
    tarjeta(sec,'Unidades y conversión',[
      R`Se trabaja en el Sistema Internacional: metro, kilogramo, segundo. Para convertir se multiplica por fracciones que valen 1.`,
      {f:R`1\ \tfrac{\text{km}}{\text{h}}=\frac{1000\ \text{m}}{3600\ \text{s}}=\frac{1}{3{,}6}\ \tfrac{\text{m}}{\text{s}}`},
      {nota:R`De km/h a m/s se divide por 3,6. Por ejemplo $72\ \text{km/h}=20\ \text{m/s}$.`}
    ]);
    tarjeta(sec,'Componentes de un vector',[
      R`Un vector de módulo $A$ que forma un ángulo $\theta$ con el eje $x$ tiene componentes:`,
      {f:R`A_x=A\cos\theta\qquad A_y=A\sen\theta\qquad A=\sqrt{A_x^2+A_y^2}\qquad \tan\theta=\frac{A_y}{A_x}`},
      {nota:R`Al calcular el ángulo con $\arctan$, revisa el cuadrante: si $A_x<0$ hay que sumar $180^\circ$.`}
    ]);
    tarjeta(sec,'Suma de vectores',[
      R`Se suman componente a componente.`,
      {f:R`\vec A+\vec B=(A_x+B_x,\ A_y+B_y)\qquad \vec A\cdot\vec B=AB\cos\theta=A_xB_x+A_yB_y`}
    ]);
  }});

registerModule({id:'cinematica-1d', title:'Cinemática en una dimensión', unidad:'I',
  lead:'Movimiento rectilíneo uniforme, uniformemente acelerado y caída libre.',
  build(sec){
    tarjeta(sec,'MRU y MRUA',[
      R`Con aceleración constante:`,
      {f:R`x=x_0+v_0t+\tfrac12at^2\qquad v=v_0+at\qquad v^2=v_0^2+2a\,(x-x_0)`},
      {nota:R`Sin aceleración (MRU) queda $x=x_0+vt$. La tercera ecuación sirve cuando no se conoce el tiempo.`}
    ]);
    tarjeta(sec,'Caída libre y lanzamiento vertical',[
      R`Con el eje $y$ hacia arriba, la aceleración es $-g$.`,
      {f:R`y=y_0+v_0t-\tfrac12gt^2\qquad v=v_0-gt\qquad h_{\max}=\frac{v_0^2}{2g}`},
      {nota:R`En la altura máxima $v=0$. Si sube y baja al mismo nivel, tarda lo mismo en subir que en bajar.`}
    ]);
    tarjeta(sec,'Gráficos',[
      {lista:[R`La pendiente de $x(t)$ es la velocidad.`,R`La pendiente de $v(t)$ es la aceleración.`,R`El área bajo $v(t)$ es el desplazamiento.`]}
    ]);
  }});

registerModule({id:'tiro-parabolico', title:'Tiro parabólico', unidad:'I',
  lead:'Movimiento en dos dimensiones: horizontal uniforme y vertical con aceleración g.',
  build(sec){
    tarjeta(sec,'Ecuaciones',[
      R`Se separa en dos movimientos independientes que comparten el tiempo.`,
      {f:R`x=v_0\cos\theta\,t\qquad y=y_0+v_0\sen\theta\,t-\tfrac12gt^2`},
      {f:R`v_x=v_0\cos\theta\ \ (\text{constante})\qquad v_y=v_0\sen\theta-gt`}
    ]);
    tarjeta(sec,'Desde el suelo hasta el suelo',[
      {f:R`t_{\text{vuelo}}=\frac{2v_0\sen\theta}{g}\qquad h_{\max}=\frac{v_0^2\sen^2\theta}{2g}\qquad R=\frac{v_0^2\sen2\theta}{g}`},
      {nota:R`El alcance máximo es con $45^\circ$, y dos ángulos complementarios ($30^\circ$ y $60^\circ$) dan el mismo alcance. Estas fórmulas solo valen si sale y llega a la misma altura.`}
    ]);
    tarjeta(sec,'Desde una altura',[
      R`Se pone $y=0$ en la ecuación de $y$ y se resuelve la cuadrática en $t$, quedándose con la raíz positiva.`,
      {nota:R`Lanzado horizontalmente desde una altura $h$: $t=\sqrt{2h/g}$, y el alcance es $v_0t$.`}
    ]);
  }});

registerModule({id:'circular', title:'Movimiento circular', unidad:'I',
  lead:'Período, frecuencia, velocidad angular y aceleración centrípeta.',
  build(sec){
    tarjeta(sec,'Movimiento circular uniforme',[
      {f:R`\omega=\frac{2\pi}{T}=2\pi f\qquad v=\omega r\qquad a_c=\frac{v^2}{r}=\omega^2r`},
      {nota:R`Aunque la rapidez sea constante hay aceleración: la velocidad cambia de dirección. $a_c$ apunta hacia el centro.`}
    ]);
    tarjeta(sec,'Unidades',[
      {lista:[R`$\omega$ en rad/s; para pasar de rpm se multiplica por $\frac{2\pi}{60}$.`,R`$T$ en segundos (tiempo de una vuelta), $f=1/T$ en Hz.`]}
    ]);
  }});

/* ---------------- Unidad II · Dinámica ---------------- */
registerModule({id:'newton', title:'Leyes de Newton y DCL', unidad:'II',
  lead:'Diagrama de cuerpo libre, segunda ley, tensión y sistemas de bloques.',
  build(sec){
    tarjeta(sec,'Las tres leyes',[
      {lista:[R`<b>Primera:</b> si la fuerza neta es cero, la velocidad no cambia.`,R`<b>Segunda:</b> $\sum\vec F=m\vec a$.`,R`<b>Tercera:</b> las fuerzas vienen en pares iguales y opuestos, sobre cuerpos distintos.`]},
      {f:R`\sum F_x=ma_x\qquad \sum F_y=ma_y`}
    ]);
    tarjeta(sec,'Cómo hacer el DCL',[
      {lista:[R`Aislar cada cuerpo y dibujar solo las fuerzas que actúan sobre él: peso, normal, tensión, roce, fuerzas aplicadas.`,R`Elegir ejes: uno en la dirección de la aceleración.`,R`Escribir la segunda ley en cada eje y resolver.`]},
      {nota:R`La normal no siempre es $mg$: depende de las otras fuerzas perpendiculares a la superficie.`}
    ]);
    tarjeta(sec,'Bloques unidos por una cuerda',[
      R`Con cuerda ideal la tensión es la misma en toda la cuerda y los bloques tienen la misma aceleración.`,
      {f:R`\text{Atwood: }a=\frac{(m_1-m_2)g}{m_1+m_2}\qquad T=\frac{2m_1m_2g}{m_1+m_2}`}
    ]);
  }});

registerModule({id:'roce-plano', title:'Roce y plano inclinado', unidad:'II',
  lead:'Roce estático y cinético, y cómo descomponer el peso en un plano inclinado.',
  build(sec){
    tarjeta(sec,'Roce',[
      {f:R`f_s\le\mu_sN\qquad f_k=\mu_kN`},
      {nota:R`El roce estático vale lo justo para que no se mueva, hasta un máximo $\mu_sN$. Si se mueve, actúa el cinético, en contra del movimiento.`}
    ]);
    tarjeta(sec,'Plano inclinado',[
      R`Con ejes paralelo y perpendicular al plano, el peso se descompone así:`,
      {f:R`mg\sen\alpha\ \ (\text{a lo largo})\qquad mg\cos\alpha\ \ (\text{contra el plano})\qquad N=mg\cos\alpha`},
      {f:R`\text{bajando con roce: }a=g(\sen\alpha-\mu_k\cos\alpha)`},
      {nota:R`El bloque queda quieto mientras $\tan\alpha\le\mu_s$.`}
    ]);
  }});

registerModule({id:'dinamica-circular', title:'Dinámica circular', unidad:'II',
  lead:'La fuerza neta hacia el centro: curvas, cuerdas y radio mínimo.',
  build(sec){
    tarjeta(sec,'Fuerza centrípeta',[
      R`No es una fuerza nueva: es la suma de las fuerzas que apuntan al centro.`,
      {f:R`\sum F_{\text{centro}}=m\frac{v^2}{r}`}
    ]);
    tarjeta(sec,'Curva plana con roce',[
      R`El roce estático da la fuerza hacia el centro.`,
      {f:R`\mu_smg=m\frac{v^2}{r}\ \Rightarrow\ v_{\max}=\sqrt{\mu_sgr}\qquad r_{\min}=\frac{v^2}{\mu_sg}`},
      {nota:R`No depende de la masa.`}
    ]);
    tarjeta(sec,'Rizo y cuerda vertical',[
      R`Arriba del rizo, el peso y la normal (o la tensión) apuntan al centro.`,
      {f:R`N+mg=m\frac{v^2}{r}\ \Rightarrow\ v_{\min}=\sqrt{gr}`}
    ]);
  }});

/* ---------------- Unidad III · Energía y momentum ---------------- */
registerModule({id:'trabajo-energia', title:'Trabajo y energía', unidad:'III',
  lead:'Trabajo de una fuerza, energía cinética, teorema trabajo-energía y potencia.',
  build(sec){
    tarjeta(sec,'Trabajo',[
      {f:R`W=F\,d\cos\theta\qquad W=\int F\,dx`},
      {nota:R`Una fuerza perpendicular al desplazamiento (la normal en un piso) no hace trabajo. El roce hace trabajo negativo.`}
    ]);
    tarjeta(sec,'Teorema trabajo-energía',[
      {f:R`W_{\text{neto}}=\Delta K=\tfrac12mv_f^2-\tfrac12mv_i^2`},
      {nota:R`Sirve cuando se conocen fuerzas y distancias pero no el tiempo.`}
    ]);
    tarjeta(sec,'Potencia',[
      {f:R`P=\frac{W}{t}\qquad P=Fv`},
      {nota:R`1 W = 1 J/s. Un caballo de fuerza (hp) son 746 W.`}
    ]);
  }});

registerModule({id:'conservacion', title:'Conservación de la energía', unidad:'III',
  lead:'Energía potencial gravitatoria y elástica, conservación y roce.',
  build(sec){
    tarjeta(sec,'Energías potenciales',[
      {f:R`U_g=mgh\qquad U_e=\tfrac12kx^2\qquad F_{\text{resorte}}=-kx`}
    ]);
    tarjeta(sec,'Conservación',[
      R`Si solo hacen trabajo fuerzas conservativas (peso, resortes), la energía mecánica se conserva.`,
      {f:R`K_i+U_i=K_f+U_f`},
      {f:R`\text{con roce: }K_i+U_i=K_f+U_f+f_kd`},
      {nota:R`Lo que pierde la energía mecánica es el trabajo del roce, $f_kd=\mu_kNd$.`}
    ]);
    tarjeta(sec,'Resortes',[
      R`Un resorte comprimido $x$ que lanza un bloque: $\tfrac12kx^2=mgh$ si sube sin roce. La altura crece con el cuadrado de la compresión: el doble de compresión da cuatro veces la altura.`
    ]);
  }});

registerModule({id:'momentum', title:'Momentum y choques', unidad:'III',
  lead:'Momentum lineal, impulso y los distintos tipos de choque.',
  build(sec){
    tarjeta(sec,'Momentum e impulso',[
      {f:R`\vec p=m\vec v\qquad \vec J=\vec F\,\Delta t=\int\vec F\,dt=\Delta\vec p`},
      {nota:R`Con fuerza variable, el impulso es el área bajo el gráfico $F(t)$.`}
    ]);
    tarjeta(sec,'Conservación en choques',[
      R`En un choque las fuerzas internas son mucho mayores que las externas: el momentum total se conserva.`,
      {f:R`m_1v_1+m_2v_2=m_1v_1'+m_2v_2'`},
      {lista:[R`<b>Elástico:</b> además se conserva la energía cinética.`,R`<b>Perfectamente inelástico:</b> quedan pegados, $v'=\frac{m_1v_1+m_2v_2}{m_1+m_2}$.`,R`<b>Coeficiente de restitución:</b> $e=\frac{v_2'-v_1'}{v_1-v_2}$, de 0 (pegados) a 1 (elástico).`]}
    ]);
    tarjeta(sec,'Choque elástico con el segundo en reposo',[
      {f:R`v_1'=\frac{m_1-m_2}{m_1+m_2}v_1\qquad v_2'=\frac{2m_1}{m_1+m_2}v_1`},
      {nota:R`Con masas iguales intercambian velocidades.`}
    ]);
  }});
})();

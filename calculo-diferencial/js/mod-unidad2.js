/* Unidad II · Derivadas: definición, reglas, regla de la cadena y derivación implícita. */
(()=>{const R=String.raw;

/* La secante se acerca a la tangente cuando h → 0 */
function figSecante(c){
  const f=x=>0.25*x*x*x-x+1, df=x=>0.75*x*x-1, a=1.4;
  let h=1.5;
  const caja=el('div',{class:'plot'}); c.append(caja);
  const P=Plano(caja,{xMin:-1,xMax:4,yMin:-1,yMax:6,alto:300});
  const L=lectura(c);
  const ctl=controlValor(c,{label:'h',min:.05,max:2.5,paso:.05,valor:h,unidad:'',onChange:v=>{h=v; dib();}});
  pistaArrastre(c,'Arrastra el punto verde hacia el azul: la secante (verde) se vuelve la tangente (roja).');
  P.dibujar(Q=>{
    Q.ejes();
    Q.curva(f,{color:'--s1',grosor:2.6});
    const ms=(f(a+h)-f(a))/h;
    Q.curva(x=>f(a)+df(a)*(x-a),{color:'--s8',grosor:1.6,guiones:true});
    Q.curva(x=>f(a)+ms*(x-a),{color:'--s2',grosor:1.8});
    Q.punto(a,f(a),{color:'--s1',r:5,etiqueta:'a'});
    Q.manija(a+h,f(a+h),x=>ctl.fijar(aPaso(Math.max(.05,Math.min(2.5,x-a)),.05)),{color:'--s2',etiqueta:'a+h'});
  });
  function dib(){ P.redibujar(); L.set([['h',fmtN(h)],['pendiente secante',fmtN((f(a+h)-f(a))/h)],["pendiente tangente f′(a)",fmtN(df(a))]]); }
  dib();
}

registerModule({id:'derivada', title:'La derivada', unidad:'II',
  lead:'La pendiente de la recta tangente, definida como un límite, y la ecuación de la tangente.',
  build(sec){
    tarjeta(sec,'Definición',[
      R`La derivada en $a$ es el límite de las pendientes de las secantes cuando el segundo punto se acerca al primero.`,
      {f:R`f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}`},
      {fig:figSecante},
      {nota:R`Al usar la definición siempre se llega a $\frac00$; hay que desarrollar y simplificar la $h$ antes de reemplazar.`}
    ]);
    tarjeta(sec,'Recta tangente',[
      R`La tangente en $x=a$ pasa por $(a,f(a))$ con pendiente $f'(a)$. La normal es perpendicular a ella.`,
      {f:R`y-f(a)=f'(a)\,(x-a)\qquad \text{normal: } y-f(a)=-\frac{1}{f'(a)}\,(x-a)`},
      {nota:R`Si piden la tangente paralela a una recta dada, se iguala $f'(x)$ a la pendiente de esa recta y se despeja $x$.`}
    ]);
    tarjeta(sec,'Derivable implica continua',[
      R`Si $f$ es derivable en $a$, es continua en $a$. Al revés no: $|x|$ es continua en $0$ pero tiene una punta y no es derivable.`,
      {nota:R`En una función por tramos, para que sea derivable en la unión tiene que ser continua y además las derivadas laterales deben coincidir.`}
    ]);
  }});

registerModule({id:'reglas', title:'Reglas de derivación', unidad:'II',
  lead:'La tabla de derivadas básicas, las reglas del producto y del cociente y las derivadas de orden superior.',
  build(sec){
    tarjeta(sec,'Derivadas básicas',[
      {f:R`(c)'=0\qquad (x^n)'=nx^{n-1}\qquad (e^x)'=e^x\qquad (a^x)'=a^x\ln a`},
      {f:R`(\ln x)'=\frac1x\qquad (\sen x)'=\cos x\qquad (\cos x)'=-\sen x\qquad (\tan x)'=\sec^2x`},
      {f:R`(\arctan x)'=\frac{1}{1+x^2}\qquad (\arcsen x)'=\frac{1}{\sqrt{1-x^2}}`},
      {nota:R`Las raíces se derivan como potencias: $\sqrt x=x^{1/2}$, así que $(\sqrt x)'=\frac{1}{2\sqrt x}$.`}
    ]);
    tarjeta(sec,'Producto y cociente',[
      {f:R`(uv)'=u'v+uv'\qquad \left(\frac uv\right)'=\frac{u'v-uv'}{v^2}`},
      {f:R`\left(x^2\sen x\right)'=2x\sen x+x^2\cos x`},
      {nota:R`En el cociente el orden importa: primero la derivada de arriba por la de abajo sin derivar.`}
    ]);
    tarjeta(sec,'Orden superior',[
      R`La segunda derivada es la derivada de la derivada. Mide cómo cambia la pendiente.`,
      {f:R`f''(x)=\big(f'(x)\big)'\qquad \frac{d^2y}{dx^2}`},
      {nota:R`Si $s(t)$ es la posición, $s'(t)$ es la velocidad y $s''(t)$ la aceleración.`}
    ]);
  }});

registerModule({id:'cadena', title:'Regla de la cadena', unidad:'II',
  lead:'Cómo derivar una función compuesta: la de afuera evaluada en la de adentro, por la derivada de adentro.',
  build(sec){
    tarjeta(sec,'La regla',[
      R`Se deriva la función de afuera dejando intacto lo de adentro, y se multiplica por la derivada de lo de adentro.`,
      {f:R`\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)`},
      {f:R`\big(\sen(x^2)\big)'=\cos(x^2)\cdot2x\qquad \left(e^{3x}\right)'=3e^{3x}\qquad \big(\ln(x^2+1)\big)'=\frac{2x}{x^2+1}`},
      {nota:R`Con varias capas se aplica una vez por capa, de afuera hacia adentro.`}
    ]);
    tarjeta(sec,'Versiones de uso frecuente',[
      {f:R`\big(u^n\big)'=n\,u^{n-1}u'\qquad \big(e^{u}\big)'=e^{u}u'\qquad \big(\ln u\big)'=\frac{u'}{u}\qquad \big(\sqrt u\big)'=\frac{u'}{2\sqrt u}`},
      {nota:R`Error típico: derivar $(2x+1)^5$ como $5(2x+1)^4$ y olvidar el factor $2$.`}
    ]);
    tarjeta(sec,'Derivación logarítmica',[
      R`Para funciones del tipo $u(x)^{v(x)}$ se toma logaritmo a ambos lados y se deriva.`,
      {f:R`y=x^x\ \Rightarrow\ \ln y=x\ln x\ \Rightarrow\ \frac{y'}{y}=\ln x+1\ \Rightarrow\ y'=x^x(\ln x+1)`}
    ]);
  }});

registerModule({id:'implicita', title:'Derivación implícita', unidad:'II',
  lead:'Derivar cuando y no está despejada: se deriva todo respecto de x tratando y como función de x.',
  build(sec){
    tarjeta(sec,'El procedimiento',[
      R`Se derivan ambos lados respecto de $x$. Cada vez que se deriva algo con $y$, aparece un factor $y'$ por la regla de la cadena. Al final se despeja $y'$.`,
      {f:R`x^2+y^2=25\ \Rightarrow\ 2x+2y\,y'=0\ \Rightarrow\ y'=-\frac xy`},
      {nota:R`Un producto como $xy$ se deriva con la regla del producto: $(xy)'=y+x\,y'$.`}
    ]);
    tarjeta(sec,'Tangente a una curva implícita',[
      R`Se reemplaza el punto en la expresión de $y'$ para obtener la pendiente, y se usa la ecuación punto-pendiente.`,
      {f:R`\text{En }(3,4):\ y'=-\frac34\ \Rightarrow\ y-4=-\frac34(x-3)`},
      {nota:R`Tangente horizontal: numerador de $y'$ igual a cero. Vertical: denominador igual a cero.`}
    ]);
  }});
})();

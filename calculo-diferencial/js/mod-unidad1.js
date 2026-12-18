/* Unidad I · Límites: límites, continuidad y asíntotas. */
(()=>{const R=String.raw;

registerModule({id:'limites', title:'Límites', unidad:'I',
  lead:'A qué valor se acerca f(x) cuando x se acerca a un número, y cómo calcularlo cuando reemplazar da 0/0.',
  build(sec){
    tarjeta(sec,'Qué es un límite',[
      R`$\lim_{x\to a}f(x)=L$ significa que $f(x)$ queda tan cerca de $L$ como se quiera cuando $x$ está suficientemente cerca de $a$, sin importar lo que pase justo en $a$.`,
      {f:R`\lim_{x\to a}f(x)=L\iff \lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L`},
      {nota:R`Si los límites laterales son distintos, el límite no existe. Esto pasa en saltos, como en $\frac{|x|}{x}$ cuando $x\to0$.`}
    ]);
    tarjeta(sec,'Primero se reemplaza',[
      R`Si $f$ es continua en $a$ (polinomios, raíces, exponenciales, trigonométricas en su dominio), el límite es simplemente $f(a)$.`,
      {f:R`\lim_{x\to2}\left(x^2+3x\right)=4+6=10`},
      {nota:R`Solo cuando el reemplazo da una forma indeterminada como $\frac00$ o $\frac{\infty}{\infty}$ hay que transformar la expresión.`}
    ]);
    tarjeta(sec,'Forma 0/0: factorizar o racionalizar',[
      R`Con $\frac00$ hay un factor $(x-a)$ escondido arriba y abajo. Se factoriza y se simplifica. Si hay raíces, se amplifica por el conjugado.`,
      {f:R`\lim_{x\to3}\frac{x^2-9}{x-3}=\lim_{x\to3}\frac{(x-3)(x+3)}{x-3}=\lim_{x\to3}(x+3)=6`},
      {f:R`\lim_{x\to0}\frac{\sqrt{x+4}-2}{x}=\lim_{x\to0}\frac{x}{x\left(\sqrt{x+4}+2\right)}=\frac14`},
      {nota:R`Simplificar $(x-3)$ es válido porque en el límite $x\neq3$.`}
    ]);
    tarjeta(sec,'Límites notables',[
      R`Estos se usan como piezas. Se acomoda la expresión para que aparezcan.`,
      {f:R`\lim_{x\to0}\frac{\sen x}{x}=1\qquad \lim_{x\to0}\frac{1-\cos x}{x}=0\qquad \lim_{x\to0}\frac{e^x-1}{x}=1`},
      {f:R`\lim_{x\to\infty}\left(1+\frac1x\right)^x=e\qquad \lim_{x\to0}\frac{\ln(1+x)}{x}=1`},
      {nota:R`Ejemplo: $\lim_{x\to0}\frac{\sen 5x}{x}=5\lim_{x\to0}\frac{\sen5x}{5x}=5$.`}
    ]);
    tarjeta(sec,'Límites al infinito',[
      R`En un cociente de polinomios se divide por la mayor potencia del denominador. Manda el término de mayor grado.`,
      {f:R`\lim_{x\to\infty}\frac{3x^2-x}{2x^2+5}=\frac32\qquad \lim_{x\to\infty}\frac{x}{x^2+1}=0\qquad \lim_{x\to\infty}\frac{x^3}{x^2+1}=\infty`},
      {nota:R`Grado de arriba menor: 0. Iguales: cociente de coeficientes principales. Mayor: $\pm\infty$.`}
    ]);
  }});

registerModule({id:'continuidad', title:'Continuidad', unidad:'I',
  lead:'Cuándo una función no tiene saltos ni hoyos, y cómo elegir una constante para que lo sea.',
  build(sec){
    tarjeta(sec,'Las tres condiciones',[
      R`$f$ es continua en $a$ si se cumplen las tres a la vez.`,
      {lista:[R`$f(a)$ existe.`,R`$\lim_{x\to a}f(x)$ existe (laterales iguales).`,R`$\lim_{x\to a}f(x)=f(a)$.`]},
      {nota:R`Si falla alguna, hay una discontinuidad en $a$.`}
    ]);
    tarjeta(sec,'Tipos de discontinuidad',[
      {lista:[
        R`<b>Evitable:</b> el límite existe pero no coincide con $f(a)$ o $f(a)$ no existe. Es un hoyo que se tapa redefiniendo $f(a)$.`,
        R`<b>De salto:</b> los límites laterales existen pero son distintos.`,
        R`<b>Infinita:</b> algún límite lateral es $\pm\infty$. Hay una asíntota vertical.`]}
    ]);
    tarjeta(sec,'Funciones por tramos',[
      R`En el punto de unión se calculan los dos límites laterales con la fórmula de cada lado y se igualan a $f(a)$.`,
      {f:R`f(x)=\begin{cases}x^2+k,&x<1\\ 3x-1,&x\ge1\end{cases}\quad\Rightarrow\quad 1+k=2\ \Rightarrow\ k=1`},
      {nota:R`Con dos constantes se plantean dos ecuaciones, una por cada punto de unión.`}
    ]);
    tarjeta(sec,'Teorema del valor intermedio',[
      R`Si $f$ es continua en $[a,b]$ y $f(a)$ y $f(b)$ tienen signos distintos, $f$ tiene al menos una raíz entre $a$ y $b$.`,
      {f:R`f\ \text{continua en }[a,b],\ f(a)\cdot f(b)<0\ \Rightarrow\ \exists\,c\in(a,b):\ f(c)=0`},
      {nota:R`Sirve para mostrar que una ecuación como $x^3+x-1=0$ tiene solución en $(0,1)$ sin resolverla.`}
    ]);
  }});

registerModule({id:'asintotas', title:'Asíntotas', unidad:'I',
  lead:'Las rectas a las que la gráfica se pega: verticales, horizontales y oblicuas.',
  build(sec){
    tarjeta(sec,'Asíntota vertical',[
      R`$x=a$ es asíntota vertical si algún límite lateral en $a$ es $\pm\infty$. En funciones racionales se buscan los ceros del denominador que no se cancelan.`,
      {f:R`f(x)=\frac{x+1}{x-2}:\quad \lim_{x\to2^+}f(x)=+\infty,\ \lim_{x\to2^-}f(x)=-\infty\ \Rightarrow\ x=2`},
      {nota:R`Si el factor se cancela, como en $\frac{x^2-4}{x-2}$, no hay asíntota: hay un hoyo.`}
    ]);
    tarjeta(sec,'Asíntota horizontal',[
      R`$y=L$ es asíntota horizontal si $\lim_{x\to\infty}f(x)=L$ o $\lim_{x\to-\infty}f(x)=L$.`,
      {f:R`\lim_{x\to\pm\infty}\frac{2x^2+1}{x^2-3}=2\ \Rightarrow\ y=2`},
      {nota:R`En $e^x$ hay asíntota $y=0$ solo hacia $-\infty$. Hay que revisar ambos lados.`}
    ]);
    tarjeta(sec,'Asíntota oblicua',[
      R`Si el grado de arriba es exactamente uno más que el de abajo, la gráfica se pega a una recta $y=mx+n$.`,
      {f:R`m=\lim_{x\to\infty}\frac{f(x)}{x}\qquad n=\lim_{x\to\infty}\big(f(x)-mx\big)`},
      {nota:R`También sale de la división de polinomios: $\frac{x^2+1}{x-1}=x+1+\frac{2}{x-1}$, así que la asíntota es $y=x+1$.`}
    ]);
  }});
})();

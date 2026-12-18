(()=>{const R=String.raw;
registerModule({id:'numeros-reales', title:'Números reales, exponentes y radicales', unidad:'I',
  lead:'Las reglas de potencias y raíces que se usan en todo el resto del curso.',
  build(sec){
    tarjeta(sec,'Los conjuntos de números',[
      R`Cada conjunto contiene al anterior: los naturales están dentro de los enteros, estos dentro de los racionales, y los reales juntan racionales e irracionales.`,
      {f:R`\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R},\qquad \mathbb{R}=\mathbb{Q}\cup\mathbb{I}`},
      {nota:R`Un racional se puede escribir como fracción $\tfrac pq$ con $q\neq0$; su decimal termina o se repite. $\sqrt2$ y $\pi$ son irracionales: su decimal no termina ni se repite.`}
    ]);
    tarjeta(sec,'Propiedades de las potencias',[
      R`Con la misma base, al multiplicar se suman los exponentes y al dividir se restan. Un exponente negativo da vuelta la fracción.`,
      {f:R`a^m\cdot a^n=a^{m+n}\qquad \frac{a^m}{a^n}=a^{m-n}\qquad (a^m)^n=a^{mn}`},
      {f:R`a^{-n}=\frac1{a^n}\qquad a^0=1\ (a\neq0)\qquad \left(\frac ab\right)^{-n}=\left(\frac ba\right)^{n}`},
      {nota:R`Estrategia para reducir: escribir todas las bases como potencias de un mismo número. Por ejemplo $0{,}2=\tfrac15=5^{-1}$ y $25=5^2$.`}
    ]);
    tarjeta(sec,'Radicales como exponentes fraccionarios',[
      R`Una raíz es una potencia con exponente fraccionario. Así se le aplican las mismas reglas.`,
      {f:R`\sqrt[n]{a}=a^{1/n}\qquad \sqrt[n]{a^m}=a^{m/n}=\left(\sqrt[n]{a}\right)^m`},
      {f:R`\sqrt[n]{a}\cdot\sqrt[n]{b}=\sqrt[n]{ab}\qquad \sqrt[n]{\sqrt[m]{a}}=\sqrt[nm]{a}`},
      {nota:R`Con índice par el radicando no puede ser negativo, y $\sqrt{a^2}=|a|$, no $a$.`}
    ]);
    tarjeta(sec,'Racionalizar',[
      R`Racionalizar es dejar el denominador sin raíces. Con una raíz sola se amplifica por esa misma raíz; con un binomio, por su conjugado.`,
      {f:R`\frac{1}{\sqrt a}=\frac{\sqrt a}{a}\qquad \frac{1}{\sqrt a+\sqrt b}=\frac{\sqrt a-\sqrt b}{a-b}`},
      {nota:R`El conjugado funciona por la suma por diferencia: $(\sqrt a+\sqrt b)(\sqrt a-\sqrt b)=a-b$.`}
    ]);
  }});
})();

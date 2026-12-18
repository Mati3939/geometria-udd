(()=>{const R=String.raw;
registerModule({id:'expresiones', title:'Expresiones algebraicas', unidad:'I',
  lead:'Productos notables, factorización y fracciones algebraicas.',
  build(sec){
    tarjeta(sec,'Productos notables',[
      R`Son multiplicaciones que aparecen tanto que conviene saberlas de memoria, en los dos sentidos: para expandir y para factorizar.`,
      {f:R`(a\pm b)^2=a^2\pm2ab+b^2\qquad (a+b)(a-b)=a^2-b^2`},
      {f:R`(a\pm b)^3=a^3\pm3a^2b+3ab^2\pm b^3\qquad a^3\pm b^3=(a\pm b)(a^2\mp ab+b^2)`},
      {nota:R`Error típico: $(a+b)^2\neq a^2+b^2$. Falta el término $2ab$.`}
    ]);
    tarjeta(sec,'Cómo factorizar, en orden',[
      {lista:[R`<b>Factor común:</b> $6x^2-9x=3x(2x-3)$.`,
        R`<b>Agrupación:</b> $x^3+2x^2+3x+6=x^2(x+2)+3(x+2)=(x+2)(x^2+3)$.`,
        R`<b>Producto notable:</b> $x^2-25=(x-5)(x+5)$.`,
        R`<b>Trinomio $x^2+bx+c$:</b> dos números que sumen $b$ y multipliquen $c$. $x^2-x-12=(x-4)(x+3)$.`,
        R`<b>Trinomio $ax^2+bx+c$:</b> con las raíces de la fórmula general, $a(x-x_1)(x-x_2)$.`]},
      {f:R`ax^2+bx+c=a(x-x_1)(x-x_2)`}
    ]);
    tarjeta(sec,'Fracciones algebraicas',[
      R`Para simplificar se factoriza arriba y abajo y se cancelan factores, nunca términos sueltos. Para sumar se usa el mínimo común denominador.`,
      {f:R`\frac{x^2-9}{x^2+x-6}=\frac{(x-3)(x+3)}{(x+3)(x-2)}=\frac{x-3}{x-2},\quad x\neq-3,\ x\neq2`},
      {nota:R`Las restricciones vienen del denominador original, aunque el factor se haya cancelado.`}
    ]);
  }});
})();

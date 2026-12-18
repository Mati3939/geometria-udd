(()=>{const R=String.raw;
registerModule({id:'inecuaciones', title:'Inecuaciones', unidad:'I',
  lead:'Lineales, cuadráticas y racionales: todo a un lado, factorizar y leer los signos.',
  build(sec){
    tarjeta(sec,'Intervalos',[
      R`La solución de una inecuación es un conjunto de números, que se escribe con intervalos. El corchete incluye el extremo y el paréntesis lo deja fuera.`,
      {f:R`[a,b]=\{x: a\le x\le b\}\qquad (a,b)=\{x: a<x<b\}\qquad (a,\infty)=\{x: x>a\}`},
      {nota:R`Con $\infty$ siempre va paréntesis: no es un número que se pueda alcanzar.`}
    ]);
    tarjeta(sec,'Inecuación lineal',[
      R`Se despeja como una ecuación, con una sola regla nueva: al multiplicar o dividir por un número negativo, la desigualdad se da vuelta.`,
      {f:R`-2x+4>10\ \Rightarrow\ -2x>6\ \Rightarrow\ x<-3`}
    ]);
    tarjeta(sec,'Cuadráticas y racionales: tabla de signos',[
      {lista:[R`Pasar todo a un lado para comparar con cero: $\dots>0$.`,
        R`Factorizar numerador y denominador.`,
        R`Marcar en la recta los ceros de cada factor y ver el signo en cada tramo.`,
        R`Elegir los tramos con el signo pedido. Los ceros del denominador quedan siempre fuera.`]},
      {f:R`\frac{x-1}{x+2}\le0\ \Longrightarrow\ x\in(-2,1]`},
      {nota:R`No se multiplica cruzado como en una ecuación: el denominador puede ser negativo y daría vuelta la desigualdad sin que se note.`},
      {fig:c=>{
        let r1=-2, r2=3;
        const caja=el('div',{class:'plot'}); c.append(caja);
        const P=Plano(caja,{xMin:-7,xMax:7,yMin:-8,yMax:8,alto:300,iso:false});
        const L=lectura(c);
        const g=x=>(x-r1)*(x-r2);
        P.dibujar(Q=>{ Q.ejes();
          const lo=Math.min(r1,r2), hi=Math.max(r1,r2), cx=Q.ctx;
          cx.save(); cx.strokeStyle=colorVar('--s2'); cx.lineWidth=8; cx.globalAlpha=.55;
          [[Q.ventana().xMin,lo],[hi,Q.ventana().xMax]].forEach(([a,b])=>{ cx.beginPath(); cx.moveTo(Q.X(a),Q.Y(0)); cx.lineTo(Q.X(b),Q.Y(0)); cx.stroke(); });
          cx.restore();
          Q.curva(g,{color:'--s1',grosor:2.6});
          Q.manija(r1,0,x=>s1.fijar(aPaso(x,.5)),{color:'--s7',id:'r1'});
          Q.manija(r2,0,x=>s2.fijar(aPaso(x,.5)),{color:'--s7',id:'r2'});
        });
        const dib=()=>{ P.redibujar(); const lo=Math.min(r1,r2), hi=Math.max(r1,r2);
          L.set([['inecuación','(x − '+fmtN(r1)+')(x − '+fmtN(r2)+') > 0'],['solución',lo===hi?'ℝ − {'+fmtN(lo)+'}':'(−∞; '+fmtN(lo)+') ∪ ('+fmtN(hi)+'; ∞)']]); };
        const s1=controlValor(c,{label:'x₁',min:-6,max:6,paso:.5,valor:r1,unidad:'',onChange:v=>{r1=v;dib();}});
        const s2=controlValor(c,{label:'x₂',min:-6,max:6,paso:.5,valor:r2,unidad:'',onChange:v=>{r2=v;dib();}});
        pistaArrastre(c,'Arrastra las raíces: la parábola queda sobre el eje x fuera de ellas, y eso es la solución de > 0.');
        dib();
      }}
    ]);
  }});
})();

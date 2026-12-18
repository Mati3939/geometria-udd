(()=>{const R=String.raw;
registerModule({id:'funciones', title:'Funciones', unidad:'II',
  lead:'Dominio, recorrido, paridad, composición, inversa y cómo se mueve un gráfico.',
  build(sec){
    tarjeta(sec,'Dominio y recorrido',[
      R`El dominio son los $x$ donde la fórmula tiene sentido. Lo restringen tres cosas: un denominador que no puede ser cero, una raíz de índice par cuyo radicando no puede ser negativo y un logaritmo cuyo argumento debe ser positivo.`,
      {f:R`f(x)=\frac{\sqrt{x+2}}{x-3}\ \Longrightarrow\ \operatorname{Dom}f=[-2,3)\cup(3,\infty)`},
      {nota:R`El recorrido son los valores que toma $f(x)$. Se lee en el gráfico, o despejando $x$ en $y=f(x)$ y viendo para qué $y$ se puede.`}
    ]);
    tarjeta(sec,'Paridad',[
      {f:R`f\ \text{par}\iff f(-x)=f(x)\qquad f\ \text{impar}\iff f(-x)=-f(x)`},
      R`Una función par es simétrica respecto del eje $y$, como $x^2$ o $\cos x$. Una impar es simétrica respecto del origen, como $x^3$ o $\operatorname{sen}x$. La mayoría no es ninguna de las dos.`
    ]);
    tarjeta(sec,'Composición e inversa',[
      {f:R`(f\circ g)(x)=f\big(g(x)\big)`},
      R`Una función tiene inversa si es biyectiva: inyectiva (no repite valores) y sobreyectiva sobre su recorrido. Para encontrarla se despeja $x$ en $y=f(x)$ y se intercambian las letras.`,
      {f:R`f(x)=\frac{2x+1}{x-3}\ \Rightarrow\ f^{-1}(x)=\frac{3x+1}{x-2}`},
      {nota:R`El gráfico de $f^{-1}$ es el reflejo del de $f$ en la recta $y=x$.`}
    ]);
    tarjeta(sec,'Transformaciones del gráfico',[
      {f:R`y=a\,f(x-h)+k`},
      {lista:[R`$h$ corre el gráfico a los lados: $h>0$ a la derecha.`,R`$k$ lo sube o lo baja.`,R`$a$ lo estira si $|a|>1$, lo achica si $|a|<1$ y lo refleja en el eje $x$ si $a<0$.`]},
      {fig:c=>{
        let a=1,h=0,k=0,base='abs';
        const B={abs:[x=>Math.abs(x),'|x|'],cuad:[x=>x*x,'x^2'],raiz:[x=>x>=0?Math.sqrt(x):NaN,'\\sqrt x']};
        btnGroup(c,[{label:'|x|',value:'abs'},{label:'x²',value:'cuad'},{label:'√x',value:'raiz'}],v=>{base=v;dib();});
        const caja=el('div',{class:'plot'}); c.append(caja);
        const P=Plano(caja,{xMin:-7,xMax:7,yMin:-5,yMax:6,alto:300,iso:true});
        const ex=el('div',{class:'formula'}); c.append(ex);
        P.dibujar(Q=>{ Q.ejes(); const f0=B[base][0];
          Q.curva(f0,{color:'--muted',grosor:1.5,guiones:true});
          Q.curva(x=>a*f0(x-h)+k,{color:'--s1',grosor:2.8});
          Q.manija(h,k,(x,y)=>{ sh.fijar(aPaso(x,.5)); sk.fijar(aPaso(y,.5)); },{color:'--s1'}); });
        const t=v=>fmtN(v).replace('−','-').replace(',','{,}');
        const dib=()=>{ P.redibujar(); const fx=B[base][1].replace(/x/g,h===0?'x':'(x'+(h>0?'-':'+')+t(Math.abs(h))+')');
          ex.innerHTML='$$y='+(a===1?'':a===-1?'-':t(a))+fx+(k===0?'':(k>0?'+':'')+t(k))+'$$'; renderMath(ex); };
        const sa=controlValor(c,{label:'a',min:-3,max:3,paso:.5,valor:1,unidad:'',onChange:v=>{a=v;dib();}});
        const sh=controlValor(c,{label:'h',min:-5,max:5,paso:.5,valor:0,unidad:'',onChange:v=>{h=v;dib();}});
        const sk=controlValor(c,{label:'k',min:-4,max:4,paso:.5,valor:0,unidad:'',onChange:v=>{k=v;dib();}});
        pistaArrastre(c,'Arrastra el punto: cambian h y k. La curva punteada es la función original.');
        dib();
      }}
    ]);
  }});
})();

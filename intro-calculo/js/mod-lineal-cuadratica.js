(()=>{const R=String.raw;
registerModule({id:'lineal-cuadratica', title:'Función lineal y cuadrática', unidad:'II',
  lead:'Pendiente y recta; vértice, ceros y máximos o mínimos de una parábola.',
  build(sec){
    tarjeta(sec,'Función lineal',[
      {f:R`f(x)=mx+n\qquad m=\frac{y_2-y_1}{x_2-x_1}`},
      R`$m$ es la pendiente: cuánto sube $y$ cuando $x$ avanza 1. $n$ es donde la recta corta al eje $y$. La recta que pasa por $(x_1,y_1)$ con pendiente $m$ es $y-y_1=m(x-x_1)$.`,
      {nota:R`Rectas paralelas tienen la misma pendiente; perpendiculares cumplen $m_1m_2=-1$.`}
    ]);
    tarjeta(sec,'Función cuadrática: dos formas',[
      {f:R`f(x)=ax^2+bx+c=a(x-h)^2+k,\qquad h=-\frac{b}{2a},\quad k=f(h)`},
      R`El vértice $(h,k)$ es el punto más bajo si $a>0$ y el más alto si $a<0$. Por eso el valor mínimo o máximo de la función es $k$, y se alcanza en $x=h$.`,
      {nota:R`Para pasar a la forma con vértice se completa el cuadrado: $x^2-6x+5=(x-3)^2-4$.`},
      {fig:c=>{
        let a=1,h=3,k=-4;
        const caja=el('div',{class:'plot'}); c.append(caja);
        const P=Plano(caja,{xMin:-4,xMax:9,yMin:-6,yMax:7,alto:300,iso:true});
        const L=lectura(c);
        P.dibujar(Q=>{ Q.ejes(); Q.curva(x=>a*(x-h)**2+k,{color:'--s1',grosor:2.8});
          const D=-k/a; if(D>=0) [h-Math.sqrt(D),h+Math.sqrt(D)].forEach(x=>Q.punto(x,0,{color:'--s8',r:5}));
          Q.manija(h,k,(x,y)=>{ sh.fijar(aPaso(x,.5)); sk.fijar(aPaso(y,.5)); },{color:'--s1'}); });
        const dib=()=>{ P.redibujar(); const b=-2*a*h, cc=a*h*h+k, D=-k/a;
          L.set([['vértice','('+fmtN(h)+'; '+fmtN(k)+')'],[a>0?'mínimo':'máximo',fmtN(k)],['b',fmtN(b)],['c',fmtN(cc)],['ceros',D>=0?fmtN(h-Math.sqrt(D))+' y '+fmtN(h+Math.sqrt(D)):'no tiene']]); };
        controlValor(c,{label:'a',min:-2,max:2,paso:.5,valor:1,unidad:'',onChange:v=>{a=Math.abs(v)<.25?.5:v;dib();}});
        const sh=controlValor(c,{label:'h',min:-3,max:8,paso:.5,valor:h,unidad:'',onChange:v=>{h=v;dib();}});
        const sk=controlValor(c,{label:'k',min:-5,max:5,paso:.5,valor:k,unidad:'',onChange:v=>{k=v;dib();}});
        pistaArrastre(c,'Arrastra el vértice y mira cómo cambian b, c y los ceros.');
        dib();
      }}
    ]);
    tarjeta(sec,'Problemas de máximo y mínimo',[
      R`Cuando un costo, un área o una ganancia queda como una cuadrática, su máximo o mínimo está en el vértice. Se arma la función, se calcula $h=-\tfrac{b}{2a}$ y se evalúa.`,
      {f:R`A(x)=x(20-x)=-x^2+20x\ \Rightarrow\ h=10,\ A(10)=100`},
      {nota:R`Ejemplo: con 40 m de cerca, el rectángulo de mayor área es el cuadrado de 10 por 10.`}
    ]);
  }});
})();

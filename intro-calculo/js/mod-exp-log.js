(()=>{const R=String.raw;
registerModule({id:'exp-log', title:'Función exponencial y logarítmica', unidad:'II',
  lead:'Dos funciones inversas: una crece multiplicando y la otra responde a qué exponente hace falta.',
  build(sec){
    tarjeta(sec,'Exponencial y logaritmo son inversas',[
      {f:R`y=b^x\iff x=\log_b y\qquad (b>0,\ b\neq1)`},
      R`$b^x$ tiene dominio $\mathbb R$, recorrido $(0,\infty)$ y asíntota $y=0$. $\log_b x$ tiene dominio $(0,\infty)$, recorrido $\mathbb R$ y asíntota $x=0$. Crecen si $b>1$ y decrecen si $0<b<1$.`,
      {fig:c=>{
        let b=2;
        const caja=el('div',{class:'plot'}); c.append(caja);
        const P=Plano(caja,{xMin:-6,xMax:6,yMin:-5,yMax:6,alto:300,iso:true});
        const L=lectura(c);
        P.dibujar(Q=>{ Q.ejes(); Q.curva(x=>x,{color:'--muted',grosor:1.2,guiones:true});
          Q.curva(x=>Math.pow(b,x),{color:'--s1',grosor:2.8}); Q.curva(x=>x>0?Math.log(x)/Math.log(b):NaN,{color:'--s7',grosor:2.8});
          Q.punto(0,1,{color:'--s1',r:4}); Q.punto(1,0,{color:'--s7',r:4});
          Q.manija(1,b,(x,y)=>sb.fijar(aPaso(Math.min(5,Math.max(.2,y)),.1)),{color:'--s1'}); });
        const dib=()=>{ P.redibujar(); L.set([['b',fmtN(b)],['bˣ',b>1?'crece':'decrece'],['log_b x',b>1?'crece':'decrece'],['pasan por','(0; 1) y (1; 0)']]); };
        const sb=controlValor(c,{label:'b',min:.2,max:5,paso:.1,valor:2,unidad:'',onChange:v=>{ b=Math.abs(v-1)<.05?1.1:v; dib(); }});
        pistaArrastre(c,'Arrastra el punto (1, b): la azul es bˣ, la morada log_b x, y son reflejo una de otra en y = x.');
        dib();
      }}
    ]);
    tarjeta(sec,'Propiedades de los logaritmos',[
      {f:R`\log_b(xy)=\log_b x+\log_b y\qquad \log_b\frac xy=\log_b x-\log_b y\qquad \log_b x^n=n\log_b x`},
      {f:R`\log_b b=1\qquad \log_b 1=0\qquad \log_b x=\frac{\ln x}{\ln b}`},
      {nota:R`No hay regla para $\log_b(x+y)$: no se separa.`}
    ]);
    tarjeta(sec,'Ecuaciones exponenciales y logarítmicas',[
      R`Si se puede, se igualan las bases. Si no, se aplica logaritmo a los dos lados. En una ecuación con logaritmos se comprueba que cada argumento quede positivo.`,
      {f:R`4^{x}=8\ \Rightarrow\ 2^{2x}=2^3\ \Rightarrow\ x=\tfrac32`},
      {f:R`\log_2 x+\log_2(x-2)=3\ \Rightarrow\ x(x-2)=8\ \Rightarrow\ x=4\ \ (x=-2\ \text{no sirve})`}
    ]);
  }});
})();

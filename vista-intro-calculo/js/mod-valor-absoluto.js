(()=>{const R=String.raw;
registerModule({id:'valor-absoluto', title:'Valor absoluto', unidad:'I',
  lead:'La distancia al cero. Con esa idea se resuelven sus ecuaciones e inecuaciones sin memorizar casos.',
  build(sec){
    tarjeta(sec,'Definición y propiedades',[
      R`El valor absoluto de un número es su distancia al cero, por eso nunca es negativo. $|x-a|$ es la distancia entre $x$ y $a$.`,
      {f:R`|x|=\begin{cases}x,& x\ge0\\-x,& x<0\end{cases}`},
      {f:R`|xy|=|x||y|\qquad \left|\frac xy\right|=\frac{|x|}{|y|}\qquad \sqrt{x^2}=|x|\qquad |x+y|\le|x|+|y|`}
    ]);
    tarjeta(sec,'Ecuaciones e inecuaciones con valor absoluto',[
      R`Con $b>0$, cada caso se lee como una distancia.`,
      {f:R`|x-a|=b\iff x=a-b\ \text{ o }\ x=a+b`},
      {f:R`|x-a|<b\iff a-b<x<a+b`},
      {f:R`|x-a|>b\iff x<a-b\ \text{ o }\ x>a+b`},
      {nota:R`Si $b<0$: $|x-a|<b$ no tiene solución y $|x-a|>b$ se cumple para todo $x$.`},
      {fig:c=>{
        let a=1,b=2;
        const caja=el('div',{class:'plot'}); c.append(caja);
        const P=Plano(caja,{xMin:-7,xMax:7,yMin:-1,yMax:1.4,alto:150});
        const L=lectura(c);
        P.dibujar(Q=>{
          const W=Q.ventana(), cx=Q.ctx;
          cx.save(); cx.strokeStyle=colorVar('--axis'); cx.lineWidth=1.5; cx.beginPath(); cx.moveTo(Q.X(W.xMin),Q.Y(0)); cx.lineTo(Q.X(W.xMax),Q.Y(0)); cx.stroke(); cx.restore();
          for(let i=Math.ceil(W.xMin);i<=W.xMax;i++) Q.texto(i,0,String(i).replace('-','−'),{color:'--muted',tam:11,dx:-4,dy:16});
          cx.save(); cx.strokeStyle=colorVar('--s2'); cx.lineWidth=8; cx.globalAlpha=.6; cx.beginPath(); cx.moveTo(Q.X(a-b),Q.Y(0)); cx.lineTo(Q.X(a+b),Q.Y(0)); cx.stroke(); cx.restore();
          [a-b,a+b].forEach(x=>{ cx.save(); cx.strokeStyle=colorVar('--s2'); cx.fillStyle=colorVar('--surface'); cx.lineWidth=2; cx.beginPath(); cx.arc(Q.X(x),Q.Y(0),6,0,6.3); cx.fill(); cx.stroke(); cx.restore(); });
          Q.manija(a,0,(x)=>sa.fijar(aPaso(x,.5)),{color:'--s1',id:'a'});
          Q.manija(a+b,.6,(x)=>sb.fijar(aPaso(x-a,.5)),{color:'--s7',id:'b'});
          Q.texto(a,0,'a',{color:'--s1',dx:-3,dy:-12});
        });
        const dib=()=>{ P.redibujar(); L.set([['inecuación','|x − '+fmtN(a)+'| < '+fmtN(b)],['solución','('+fmtN(a-b)+'; '+fmtN(a+b)+')']]); };
        const sa=controlValor(c,{label:'a',min:-5,max:5,paso:.5,valor:a,unidad:'',onChange:v=>{a=v;dib();}});
        const sb=controlValor(c,{label:'b',min:.5,max:5,paso:.5,valor:b,unidad:'',onChange:v=>{b=v;dib();}});
        pistaArrastre(c,'Arrastra el centro a o el punto de arriba para cambiar el radio b: la solución son los x a menos de b de a.');
        dib();
      }}
    ]);
  }});
})();

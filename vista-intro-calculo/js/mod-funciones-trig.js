(()=>{const R=String.raw;
registerModule({id:'funciones-trig', title:'Funciones trigonométricas', unidad:'III',
  lead:'Gráficos de seno, coseno y tangente, sus parámetros y sus inversas.',
  build(sec){
    tarjeta(sec,'Amplitud, período y desfase',[
      {f:R`y=A\operatorname{sen}\big(B(x-h)\big)+k\qquad \text{amplitud }|A|,\quad \text{período }\frac{2\pi}{B}`},
      R`$h$ corre la onda a los lados y $k$ sube o baja su línea media. El recorrido es $[k-|A|,\ k+|A|]$.`,
      {fig:c=>{
        let A=2,B=1,h=0,k=0;
        const caja=el('div',{class:'plot'}); c.append(caja);
        const P=Plano(caja,{xMin:-7,xMax:7,yMin:-4.5,yMax:4.5,alto:280,iso:true});
        const L=lectura(c);
        P.dibujar(Q=>{ Q.ejes(); Q.curva(x=>Math.sin(x),{color:'--muted',grosor:1.3,guiones:true});
          Q.curva(x=>A*Math.sin(B*(x-h))+k,{color:'--s1',grosor:2.8});
          Q.manija(h,k,(x,y)=>{ sh.fijar(aPaso(x,.1)); sk.fijar(aPaso(y,.5)); },{color:'--s1',id:'hk'});
          Q.manija(h+Math.PI/(2*B),k+A,(x,y)=>sA.fijar(aPaso(y-k,.5)),{color:'--s7',id:'A'}); });
        const dib=()=>{ P.redibujar(); L.set([['amplitud',fmtN(Math.abs(A))],['período',fmtN(2*Math.PI/B)],['línea media','y = '+fmtN(k)],['recorrido','['+fmtN(k-Math.abs(A))+'; '+fmtN(k+Math.abs(A))+']']]); };
        const sA=controlValor(c,{label:'A',min:-4,max:4,paso:.5,valor:A,unidad:'',onChange:v=>{A=v;dib();}});
        controlValor(c,{label:'B',min:.5,max:4,paso:.5,valor:B,unidad:'',onChange:v=>{B=v;dib();}});
        const sh=controlValor(c,{label:'h',min:-3,max:3,paso:.1,valor:h,unidad:'',onChange:v=>{h=v;dib();}});
        const sk=controlValor(c,{label:'k',min:-2,max:2,paso:.5,valor:k,unidad:'',onChange:v=>{k=v;dib();}});
        pistaArrastre(c,'Arrastra el punto azul para el desfase y la línea media, y el morado para la amplitud.');
        dib();
      }}
    ]);
    tarjeta(sec,'La tangente',[
      R`$\tan x=\tfrac{\operatorname{sen}x}{\cos x}$ no existe donde el coseno vale cero, así que tiene asíntotas verticales en $x=\tfrac\pi2+n\pi$. Su período es $\pi$ y su recorrido es $\mathbb R$.`
    ]);
    tarjeta(sec,'Funciones inversas',[
      R`Para tener inversa, a cada función se le recorta el dominio a un tramo donde no repite valores.`,
      {f:R`\arcsen:[-1,1]\to\left[-\tfrac\pi2,\tfrac\pi2\right]\qquad \arccos:[-1,1]\to[0,\pi]\qquad \arctan:\mathbb R\to\left(-\tfrac\pi2,\tfrac\pi2\right)`},
      {nota:R`Por eso $\arcsen\big(\operatorname{sen}\tfrac{5\pi}6\big)=\tfrac\pi6$ y no $\tfrac{5\pi}6$: la respuesta tiene que estar en el recorrido de arcoseno.`}
    ]);
  }});
})();

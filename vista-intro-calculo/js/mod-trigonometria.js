(()=>{const R=String.raw;
registerModule({id:'trigonometria', title:'Trigonometría', unidad:'III',
  lead:'Radianes, círculo unitario, identidades y triángulos.',
  build(sec){
    tarjeta(sec,'Grados y radianes',[
      {f:R`180^\circ=\pi\ \text{rad}\qquad \theta_{\text{rad}}=\theta^\circ\cdot\frac{\pi}{180}`},
      {nota:R`$30^\circ=\tfrac\pi6$, $45^\circ=\tfrac\pi4$, $60^\circ=\tfrac\pi3$, $90^\circ=\tfrac\pi2$.`}
    ]);
    tarjeta(sec,'El círculo unitario',[
      R`Un ángulo $\theta$ marca un punto del círculo de radio 1. Su coordenada $x$ es $\cos\theta$ y su coordenada $y$ es $\operatorname{sen}\theta$. De ahí salen los signos en cada cuadrante.`,
      {f:R`\operatorname{sen}^2\theta+\cos^2\theta=1\qquad \tan\theta=\frac{\operatorname{sen}\theta}{\cos\theta}`},
      {fig:c=>{
        let t=Math.PI/3;
        const caja=el('div',{class:'plot'}); c.append(caja);
        const P=Plano(caja,{xMin:-1.6,xMax:1.6,yMin:-1.3,yMax:1.3,alto:300,iso:true});
        const L=lectura(c);
        P.dibujar(Q=>{ Q.ejes(); Q.parametrica(s=>[Math.cos(s),Math.sin(s)],0,2*Math.PI,{color:'--muted',grosor:1.5});
          const x=Math.cos(t), y=Math.sin(t);
          Q.vector(0,0,x,y,{color:'--s1',punta:0});
          Q.parametrica(s=>[x*s,0],0,1,{color:'--s7',grosor:3}); Q.parametrica(s=>[x,y*s],0,1,{color:'--s2',grosor:3});
          Q.texto(x/2,0,'cos θ',{color:'--s7',dx:-14,dy:16}); Q.texto(x,y/2,'sen θ',{color:'--s2',dx:6,dy:4});
          Q.manija(x,y,(px,py)=>{ let a=Math.atan2(py,px); if(a<0)a+=2*Math.PI; st.fijar(Math.round(a*180/Math.PI/5)*5); },{color:'--s1'}); });
        const dib=()=>{ P.redibujar(); const cs=Math.cos(t), sn=Math.sin(t);
          L.set([['θ',Math.round(t*180/Math.PI)+'°'],['cos θ',fmtN(cs)],['sen θ',fmtN(sn)],['tan θ',Math.abs(cs)<1e-9?'no existe':fmtN(sn/cs)]]); };
        const st=controlValor(c,{label:'θ',min:0,max:360,paso:5,valor:60,unidad:'°',onChange:v=>{t=v*Math.PI/180;dib();}});
        pistaArrastre(c,'Arrastra el punto por el círculo: el tramo morado es el coseno y el verde, el seno.');
        dib();
      }}
    ]);
    tarjeta(sec,'Identidades que más se usan',[
      {f:R`1+\tan^2\theta=\sec^2\theta\qquad 1+\cot^2\theta=\csc^2\theta`},
      {f:R`\operatorname{sen}2\theta=2\operatorname{sen}\theta\cos\theta\qquad \cos2\theta=\cos^2\theta-\operatorname{sen}^2\theta`},
      {nota:R`Para demostrar una identidad se trabaja un solo lado, se pasa todo a seno y coseno y se simplifica hasta llegar al otro.`}
    ]);
    tarjeta(sec,'Triángulos: rectángulos y cualquiera',[
      {f:R`\operatorname{sen}\theta=\frac{\text{op}}{\text{hip}}\quad \cos\theta=\frac{\text{ady}}{\text{hip}}\quad \tan\theta=\frac{\text{op}}{\text{ady}}`},
      {f:R`\frac{a}{\operatorname{sen}A}=\frac{b}{\operatorname{sen}B}=\frac{c}{\operatorname{sen}C}\qquad c^2=a^2+b^2-2ab\cos C`},
      {nota:R`El ángulo de elevación se mide desde la horizontal hacia arriba; el de depresión, desde la horizontal hacia abajo.`}
    ]);
  }});
})();

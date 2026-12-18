(()=>{const R=String.raw;
registerModule({id:'ecuaciones', title:'Ecuaciones', unidad:'I',
  lead:'Lineales, cuadráticas, con fracciones y con raíces: qué hacer en cada caso y qué revisar al final.',
  build(sec){
    tarjeta(sec,'Ecuación lineal',[
      R`Se despeja la incógnita haciendo la misma operación a los dos lados.`,
      {f:R`ax+b=0\ \Longrightarrow\ x=-\frac ba\qquad (a\neq0)`}
    ]);
    tarjeta(sec,'Ecuación cuadrática y discriminante',[
      R`Si no se factoriza a simple vista, se usa la fórmula general. El discriminante dice cuántas soluciones reales hay antes de calcularlas.`,
      {f:R`ax^2+bx+c=0\ \Longrightarrow\ x=\frac{-b\pm\sqrt{\Delta}}{2a},\qquad \Delta=b^2-4ac`},
      {f:R`x_1+x_2=-\frac ba\qquad x_1\,x_2=\frac ca`},
      {fig:c=>{
        let a=1,b=-2,cc=-3;
        const caja=el('div',{class:'plot'}); c.append(caja);
        const P=Plano(caja,{xMin:-6,xMax:6,yMin:-6,yMax:6,alto:300,iso:true});
        const L=lectura(c);
        const dib=()=>{ P.redibujar(); const D=b*b-4*a*cc;
          const rs=D>=0?[(-b-Math.sqrt(D))/(2*a),(-b+Math.sqrt(D))/(2*a)]:[];
          L.set([['Δ',fmtN(D)],['soluciones',D>1e-9?'dos':Math.abs(D)<=1e-9?'una (doble)':'ninguna real'],['x₁',rs.length?fmtN(rs[0]):'—'],['x₂',rs.length?fmtN(rs[1]):'—']]); };
        P.dibujar(Q=>{ Q.ejes(); Q.curva(x=>a*x*x+b*x+cc,{color:'--s1',grosor:2.6});
          const D=b*b-4*a*cc; if(D>=0) [(-b-Math.sqrt(D))/(2*a),(-b+Math.sqrt(D))/(2*a)].forEach(x=>Q.punto(x,0,{color:'--s8',r:5}));
          const xv=-b/(2*a); Q.manija(xv,a*xv*xv+b*xv+cc,(x,y)=>{ /* mover el vértice cambia b y c */
            const h=aPaso(x,.5), k=aPaso(y,.5); sb.fijar(aPaso(-2*a*h,.5)); sc.fijar(aPaso(a*h*h+k,.5)); },{color:'--s1'}); });
        const sa=controlValor(c,{label:'a',min:-3,max:3,paso:.5,valor:a,unidad:'',onChange:v=>{ a=Math.abs(v)<.25?(v<0?-.5:.5):v; dib(); }});
        const sb=controlValor(c,{label:'b',min:-8,max:8,paso:.5,valor:b,unidad:'',onChange:v=>{ b=v; dib(); }});
        const sc=controlValor(c,{label:'c',min:-8,max:8,paso:.5,valor:cc,unidad:'',onChange:v=>{ cc=v; dib(); }});
        pistaArrastre(c,'Arrastra el vértice: cuando la parábola deja de tocar el eje x, el discriminante pasa a ser negativo.');
        dib();
      }}
    ]);
    tarjeta(sec,'Ecuaciones con fracciones',[
      R`Se multiplica por el mínimo común denominador para quitar las fracciones. Antes se anotan los valores que anulan un denominador: si aparecen como solución, se descartan.`,
      {f:R`\frac{2}{x-1}=\frac{3}{x+1}\ \Rightarrow\ 2(x+1)=3(x-1)\ \Rightarrow\ x=5,\quad x\neq\pm1`}
    ]);
    tarjeta(sec,'Ecuaciones con raíces: siempre comprobar',[
      R`Se aísla la raíz y se eleva al cuadrado. Elevar al cuadrado puede agregar soluciones que no sirven, así que cada candidato se reemplaza en la ecuación original.`,
      {f:R`\sqrt{x+3}=x-3\ \Rightarrow\ x+3=x^2-6x+9\ \Rightarrow\ x^2-7x+6=0`},
      {nota:R`Los candidatos son $x=1$ y $x=6$. Con $x=1$ queda $2=-2$, que es falso; solo sirve $x=6$.`}
    ]);
  }});
})();

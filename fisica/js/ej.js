/* Ejercicios de Física. Formato en assets/app/practicar.js. Se usa g = 9,8 m/s². */
(()=>{
const R=String.raw;

registrarPractica('vectores',[
  {tipo:'des', q:R`Un vector de 8 N forma $120^\circ$ con el eje $x$. Encuentra sus componentes.`,
   pistas:[R`$A_x=A\cos\theta$ y $A_y=A\sen\theta$.`,R`$\cos120^\circ=-\tfrac12$ y $\sen120^\circ=\tfrac{\sqrt3}{2}$.`],
   pasos:[{tex:R`A_x=8\cos120^\circ=-4\ \text{N}\qquad A_y=8\sen120^\circ=4\sqrt3\approx6{,}93\ \text{N}`, nota:R`La componente $x$ es negativa: el vector está en el segundo cuadrante.`}],
   res:R`$(-4;\ 6{,}93)$ N`, ver:'Componentes'},
  {tipo:'num', q:R`Un vector de 10 m forma $30^\circ$ con el eje $x$. ¿Cuánto vale su componente $x$?`, ok:10*Math.cos(Math.PI/6), tol:0.01, unidad:'m',
   pistas:[R`$A_x=A\cos\theta$.`], pasos:[{tex:R`10\cos30^\circ=5\sqrt3\approx8{,}66`, nota:''}], ver:'Componentes'},
  {tipo:'num', q:R`Convierte $72$ km/h a m/s.`, ok:20, tol:0.001, unidad:'m/s',
   pistas:[R`Divide por 3,6.`], pasos:[{tex:R`\frac{72\cdot1000}{3600}=20`, nota:''}], ver:'Unidades'},
  {tipo:'num', q:R`Si $\vec A=(3,4)$ y $\vec B=(-1,2)$, ¿cuál es el módulo de $\vec A+\vec B$? Da dos decimales.`, ok:Math.sqrt(40), tol:0.01,
   pistas:[R`Suma componente a componente.`], pasos:[{tex:R`\vec A+\vec B=(2,6),\qquad \sqrt{4+36}=\sqrt{40}\approx6{,}32`, nota:''}], ver:'Suma de vectores'},
  {tipo:'alt', q:R`¿Qué ángulo forma con el eje $x$ el vector $(-3,3)$?`, op:[R`$135^\circ$`,R`$45^\circ$`,R`$-45^\circ$`,R`$225^\circ$`], ok:0,
   exp:R`$\arctan(3/-3)$ da $-45^\circ$, pero el vector está en el segundo cuadrante: $-45^\circ+180^\circ=135^\circ$.`, ver:'Componentes'},
  {tipo:'num', q:R`Dos vectores de módulos 5 y 4 forman $60^\circ$. ¿Cuánto vale su producto punto?`, ok:10, tol:0.001,
   pistas:[R`$\vec A\cdot\vec B=AB\cos\theta$.`], pasos:[{tex:R`5\cdot4\cdot\tfrac12=10`, nota:''}], ver:'Suma de vectores'}
]);

registrarPractica('cinematica-1d',[
  {tipo:'num', q:R`Una piedra se suelta desde 44,1 m. Un segundo después se lanza otra hacia abajo desde el mismo punto y ambas llegan juntas al suelo. ¿Con qué rapidez se lanzó la segunda?`, ok:12.25, tol:0.02, unidad:'m/s',
   pistas:[R`Primero calcula cuánto tarda la que se suelta: $44{,}1=4{,}9t^2$.`,R`La segunda tiene un segundo menos para recorrer lo mismo.`],
   pasos:[
     {tex:R`44{,}1=4{,}9\,t^2\ \Rightarrow\ t=3\ \text{s}`, nota:'La primera.'},
     {tex:R`44{,}1=v_0\cdot2+4{,}9\cdot2^2\ \Rightarrow\ v_0=\frac{44{,}1-19{,}6}{2}=12{,}25`, nota:'La segunda vuela 2 s.'}
   ], ver:'Caída libre'},
  {tipo:'num', q:R`Un auto va a 20 m/s y frena con $4\ \text{m/s}^2$. ¿Qué distancia recorre hasta detenerse?`, ok:50, tol:0.01, unidad:'m',
   pistas:[R`No conoces el tiempo: usa $v^2=v_0^2+2a\Delta x$.`], pasos:[{tex:R`0=400-8\Delta x\ \Rightarrow\ \Delta x=50`, nota:''}], ver:'MRU y MRUA'},
  {tipo:'num', q:R`Se suelta un objeto desde 45 m. ¿Cuánto tarda en llegar al suelo? Da dos decimales.`, ok:Math.sqrt(90/9.8), tol:0.01, unidad:'s',
   pistas:[R`$45=\tfrac12gt^2$.`], pasos:[{tex:R`t=\sqrt{\frac{2\cdot45}{9{,}8}}\approx3{,}03`, nota:''}], ver:'Caída libre'},
  {tipo:'num', q:R`Se lanza una pelota hacia arriba a 19,6 m/s. ¿Qué altura máxima alcanza?`, ok:19.6, tol:0.01, unidad:'m',
   pistas:[R`En la altura máxima $v=0$.`], pasos:[{tex:R`h=\frac{v_0^2}{2g}=\frac{19{,}6^2}{19{,}6}=19{,}6`, nota:''}], ver:'Caída libre'},
  {tipo:'num', q:R`Un auto A parte del reposo con $a=2\ \text{m/s}^2$ en el mismo instante en que un auto B pasa a su lado a 10 m/s constantes. ¿En cuántos segundos lo alcanza?`, ok:10, tol:0.001, unidad:'s',
   pistas:[R`Iguala las posiciones: $t^2=10t$.`], pasos:[{tex:R`\tfrac12\cdot2\,t^2=10t\ \Rightarrow\ t=10`, nota:R`$t=0$ es la partida.`}], ver:'MRU y MRUA'},
  {tipo:'alt', q:R`En un gráfico velocidad-tiempo, ¿qué representa la pendiente?`, op:['La aceleración','El desplazamiento','La posición','La rapidez media'], ok:0,
   exp:R`La pendiente de $v(t)$ es $\Delta v/\Delta t$. El área bajo la curva es el desplazamiento.`, ver:'Gráficos'}
]);

registrarPractica('tiro-parabolico',[
  {tipo:'des', q:R`Se lanza un proyectil desde el suelo a 20 m/s con $30^\circ$. Calcula el tiempo de vuelo, el alcance y la altura máxima.`,
   pistas:[R`$v_x=20\cos30^\circ\approx17{,}32$ y $v_{y0}=20\sen30^\circ=10$.`,R`Sale y llega a la misma altura: puedes usar las fórmulas directas.`],
   pasos:[
     {tex:R`t=\frac{2\cdot10}{9{,}8}\approx2{,}04\ \text{s}`, nota:''},
     {tex:R`R=\frac{20^2\sen60^\circ}{9{,}8}\approx35{,}3\ \text{m}`, nota:''},
     {tex:R`h_{\max}=\frac{10^2}{2\cdot9{,}8}\approx5{,}10\ \text{m}`, nota:''}
   ], res:R`$t\approx2{,}04$ s, $R\approx35{,}3$ m, $h_{\max}\approx5{,}10$ m`, lab:{modo:'tiro', v0:20, th:30, h0:0}, ver:'Desde el suelo'},
  {tipo:'num', q:R`Se lanza una pelota horizontalmente a 15 m/s desde 20 m de altura. ¿A qué distancia horizontal cae? Da un decimal.`, ok:15*Math.sqrt(40/9.8), tol:0.05, unidad:'m',
   pistas:[R`Primero el tiempo: cae 20 m partiendo con $v_y=0$.`],
   pasos:[{tex:R`t=\sqrt{\frac{2\cdot20}{9{,}8}}\approx2{,}02\ \text{s}`, nota:''},{tex:R`x=15\cdot2{,}02\approx30{,}3\ \text{m}`, nota:''}],
   lab:{modo:'tiro', v0:15, th:0, h0:20}, ver:'Desde una altura'},
  {tipo:'num', q:R`¿Cuál es el alcance de un proyectil lanzado desde el suelo a 25 m/s con $45^\circ$? Da un decimal.`, ok:625/9.8, tol:0.06, unidad:'m',
   pistas:[R`$R=\frac{v_0^2\sen2\theta}{g}$ y $\sen90^\circ=1$.`], pasos:[{tex:R`R=\frac{625}{9{,}8}\approx63{,}8`, nota:''}], lab:{modo:'tiro', v0:25, th:45, h0:0}, ver:'Desde el suelo'},
  {tipo:'alt', q:R`Desde el suelo y con la misma rapidez, ¿qué ángulo da el mismo alcance que $30^\circ$?`, op:[R`$60^\circ$`,R`$45^\circ$`,R`$15^\circ$`,R`$90^\circ$`], ok:0,
   exp:R`$\sen(2\cdot30^\circ)=\sen(2\cdot60^\circ)$: los ángulos complementarios dan el mismo alcance.`, lab:{modo:'tiro', v0:15, th:60, h0:0}, ver:'Desde el suelo'},
  {tipo:'num', q:R`Desde un acantilado de 30 m se lanza una piedra a 10 m/s, $30^\circ$ bajo la horizontal. ¿A qué distancia horizontal cae? Da un decimal.`, ok:8.660254*((-5+Math.sqrt(25+4*4.9*30))/9.8), tol:0.06, unidad:'m',
   pistas:[R`$v_x=10\cos30^\circ\approx8{,}66$ y $v_{y0}=-10\sen30^\circ=-5$.`,R`Resuelve $0=30-5t-4{,}9t^2$ y quédate con la raíz positiva.`],
   pasos:[
     {tex:R`4{,}9t^2+5t-30=0\ \Rightarrow\ t=\frac{-5+\sqrt{25+588}}{9{,}8}\approx2{,}02\ \text{s}`, nota:''},
     {tex:R`x=8{,}66\cdot2{,}02\approx17{,}5\ \text{m}`, nota:''}
   ], lab:{modo:'tiro', v0:10, th:-30, h0:30}, ver:'Desde una altura'},
  {tipo:'num', q:R`Un proyectil sale a 20 m/s con $60^\circ$. ¿Qué rapidez tiene en el punto más alto?`, ok:10, tol:0.001, unidad:'m/s',
   pistas:[R`En el punto más alto $v_y=0$; solo queda $v_x$.`], pasos:[{tex:R`v=v_x=20\cos60^\circ=10`, nota:''}], lab:{modo:'tiro', v0:20, th:60, h0:0}, ver:'Ecuaciones'}
]);

registrarPractica('circular',[
  {tipo:'num', q:R`Una rueda de 0,3 m de radio gira a 600 rpm. ¿Qué rapidez tiene un punto del borde? Da dos decimales.`, ok:600*2*Math.PI/60*0.3, tol:0.02, unidad:'m/s',
   pistas:[R`Pasa a rad/s: multiplica por $\frac{2\pi}{60}$.`],
   pasos:[{tex:R`\omega=600\cdot\frac{2\pi}{60}=20\pi\approx62{,}8\ \text{rad/s}`, nota:''},{tex:R`v=\omega r=20\pi\cdot0{,}3=6\pi\approx18{,}85`, nota:''}], ver:'uniforme'},
  {tipo:'num', q:R`Un auto toma una curva de 20 m de radio a 10 m/s. ¿Cuál es su aceleración centrípeta?`, ok:5, tol:0.001, unidad:'m/s²',
   pistas:[R`$a_c=v^2/r$.`], pasos:[{tex:R`\frac{100}{20}=5`, nota:''}], ver:'uniforme'},
  {tipo:'num', q:R`Si $\omega=\pi$ rad/s, ¿cuál es el período?`, ok:2, tol:0.001, unidad:'s',
   pistas:[R`$T=2\pi/\omega$.`], pasos:[{tex:R`T=\frac{2\pi}{\pi}=2`, nota:''}], ver:'uniforme'},
  {tipo:'num', q:R`Un corredor da una vuelta a una pista circular de 50 m de radio en 20 s. ¿Cuál es su rapidez? Da dos decimales.`, ok:2*Math.PI*50/20, tol:0.02, unidad:'m/s',
   pistas:[R`En un período recorre el perímetro $2\pi r$.`], pasos:[{tex:R`v=\frac{2\pi\cdot50}{20}=5\pi\approx15{,}71`, nota:''}], ver:'uniforme'},
  {tipo:'alt', q:R`En un movimiento circular uniforme, ¿hacia dónde apunta la aceleración?`, op:['Hacia el centro','Tangente a la trayectoria','Hacia afuera','No hay aceleración'], ok:0,
   exp:R`La rapidez no cambia, pero la dirección sí. Esa aceleración apunta al centro.`, ver:'uniforme'}
]);

registrarPractica('newton',[
  {tipo:'des', q:R`En una máquina de Atwood cuelgan 5 kg y 3 kg. Calcula la aceleración y la tensión.`,
   pistas:[R`DCL de cada masa: la de 5 kg baja y la de 3 kg sube con la misma aceleración.`,R`$5g-T=5a$ y $T-3g=3a$. Súmalas.`],
   pasos:[
     {tex:R`5g-3g=8a\ \Rightarrow\ a=\frac{2\cdot9{,}8}{8}=2{,}45\ \text{m/s}^2`, nota:''},
     {tex:R`T=3(g+a)=3\cdot12{,}25=36{,}75\ \text{N}`, nota:''}
   ], res:R`$a=2{,}45\ \text{m/s}^2$, $T=36{,}75$ N`, ver:'Bloques unidos'},
  {tipo:'num', q:R`Una fuerza horizontal de 50 N empuja una caja de 10 kg sobre un piso sin roce. ¿Qué aceleración tiene?`, ok:5, tol:0.001, unidad:'m/s²',
   pistas:[R`$\sum F=ma$.`], pasos:[{tex:R`a=\frac{50}{10}=5`, nota:''}], ver:'tres leyes'},
  {tipo:'num', q:R`Una persona de 70 kg está en un ascensor que acelera hacia arriba a $2\ \text{m/s}^2$. ¿Qué marca una balanza bajo sus pies (en N)?`, ok:826, tol:0.5, unidad:'N',
   pistas:[R`La balanza mide la normal. $N-mg=ma$.`], pasos:[{tex:R`N=70(9{,}8+2)=826`, nota:''}], ver:'DCL'},
  {tipo:'num', q:R`Dos bloques de 2 kg y 3 kg, juntos sobre una mesa sin roce, se empujan con 20 N aplicados al de 2 kg. ¿Qué fuerza hace el de 2 kg sobre el de 3 kg?`, ok:12, tol:0.01, unidad:'N',
   pistas:[R`Primero la aceleración del conjunto.`,R`Después aplica la segunda ley solo al de 3 kg.`],
   pasos:[{tex:R`a=\frac{20}{5}=4\ \text{m/s}^2`, nota:''},{tex:R`F_{23}=3\cdot4=12`, nota:''}], ver:'DCL'},
  {tipo:'num', q:R`Un bloque de 4 kg sobre una mesa sin roce está unido por una cuerda a otro de 1 kg que cuelga. ¿Cuál es la aceleración?`, ok:1.96, tol:0.005, unidad:'m/s²',
   pistas:[R`La única fuerza que mueve el sistema es el peso del que cuelga.`], pasos:[{tex:R`a=\frac{1\cdot9{,}8}{4+1}=1{,}96`, nota:''}], ver:'Bloques unidos'},
  {tipo:'alt', q:R`La Tierra atrae a un libro con su peso. ¿Cuál es la reacción a esa fuerza?`, op:['El libro atrae a la Tierra con la misma fuerza','La normal de la mesa sobre el libro','El peso de la mesa','No tiene reacción'], ok:0,
   exp:R`La pareja de acción y reacción actúa sobre cuerpos distintos. La normal actúa sobre el libro, así que no es la reacción del peso.`, ver:'tres leyes'}
]);

registrarPractica('roce-plano',[
  {tipo:'num', q:R`Un bloque de 5 kg baja por un plano inclinado de $30^\circ$ con $\mu_k=0{,}2$. ¿Qué aceleración tiene? Da dos decimales.`, ok:9.8*(0.5-0.2*Math.cos(Math.PI/6)), tol:0.01, unidad:'m/s²',
   pistas:[R`A lo largo del plano: $mg\sen\alpha-\mu_kmg\cos\alpha=ma$.`],
   pasos:[{tex:R`a=g(\sen30^\circ-0{,}2\cos30^\circ)=9{,}8(0{,}5-0{,}173)\approx3{,}20`, nota:'La masa se cancela.'}],
   lab:{modo:'plano', m:5, al:30, mu:0.2}, ver:'Plano inclinado'},
  {tipo:'num', q:R`Un bloque baja por un plano de $30^\circ$ sin roce. ¿Qué aceleración tiene?`, ok:4.9, tol:0.005, unidad:'m/s²',
   pistas:[R`$a=g\sen\alpha$.`], pasos:[{tex:R`9{,}8\cdot0{,}5=4{,}9`, nota:''}], lab:{modo:'plano', m:5, al:30, mu:0}, ver:'Plano inclinado'},
  {tipo:'num', q:R`Con $\mu_s=0{,}4$, ¿hasta qué ángulo se puede inclinar el plano sin que el bloque se deslice? Da un decimal.`, ok:Math.atan(0.4)*180/Math.PI, tol:0.1, unidad:'°',
   pistas:[R`Justo antes de deslizar, $mg\sen\alpha=\mu_smg\cos\alpha$.`], pasos:[{tex:R`\tan\alpha=0{,}4\ \Rightarrow\ \alpha\approx21{,}8^\circ`, nota:''}],
   lab:{modo:'plano', m:5, al:22, mu:0.4}, ver:'Plano inclinado'},
  {tipo:'num', q:R`¿Qué fuerza horizontal hay que hacer para arrastrar una caja de 20 kg a velocidad constante si $\mu_k=0{,}3$?`, ok:58.8, tol:0.05, unidad:'N',
   pistas:[R`Velocidad constante: fuerza neta cero.`], pasos:[{tex:R`F=\mu_kmg=0{,}3\cdot20\cdot9{,}8=58{,}8`, nota:''}], ver:'Roce'},
  {tipo:'num', q:R`Se empuja un bloque de 5 kg plano arriba con 40 N paralelos a un plano de $30^\circ$ sin roce. ¿Qué aceleración tiene?`, ok:3.1, tol:0.005, unidad:'m/s²',
   pistas:[R`A lo largo del plano: $40-mg\sen30^\circ=ma$.`], pasos:[{tex:R`a=\frac{40-24{,}5}{5}=3{,}1`, nota:''}], ver:'Plano inclinado'},
  {tipo:'alt', q:R`En un plano inclinado sin otras fuerzas perpendiculares, ¿cuánto vale la normal?`, op:[R`$mg\cos\alpha$`,R`$mg$`,R`$mg\sen\alpha$`,R`$mg\tan\alpha$`], ok:0,
   exp:R`Perpendicular al plano solo están la normal y la componente $mg\cos\alpha$ del peso, y se equilibran.`, ver:'Plano inclinado'}
]);

registrarPractica('dinamica-circular',[
  {tipo:'num', q:R`¿Cuál es el radio mínimo de una curva plana para tomarla a 20 m/s si $\mu_s=0{,}5$? Da un decimal.`, ok:400/(0.5*9.8), tol:0.1, unidad:'m',
   pistas:[R`El roce da la fuerza centrípeta: $\mu_smg=mv^2/r$.`], pasos:[{tex:R`r=\frac{v^2}{\mu_sg}=\frac{400}{4{,}9}\approx81{,}6`, nota:''}], ver:'Curva plana'},
  {tipo:'num', q:R`¿A qué rapidez máxima se puede tomar una curva plana de 50 m de radio si $\mu_s=0{,}8$? Da dos decimales.`, ok:Math.sqrt(392), tol:0.02, unidad:'m/s',
   pistas:[R`$v_{\max}=\sqrt{\mu_sgr}$.`], pasos:[{tex:R`\sqrt{0{,}8\cdot9{,}8\cdot50}=\sqrt{392}\approx19{,}80`, nota:''}], ver:'Curva plana'},
  {tipo:'num', q:R`¿Qué rapidez mínima necesita un carro en lo alto de un rizo de 2,5 m de radio? Da dos decimales.`, ok:Math.sqrt(24.5), tol:0.02, unidad:'m/s',
   pistas:[R`En el mínimo, la normal arriba es cero y solo el peso hace de fuerza centrípeta.`], pasos:[{tex:R`mg=m\frac{v^2}{r}\ \Rightarrow\ v=\sqrt{9{,}8\cdot2{,}5}\approx4{,}95`, nota:''}], ver:'Rizo'},
  {tipo:'num', q:R`Una piedra de 0,5 kg gira en círculo horizontal sobre una mesa sin roce, atada a una cuerda de 1 m, a 4 m/s. ¿Cuál es la tensión?`, ok:8, tol:0.001, unidad:'N',
   pistas:[R`La tensión es la única fuerza hacia el centro.`], pasos:[{tex:R`T=m\frac{v^2}{r}=0{,}5\cdot16=8`, nota:''}], ver:'Fuerza centrípeta'},
  {tipo:'alt', q:R`En una curva plana, ¿qué fuerza mantiene al auto en la curva?`, op:['El roce estático','El roce cinético','La normal','La fuerza centrífuga'], ok:0,
   exp:R`Las ruedas no resbalan hacia el lado, así que es roce estático, apuntando al centro.`, ver:'Curva plana'}
]);

registrarPractica('trabajo-energia',[
  {tipo:'num', q:R`Un bloque de 2 kg desliza a 6 m/s sobre un piso con $\mu_k=0{,}3$. ¿Qué distancia recorre hasta detenerse? Da dos decimales.`, ok:36/(2*0.3*9.8), tol:0.02, unidad:'m',
   pistas:[R`Teorema trabajo-energía: el trabajo del roce es $-\mu_kmgd$.`],
   pasos:[{tex:R`-\mu_kmgd=0-\tfrac12mv^2\ \Rightarrow\ d=\frac{v^2}{2\mu_kg}=\frac{36}{5{,}88}\approx6{,}12`, nota:''}], ver:'Teorema'},
  {tipo:'num', q:R`Una fuerza de 50 N forma $60^\circ$ con el desplazamiento, que es de 10 m. ¿Cuánto trabajo hace?`, ok:250, tol:0.01, unidad:'J',
   pistas:[R`$W=Fd\cos\theta$.`], pasos:[{tex:R`50\cdot10\cdot\tfrac12=250`, nota:''}], ver:'Trabajo'},
  {tipo:'num', q:R`¿Qué trabajo neto se necesita para llevar un auto de 1000 kg del reposo a 20 m/s? Responde en kJ.`, ok:200, tol:0.01, unidad:'kJ',
   pistas:[R`$W=\Delta K$.`], pasos:[{tex:R`\tfrac12\cdot1000\cdot400=200\,000\ \text{J}`, nota:''}], ver:'Teorema'},
  {tipo:'num', q:R`¿Qué potencia se necesita para subir 50 kg a 10 m de altura en 5 s?`, ok:980, tol:0.5, unidad:'W',
   pistas:[R`$P=W/t$ con $W=mgh$.`], pasos:[{tex:R`\frac{50\cdot9{,}8\cdot10}{5}=980`, nota:''}], ver:'Potencia'},
  {tipo:'alt', q:R`Un bloque se mueve sobre un piso horizontal. ¿Cuánto trabajo hace la normal?`, op:['Cero','mgd','−mgd','Depende del roce'], ok:0,
   exp:R`La normal es perpendicular al desplazamiento: $\cos90^\circ=0$.`, ver:'Trabajo'}
]);

registrarPractica('conservacion',[
  {tipo:'num', q:R`Un bloque de 2 kg baja 3 m por una rampa sin roce, recorre 4 m de piso con $\mu_k=0{,}25$ y choca con un resorte de $k=500$ N/m. ¿Cuánto lo comprime? Da tres decimales.`, ok:Math.sqrt(2*39.2/500), tol:0.003, unidad:'m',
   pistas:[R`Energía inicial: $mgh$. Resta lo que se lleva el roce en el tramo de piso.`,R`Lo que queda se guarda en el resorte: $\tfrac12kx^2$.`],
   pasos:[
     {tex:R`mgh=2\cdot9{,}8\cdot3=58{,}8\ \text{J}`, nota:''},
     {tex:R`W_{\text{roce}}=0{,}25\cdot2\cdot9{,}8\cdot4=19{,}6\ \text{J}`, nota:''},
     {tex:R`\tfrac12\cdot500\,x^2=39{,}2\ \Rightarrow\ x\approx0{,}396\ \text{m}`, nota:''}
   ], ver:'Conservación'},
  {tipo:'num', q:R`Un objeto se suelta desde 5 m de altura por una pendiente sin roce. ¿Con qué rapidez llega abajo? Da dos decimales.`, ok:Math.sqrt(98), tol:0.02, unidad:'m/s',
   pistas:[R`$mgh=\tfrac12mv^2$.`], pasos:[{tex:R`v=\sqrt{2gh}=\sqrt{98}\approx9{,}90`, nota:''}], ver:'Conservación'},
  {tipo:'num', q:R`Un resorte de $k=400$ N/m comprimido 0,1 m lanza hacia arriba un bloque de 0,5 kg. ¿Qué altura sube? Da tres decimales.`, ok:2/4.9, tol:0.003, unidad:'m',
   pistas:[R`$\tfrac12kx^2=mgh$.`], pasos:[{tex:R`\tfrac12\cdot400\cdot0{,}01=2\ \text{J}=0{,}5\cdot9{,}8\,h\ \Rightarrow\ h\approx0{,}408`, nota:''}], ver:'Resortes'},
  {tipo:'alt', q:R`Si se duplica la compresión del resorte, ¿cuánto más alto sube el bloque?`, op:['4 veces','2 veces','Igual','La mitad'], ok:0,
   exp:R`La energía del resorte es $\tfrac12kx^2$: con $2x$ es cuatro veces mayor, y $h$ es proporcional a esa energía.`, ver:'Resortes'},
  {tipo:'num', q:R`Un péndulo se suelta desde 0,8 m por encima de su punto más bajo. ¿Qué rapidez tiene abajo? Da dos decimales.`, ok:Math.sqrt(2*9.8*0.8), tol:0.02, unidad:'m/s',
   pistas:[R`La tensión no hace trabajo: se conserva la energía.`], pasos:[{tex:R`v=\sqrt{2\cdot9{,}8\cdot0{,}8}\approx3{,}96`, nota:''}], ver:'Conservación'},
  {tipo:'num', q:R`Un trineo de 10 kg baja desde 5 m y llega abajo a 8 m/s. ¿Cuánta energía se perdió por roce?`, ok:170, tol:0.1, unidad:'J',
   pistas:[R`Compara la energía inicial con la final.`], pasos:[{tex:R`490-\tfrac12\cdot10\cdot64=490-320=170`, nota:''}], ver:'Conservación'}
]);

registrarPractica('momentum',[
  {tipo:'num', q:R`Un carro de 2 kg a 6 m/s choca con otro de 1 kg en reposo y quedan pegados. ¿Con qué velocidad siguen?`, ok:4, tol:0.001, unidad:'m/s',
   pistas:[R`Se conserva el momentum: $m_1v_1=(m_1+m_2)v'$.`], pasos:[{tex:R`v'=\frac{2\cdot6}{3}=4`, nota:''}], lab:{modo:'choque', m1:2, v1:6, m2:1, v2:0, e:0}, ver:'Conservación en choques'},
  {tipo:'num', q:R`En el choque anterior (2 kg a 6 m/s contra 1 kg en reposo, quedan pegados), ¿cuánta energía cinética se pierde?`, ok:12, tol:0.01, unidad:'J',
   pistas:[R`Calcula la energía antes y después.`], pasos:[{tex:R`K_0=\tfrac12\cdot2\cdot36=36\qquad K_1=\tfrac12\cdot3\cdot16=24`, nota:''},{tex:R`36-24=12`, nota:''}], lab:{modo:'choque', m1:2, v1:6, m2:1, v2:0, e:0}, ver:'Conservación en choques'},
  {tipo:'num', q:R`Un carro de 1 kg a 4 m/s choca elásticamente con uno de 3 kg en reposo. ¿Qué velocidad tiene el de 1 kg después?`, ok:-2, tol:0.001, unidad:'m/s',
   pistas:[R`Usa $v_1'=\frac{m_1-m_2}{m_1+m_2}v_1$.`], pasos:[{tex:R`v_1'=\frac{1-3}{4}\cdot4=-2`, nota:'Rebota hacia atrás.'}], lab:{modo:'choque', m1:1, v1:4, m2:3, v2:0, e:1}, ver:'segundo en reposo'},
  {tipo:'num', q:R`Una pelota de 0,2 kg llega a una pared a 10 m/s y rebota a 8 m/s. ¿Qué impulso recibe (en módulo)?`, ok:3.6, tol:0.001, unidad:'N·s',
   pistas:[R`Cuidado con los signos: la velocidad cambia de sentido.`], pasos:[{tex:R`J=0{,}2\cdot(8-(-10))=3{,}6`, nota:''}], ver:'Momentum e impulso'},
  {tipo:'num', q:R`Un auto de 1200 kg a 15 m/s choca contra una pared y se detiene en 0,1 s. ¿Qué fuerza media recibe? Responde en kN.`, ok:180, tol:0.01, unidad:'kN',
   pistas:[R`$F\Delta t=\Delta p$.`], pasos:[{tex:R`F=\frac{1200\cdot15}{0{,}1}=180\,000\ \text{N}`, nota:''}], ver:'Momentum e impulso'},
  {tipo:'num', q:R`Una fuerza sube linealmente de 0 a 100 N y vuelve a 0 en 0,04 s (un triángulo). ¿Qué impulso entrega?`, ok:2, tol:0.001, unidad:'N·s',
   pistas:[R`El impulso es el área bajo $F(t)$.`], pasos:[{tex:R`J=\tfrac12\cdot0{,}04\cdot100=2`, nota:''}], ver:'Momentum e impulso'},
  {tipo:'alt', q:R`Dos carros de igual masa chocan elásticamente y uno estaba en reposo. ¿Qué pasa?`, op:['Intercambian velocidades','Quedan pegados','Los dos quedan quietos','Rebotan con la misma rapidez'], ok:0,
   exp:R`Con $m_1=m_2$: $v_1'=0$ y $v_2'=v_1$.`, lab:{modo:'choque', m1:2, v1:5, m2:2, v2:0, e:1}, ver:'segundo en reposo'}
]);
})();

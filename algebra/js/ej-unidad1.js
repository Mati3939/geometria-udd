/* Ejercicios · Unidad I · Lógica y conjuntos. Formato en assets/app/practicar.js. */
(()=>{
const R=String.raw;
registrarPractica('logica',[
  {tipo:'des', q:R`Si $a$ es falsa, determina el valor de verdad de $c\leftrightarrow\big[(a\to\neg b)\vee\big(c\wedge(\neg a\vee b)\big)\big]$ según $b$ y $c$.`,
   pistas:[R`Con $a$ falsa, $a\to\neg b$ tiene antecedente falso.`,R`$\neg a$ es verdadera, así que $\neg a\vee b$ también lo es, sin importar $b$.`],
   pasos:[
     {tex:R`a\to\neg b\equiv V`, nota:'Antecedente falso.'},
     {tex:R`\neg a\vee b\equiv V\ \Rightarrow\ c\wedge V\equiv c`, nota:''},
     {tex:R`V\vee c\equiv V`, nota:'El corchete completo es verdadero.'},
     {tex:R`c\leftrightarrow V\equiv c`, nota:'Un bicondicional con V vale lo mismo que el otro lado.'}
   ], res:R`La fórmula vale lo mismo que $c$: es V cuando $c$ es V, y no depende de $b$.`,
   lab:{modo:'tabla',formula:'r ↔ ((p → ¬q) ∨ (r ∧ (¬p ∨ q)))'}, ver:'Tablas de verdad'},
  {tipo:'des', q:R`Construye la tabla de verdad de $p\vee\neg q$ y clasifícala.`,
   pistas:[R`Son dos proposiciones: 4 filas. Calcula primero la columna de $\neg q$.`],
   pasos:[
     {tex:R`p=V:\ \ p\vee\neg q=V\ \text{siempre}`, nota:'Basta que p sea V.'},
     {tex:R`p=F,\ q=V:\ \ F\vee F=F\qquad p=F,\ q=F:\ \ F\vee V=V`, nota:''}
   ], res:'Tres filas V y una F: es una contingencia.', lab:{modo:'tabla',formula:'p ∨ ¬q'}, ver:'Tablas de verdad'},
  {tipo:'des', q:R`Demuestra con una tabla que $p\to q\equiv\neg q\to\neg p$.`,
   pistas:[R`Dos fórmulas son equivalentes si su bicondicional es tautología.`,R`Arma las columnas $p\to q$ y $\neg q\to\neg p$ y compáralas fila a fila.`],
   pasos:[
     {tex:R`p\to q:\ V,\ F,\ V,\ V`, nota:'Filas VV, VF, FV, FF.'},
     {tex:R`\neg q\to\neg p:\ V,\ F,\ V,\ V`, nota:'Las mismas cuatro.'},
     {tex:R`(p\to q)\leftrightarrow(\neg q\to\neg p):\ V,V,V,V`, nota:'Tautología.'}
   ], res:'Son equivalentes: la contrapositiva dice lo mismo que el condicional.', lab:{modo:'tabla',formula:'(p → q) ↔ (¬q → ¬p)'}, ver:'condicional y sus variantes'},
  {tipo:'num', q:R`¿Cuántas filas tiene la tabla de verdad de una fórmula con $p$, $q$, $r$ y $s$?`, ok:16, tol:0,
   pistas:[R`Cada proposición duplica las combinaciones.`], pasos:[{tex:R`2^4=16`, nota:''}], ver:'Tablas de verdad'},
  {tipo:'alt', q:R`¿Cuándo es falsa $p\to q$?`, op:[R`$p$ es V y $q$ es F`,R`$p$ es F y $q$ es V`,R`Las dos son F`,R`Las dos son V`], ok:0,
   exp:R`El condicional solo falla cuando se cumple la hipótesis y no la conclusión.`, ver:'Los conectivos'},
  {tipo:'alt', q:R`¿Qué es $(p\wedge q)\to p$?`, op:['Tautología','Contradicción','Contingencia',R`Depende de $q$`], ok:0,
   exp:R`Si $p\wedge q$ es V, entonces $p$ es V y el condicional se cumple. Si $p\wedge q$ es F, el antecedente es falso y el condicional es V igual.`,
   lab:{modo:'tabla',formula:'(p ∧ q) → p'}, ver:'Tablas de verdad'},
  {tipo:'alt', q:R`Si $p\to q$ es falsa, ¿cuál es el valor de $(p\vee r)\wedge\neg q$?`, op:['V','F',R`Depende de $r$`,'No se puede saber'], ok:0,
   exp:R`$p\to q$ falsa obliga $p=V$ y $q=F$. Entonces $p\vee r=V$ y $\neg q=V$, así que la conjunción es V.`, ver:'Los conectivos'}
]);
registrarPractica('cuantificadores',[
  {tipo:'des', q:R`Simplifica $\neg(p\to q)\vee(p\wedge q)$.`,
   pistas:[R`Escribe $\neg(p\to q)$ como $p\wedge\neg q$.`,R`Saca $p$ como factor común con la distributiva.`],
   pasos:[
     {tex:R`(p\wedge\neg q)\vee(p\wedge q)`, nota:'Negación del condicional.'},
     {tex:R`p\wedge(\neg q\vee q)`, nota:'Distributiva.'},
     {tex:R`p\wedge V\equiv p`, nota:'Tercero excluido e identidad.'}
   ], res:R`$p$`, lab:{modo:'tabla',formula:'(¬(p → q) ∨ (p ∧ q)) ↔ p'}, ver:'Leyes lógicas'},
  {tipo:'des', q:R`Niega $(\forall x\in\mathbb R)(\exists y\in\mathbb R)(x+y=0)$ e indica qué es verdadero, la original o la negación.`,
   pistas:[R`Cambia cada cuantificador y niega lo de adentro.`,R`Para un $x$ cualquiera, ¿qué $y$ sirve?`],
   pasos:[
     {tex:R`(\exists x\in\mathbb R)(\forall y\in\mathbb R)(x+y\neq0)`, nota:'Negación.'},
     {tex:R`y=-x\ \Rightarrow\ x+y=0`, nota:'Para cada x hay un y que sirve.'}
   ], res:'La original es verdadera y la negación es falsa.', ver:'Cuantificadores'},
  {tipo:'des', q:R`Con $S=\{-1,0,1\}$ y $T=\{-\tfrac12,\tfrac32\}$, niega $u:(\forall x\in S)(\exists y\in T)\big(xy\neq0\to\tfrac xy>0\big)$ y determina si $u$ es verdadera.`,
   pistas:[R`Al negar un condicional queda $p\wedge\neg q$.`,R`Revisa cada $x$: basta encontrar un $y$ que haga verdadero el condicional.`],
   pasos:[
     {tex:R`\neg u:(\exists x\in S)(\forall y\in T)\big(xy\neq0\wedge\tfrac xy\le0\big)`, nota:'Negación.'},
     {tex:R`x=-1,\ y=-\tfrac12:\ \tfrac xy=2>0`, nota:'Cumple.'},
     {tex:R`x=0:\ xy=0`, nota:'Antecedente falso: el condicional es V.'},
     {tex:R`x=1,\ y=\tfrac32:\ \tfrac xy=\tfrac23>0`, nota:'Cumple.'}
   ], res:R`$u$ es verdadera, así que $\neg u$ es falsa.`, ver:'Cuantificadores'},
  {tipo:'des', q:R`Simplifica $(p\wedge q)\vee(p\wedge\neg q)$.`,
   pistas:[R`Hay un factor común.`],
   pasos:[{tex:R`p\wedge(q\vee\neg q)\equiv p\wedge V\equiv p`, nota:'Distributiva.'}],
   res:R`$p$`, lab:{modo:'tabla',formula:'((p ∧ q) ∨ (p ∧ ¬q)) ↔ p'}, ver:'Leyes lógicas'},
  {tipo:'alt', q:R`¿Cuál es la negación de $\forall x\in\mathbb R,\ x^2\ge0$?`, op:[R`$\exists x\in\mathbb R,\ x^2<0$`,R`$\forall x\in\mathbb R,\ x^2<0$`,R`$\exists x\in\mathbb R,\ x^2\ge0$`,R`$\forall x\in\mathbb R,\ x^2\le0$`], ok:0,
   exp:R`Se cambia $\forall$ por $\exists$ y se niega $x^2\ge0$, que da $x^2<0$.`, ver:'Cuantificadores'},
  {tipo:'alt', q:R`¿A qué es equivalente $\neg(p\wedge\neg q)$?`, op:[R`$\neg p\vee q$`,R`$\neg p\wedge q$`,R`$p\vee\neg q$`,R`$\neg p\wedge\neg q$`], ok:0,
   exp:R`Por De Morgan, $\neg p\vee\neg\neg q=\neg p\vee q$, que es justamente $p\to q$.`, lab:{modo:'tabla',formula:'¬(p ∧ ¬q) ↔ (¬p ∨ q)'}, ver:'Leyes lógicas'},
  {tipo:'alt', q:R`¿Qué valor de verdad tiene $\exists x\in\mathbb N,\ x+3=1$?`, op:['F','V','Depende de x','No es una proposición'], ok:0,
   exp:R`La única solución es $x=-2$, que no es natural.`, ver:'Cuantificadores'}
]);
registrarPractica('conjuntos',[
  {tipo:'num', q:R`En una encuesta a 100 estudiantes, 60 toman café, 45 toman té y 20 toman los dos. ¿Cuántos no toman ninguno?`, ok:15, tol:0,
   pistas:[R`Calcula primero $|C\cup T|$ con inclusión y exclusión.`],
   pasos:[{tex:R`|C\cup T|=60+45-20=85`, nota:''},{tex:R`100-85=15`, nota:''}], ver:'Cardinalidad'},
  {tipo:'num', q:R`$|A|=40$, $|B|=35$, $|C|=30$, $|A\cap B|=15$, $|A\cap C|=10$, $|B\cap C|=12$ y $|A\cap B\cap C|=5$. ¿Cuánto vale $|A\cup B\cup C|$?`, ok:73, tol:0,
   pistas:[R`Suma los tres, resta las intersecciones de a dos y suma la triple.`],
   pasos:[{tex:R`40+35+30-15-10-12+5=73`, nota:''}], ver:'Cardinalidad'},
  {tipo:'des', q:R`Demuestra que $(A-B)\cup(A\cap B)=A$.`,
   pistas:[R`Escribe $A-B$ como $A\cap B^c$.`,R`Saca $A$ como factor común.`],
   pasos:[
     {tex:R`(A\cap B^c)\cup(A\cap B)`, nota:'Definición de diferencia.'},
     {tex:R`=A\cap(B^c\cup B)=A\cap\mathcal U=A`, nota:'Distributiva y complemento.'}
   ], res:'Queda demostrado.', ver:'Operaciones'},
  {tipo:'des', q:R`Con $\mathcal U=\{1,\dots,6\}$, $A=\{1,2,3,4\}$ y $B=\{3,4,5\}$, calcula $A\cup B$, $A\cap B$, $A-B$ y $(A\cup B)^c$.`,
   pistas:[R`El complemento se toma respecto de $\mathcal U$.`],
   pasos:[{tex:R`A\cup B=\{1,2,3,4,5\}\qquad A\cap B=\{3,4\}`, nota:''},{tex:R`A-B=\{1,2\}\qquad (A\cup B)^c=\{6\}`, nota:''}],
   res:'Los cuatro conjuntos de la resolución.', ver:'Operaciones'},
  {tipo:'num', q:R`Si $|A|=12$, $|B|=9$ y $|A\cup B|=17$, ¿cuánto vale $|A\cap B|$?`, ok:4, tol:0,
   pistas:[R`Despeja de $|A\cup B|=|A|+|B|-|A\cap B|$.`], pasos:[{tex:R`|A\cap B|=12+9-17=4`, nota:''}], ver:'Cardinalidad'},
  {tipo:'num', q:R`¿Cuántos subconjuntos tiene un conjunto de 4 elementos?`, ok:16, tol:0,
   pistas:[R`Cada elemento está o no está: dos opciones por elemento.`], pasos:[{tex:R`2^4=16`, nota:''}], ver:'Operaciones'},
  {tipo:'alt', q:R`¿A qué es igual $(A\cup B)^c$?`, op:[R`$A^c\cap B^c$`,R`$A^c\cup B^c$`,R`$A\cap B$`,R`$A^c\cup B$`], ok:0,
   exp:R`Es la ley de De Morgan: estar fuera de la unión es estar fuera de los dos.`, ver:'Operaciones'}
]);
})();

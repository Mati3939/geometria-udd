/* Ejercicios de Estructura de Datos y Algoritmos. Formato en assets/app/practicar.js.
   Los resultados de árboles, heaps, Huffman, grafos y ordenamientos se pueden
   comprobar con el laboratorio, que ejecuta el algoritmo paso a paso. */
(()=>{
const R=String.raw;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const C=s=>'<pre class="code">'+esc(s)+'</pre>';
const K=s=>'<code>'+esc(s)+'</code>';

/* ---------------- Unidad I ---------------- */
registrarPractica('complejidad',[
  {tipo:'alt', q:'¿Cuál es la complejidad de este fragmento?'+C(`for i in range(n):
    for j in range(n):
        print(i, j)
for k in range(n):
    print(k)`), op:[R`$O(n^2)$`,R`$O(n^2+n)$ y no se simplifica`,R`$O(n^3)$`,R`$O(n)$`], ok:0,
   exp:R`Los dos ciclos anidados se multiplican: $O(n^2)$. El tercero va después y suma $O(n)$. Al sumar queda el de mayor orden.`, ver:'Las reglas'},
  {tipo:'alt', q:'¿Cuál es la complejidad de este ciclo?'+C(`i = n
while i > 1:
    i = i // 2`), op:[R`$O(\log n)$`,R`$O(n)$`,R`$O(n/2)$`,R`$O(1)$`], ok:0,
   exp:R`En cada vuelta $i$ se divide por 2, así que da unas $\log_2n$ vueltas.`, ver:'Las reglas',
   lab:{modo:'crecimiento', n:16}},
  {tipo:'num', q:R`Un algoritmo $O(n\log n)$ tarda 1 s con $n=1024$. Si otro $O(n^2)$ tiene constantes parecidas, ¿cuántas veces más tarda con el mismo $n$?`, ok:102.4, tol:0.5,
   pistas:[R`Divide los dos órdenes: $\dfrac{n^2}{n\log_2n}=\dfrac{n}{\log_2n}$.`,R`$\log_21024=10$.`],
   pasos:[{tex:R`\frac{n}{\log_2n}=\frac{1024}{10}=102{,}4`, nota:'Unas cien veces más: cerca de 100 segundos.'}], ver:'De menor a mayor',
   lab:{modo:'crecimiento', n:20}},
  {tipo:'alt', q:R`¿Cuál de estas expresiones es $O(n^2)$?`, op:[R`$3n^2+100n\log n+7$`,R`$n^2\log n$`,R`$2^n$`,R`$n^3/1000$`], ok:0,
   exp:R`Se descartan constantes y términos menores: $n\log n$ crece más lento que $n^2$. $n^2\log n$, $2^n$ y $n^3$ crecen más rápido que $n^2$.`, ver:'Las reglas'},
  {tipo:'alt', q:'¿Cuál es la complejidad de este fragmento?'+C(`for i in range(n):
    for j in range(i, n):
        total += 1`), op:[R`$O(n^2)$`,R`$O(n\log n)$`,R`$O(n)$`,R`$O(n^2/2)$ y no se simplifica`], ok:0,
   exp:R`El ciclo interno da $n, n-1, \dots, 1$ vueltas: en total $\tfrac{n(n+1)}{2}$, que es $O(n^2)$ al descartar la constante $\tfrac12$.`, ver:'Las reglas'},
  {tipo:'alt', q:R`Con $n=50$, ¿cuál de estos algoritmos deja de ser práctico?`, op:[R`$O(2^n)$`,R`$O(n^2)$`,R`$O(n\log n)$`,R`$O(n^3)$`], ok:0,
   exp:R`$2^{50}\approx10^{15}$ operaciones: a un millón por segundo son más de 30 años. $50^3$ son 125.000, un instante.`, ver:'De menor a mayor',
   lab:{modo:'crecimiento', n:50}}
]);

registrarPractica('recursion',[
  {tipo:'num', q:'¿Cuántos movimientos necesita Torres de Hanoi con 5 discos?', ok:31, tol:0.001,
   pistas:[R`$T(n)=2T(n-1)+1$ con $T(1)=1$.`],
   pasos:[{tex:R`T(n)=2^n-1\ \Rightarrow\ T(5)=32-1=31`, nota:''}], ver:'Torres de Hanoi',
   lab:{modo:'hanoi', n:5}},
  {tipo:'des', q:'Escribe una función recursiva que sume los dígitos de un entero positivo. Por ejemplo, 482 da 14.',
   pistas:['El último dígito es n % 10 y el resto del número es n // 10.','¿Cuándo se detiene? Cuando n es de un solo dígito, o 0.'],
   res:C(`def suma_digitos(n):
    if n < 10:              # caso base
        return n
    return n % 10 + suma_digitos(n // 10)`), exp:'Cada llamada quita un dígito, así que se acerca al caso base. Hace tantas llamadas como dígitos tiene n.', ver:'Las dos partes'},
  {tipo:'alt', q:'¿Qué pasa con esta función si se llama con f(5)?'+C(`def f(n):
    if n == 0:
        return 0
    return n + f(n - 2)`), op:['Nunca llega al caso base y se cae por profundidad de recursión','Devuelve 9','Devuelve 15','Devuelve 0'], ok:0,
   exp:'Pasa por 5, 3, 1, −1, −3… y nunca vale 0. Con un número par sí funciona. El caso base tendría que ser n <= 0.', ver:'Las dos partes'},
  {tipo:'alt', q:'¿Por qué Fibonacci recursivo ingenuo es exponencial?'+C(`def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)`), op:['Recalcula muchas veces los mismos valores','Porque usa una suma','Porque el caso base está mal','No lo es: es O(n)'], ok:0,
   exp:R`fib(n − 2) se calcula dentro de fib(n − 1) y otra vez aparte, y así hacia abajo. Guardando los resultados (memoización) o con un ciclo queda $O(n)$.`, ver:'Torres de Hanoi'},
  {tipo:'alt', q:'Esta función debería devolver el máximo de una lista, pero siempre devuelve None. ¿Qué falta?'+C(`def maximo(L, i=0):
    if i == len(L) - 1:
        return L[i]
    resto = maximo(L, i + 1)
    max(L[i], resto)`), op:[K('return max(L[i], resto)'),'Otro caso base para la lista vacía','Cambiar i + 1 por i - 1','Usar un ciclo while'], ok:0,
   exp:'Calcula el máximo pero no lo devuelve. Es el error clásico de olvidar el return.', ver:'Las dos partes'}
]);

registrarPractica('lineales',[
  {tipo:'alt', q:'Se revisa {[()()]} con una pila. ¿Cómo queda la pila justo después de leer el tercer carácter?', op:['{ [ (  con ( en el tope','vacía','{ [','( con { en el tope'], ok:0,
   exp:'Las tres primeras son aperturas: push de {, de [ y de (. El tope es el último que entró.', ver:'Pila y cola',
   lab:{modo:'pila', texto:'{[()()]}'}},
  {tipo:'alt', q:'¿Está balanceado ([)]?', op:['No: al leer ) el tope es [','Sí: hay dos aperturas y dos cierres','Sí: cada tipo aparece una vez abierto y una vez cerrado','No: la pila queda con dos elementos'], ok:0,
   exp:'Contar no basta. Al llegar ) el tope de la pila es [, que no coincide, y ahí se detiene.', ver:'Pila y cola',
   lab:{modo:'pila', texto:'([)]'}},
  {tipo:'alt', q:'Se hace push(1), push(2), pop(), push(3), push(4), pop(). ¿Qué hay en la pila, de la base al tope?', op:['1, 3','1, 2','3, 4','1, 4'], ok:0,
   exp:'push 1 y 2, pop saca el 2. push 3 y 4, pop saca el 4. Queda 1 abajo y 3 en el tope.', ver:'Pila y cola'},
  {tipo:'alt', q:'Con una cola: enqueue(1), enqueue(2), dequeue(), enqueue(3), enqueue(4), dequeue(). ¿Qué queda, del frente al final?', op:['3, 4','1, 3','2, 4','4'], ok:0,
   exp:'Sale siempre el más antiguo: primero el 1, después el 2. Quedan 3 y 4.', ver:'Pila y cola'},
  {tipo:'alt', q:'¿Qué estructura conviene para acceder rápido a la posición k?', op:[R`Arreglo: $O(1)$`,R`Lista enlazada: $O(1)$`,R`Lista enlazada: $O(\log n)$`,R`Pila: $O(1)$`], ok:0,
   exp:R`El arreglo calcula la dirección de la posición directamente. La lista enlazada tiene que recorrer $k$ nodos: $O(n)$.`, ver:'Arreglo y lista enlazada'},
  {tipo:'alt', q:'¿Qué estructura usa el botón «deshacer» de un editor?', op:['Una pila','Una cola','Un heap','Un árbol binario de búsqueda'], ok:0,
   exp:'Se deshace primero lo último que se hizo: es LIFO.', ver:'Pila y cola'}
]);

/* ---------------- Unidad II ---------------- */
registrarPractica('arboles',[
  {tipo:'alt', q:'Se insertan en un BST vacío 15, 8, 20, 3, 10, 17, 25. ¿Cuál es el recorrido inorden?', op:['3, 8, 10, 15, 17, 20, 25','15, 8, 3, 10, 20, 17, 25','3, 10, 8, 17, 25, 20, 15','15, 8, 20, 3, 10, 17, 25'], ok:0,
   exp:'En un BST el inorden siempre da los valores ordenados. Las otras son el preorden, el postorden y el orden de inserción.', ver:'Árbol binario de búsqueda',
   lab:{modo:'bst', vals:'15 8 20 3 10 17 25'}},
  {tipo:'alt', q:'Con los mismos valores, 15, 8, 20, 3, 10, 17, 25, ¿cuál es el preorden?', op:['15, 8, 3, 10, 20, 17, 25','3, 8, 10, 15, 17, 20, 25','3, 10, 8, 17, 25, 20, 15','15, 20, 8, 25, 17, 10, 3'], ok:0,
   exp:'Preorden es raíz, izquierda, derecha: 15, luego el subárbol 8 (8, 3, 10) y luego el subárbol 20 (20, 17, 25).', ver:'Árbol binario de búsqueda',
   lab:{modo:'bst', vals:'15 8 20 3 10 17 25'}},
  {tipo:'num', q:'Se insertan 1, 2, 3, 4, 5, 6 en ese orden en un BST vacío (sin balancear). ¿Qué altura tiene, contando nodos?', ok:6, tol:0.001,
   pistas:['Cada valor es mayor que todos los anteriores: ¿hacia dónde baja?'],
   pasos:[{tex:R`1\to2\to3\to4\to5\to6`, nota:'Todos van a la derecha: el árbol degenera en una lista y buscar pasa a costar O(n).'}], ver:'Árbol binario de búsqueda',
   lab:{modo:'bst', vals:'1 2 3 4 5 6'}},
  {tipo:'alt', q:'En un AVL vacío se insertan 30, 20, 10. ¿Qué pasa al insertar el 10?', op:['FB(30) = 2, caso LL: rotación simple a la derecha y 20 queda de raíz','FB(30) = −2, caso RR: rotación a la izquierda','Caso LR: rotación doble','No hace falta rotar'], ok:0,
   exp:'10 entra a la izquierda del 20, que está a la izquierda del 30. El 30 queda con altura 2 a la izquierda y 0 a la derecha.', ver:'AVL',
   lab:{modo:'bst', vals:'30 20 10', avl:true}},
  {tipo:'alt', q:'Un AVL tiene raíz 10 y un hijo derecho 30. Se inserta 20. ¿Qué rotación corresponde?', op:['RL: derecha sobre 30 y luego izquierda sobre 10','RR: simple a la izquierda sobre 10','LR: izquierda sobre 30 y luego derecha sobre 10','LL: simple a la derecha sobre 30'], ok:0,
   exp:'FB(10) = 0 − 2 = −2: pesa a la derecha. Pero el 20 entró a la izquierda del 30: es el caso en zigzag, RL. Al final 20 queda de raíz.', ver:'AVL',
   lab:{modo:'bst', vals:'10 30 20', avl:true}},
  {tipo:'alt', q:'¿En qué se diferencia un árbol B+ de un árbol B?', op:['En el B+ los datos están solo en las hojas, y las hojas están enlazadas','El B+ es binario','El B+ no está balanceado','El B+ guarda una sola clave por nodo'], ok:0,
   exp:'Por eso el B+ recorre rangos muy rápido: se baja una vez y se avanza por las hojas enlazadas.', ver:'Árboles B y B+'}
]);

registrarPractica('heaps',[
  {tipo:'alt', q:'Se insertan uno a uno 4, 10, 3, 5, 1 en un min-heap vacío. ¿Cómo queda el arreglo?', op:['[1, 3, 4, 10, 5]','[1, 3, 4, 5, 10]','[1, 4, 3, 10, 5]','[3, 1, 4, 10, 5]'], ok:0,
   exp:'El 3 sube sobre el 4; el 5 sube sobre el 10; el 1 sube sobre el 5 y después sobre el 3. Un heap no queda ordenado, solo cada padre es menor que sus hijos.', ver:'Operaciones',
   lab:{modo:'heap', ops:'4 10 3 5 1', tipo:'min'}},
  {tipo:'alt', q:'Del min-heap [1, 3, 4, 10, 5] se extrae la raíz. ¿Cómo queda?', op:['[3, 5, 4, 10]','[3, 4, 10, 5]','[5, 3, 4, 10]','[3, 10, 4, 5]'], ok:0,
   exp:'El último, 5, pasa a la raíz. Sus hijos son 3 y 4: se intercambia con el menor, 3. Ahora en el índice 1 tiene un solo hijo, 10, y 5 es menor: se detiene.', ver:'Operaciones',
   lab:{modo:'heap', ops:'4 10 3 5 1 x', tipo:'min'}},
  {tipo:'num', q:'En un heap guardado en arreglo, ¿en qué índice está el hijo derecho del nodo del índice 4?', ok:10, tol:0.001,
   pistas:['Hijos de i: 2i + 1 y 2i + 2.'], pasos:[{tex:R`2\cdot4+2=10`, nota:''}], ver:'La idea'},
  {tipo:'num', q:'¿En qué índice está el padre del nodo del índice 9?', ok:4, tol:0.001,
   pistas:['Padre de i: (i − 1) // 2.'], pasos:[{tex:R`\left\lfloor\tfrac{9-1}{2}\right\rfloor=4`, nota:''}], ver:'La idea'},
  {tipo:'alt', q:'¿Cuál de estos arreglos es un max-heap válido?', op:['[9, 7, 8, 3, 5]','[9, 3, 8, 7, 5]','[7, 9, 8, 3, 5]','[9, 8, 7, 9, 5]'], ok:0,
   exp:'Hay que revisar cada padre con sus hijos. En [9, 3, 8, 7, 5] el 3 tiene hijos 7 y 5, que son mayores.', ver:'La idea'},
  {tipo:'alt', q:'¿Cuánto cuesta insertar en un heap de n elementos?', op:[R`$O(\log n)$`,R`$O(1)$`,R`$O(n)$`,R`$O(n\log n)$`], ok:0,
   exp:R`El nuevo sube a lo más la altura del árbol, que es $\log_2n$ porque el árbol es completo.`, ver:'Operaciones'}
]);

registrarPractica('huffman',[
  {tipo:'num', q:'Con Huffman, ¿cuántos bits ocupa en total la palabra MISSISSIPPI?', ok:21, tol:0.001,
   pistas:['Frecuencias: M = 1, I = 4, S = 4, P = 2.','Primero se unen M y P.'],
   pasos:[{tex:R`M+P=3,\quad 3+I=7,\quad S+7=11`, nota:'Con empate entre I y S se toma la que llegó primero.'},
          {tex:R`S=0,\ I=11,\ M=100,\ P=101`, nota:''},
          {tex:R`4\cdot1+4\cdot2+1\cdot3+2\cdot3=21`, nota:'Contra 11 · 8 = 88 bits en ASCII.'}], ver:'Construcción',
   lab:{modo:'huffman', texto:'MISSISSIPPI'}},
  {tipo:'alt', q:'En la construcción de Huffman, ¿qué se une en cada paso?', op:['Los dos árboles de menor frecuencia','Los dos de mayor frecuencia','El de menor con el de mayor','Los dos primeros en orden alfabético'], ok:0,
   exp:'Es un algoritmo goloso: los menos frecuentes quedan más abajo y reciben los códigos más largos.', ver:'Construcción'},
  {tipo:'alt', q:R`Con los códigos $A=0,\ C=100,\ D=101,\ B=110,\ R=111$, ¿qué dice 1100111?`, op:['BAR','BAD','CAR','BRA'], ok:0,
   exp:'Se lee desde el inicio hasta completar un código: 110 = B, 0 = A, 111 = R.', ver:'Ejemplo: ABRACADABRA'},
  {tipo:'alt', q:'¿Por qué un código de Huffman se puede decodificar sin separadores?', op:['Porque ningún código es prefijo de otro','Porque todos tienen el mismo largo','Porque el más frecuente siempre es 0','Porque se guarda el largo de cada código'], ok:0,
   exp:'Los símbolos están solo en las hojas, así que el camino a uno nunca pasa por otro.', ver:'Construcción'},
  {tipo:'num', q:'Una palabra tiene A = 5, B = 2, R = 2, C = 1, D = 1. ¿Cuántos bits ocupa con Huffman?', ok:23, tol:0.001,
   pistas:['Uniones: C + D, B + R, luego esos dos, y al final con A.','A queda con 1 bit y las demás con 3.'],
   pasos:[{tex:R`5\cdot1+(2+2+1+1)\cdot3=5+18=23`, nota:''}], ver:'Ejemplo: ABRACADABRA',
   lab:{modo:'huffman', texto:'ABRACADABRA'}}
]);

/* ---------------- Unidad III ---------------- */
const G7='Grafo con aristas A–B, A–C, B–D, B–E, C–F, E–F y F–G. Los vecinos se revisan en orden alfabético.';
const G5='Grafo con pesos: S–A = 2, S–B = 5, A–B = 1, A–C = 7, B–C = 3, B–D = 8, C–D = 2.';
const G6='Grafo con pesos: A–B = 4, A–C = 2, B–C = 5, B–D = 10, C–E = 3, D–E = 4, D–F = 11, E–F = 8.';
registrarPractica('grafos',[
  {tipo:'alt', q:G7+' ¿En qué orden visita BFS desde A?', op:['A, B, C, D, E, F, G','A, B, D, E, F, C, G','A, C, F, G, E, B, D','A, B, C, D, E, G, F'], ok:0,
   exp:'BFS va por niveles con una cola: A; luego B y C; luego D y E (vecinos de B); luego F (de C) y al final G.', ver:'Recorridos',
   lab:{modo:'grafo', grafo:'siete', alg:'bfs', inicio:'A'}},
  {tipo:'alt', q:G7+' ¿En qué orden visita DFS desde A?', op:['A, B, D, E, F, C, G','A, B, C, D, E, F, G','A, B, D, E, F, G, C','A, C, F, E, B, D, G'], ok:0,
   exp:'DFS baja lo más posible: A, B, D (sin salida, vuelve), E, F, y desde F el primer vecino nuevo en orden alfabético es C. Después vuelve a F y sigue con G.', ver:'Recorridos',
   lab:{modo:'grafo', grafo:'siete', alg:'dfs', inicio:'A'}},
  {tipo:'alt', q:'¿Qué estructura usa BFS para guardar los nodos pendientes?', op:['Una cola','Una pila','Un heap','Un árbol B'], ok:0,
   exp:'La cola hace que se visite primero lo descubierto antes, y eso da el recorrido por niveles.', ver:'Recorridos'},
  {tipo:'alt', q:'Un grafo tiene 10.000 nodos y cerca de 30.000 aristas. ¿Qué representación conviene?', op:['Lista de adyacencia','Matriz de adyacencia','Da lo mismo','Un arreglo de aristas ordenado'], ok:0,
   exp:R`La matriz ocuparía $10^8$ casillas casi todas vacías. La lista ocupa $O(V+E)$.`, ver:'Representación'},
  {tipo:'num', q:G7+' Con BFS desde A, ¿cuántas aristas tiene el camino más corto hasta G?', ok:3, tol:0.001,
   pistas:['BFS descubre G en el nivel en que aparece.'], pasos:[{tex:R`A\to C\to F\to G`, nota:'G aparece en el tercer nivel.'}], ver:'Recorridos',
   lab:{modo:'grafo', grafo:'siete', alg:'bfs', inicio:'A'}}
]);

registrarPractica('caminos',[
  {tipo:'num', q:G5+' Con Dijkstra desde S, ¿cuál es la distancia mínima hasta D?', ok:8, tol:0.001,
   pistas:['Saca primero S (0), luego A (2), luego B (3 por S–A–B).','Desde B se llega a C con 6 y desde C a D con 8.'],
   pasos:[{tex:R`d=\{S{:}0,\ A{:}2,\ B{:}3,\ C{:}6,\ D{:}8\}`, nota:'S → A → B → C → D.'}], ver:'Dijkstra',
   lab:{modo:'grafo', grafo:'cinco', alg:'dijkstra', inicio:'S'}},
  {tipo:'num', q:G5+' Con Dijkstra desde B, ¿cuál es la distancia mínima hasta D?', ok:5, tol:0.001,
   pistas:['B–C = 3 y C–D = 2.'],
   pasos:[{tex:R`d=\{B{:}0,\ A{:}1,\ S{:}3,\ C{:}3,\ D{:}5\}`, nota:'La arista directa B–D cuesta 8: pasar por C es más barato.'}], ver:'Dijkstra',
   lab:{modo:'grafo', grafo:'cinco', alg:'dijkstra', inicio:'B'}},
  {tipo:'alt', q:'¿Cuándo puede fallar Dijkstra?', op:['Con aristas de peso negativo','Con grafos con ciclos','Con más de 100 nodos','Con pesos iguales'], ok:0,
   exp:'Dijkstra da por cerrada la distancia del nodo que extrae. Una arista negativa descubierta después podría bajarla.', ver:'Dijkstra'},
  {tipo:'num', q:G6+' ¿Cuál es el peso del árbol de expansión mínima?', ok:21, tol:0.001,
   pistas:['Con Kruskal: ordena las aristas y toma las que no forman ciclo.','Se aceptan 2, 3, 4, 4 y 8; se descartan 5, 10 y 11.'],
   pasos:[{tex:R`A\text{–}C=2,\ C\text{–}E=3,\ A\text{–}B=4,\ D\text{–}E=4,\ E\text{–}F=8`, nota:'B–C (5) se descarta porque B y C ya están conectados.'},
          {tex:R`2+3+4+4+8=21`, nota:''}], ver:'Árbol de expansión mínima',
   lab:{modo:'grafo', grafo:'seis', alg:'kruskal'}},
  {tipo:'alt', q:G6+' Con Prim desde A, ¿cuál es la tercera arista que entra al árbol?', op:['A–B (4)','C–E (3)','D–E (4)','B–C (5)'], ok:0,
   exp:'Primero A–C (2), después C–E (3). Ahora las más baratas que salen del árbol {A, C, E} son A–B y D–E, ambas 4; la primera que aparece es A–B.', ver:'Árbol de expansión mínima',
   lab:{modo:'grafo', grafo:'seis', alg:'prim', inicio:'A'}},
  {tipo:'alt', q:'¿Qué estructura usa Kruskal para saber si una arista forma ciclo?', op:['Union-Find (conjuntos disjuntos)','Una cola','Un BST','Una pila'], ok:0,
   exp:'Si los dos extremos ya están en la misma componente, la arista cerraría un ciclo.', ver:'Árbol de expansión mínima'}
]);

registrarPractica('ordenamiento',[
  {tipo:'num', q:'Burbuja, sin cortar antes, ordena [5, 1, 4, 2, 8]. ¿Cuántas comparaciones hace?', ok:10, tol:0.001,
   pistas:['Con n = 5 hace 4 pasadas.','Cada pasada compara una vez menos.'],
   pasos:[{tex:R`4+3+2+1=10`, nota:'Hace 4 intercambios.'}], ver:'Los cuadráticos',
   lab:{modo:'orden', vals:'5 1 4 2 8', alg:'burbuja'}},
  {tipo:'num', q:'Quicksort con pivote el último elemento ordena [5, 1, 4, 2, 8]. ¿Cuántas comparaciones hace?', ok:8, tol:0.001,
   pistas:['partition(0, 4) con pivote 8 compara 4 elementos.','Después queda [5, 1, 4, 2] con pivote 2.'],
   pasos:[{tex:R`\text{pivote }8:\ 4\qquad \text{pivote }2:\ 3\qquad \text{pivote }5:\ 1`, nota:''},{tex:R`4+3+1=8`, nota:'Menos que las 10 de burbuja.'}], ver:'Los n log n',
   lab:{modo:'orden', vals:'5 1 4 2 8', alg:'quick'}},
  {tipo:'alt', q:'Después de la primera pasada de burbuja sobre [5, 1, 4, 2, 8], ¿cómo queda el arreglo?', op:['[1, 4, 2, 5, 8]','[1, 2, 4, 5, 8]','[1, 5, 4, 2, 8]','[5, 1, 4, 2, 8]'], ok:0,
   exp:'5 > 1 se intercambian, 5 > 4 se intercambian, 5 > 2 se intercambian, 5 < 8 no. El mayor quedó al final.', ver:'Los cuadráticos',
   lab:{modo:'orden', vals:'5 1 4 2 8', alg:'burbuja'}},
  {tipo:'alt', q:'Se hace partition sobre [8, 3, 9, 1, 6, 4] con pivote el último. ¿Cómo queda?', op:['[3, 1, 4, 8, 6, 9]','[1, 3, 4, 6, 8, 9]','[3, 1, 4, 9, 6, 8]','[4, 3, 1, 9, 6, 8]'], ok:0,
   exp:'Pivote 4. El 3 y el 1 son ≤ 4 y pasan adelante; al final el pivote se intercambia con el 9 y queda en el índice 2.', ver:'Los n log n',
   lab:{modo:'orden', vals:'8 3 9 1 6 4', alg:'quick'}},
  {tipo:'alt', q:'¿Qué algoritmo conviene para un arreglo que ya está casi ordenado?', op:['Inserción','Selección','Quicksort con pivote el último','Burbuja sin cortar antes'], ok:0,
   exp:R`Inserción hace casi una comparación por elemento: cerca de $O(n)$. Quicksort con pivote el último se va a $O(n^2)$ en ese caso.`, ver:'Los cuadráticos',
   lab:{modo:'orden', vals:'1 2 3 5 4 6 7', alg:'insercion'}},
  {tipo:'alt', q:'¿Cuál de estos es estable pero no in-place?', op:['Mergesort','Quicksort','Heapsort','Selección'], ok:0,
   exp:'Mergesort mezcla en un arreglo auxiliar de tamaño n. Quicksort y heapsort son in-place pero no estables.', ver:'Los n log n'}
]);
})();

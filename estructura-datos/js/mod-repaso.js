/* Repaso de Estructura de Datos y Algoritmos: un registerModule por tema. */
(()=>{const R=String.raw;

/* ---------------- Unidad I ---------------- */
registerModule({id:'complejidad', title:'Complejidad Big-O', unidad:'I',
  lead:'Cómo medir el costo de un algoritmo cuando la entrada crece.',
  build(sec){
    tarjeta(sec,'Las reglas',[
      R`$O(f(n))$ acota el peor caso cuando $n$ crece: se descartan las constantes y los términos menores. $O(3n^2+5n+2)=O(n^2)$.`,
      {lista:[R`Ciclos <b>anidados</b> se multiplican: dos ciclos de $n$ dan $O(n^2)$.`,R`Bloques <b>uno tras otro</b> se suman y queda el mayor: $O(n^2)+O(n)=O(n^2)$.`,R`Un ciclo que divide $n$ por 2 en cada vuelta es $O(\log n)$.`]}
    ]);
    tarjeta(sec,'De menor a mayor',[
      {f:R`O(1)\ <\ O(\log n)\ <\ O(n)\ <\ O(n\log n)\ <\ O(n^2)\ <\ O(2^n)\ <\ O(n!)`},
      {lista:[R`$O(\log n)$: búsqueda binaria.`,R`$O(n\log n)$: mergesort, quicksort en promedio.`,R`$O(n^2)$: burbuja, inserción, selección.`,R`$O(2^n)$: Hanoi, Fibonacci recursivo sin memoria.`]},
      {nota:R`Comparar dos órdenes: $\dfrac{n^2}{n\log_2n}=\dfrac{n}{\log_2n}$. Con $n=1000$ da cerca de 100, así que el cuadrático tarda unas 100 veces más.`}
    ]);
  }});

registerModule({id:'recursion', title:'Recursividad', unidad:'I',
  lead:'Caso base, caso recursivo y cuánto cuesta.',
  build(sec){
    tarjeta(sec,'Las dos partes',[
      R`El <b>caso base</b> detiene la recursión. El <b>caso recursivo</b> llama a la función con un problema más chico, que se acerca al caso base.`,
      {cod:`def factorial(n):
    if n == 0:          # caso base
        return 1
    return n * factorial(n - 1)`},
      {nota:R`Cada llamada ocupa espacio en la pila de llamadas. Un error típico es olvidar el return en la llamada recursiva.`}
    ]);
    tarjeta(sec,'Torres de Hanoi',[
      R`Para mover $n$ discos: mover $n-1$ al poste auxiliar, mover el más grande y volver a mover los $n-1$ encima.`,
      {f:R`T(n)=2\,T(n-1)+1,\quad T(1)=1\ \Longrightarrow\ T(n)=2^n-1`},
      {nota:R`Fibonacci recursivo también es exponencial, porque recalcula los mismos valores. Con memoización o un ciclo baja a $O(n)$.`}
    ]);
  }});

registerModule({id:'lineales', title:'Pilas, colas y listas', unidad:'I',
  lead:'Las estructuras lineales que sostienen casi todo lo demás.',
  build(sec){
    tarjeta(sec,'Pila y cola',[
      {lista:[R`<b>Pila (LIFO):</b> el último que entra es el primero que sale. push, pop y top en $O(1)$. Sirve para deshacer, para la pila de llamadas, para DFS y para revisar paréntesis.`,R`<b>Cola (FIFO):</b> el primero que entra es el primero que sale. enqueue y dequeue en $O(1)$. Sirve para BFS y para atender en orden de llegada.`]}
    ]);
    tarjeta(sec,'Arreglo y lista enlazada',[
      {lista:[R`<b>Arreglo:</b> acceso por índice en $O(1)$. Insertar al medio cuesta $O(n)$ porque hay que correr los demás.`,R`<b>Lista enlazada:</b> cada nodo apunta al siguiente. Insertar o borrar teniendo el nodo es $O(1)$, pero llegar a la posición $k$ es $O(n)$.`,R`<b>Lista doble:</b> punteros al siguiente y al anterior, se recorre en ambos sentidos.`]}
    ]);
  }});

/* ---------------- Unidad II ---------------- */
registerModule({id:'arboles', title:'Árboles BST, AVL y B', unidad:'II',
  lead:'Búsqueda en tiempo logarítmico mientras el árbol esté balanceado.',
  build(sec){
    tarjeta(sec,'Árbol binario de búsqueda',[
      R`En cada nodo, todo lo de la izquierda es menor y todo lo de la derecha es mayor. Buscar e insertar cuesta la altura del árbol: $O(\log n)$ si está balanceado y $O(n)$ si degenera en una lista (por ejemplo, insertando datos ya ordenados).`,
      {lista:[R`<b>Inorden</b> (izq, raíz, der): da los valores ordenados.`,R`<b>Preorden</b> (raíz, izq, der).`,R`<b>Postorden</b> (izq, der, raíz).`]}
    ]);
    tarjeta(sec,'AVL',[
      {f:R`FB=\text{altura}(\text{izq})-\text{altura}(\text{der})\in\{-1,0,1\}`},
      R`Si al insertar algún nodo queda con $FB=\pm2$, se rota en el más profundo de ellos:`,
      {lista:[R`<b>LL</b> (pesa a la izquierda y entró por la izquierda): rotación simple a la derecha.`,R`<b>RR</b>: rotación simple a la izquierda.`,R`<b>LR</b>: izquierda sobre el hijo y luego derecha sobre el nodo.`,R`<b>RL</b>: derecha sobre el hijo y luego izquierda sobre el nodo.`]}
    ]);
    tarjeta(sec,'Árboles B y B+',[
      R`Pensados para disco: cada nodo guarda muchas claves para que el árbol sea bajo. Con grado $t$, cada nodo tiene entre $t-1$ y $2t-1$ claves. En el B+ los datos van solo en las hojas, que están enlazadas entre sí.`
    ]);
  }});

registerModule({id:'heaps', title:'Heaps y colas de prioridad', unidad:'II',
  lead:'Un árbol binario completo guardado en un arreglo.',
  build(sec){
    tarjeta(sec,'La idea',[
      R`<b>Min-heap:</b> cada nodo es menor o igual que sus hijos, así que el mínimo está en la raíz. El <b>max-heap</b> es al revés.`,
      {f:R`\text{hijos de } i:\ 2i+1,\ 2i+2\qquad \text{padre de } i:\ \left\lfloor\tfrac{i-1}{2}\right\rfloor`},
      {nota:R`No es un BST: no hay orden entre hermanos, así que el inorden no sale ordenado.`}
    ]);
    tarjeta(sec,'Operaciones',[
      {lista:[R`<b>Insertar:</b> se agrega al final y se sube intercambiando con el padre mientras le gane (sift-up). $O(\log n)$.`,R`<b>Extraer la raíz:</b> el último pasa a la raíz y se baja intercambiando con el mejor hijo (sift-down). $O(\log n)$.`,R`<b>Ver el mínimo:</b> $O(1)$.`]},
      {nota:R`Se usa en Heapsort, Huffman, Dijkstra y Prim, siempre que haga falta sacar el menor rápido.`}
    ]);
  }});

registerModule({id:'huffman', title:'Árbol de Huffman', unidad:'II',
  lead:'Códigos cortos para los símbolos frecuentes.',
  build(sec){
    tarjeta(sec,'Construcción',[
      {lista:[R`Contar cuántas veces aparece cada símbolo.`,R`Unir los dos árboles de menor frecuencia bajo un padre con la suma.`,R`Repetir hasta que quede un solo árbol.`,R`El código de cada símbolo es el camino desde la raíz: 0 a la izquierda, 1 a la derecha.`]},
      {nota:R`Es un código prefijo: ningún código es el comienzo de otro, así que se decodifica sin ambigüedad. Con empates los códigos pueden cambiar, pero el total de bits es el mismo.`}
    ]);
    tarjeta(sec,'Ejemplo: ABRACADABRA',[
      R`Frecuencias $A=5,\ B=2,\ R=2,\ C=1,\ D=1$. Uniones: $C+D=2$, $B+R=4$, $2+4=6$, $A+6=11$.`,
      {f:R`A=0\quad C=100\quad D=101\quad B=110\quad R=111`},
      {f:R`5\cdot1+2\cdot3+2\cdot3+1\cdot3+1\cdot3=23\ \text{bits}\quad\text{contra}\quad 11\cdot8=88`}
    ]);
  }});

/* ---------------- Unidad III ---------------- */
registerModule({id:'grafos', title:'Grafos, BFS y DFS', unidad:'III',
  lead:'Cómo se representa un grafo y cómo se recorre.',
  build(sec){
    tarjeta(sec,'Representación',[
      {lista:[R`<b>Matriz de adyacencia:</b> $O(V^2)$ de memoria, saber si hay arista es $O(1)$.`,R`<b>Lista de adyacencia:</b> cada nodo guarda sus vecinos. Ocupa $O(V+E)$ y conviene en grafos con pocas aristas.`]}
    ]);
    tarjeta(sec,'Recorridos',[
      {lista:[R`<b>BFS</b> usa una <b>cola</b>: visita por niveles. En un grafo sin pesos encuentra el camino con menos aristas.`,R`<b>DFS</b> usa una <b>pila</b> o recursión: baja lo más posible y luego retrocede. Sirve para detectar ciclos y componentes.`]},
      {f:R`\text{BFS y DFS: } O(V+E)`},
      {nota:R`Los dos marcan los nodos visitados para no entrar dos veces. El orden depende del orden en que se revisan los vecinos.`}
    ]);
  }});

registerModule({id:'caminos', title:'Dijkstra, Prim y Kruskal', unidad:'III',
  lead:'Caminos mínimos y árbol de expansión mínima en grafos con pesos.',
  build(sec){
    tarjeta(sec,'Dijkstra',[
      R`Distancias mínimas desde un nodo, con pesos <b>no negativos</b>. Parte con $d[s]=0$ y el resto en $\infty$. En cada paso saca el no visitado con menor distancia y relaja a sus vecinos:`,
      {f:R`d[w]=\min\big(d[w],\ d[u]+p(u,w)\big)`},
      {nota:R`Con un min-heap cuesta $O((V+E)\log V)$. Con pesos negativos puede fallar.`}
    ]);
    tarjeta(sec,'Árbol de expansión mínima',[
      R`Conecta todos los nodos con $V-1$ aristas y el menor peso total.`,
      {lista:[R`<b>Prim:</b> hace crecer un árbol desde un nodo, agregando siempre la arista más barata que sale de él. $O(E\log V)$ con heap.`,R`<b>Kruskal:</b> ordena todas las aristas por peso y toma cada una si no forma ciclo (Union-Find). $O(E\log E)$.`]},
      {nota:R`Si los pesos son distintos, ambos dan el mismo árbol.`}
    ]);
  }});

registerModule({id:'ordenamiento', title:'Algoritmos de ordenamiento', unidad:'III',
  lead:'Comparar, mezclar o particionar.',
  build(sec){
    tarjeta(sec,'Los cuadráticos',[
      {lista:[R`<b>Burbuja:</b> compara vecinos y empuja el mayor al final en cada pasada. $O(n^2)$; estable.`,R`<b>Inserción:</b> mete cada elemento en la parte ya ordenada. $O(n)$ si ya está casi ordenado; estable.`,R`<b>Selección:</b> busca el mínimo y lo pone adelante. Siempre $O(n^2)$; no estable.`]}
    ]);
    tarjeta(sec,'Los n log n',[
      {lista:[R`<b>Mergesort:</b> divide a la mitad, ordena cada mitad y las mezcla. Siempre $O(n\log n)$; estable, pero usa $O(n)$ de memoria extra.`,R`<b>Quicksort:</b> elige un pivote y deja a la izquierda los menores y a la derecha los mayores. $O(n\log n)$ en promedio y $O(n^2)$ con mal pivote (por ejemplo, el último en un arreglo ya ordenado). In-place, no estable.`,R`<b>Heapsort:</b> arma un heap y saca la raíz $n$ veces. $O(n\log n)$; in-place, no estable.`]},
      {nota:R`Estable significa que los iguales mantienen su orden relativo. In-place significa que no usa memoria extra proporcional a $n$.`}
    ]);
  }});
})();

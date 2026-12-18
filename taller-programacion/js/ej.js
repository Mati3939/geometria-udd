/* Ejercicios de Taller de Programación. Formato en assets/app/practicar.js.
   Las salidas de los programas con lab:{traza} salen de ejecutarlos de verdad
   (herramientas/trazar.py); herramientas/revisar.mjs comprueba que coincidan. */
(()=>{
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const C=s=>'<pre class="code">'+esc(s)+'</pre>';
const K=s=>'<code>'+esc(s)+'</code>';
const T=id=>(window.TRAZAS&&window.TRAZAS[id])?window.TRAZAS[id].c:'';
/* «¿qué imprime?» de un programa trazado: la alternativa correcta es la primera */
const imprime=(id,ops,exp,ver,extra)=>Object.assign({tipo:'alt', q:'¿Qué imprime este programa?'+C(T(id)), op:ops.map(K), ok:0, exp, lab:{traza:id}, ver, salida:ops[0]},extra||{});

registrarPractica('pseudocodigo',[
  {tipo:'des', q:'Escribe en Python un programa que, dada una lista de números, cuente cuántos son pares y cuántos impares, y muestre ambos conteos.',
   pistas:['Dos contadores que parten en 0.','Recorre la lista con for y usa x % 2 == 0 para saber si es par.'],
   res:C(T('pares-impares')), exp:'Es el patrón contador: cada vuelta suma 1 al contador que corresponde. Con [3, 8, 5, 6, 10, 1] imprime 3 3. Ábrelo en el laboratorio para verlo línea a línea.',
   lab:{traza:'pares-impares'}, ver:'De pseudocódigo'},
  {tipo:'alt', q:'En pseudocódigo, ¿a qué corresponde <b>Leer n</b> en Python si n es un número entero?', op:[K('n = int(input())'),K('n = input()'),K('print(n)'),K('n = read(int)')], ok:0,
   exp:'input() siempre entrega texto; para operar con él como número hay que convertirlo con int().', ver:'De pseudocódigo'},
  {tipo:'alt', q:'En un diagrama de flujo, ¿qué figura representa una decisión?', op:['Rombo','Rectángulo','Óvalo','Paralelogramo'], ok:0,
   exp:'El rombo tiene dos salidas, verdadero y falso. El óvalo es inicio o fin y el rectángulo una acción.', ver:'Entrada, proceso'},
  {tipo:'alt', q:'¿Cómo se escribe en Python la condición «n mod 3 = 0»?', op:[K('n % 3 == 0'),K('n / 3 == 0'),K('n // 3 = 0'),K('n mod 3 == 0')], ok:0,
   exp:'% es el resto de la división. Para comparar se usa ==; un solo = asigna.', ver:'De pseudocódigo'}
]);

registrarPractica('variables',[
  imprime('division',['3 1 3.5','3.5 1 3','3 1 3','3.5 0.5 3.5'],'// es la división entera, % el resto y / la división normal, que siempre da float.','Operadores'),
  imprime('str-por-int',['33 6','6 6','33 33','TypeError'],'Multiplicar un texto por 2 lo repite: "3" * 2 es "33". int("3") convierte a número y ahí sí da 6.','Operadores'),
  imprime('alias-lista',['[1, 2, 3] True','[1, 2] False','[1, 2] True','[1, 2, 3] False'],'b = a no copia la lista: los dos nombres apuntan al mismo objeto, así que el append se ve por a.','Identidad'),
  {tipo:'alt', q:'¿Qué tipo tiene el resultado de '+K('4 / 2')+'?', op:[K('float'),K('int'),K('str'),K('bool')], ok:0,
   exp:'La división / siempre da float, aunque sea exacta: 4 / 2 es 2.0.', ver:'Operadores'},
  {tipo:'alt', q:'¿Qué pasa al ejecutar '+K('x = int("3a")')+'?', op:['Da ValueError','x queda en 3','x queda en "3a"','x queda en 0'], ok:0,
   exp:'"3a" no es un número entero válido. Para manejarlo se usa try y except ValueError.', ver:'Tipos básicos'},
  {tipo:'num', q:'¿Cuánto vale '+K('17 % 5 + 17 // 5')+'?', ok:5, tol:0,
   exp:'17 % 5 es 2 y 17 // 5 es 3: suman 5.', ver:'Operadores'}
]);

registrarPractica('control',[
  imprime('while-suma',['4 10','3 6','4 6','5 15'],'n y s van: 1 y 1, 2 y 3, 3 y 6, 4 y 10. Con s = 10 la condición s &lt; 10 es falsa y sale.','Ciclos'),
  imprime('range-paso',['1, 4 y 7, uno por línea','1, 4, 7 y 10','1 a 9','3, 6 y 9'],'range(1, 10, 3) parte en 1 y suma 3 mientras sea menor que 10: 1, 4, 7.','Ciclos'),
  imprime('break-continue',['1 2 4 5 7','1 2 3 4 5 6 7','1 2 4 5 7 8','0 1 2 4 5 7'],'continue salta los múltiplos de 3 (0, 3, 6). Con i = 8 se cumple i &gt; 7 y break termina el ciclo antes de imprimirlo.','break y continue'),
  imprime('ciclos-anidados',['3','9','6','0'],'El ciclo de adentro da 0 vueltas con i = 0, 1 con i = 1 y 2 con i = 2: en total 3.','Ciclos'),
  imprime('elif-nota',['Aprobado','Excelente','Reprobado','Aprobado y Reprobado'],'4.5 no es ≥ 6, pero sí ≥ 4. Se ejecuta solo ese bloque.','Condicionales'),
  {tipo:'des', q:'Escribe un programa que sume los números del 1 al 100 con un ciclo while y muestre el resultado.',
   pistas:['Un contador que avanza de 1 en 1 y un acumulador que parte en 0.','La condición del while es que el contador no pase de 100.'],
   res:C('i = 1\nsuma = 0\nwhile i <= 100:\n    suma += i\n    i += 1\nprint(suma)   # 5050'), exp:'Si se olvida i += 1 el ciclo no termina nunca.', ver:'Ciclos'}
]);

registrarPractica('listas',[
  imprime('lista-metodos',['[5, 9, 3, 8] 1','[5, 9, 3, 8, 1] 1','[9, 5, 3, 8] 1','[5, 3, 8, 9] 8'],'append deja [5, 3, 8, 1], insert(1, 9) pone el 9 en la posición 1 y pop() saca el último, que es el 1.','Métodos'),
  imprime('slicing',['[1, 2, 3] [5, 4] 4','[1, 2, 3, 4] [5, 4] 4','[1, 2, 3] [0, 1] 5','[2, 3, 4] [5, 4] 4'],'L[1:4] no incluye la posición 4. L[::-1] da vuelta la lista y [:2] toma los dos primeros. L[-2] es el penúltimo.','Índices y rebanadas'),
  imprime('max-promedio',['7.0 5.625','7.0 5.5','5.5 5.625','7.0 22.5'],'mayor parte en el primero y se reemplaza cuando aparece uno más grande. La suma es 22.5 y hay 4 notas.','Recorrer'),
  imprime('comprension',['[1, 9]','[0, 4, 16]','[1, 9, 25]','[0, 1, 4, 9, 16]'],'Solo entran los x impares de 0 a 4 (1 y 3) y se elevan al cuadrado.','Recorrer'),
  imprime('sort-sorted',['[3, 2, 1] [1, 2, 3]','[1, 2, 3] [1, 2, 3]','[3, 2, 1] [3, 2, 1]','None [1, 2, 3]'],'sorted devuelve una lista nueva sin tocar L. Después sort(reverse=True) ordena L de mayor a menor.','Métodos'),
  {tipo:'des', q:'Escribe una función <code>promedio(notas)</code> que devuelva el promedio de una lista, sin usar sum ni len.',
   pistas:['Necesitas un acumulador para la suma y un contador para la cantidad.'],
   res:C('def promedio(notas):\n    suma = 0\n    cantidad = 0\n    for n in notas:\n        suma += n\n        cantidad += 1\n    return suma / cantidad'), exp:'Con una lista vacía dividiría por cero: se puede revisar antes con if cantidad == 0.', ver:'Recorrer'}
]);

registrarPractica('diccionarios',[
  imprime('dic-basico',["{'a': 6, 'b': 2} 0","{'a': 1, 'b': 2} 0","{'a': 6, 'b': 2} None","KeyError"],'d["b"] = 2 inserta, d["a"] += 5 actualiza y get devuelve el valor por defecto 0 porque "c" no existe.','Diccionarios'),
  imprime('contar-letras',["{'b': 1, 'a': 3, 'n': 2}","{'b': 1, 'a': 1, 'n': 1}","{'banana': 1}","{'a': 3, 'n': 2}"],'Es el patrón para contar: get(letra, 0) da 0 la primera vez y después el conteo que lleva.','Diccionarios'),
  imprime('sets',['{2, 3} {1} 4','{2, 3} {1, 4} 4','{1, 2, 3, 4} {1} 6','{2, 3} {4} 4'],'& es la intersección, - deja lo que está en A y no en B, y la unión tiene 4 elementos.','Sets'),
  imprime('tuplas',['2 3 3','1 3 3','2 1 3','TypeError'],'El desempaquetado asigna a = 1, b = 2, c = 3. t[-1] es el último.','Tuplas'),
  imprime('ramos-comun',["{'Física'}","{'Cálculo', 'Física', 'Química'}","{'Cálculo', 'Química'}","set()"],'La intersección de los dos sets deja solo el ramo que comparten.','Sets'),
  {tipo:'alt', q:'¿Qué pasa con '+K('t = (1, 2, 3)')+' y después '+K('t[0] = 9')+'?', op:['TypeError: una tupla no se puede modificar','t queda (9, 2, 3)','t queda (1, 2, 3, 9)','No pasa nada'], ok:0,
   exp:'Las tuplas son inmutables. Para cambiarla hay que crear otra: t = (9,) + t[1:].', ver:'Tuplas'}
]);

registrarPractica('strings',[
  imprime('string-indices',['P mar PRO 9','P ram PRO 9','P mar Pro 9','r mar PRO 8'],'s[-3:] son los tres últimos caracteres y upper()[:3] los tres primeros en mayúscula.','Índices y métodos'),
  imprime('split-join',['3 hola-mundo-cruel','16 hola-mundo-cruel','3 hola mundo cruel','1 h-o-l-a'],'split() sin argumento corta por espacios y join pega con el separador.','split, join'),
  imprime('vocales',['5','4','6','10'],'Las vocales de "Murcielago" son u, i, e, a, o. lower() hace que una mayúscula también cuente.','Índices y métodos'),
  imprime('fstring',['Ana tiene 6 ramos','{nombre} tiene {n * 2} ramos','Ana tiene 3 * 2 ramos','Ana tiene 33 ramos'],'Dentro de las llaves de un f-string se evalúa la expresión.','split, join'),
  {tipo:'des', q:'Escribe una función <code>es_palindromo(s)</code> que diga si un texto se lee igual al derecho y al revés, sin importar mayúsculas.',
   pistas:['s[::-1] da vuelta el texto.','Pasa todo a minúscula antes de comparar.'],
   res:C('def es_palindromo(s):\n    s = s.lower()\n    return s == s[::-1]'), exp:'es_palindromo("Ana") devuelve True.', ver:'Índices y métodos'}
]);

registrarPractica('funciones',[
  imprime('defecto',['4.0 10.0','4 10','8.0 20.0','TypeError'],'area(4) usa h = 2: 4·2/2 = 4.0. area(4, 5) da 10.0. Siempre float por la división /.','Definir y llamar'),
  imprime('alcance',['10 5','10 10','5 5','5 10'],'La x de adentro es otra variable, local a f. La x de afuera sigue valiendo 5.','Alcance'),
  imprime('return-print',['6 y luego None','6 y luego 6','None','6'],'doble imprime 6 pero no tiene return, así que devuelve None.','Definir y llamar'),
  imprime('mutar-lista',['[1, 0]','[1]','[0]','None'],'La función recibe el mismo objeto lista y append lo cambia: el cambio se ve afuera.','Alcance'),
  {tipo:'des', q:'Escribe una función <code>mayor_y_menor(L)</code> que devuelva el mayor y el menor de una lista, en ese orden.',
   pistas:['Una función puede devolver dos valores separados por coma (una tupla).'],
   res:C('def mayor_y_menor(L):\n    mayor = menor = L[0]\n    for x in L:\n        if x > mayor:\n            mayor = x\n        if x < menor:\n            menor = x\n    return mayor, menor\n\nm, n = mayor_y_menor([4, 9, 1])   # 9, 1'), ver:'Definir y llamar'}
]);

registrarPractica('recursion',[
  imprime('potencia',['32','10','25','64'],'2·2·2·2·2·1 = 32. Mira en el laboratorio cómo se apilan las llamadas y cómo vuelven.','Las dos partes'),
  imprime('suma-digitos',['22','4729','9','20'],'9 + 2 + 7 + 4 = 22: n % 10 es el último dígito y n // 10 le quita ese dígito.','Las dos partes'),
  imprime('suma-hasta',['10','4','0','15'],'f(4) = f(3) + 4 = … = 0 + 1 + 2 + 3 + 4.','La pila'),
  {tipo:'num', q:'¿Cuántas veces se llama la función en total al ejecutar '+K('potencia(2, 5)')+' (contando la primera)?', ok:6, tol:0,
   exp:'Se llama con exp = 5, 4, 3, 2, 1 y 0: seis llamadas. La última es el caso base.', lab:{traza:'potencia'}, ver:'La pila'},
  {tipo:'des', q:'Escribe una función recursiva <code>factorial(n)</code>.',
   pistas:['Caso base: factorial(0) = 1.','Caso recursivo: n · factorial(n − 1).'],
   res:C('def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)'), exp:'factorial(5) es 120.', ver:'Las dos partes'}
]);

registrarPractica('archivos',[
  imprime('archivo-notas',['11.7','5.56.2','11','Error: el archivo no existe'],'Primero se escribe el archivo con dos líneas y después se lee línea por línea; float ignora el salto de línea.','Archivos'),
  imprime('math',['4.0 2','4 3','4.0 3','16 2'],'sqrt siempre da float y floor redondea hacia abajo.','Módulos'),
  imprime('csv-linea',['Ana 7.0','Ana 6.5','Ana;6.5;Física 7.0','TypeError'],'split(";") separa en tres partes; la nota viene como texto y float la convierte.','Archivos'),
  {tipo:'alt', q:'¿Qué modo de '+K('open')+' agrega al final del archivo sin borrar lo que había?', op:[K('"a"'),K('"w"'),K('"r"'),K('"x"')], ok:0,
   exp:'"w" borra el contenido anterior y "r" solo lee.', ver:'Archivos'},
  {tipo:'des', q:'Escribe un programa que lea el archivo <code>notas.txt</code> (una nota por línea) y muestre el promedio.',
   pistas:['Recorre el archivo con for linea in f.','Convierte cada línea con float y cuenta cuántas hay.'],
   res:C('suma = 0\ncantidad = 0\nwith open("notas.txt") as f:\n    for linea in f:\n        suma += float(linea)\n        cantidad += 1\nprint(suma / cantidad)'), ver:'Archivos'}
]);

registrarPractica('excepciones-poo',[
  imprime('try-finally',['no es número y luego fin','listo y luego fin','no es número','ValueError'],'int("3a") falla antes de llegar a print("listo"); salta al except. finally se ejecuta siempre.','Excepciones'),
  imprime('try-else',['cero','ok','cero y luego ok','ZeroDivisionError'],'else solo corre si no hubo error, y aquí sí lo hubo.','Excepciones'),
  imprime('reintento',['inválido, inválido y luego 7','7','inválido y luego 7','inválido, inválido, inválido'],'"abc" falla al convertir y "-2" se rechaza con raise. "7" pasa y break sale del ciclo.','Excepciones'),
  imprime('clase-cuenta',['150 False','-50 True','150 True','100 False'],'El depósito deja 150 y el giro de 200 no se hace porque supera el saldo.','Clases'),
  imprime('herencia',['... guau','guau guau','... ...','AttributeError'],'Perro reemplaza el método sonido; Animal conserva el suyo.','Herencia'),
  {tipo:'des', q:'Agrega a la clase <code>Cuenta</code> un método <code>transferir(self, otra, monto)</code> que pase dinero a otra cuenta solo si hay saldo.',
   pistas:['Puedes reutilizar girar y depositar.'],
   res:C('def transferir(self, otra, monto):\n    if self.girar(monto):\n        otra.depositar(monto)\n        return True\n    return False'), lab:{traza:'clase-cuenta'}, ver:'Clases'}
]);
})();

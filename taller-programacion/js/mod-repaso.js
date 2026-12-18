/* Repaso de Taller de Programación (Python). {cod:'…'} es un bloque de código. */
(()=>{

/* ---------------- Unidad I · Fundamentos ---------------- */
registerModule({id:'pseudocodigo', title:'Pseudocódigo y algoritmos', unidad:'I',
  lead:'Pensar el programa antes de escribirlo: entrada, proceso y salida.',
  build(sec){
    tarjeta(sec,'Entrada, proceso y salida',[
      'Un algoritmo es una lista finita de pasos. Antes de programar se escribe qué datos entran, qué se hace con ellos y qué se muestra.',
      {cod:'Leer n\nSi n mod 2 = 0 Entonces\n    Escribir "par"\nSino\n    Escribir "impar"\nFinSi'},
      {nota:'El diagrama de flujo es lo mismo dibujado: óvalo para inicio y fin, rombo para las decisiones, rectángulo para las acciones.'}
    ]);
    tarjeta(sec,'De pseudocódigo a Python',[
      {lista:['<b>Leer</b> → <code>input()</code>, que siempre entrega texto: <code>int(input())</code> si es número.','<b>Escribir</b> → <code>print()</code>.','<b>Si / Sino</b> → <code>if</code> / <code>else</code>, con dos puntos y sangría.','<b>Mientras</b> → <code>while</code>; <b>Para</b> → <code>for</code> con <code>range</code>.','<b>mod</b> → <code>%</code>.']}
    ]);
  }});

registerModule({id:'variables', title:'Variables y tipos de datos', unidad:'I',
  lead:'int, float, str y bool, operadores y conversiones.',
  build(sec){
    tarjeta(sec,'Tipos básicos',[
      {cod:'n = 7          # int\nx = 3.5        # float\ns = "hola"     # str\nok = n > 5     # bool: True'},
      {nota:'type(x) dice el tipo. int("3") convierte texto a número y str(3) número a texto. int("3a") da ValueError.'}
    ]);
    tarjeta(sec,'Operadores',[
      {cod:'7 / 2    # 3.5  división normal (siempre float)\n7 // 2   # 3    división entera\n7 % 2    # 1    resto\n2 ** 3   # 8    potencia'},
      {nota:'Con texto: "ab" + "c" es "abc" y "ab" * 2 es "abab". Sumar texto con número da TypeError.'}
    ]);
    tarjeta(sec,'Identidad, tipo y valor',[
      'Una variable es un nombre que apunta a un objeto. Dos nombres pueden apuntar al mismo objeto: si es una lista y se modifica por uno, se ve por el otro.',
      {cod:'a = [1, 2]\nb = a          # mismo objeto\nb.append(3)    # a también es [1, 2, 3]\na is b         # True: es el mismo\na == [1, 2, 3] # True: mismo valor'},
      {nota:'Para una copia independiente: b = a.copy() o b = a[:].'}
    ]);
  }});

registerModule({id:'control', title:'Estructuras de control', unidad:'I',
  lead:'if, elif y else; ciclos for y while; break y continue.',
  build(sec){
    tarjeta(sec,'Condicionales',[
      {cod:'if nota >= 6:\n    print("Excelente")\nelif nota >= 4:\n    print("Aprobado")\nelse:\n    print("Reprobado")'},
      {nota:'Se revisan en orden y se ejecuta solo el primer bloque cuya condición es verdadera.'}
    ]);
    tarjeta(sec,'Ciclos',[
      {cod:'for i in range(1, 10, 3):   # 1, 4, 7\n    print(i)\n\nwhile s < 10:\n    n += 1\n    s += n'},
      {nota:'range(a, b, p) parte en a, avanza de p en p y no incluye b. Un while necesita que algo cambie dentro para que termine.'}
    ]);
    tarjeta(sec,'break y continue',[
      {lista:['<code>break</code> sale del ciclo de inmediato.','<code>continue</code> salta al siguiente paso del ciclo.','Patrón acumulador: una variable que parte en 0 y suma en cada vuelta.','Patrón contador: suma 1 cada vez que se cumple una condición.']}
    ]);
  }});

/* ---------------- Unidad II · Estructuras de datos ---------------- */
registerModule({id:'listas', title:'Listas', unidad:'II',
  lead:'Índices, rebanadas, métodos y listas por comprensión.',
  build(sec){
    tarjeta(sec,'Índices y rebanadas',[
      {cod:'L = [0, 1, 2, 3, 4, 5]\nL[0]      # 0\nL[-1]     # 5\nL[1:4]    # [1, 2, 3]  (no incluye el 4)\nL[::-1]   # [5, 4, 3, 2, 1, 0]'}
    ]);
    tarjeta(sec,'Métodos',[
      {cod:'L.append(x)      # agrega al final\nL.insert(i, x)   # agrega en la posición i\nL.pop()          # saca y devuelve el último\nL.pop(i)         # saca el de la posición i\nL.remove(x)      # saca la primera aparición de x\nL.index(x)       # posición de x\nL.sort()         # ordena la misma lista\nsorted(L)        # devuelve una lista nueva ordenada'},
      {nota:'sort() devuelve None: escribir L = L.sort() deja L en None.'}
    ]);
    tarjeta(sec,'Recorrer y comprensión',[
      {cod:'for x in L:              # cada elemento\nfor i in range(len(L)):  # cada posición\n\ncuadrados = [x ** 2 for x in range(5) if x % 2 == 1]   # [1, 9]'}
    ]);
  }});

registerModule({id:'diccionarios', title:'Diccionarios, tuplas y sets', unidad:'II',
  lead:'Pares clave-valor, tuplas inmutables y conjuntos sin repetidos.',
  build(sec){
    tarjeta(sec,'Diccionarios',[
      {cod:'d = {"a": 1}\nd["b"] = 2          # inserta\nd["a"] += 5         # actualiza\nd.get("c", 0)       # 0 si no existe\nfor k, v in d.items():\n    print(k, v)'},
      {nota:'d["c"] con una clave que no existe da KeyError; get no. Patrón para contar: c[x] = c.get(x, 0) + 1.'}
    ]);
    tarjeta(sec,'Tuplas',[
      {cod:'t = (1, 2, 3)\na, b, c = t      # desempaquetar\n# t[0] = 9  -> TypeError: no se puede modificar'},
      {nota:'Son útiles para devolver varios valores de una función: return minimo, maximo.'}
    ]);
    tarjeta(sec,'Sets',[
      {cod:'A = {1, 2, 3}; B = {2, 3, 4}\nA & B   # {2, 3}  intersección\nA | B   # {1, 2, 3, 4}  unión\nA - B   # {1}  diferencia\nset([1, 1, 2])   # {1, 2}: quita repetidos'},
      {nota:'Un set no tiene orden ni índices. Un set vacío se escribe set(), porque {} es un diccionario vacío.'}
    ]);
  }});

registerModule({id:'strings', title:'Strings', unidad:'II',
  lead:'Índices, métodos de texto, split, join y f-strings.',
  build(sec){
    tarjeta(sec,'Índices y métodos',[
      {cod:'s = "Programar"\ns[0]       # "P"\ns[-3:]     # "mar"\ns.upper()  # "PROGRAMAR"\ns.lower(), s.strip(), s.replace("a", "o"), s.count("r")'},
      {nota:'Los strings son inmutables: los métodos devuelven un texto nuevo.'}
    ]);
    tarjeta(sec,'split, join y formato',[
      {cod:'"hola mundo".split()          # ["hola", "mundo"]\n"Ana;6.5".split(";")          # ["Ana", "6.5"]\n"-".join(["a", "b"])          # "a-b"\nf"{nombre} tiene {n * 2} ramos"'}
    ]);
    tarjeta(sec,'Comparar estructuras',[
      {lista:['<b>Lista</b> [ ]: ordenada, modificable, permite repetidos.','<b>Tupla</b> ( ): ordenada, no modificable.','<b>Set</b> { }: sin orden, sin repetidos.','<b>Diccionario</b> {k: v}: se busca por clave.','<b>String</b> " ": secuencia de caracteres, no modificable.']}
    ]);
  }});

/* ---------------- Unidad III · Funciones, archivos y objetos ---------------- */
registerModule({id:'funciones', title:'Funciones', unidad:'III',
  lead:'Definir funciones, parámetros por defecto, return y alcance de las variables.',
  build(sec){
    tarjeta(sec,'Definir y llamar',[
      {cod:'def area(b, h=2):\n    return b * h / 2\n\narea(4)      # 4.0  (usa h=2)\narea(4, 5)   # 10.0'},
      {nota:'Una función sin return devuelve None. print muestra en pantalla pero no devuelve nada.'}
    ]);
    tarjeta(sec,'Alcance',[
      'Las variables creadas dentro de una función son locales: desaparecen al terminar y no cambian las de afuera con el mismo nombre.',
      {cod:'x = 5\ndef f():\n    x = 10      # otra x, local\n    return x\nf(), x        # (10, 5)'},
      {nota:'Pero si se pasa una lista y la función la modifica con append, el cambio se ve afuera: es el mismo objeto.'}
    ]);
  }});

registerModule({id:'recursion', title:'Recursión', unidad:'III',
  lead:'Funciones que se llaman a sí mismas: caso base y caso recursivo.',
  build(sec){
    tarjeta(sec,'Las dos partes',[
      {cod:'def potencia(base, exp):\n    if exp == 0:            # caso base\n        return 1\n    return base * potencia(base, exp - 1)   # caso recursivo'},
      {nota:'Sin caso base, o si el caso recursivo no se acerca a él, la función se llama sin fin (RecursionError).'}
    ]);
    tarjeta(sec,'La pila de llamadas',[
      'Cada llamada queda esperando el resultado de la siguiente. Cuando se llega al caso base, los resultados vuelven en orden inverso.',
      {cod:'potencia(2, 3) = 2 * potencia(2, 2)\n               = 2 * 2 * potencia(2, 1)\n               = 2 * 2 * 2 * potencia(2, 0)\n               = 2 * 2 * 2 * 1 = 8'}
    ]);
  }});

registerModule({id:'archivos', title:'Módulos y archivos', unidad:'III',
  lead:'import, módulos propios y leer o escribir archivos de texto.',
  build(sec){
    tarjeta(sec,'Módulos',[
      {cod:'import math\nmath.sqrt(16)          # 4.0\nfrom random import randint\nrandint(1, 6)'},
      {nota:'Un módulo propio es un archivo .py en la misma carpeta: import utilidades y después utilidades.mi_funcion().'}
    ]);
    tarjeta(sec,'Archivos',[
      {cod:'with open("notas.txt", "w") as f:   # "w" escribe (borra lo anterior)\n    f.write("5.5\\n")\n\nwith open("notas.txt") as f:        # "r" lee (por defecto)\n    for linea in f:\n        nota = float(linea)'},
      {nota:'"a" agrega al final sin borrar. with cierra el archivo solo. Cada línea leída trae su salto de línea: strip() lo quita.'}
    ]);
  }});

registerModule({id:'excepciones-poo', title:'Excepciones y objetos', unidad:'III',
  lead:'try y except para errores esperables, y clases con atributos y métodos.',
  build(sec){
    tarjeta(sec,'Excepciones',[
      {cod:'try:\n    n = int(texto)\nexcept ValueError:\n    print("no es número")\nelse:\n    print("ok")       # solo si no hubo error\nfinally:\n    print("fin")      # siempre'},
      {nota:'Errores típicos: ValueError (conversión), ZeroDivisionError, IndexError, KeyError, TypeError. raise lanza uno a propósito.'}
    ]);
    tarjeta(sec,'Clases',[
      {cod:'class Cuenta:\n    def __init__(self, saldo=0):\n        self.saldo = saldo        # atributo\n    def depositar(self, monto):   # método\n        self.saldo += monto\n\nc = Cuenta(100)\nc.depositar(50)'},
      {nota:'self es el objeto que llama al método. __init__ se ejecuta al crear el objeto.'}
    ]);
    tarjeta(sec,'Herencia',[
      {cod:'class Perro(Animal):\n    def sonido(self):        # reemplaza el de Animal\n        return "guau"'},
      {nota:'La clase hija tiene todo lo de la madre y puede reemplazar métodos. super().__init__(...) llama al constructor de la madre.'}
    ]);
  }});
})();

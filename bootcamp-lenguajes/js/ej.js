/* Ejercicios del Bootcamp de Lenguajes. Formato en assets/app/practicar.js. */
(()=>{
const R=String.raw;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const C=s=>'<pre class="code">'+esc(s)+'</pre>';
const K=s=>'<code>'+esc(s)+'</code>';

/* ---------------- Unidad I ---------------- */
registrarPractica('compilacion',[
  {tipo:'alt', q:'¿Qué diferencia hay entre C++ y Python al ejecutar un programa?', op:['C++ se compila entero antes de correr; Python se interpreta línea a línea','Los dos se compilan a un binario','Python se compila y C++ se interpreta','No hay diferencia, solo cambia la sintaxis'], ok:0,
   exp:'Por eso en C++ muchos errores aparecen al compilar, y en Python recién cuando la ejecución llega a la línea con el error.', ver:'C++ frente a Python'},
  {tipo:'alt', q:'¿Qué imprime este programa en C si opcion vale 1?'+C(`switch (opcion) {
    case 1: printf("A");
    case 2: printf("B"); break;
    case 3: printf("C");
}`), op:[K('AB'),K('A'),K('ABC'),K('B')], ok:0,
   exp:'El case 1 no tiene break: sigue con el case 2 (fallthrough) y se detiene en su break.', ver:'Control de flujo en C'},
  {tipo:'alt', q:'¿Cuántas veces se ejecuta el cuerpo si n vale 10 al comenzar?'+C(`do {
    printf("hola\\n");
    n++;
} while (n < 5);`), op:['Una vez','Ninguna','Cinco veces','Infinitas'], ok:0,
   exp:'do-while evalúa la condición después del cuerpo: siempre corre al menos una vez. Con while normal no correría nunca.', ver:'Control de flujo en C'},
  {tipo:'alt', q:'¿Qué falla en scanf("%d", edad); si edad es un int?', op:['Falta &: scanf necesita la dirección donde guardar','Falta el tipo de dato','Debería ser %f','Nada, está bien'], ok:0,
   exp:'scanf escribe en una dirección. Sin & le pasa el valor de edad como si fuera una dirección, y escribe en un lugar inválido.', ver:'Control de flujo en C'},
  {tipo:'alt', q:'En C++, el usuario escribe Ana María y el programa hace cin >> nombre. ¿Qué queda en nombre?', op:[K('"Ana"'),K('"Ana María"'),K('"María"'),K('""')], ok:0,
   exp:'cin >> corta en el primer espacio. Para leer la línea completa se usa getline(cin, nombre).', ver:'C++ frente a Python'},
  {tipo:'num', q:'¿Qué imprime este programa en C?'+C(`int suma = 7;
float promedio = suma / 2;
printf("%.1f", promedio);`), ok:3, tol:0.001,
   pistas:['¿De qué tipo son suma y 2?'], pasos:[{tex:R`7\ /\ 2=3\ \text{(división entera)}\ \Rightarrow\ 3{,}0`, nota:'La división entre enteros se hace antes de guardar en float. Con (float)suma / 2 daría 3,5.'}], ver:'Control de flujo en C'}
]);

registrarPractica('punteros',[
  {tipo:'alt', q:'¿Qué imprime?'+C(`int x = 10;
int* p = &x;
*p = 20;
cout << x;`), op:[K('20'),K('10'),K('la dirección de x'),K('Error de compilación')], ok:0,
   exp:'p guarda la dirección de x, y *p = 20 escribe en esa dirección: cambia x.', ver:'Lo básico', lab:{modo:'memoria', prog:'puntero'}},
  {tipo:'alt', q:'¿Qué imprime?'+C(`void cambiar(int a) { a = 99; }
int main() {
    int x = 5;
    cambiar(x);
    cout << x;
}`), op:[K('5'),K('99'),K('0'),K('Error')], ok:0,
   exp:'a es una copia de x en otro marco de la pila. Cambiar la copia no toca x.', ver:'Lo básico', lab:{modo:'memoria', prog:'swap'}},
  {tipo:'alt', q:'¿Qué imprime ahora, con referencia?'+C(`void cambiar(int& a) { a = 99; }
int main() {
    int x = 5;
    cambiar(x);
    cout << x;
}`), op:[K('99'),K('5'),K('0'),K('Error')], ok:0,
   exp:'int& a es otro nombre para x, no una copia.', ver:'Lo básico', lab:{modo:'memoria', prog:'referencia'}},
  {tipo:'des', q:'Escribe intercambiar(int* a, int* b) que intercambie los valores de dos variables, y muestra cómo se llama desde main con x = 5 e y = 9.',
   pistas:['Necesitas una variable temporal.','Dentro de la función se trabaja con *a y *b.','Al llamar se pasan las direcciones: &x y &y.'],
   res:C(`void intercambiar(int* a, int* b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}
int main() {
    int x = 5, y = 9;
    intercambiar(&x, &y);
    cout << x << " " << y;   // 9 5
}`), exp:'Con int a, int b (por valor) el intercambio se perdería al volver. En el laboratorio está el mismo caso paso a paso.', ver:'Lo básico', lab:{modo:'memoria', prog:'swap'}},
  {tipo:'alt', q:'¿Qué problema tiene este código?'+C(`int* p = new int(7);
delete p;
cout << *p;`), op:['Lee memoria ya liberada: p es un puntero colgante','Fuga de memoria','Ninguno, imprime 7','Error de compilación por delete'], ok:0,
   exp:'Después de delete la memoria ya no es de p, aunque p siga guardando la dirección. El resultado no está definido. Conviene dejar p = nullptr.', ver:'Pila y montón', lab:{modo:'memoria', prog:'heap'}},
  {tipo:'alt', q:'¿Qué imprime?'+C(`void duplicar(int arr[], int n) {
    for (int i = 0; i < n; i++) arr[i] *= 2;
}
int main() {
    int v[3] = {1, 2, 3};
    duplicar(v, 3);
    cout << v[0] + v[1] + v[2];
}`), op:[K('12'),K('6'),K('2'),K('Error')], ok:0,
   exp:'Un arreglo como parámetro es un puntero a su primer elemento: la función cambia v a {2, 4, 6}, que suma 12.', ver:'Lo básico', lab:{modo:'memoria', prog:'arreglo'}},
  {tipo:'alt', q:'¿Qué pasa si una función hace new en un ciclo y nunca hace delete?', op:['Fuga de memoria: el montón se va llenando','Nada, la memoria se libera al salir de la función','Error de compilación','Puntero colgante'], ok:0,
   exp:'Lo de la pila se libera solo, pero lo del montón dura hasta el delete. Si se pierde la dirección, ya no hay forma de liberarlo.', ver:'Pila y montón'}
]);

registrarPractica('clases-cpp',[
  {tipo:'alt', q:'¿Qué pasa con p.nombre = "Beto"; desde main?'+C(`class Persona {
    string nombre;
public:
    Persona(string n) : nombre(n) {}
};`), op:['No compila: nombre es private por defecto','Funciona y cambia el nombre','Funciona pero no cambia nada','Error al ejecutar'], ok:0,
   exp:'En class, lo que va antes de cualquier public es private. Habría que agregar un setter o un método.', ver:'Una clase'},
  {tipo:'alt', q:'¿Para qué sirve this-> en este constructor?'+C(`Persona(string nombre, int edad) {
    this->nombre = nombre;
    this->edad = edad;
}`), op:['Para distinguir el atributo del parámetro con el mismo nombre','Para crear un objeto nuevo','Para que el atributo sea público','Para llamar al constructor del padre'], ok:0,
   exp:'Sin this->, nombre = nombre asigna el parámetro a sí mismo y el atributo queda sin valor.', ver:'Una clase'},
  {tipo:'alt', q:'¿Qué significa const en int getEdad() const?', op:['Que el método no modifica el objeto','Que devuelve una constante','Que el atributo edad es constante','Que el método no se puede sobrescribir'], ok:0,
   exp:'Así se puede llamar también sobre un const Persona&.', ver:'Una clase'},
  {tipo:'alt', q:'Dos archivos incluyen Gamer.h y aparece «redefinición de class Gamer». ¿Qué falta?', op:[K('#ifndef GAMER_H / #define GAMER_H / #endif'),K('#include "Gamer.cpp"'),K('using namespace std;'),K('Un Makefile')], ok:0,
   exp:'Las guardas de inclusión hacen que el contenido del header se procese una sola vez. Incluir el .cpp empeora el problema.', ver:'Headers y Makefile'},
  {tipo:'alt', q:'¿Cuándo es obligatoria la lista de inicialización (: nombre(n)) en un constructor?', op:['Cuando hay atributos const o referencias','Siempre','Nunca, es solo estilo','Cuando la clase hereda'], ok:0,
   exp:'Un atributo const o una referencia no se puede asignar en el cuerpo: tiene que nacer con su valor.', ver:'Una clase'},
  {tipo:'alt', q:'¿Cómo se define fuera de la clase el método agregar de Gamer?', op:[K('void Gamer::agregar(const Videojuego& j) { ... }'),K('void agregar(const Videojuego& j) { ... }'),K('Gamer.agregar(const Videojuego& j) { ... }'),K('void Gamer->agregar(const Videojuego& j) { ... }')], ok:0,
   exp:'Gamer:: le dice al compilador a qué clase pertenece el método.', ver:'Headers y Makefile'}
]);

registrarPractica('stl',[
  {tipo:'alt', q:'¿Qué devuelve get<1>(t) si t = make_tuple(3, 6)?', op:[K('6'),K('3'),K('(3, 6)'),K('Error: la tupla parte en 1')], ok:0,
   exp:'Las tuplas se leen por posición desde 0: get<0> da 3 y get<1> da 6.', ver:'Lo que se usa'},
  {tipo:'alt', q:'Player está declarada dentro de Game. ¿Cómo se nombra desde main?', op:[K('Game::Player'),K('Player'),K('Game.Player'),K('Game->Player')], ok:0,
   exp:'Una clase anidada vive en el ámbito de la clase que la contiene.', ver:'Lo que se usa'},
  {tipo:'alt', q:'¿Qué diferencia hay entre jugadores.push_back(Player("Ana")) y jugadores.emplace_back("Ana")?', op:['emplace_back construye el objeto dentro del vector y se ahorra una copia','push_back es más rápido','emplace_back agrega al principio','No hay ninguna diferencia'], ok:0,
   exp:'push_back recibe un objeto ya construido y lo mueve o copia; emplace_back recibe los argumentos del constructor.', ver:'Lo que se usa'},
  {tipo:'des', q:'Agrega a Player un método suma_dados() que devuelva la suma de su vector<int> dados.',
   pistas:['Recorre el vector con un for por rango.','Como solo lee, puede ser const.'],
   res:C(`int suma_dados() const {
    int total = 0;
    for (int d : dados) total += d;
    return total;
}`), exp:'for (int d : dados) recorre cada elemento sin manejar índices.', ver:'Lo que se usa'}
]);

/* ---------------- Unidad II ---------------- */
registrarPractica('java-herencia',[
  {tipo:'alt', q:'¿Qué imprime?'+C(`class Animal { String hablar() { return "..."; } }
class Perro extends Animal { String hablar() { return "Guau"; } }

Animal a = new Perro();
System.out.println(a.hablar());`), op:[K('Guau'),K('...'),K('Error de compilación'),K('null')], ok:0,
   exp:'En Java los métodos de instancia son virtuales: manda el objeto real, que es un Perro.', ver:'Herencia', lab:{modo:'poli', leng:'java', obj:'Perro', dec:'Animal'}},
  {tipo:'alt', q:'Empleado solo tiene el constructor Empleado(String nombre). ¿Qué pasa con esta clase?'+C(`class Gerente extends Empleado {
    public Gerente(String nombre) {
        System.out.println("Nuevo gerente");
    }
}`), op:['No compila: falta super(nombre) como primera línea','Compila y deja el nombre en null','Compila y llama solo a Empleado()','Error al ejecutar'], ok:0,
   exp:'Sin super(...) explícito, Java intenta llamar a Empleado(), que no existe.', ver:'Herencia'},
  {tipo:'alt', q:'Con Empleado e = new Gerente("Laura"), ¿qué pasa con e.asignarPresupuesto() si ese método solo existe en Gerente?', op:['No compila: para el compilador, e es un Empleado','Funciona porque el objeto es un Gerente','Lanza NullPointerException','Llama a un método vacío de Empleado'], ok:0,
   exp:'El tipo declarado decide qué se puede llamar. Haría falta ((Gerente) e).asignarPresupuesto().', ver:'Herencia'},
  {tipo:'alt', q:'¿Para qué sirve @Override?', op:['Para que el compilador avise si el método no sobrescribe nada del padre','Para que el método sea virtual','Para llamar al método del padre','Para que el método sea estático'], ok:0,
   exp:'Si hay un error en el nombre o los parámetros, sin @Override se crearía un método nuevo sin aviso.', ver:'Herencia'}
]);

registrarPractica('java-colecciones',[
  {tipo:'alt', q:'¿Qué pasa con Integer.parseInt("veinte")?', op:['Lanza NumberFormatException','Devuelve 0','Devuelve 20','Devuelve null'], ok:0,
   exp:'Por eso se envuelve en try/catch cuando el texto viene de un JTextField o de Scanner.', ver:'Colecciones y excepciones'},
  {tipo:'alt', q:'Se lee la edad con nextInt() y después el nombre con nextLine(). ¿Qué queda en el nombre?', op:['Un texto vacío','El nombre que escribió el usuario','La edad como texto','Lanza una excepción'], ok:0,
   exp:'nextInt() no consume el salto de línea, y nextLine() lee lo que queda de esa línea: nada. Lo seguro es leer todo con nextLine() y convertir con parseInt.', ver:'Colecciones y excepciones'},
  {tipo:'alt', q:'¿Por qué conviene StringBuilder para armar un texto en un ciclo de 10.000 vueltas?', op:['Los String son inmutables: con + se crea uno nuevo en cada vuelta','StringBuilder es más fácil de escribir','Con + no se puede concatenar en un ciclo','StringBuilder ordena el texto'], ok:0,
   exp:'StringBuilder modifica el mismo objeto y al final se pasa a String con toString().', ver:'Colecciones y excepciones'},
  {tipo:'alt', q:'Un programa de Swing compila, pero la ventana nunca aparece. ¿Qué falta probablemente?', op:[K('frame.setVisible(true);'),K('frame.setLayout(null);'),K('btn.setBounds(...);'),K('import java.util.*;')], ok:0,
   exp:'Un JFrame nace oculto.', ver:'Swing'},
  {tipo:'num', q:'¿Cuántos elementos tiene la lista al final?'+C(`ArrayList<Integer> l = new ArrayList<>();
for (int i = 0; i < 5; i++) l.add(i);
l.remove(0);
l.add(10);`), ok:5, tol:0.001,
   pistas:['Agrega 5, quita 1 y agrega 1.'], pasos:[{tex:R`5-1+1=5`, nota:'La lista queda [1, 2, 3, 4, 10].'}], ver:'Colecciones y excepciones'}
]);

registrarPractica('csharp',[
  {tipo:'alt', q:'¿Qué imprime?'+C(`Figura f = new Rectangulo(4, 6);
Console.WriteLine(f.CalcularArea());`)+'Figura tiene public virtual double CalcularArea() { return 0; } y Rectangulo la sobrescribe con override y devuelve Ancho * Alto.', op:[K('24'),K('0'),K('10'),K('Error de compilación')], ok:0,
   exp:'Con virtual y override, manda el objeto real: un Rectangulo de 4 por 6.', ver:'POO en C#'},
  {tipo:'alt', q:'En C#, el hijo escribe public override double CalcularArea() pero en el padre el método no es virtual ni abstract. ¿Qué pasa?', op:['Error de compilación','Funciona igual','Corre la versión del padre','Corre la versión del hijo solo si se castea'], ok:0,
   exp:'C# exige que el método del padre se declare virtual (o abstract) para poder sobrescribirlo.', ver:'POO en C#'},
  {tipo:'alt', q:'¿Qué reemplaza en C# a getPrecio() y setPrecio(double p)?', op:[K('public double Precio { get; set; }'),K('public double precio;'),K('public double Precio() { return precio; }'),K('property double Precio;')], ok:0,
   exp:'Una propiedad automática: se usa como prod.Precio = 1990, pero por debajo pasa por get y set.', ver:'POO en C#'},
  {tipo:'alt', q:'¿Qué diferencia hay entre abstract y virtual en un método de C#?', op:['abstract no tiene cuerpo y obliga a implementarlo; virtual tiene cuerpo y sobrescribirlo es opcional','Son lo mismo','virtual no tiene cuerpo; abstract sí','abstract solo existe en Java'], ok:0,
   exp:'Una clase con un método abstract tiene que ser abstract y no se puede instanciar.', ver:'POO en C#'},
  {tipo:'alt', q:'En WPF, ¿por qué se castea (MediaItem)list1.SelectedItem?', op:['Porque SelectedItem es de tipo object','Porque WPF lo exige en todo evento','Para copiar el objeto','Para que sea null si no hay selección'], ok:0,
   exp:'Sin el cast, el compilador no deja llamar GetDescripcion(). Después, por polimorfismo, corre la versión del tipo real.', ver:'WPF'},
  {tipo:'alt', q:'En C++ sin virtual, ¿qué imprime?'+C(`class Animal { public: string hablar() { return "..."; } };
class Perro : public Animal { public: string hablar() { return "Guau"; } };

Animal* a = new Perro();
cout << a->hablar();`), op:[K('...'),K('Guau'),K('Error de compilación'),K('Nada')], ok:0,
   exp:'Sin virtual, C++ decide al compilar con el tipo del puntero, Animal*. Agregando virtual en Animal imprimiría Guau, como en Java.', ver:'POO en C#', lab:{modo:'poli', leng:'cpp', obj:'Perro', dec:'Animal'}}
]);

/* ---------------- Unidad III ---------------- */
registrarPractica('fastapi',[
  {tipo:'alt', q:'¿Qué responde GET /suma/2/3?'+C(`@app.get("/suma/{a}/{b}")
def sumar(a: int, b: int):
    return {"resultado": a + b}`), op:[K('{"resultado": 5}'),K('{"resultado": "23"}'),K('5'),K('Error 422')], ok:0,
   exp:'Los tipos int hacen que FastAPI convierta "2" y "3" a enteros antes de llamar a la función.', ver:'Endpoints'},
  {tipo:'alt', q:'Con el mismo endpoint, ¿qué pasa con GET /suma/dos/3?', op:['Responde 422 sin ejecutar la función','Responde {"resultado": "dos3"}','Responde 500','Responde {"resultado": 3}'], ok:0,
   exp:'"dos" no se puede convertir a int: la validación falla antes de entrar a sumar.', ver:'Endpoints'},
  {tipo:'alt', q:'Item tiene nombre: str, precio: float y en_stock: bool = True. Se envía {"nombre": "Lápiz", "precio": 500}. ¿Qué pasa?', op:['Se acepta y en_stock queda True','422: falta en_stock','422: precio no es float','Se acepta y en_stock queda None'], ok:0,
   exp:'en_stock tiene valor por defecto, así que es opcional. 500 se convierte a 500.0.', ver:'Endpoints'},
  {tipo:'alt', q:'¿Con qué se levanta una app de FastAPI guardada en main.py como app?', op:[K('uvicorn main:app --reload'),K('python main.py --serve'),K('fastapi run app'),K('flask run')], ok:0,
   exp:'uvicorn es el servidor ASGI; --reload reinicia al guardar cambios.', ver:'Endpoints'}
]);

registrarPractica('tiempo-real',[
  {tipo:'alt', q:'¿Qué permite un WebSocket que una petición HTTP normal no?', op:['Que el servidor envíe mensajes cuando quiera por una conexión abierta','Enviar JSON','Usar HTTPS','Validar datos'], ok:0,
   exp:'En HTTP cada respuesta corresponde a un pedido del cliente. El WebSocket es bidireccional y persistente.', ver:'WebSockets'},
  {tipo:'alt', q:'En Flask-SocketIO, ¿qué hace emit("aviso", datos) sin el parámetro to?', op:['Lo envía a todos los clientes conectados','Lo envía solo al que mandó el último mensaje','No envía nada','Lo guarda para después'], ok:0,
   exp:'Con to=sid se le habla a un cliente específico.', ver:'WebSockets'},
  {tipo:'alt', q:'¿Cuál de estos lenguajes del bootcamp maneja la memoria a mano con new y delete?', op:['C++','Java','C#','Python'], ok:0,
   exp:'Java, C# y Python tienen recolector de basura.', ver:'Comparación'},
  {tipo:'alt', q:'¿Cuál es la diferencia de tipado entre Java y Python?', op:['Java es estático y Python dinámico','Java no tiene tipos','Python no tiene tipos','Los dos son dinámicos'], ok:0,
   exp:'En Java se declara el tipo y el compilador lo revisa. En Python los tipos existen, pero se resuelven al ejecutar.', ver:'Comparación'}
]);
})();

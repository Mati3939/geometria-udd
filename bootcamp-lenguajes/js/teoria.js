/* Apuntes del Bootcamp de Lenguajes: C++, Java y C#. Un registerModule por tema. */
(()=>{const R=String.raw;
const memoria=(prog)=>({fig:c=>window.montarLaboratorio(c,{modo:'memoria',prog,compacto:true})});
const poli=(leng)=>({fig:c=>window.montarLaboratorio(c,{modo:'poli',leng})});

/* ======================= I · C++ ======================= */
registerModule({id:'compilacion', title:'Cómo se ejecuta un programa', unidad:'I',
  lead:'Compilado, interpretado o a una máquina virtual: qué pasa entre el código y el resultado.',
  build(sec){
    tarjeta(sec,'La idea',[
      {idea:R`El computador solo entiende código de máquina. Cada lenguaje decide <b>cuándo</b> se traduce tu código: antes de correr, mientras corre o en dos etapas.`},
      {tabla:{h:['','Cuándo se traduce','Qué resulta','Ejemplo'],f:[
        [R`Compilado`,R`Todo antes de ejecutar`,R`Un ejecutable para un sistema`,R`C, C++`],
        [R`Máquina virtual`,R`A bytecode al compilar, y a máquina al correr`,R`<code>.class</code> o <code>.dll</code> que corre en la JVM o en .NET`,R`Java, C#`],
        [R`Interpretado`,R`Línea a línea al correr`,R`Nada aparte: se corre el fuente`,R`Python`]]}}
    ]);
    tarjeta(sec,'Las etapas de C++',[
      {lista:[R`<b>Preprocesador:</b> reemplaza cada <code>#include</code> por el contenido del archivo y expande los <code>#define</code>.`,R`<b>Compilador:</b> traduce cada <code>.cpp</code> a un archivo objeto <code>.o</code>. Aquí aparecen los errores de tipos y de sintaxis.`,R`<b>Enlazador (linker):</b> junta los <code>.o</code> y las bibliotecas en un ejecutable. Aquí aparece «undefined reference» cuando declaraste una función pero nunca la implementaste.`]},
      {cod:`g++ -c persona.cpp        # compila: persona.o
g++ -c main.cpp           # compila: main.o
g++ main.o persona.o -o app   # enlaza
./app`},
      {nota:R`Un <b>Makefile</b> guarda estos comandos y recompila solo los archivos que cambiaron.`}
    ]);
    tarjeta(sec,'Hola mundo en los tres',[
      {comp:[['C++',`#include <iostream>
using namespace std;

int main() {
    cout << "Hola" << endl;
    return 0;
}`],['Java',`public class Main {
    public static void main(String[] args) {
        System.out.println("Hola");
    }
}`],['C#',`using System;

class Program {
    static void Main(string[] args) {
        Console.WriteLine("Hola");
    }
}`]]},
      {lista:[R`En C++ <code>main</code> es una función suelta. En Java y C# todo vive dentro de una clase, y el punto de entrada es un método <code>static</code>.`,R`Java exige que la clase pública se llame igual que el archivo (<code>Main.java</code>). C# no lo exige.`]}
    ]);
  }});

registerModule({id:'sintaxis-cpp', title:'Tipos, funciones y paso de parámetros', unidad:'I',
  lead:'Lo básico de C++ y la diferencia entre pasar por valor y por referencia.',
  build(sec){
    tarjeta(sec,'Tipos y entrada',[
      {cod:`int edad = 20;           // entero
double nota = 6.5;       // decimal
char letra = 'A';        // un carácter
bool aprobado = true;
string nombre;           // #include <string>

cin >> edad;             // lee hasta un espacio
getline(cin, nombre);    // lee la línea completa`},
      {nota:R`Después de <code>cin &gt;&gt; edad</code> queda un salto de línea pendiente. Si viene un <code>getline</code>, lee esa línea vacía. Se arregla con <code>cin.ignore()</code> entre los dos.`}
    ]);
    tarjeta(sec,'Por valor, por referencia y por puntero',[
      {cod:`void porValor(int n)      { n++; }   // copia: el original no cambia
void porReferencia(int& n) { n++; }   // alias: cambia el original
void porPuntero(int* n)    { (*n)++; } // dirección: cambia el original

int x = 5;
porValor(x);        // x sigue en 5
porReferencia(x);   // x pasa a 6
porPuntero(&x);     // x pasa a 7`},
      {lista:[R`<b>Por valor</b> copia el dato. Para objetos grandes es caro, por eso se usa <code>const string&amp;</code>: no copia y promete no modificar.`,R`<b>Referencia</b> (<code>int&amp;</code>) es otro nombre para la misma variable. No puede quedar vacía ni cambiar a qué se refiere.`,R`<b>Puntero</b> (<code>int*</code>) guarda una dirección. Puede ser <code>nullptr</code> y puede apuntar a otra cosa después.`]},
      memoria('swap')
    ]);
  }});

registerModule({id:'punteros', title:'Punteros, arreglos y memoria', unidad:'I',
  lead:'La pila, el montón, new y delete, y los errores típicos.',
  build(sec){
    tarjeta(sec,'La idea',[
      {idea:R`Toda variable vive en una dirección de memoria. Un puntero es una variable que guarda una dirección. <code>&amp;x</code> pide la dirección de <code>x</code> y <code>*p</code> va a la dirección que guarda <code>p</code>.`},
      memoria('puntero')
    ]);
    tarjeta(sec,'Arreglos y punteros',[
      {cod:`int v[3] = {1, 2, 3};
int* p = v;          // un arreglo se convierte en puntero a su primer elemento
cout << *(p + 1);    // 2: avanzar 1 es avanzar sizeof(int) bytes
cout << p[2];        // 3: p[i] es lo mismo que *(p + i)`},
      R`Por eso un arreglo pasado a una función no se copia: la función recibe la dirección del primer elemento y lo que modifique queda en el original. También por eso la función no sabe el largo, y hay que pasarlo aparte.`,
      memoria('arreglo')
    ]);
    tarjeta(sec,'Pila y montón',[
      {tabla:{h:['','Pila (stack)','Montón (heap)'],f:[
        [R`Qué guarda`,R`Variables locales y parámetros`,R`Lo que se pide con <code>new</code>`],
        [R`Cuánto dura`,R`Hasta que termina la función`,R`Hasta el <code>delete</code>`],
        [R`Quién libera`,R`Se libera sola`,R`Tú, con <code>delete</code> o <code>delete[]</code>`]]}},
      {cod:`int* p = new int(42);      // un entero en el montón
int* arr = new int[100];   // un arreglo en el montón
delete p;                  // libera uno
delete[] arr;              // libera un arreglo: con corchetes
p = nullptr;               // evita el puntero colgante`},
      memoria('heap')
    ]);
    tarjeta(sec,'Errores típicos',[
      {lista:[R`<b>Fuga de memoria:</b> pedir con <code>new</code> y nunca hacer <code>delete</code>.`,R`<b>Puntero colgante:</b> usar un puntero después del <code>delete</code>, o devolver la dirección de una variable local.`,R`<b>Doble delete:</b> liberar dos veces lo mismo. Suele romper el programa.`,R`<b>Desreferenciar nullptr:</b> <code>*p</code> con <code>p == nullptr</code> termina en «segmentation fault».`]},
      {nota:R`En C++ moderno se prefieren <code>vector</code>, <code>string</code> y punteros inteligentes (<code>unique_ptr</code>), que liberan solos. En Java y C# esto no existe: un recolector de basura libera los objetos que nadie usa.`}
    ]);
  }});

registerModule({id:'clases-cpp', title:'Clases y objetos en C++', unidad:'I',
  lead:'Encapsulamiento, constructores, destructores y archivos .h y .cpp.',
  build(sec){
    tarjeta(sec,'Una clase completa',[
      {cod:`class Persona {
private:                          // en class, lo privado es por defecto
    string nombre;
    int edad;
public:
    Persona(const string& n, int e) : nombre(n), edad(e) {}  // constructor
    ~Persona() {}                                             // destructor
    string getNombre() const { return nombre; }   // const: no modifica
    void cumplir() { edad++; }
};

Persona a("Ana", 20);            // en la pila
Persona* b = new Persona("Beto", 22);  // en el montón
b->cumplir();                    // -> para acceder por puntero
delete b;                        // aquí corre ~Persona()`},
      {lista:[R`La <b>lista de inicialización</b> (<code>: nombre(n), edad(e)</code>) inicializa antes de entrar al cuerpo. Es obligatoria para atributos <code>const</code> o referencias.`,R`El <b>destructor</b> corre cuando el objeto muere: al salir del bloque si está en la pila, o en el <code>delete</code> si está en el montón.`,R`<code>a.metodo()</code> para un objeto y <code>p-&gt;metodo()</code> para un puntero a objeto.`,R`En <b>struct</b> todo es público por defecto, en <b>class</b> todo es privado. Es la única diferencia.`]},
      memoria('objetos')
    ]);
    tarjeta(sec,'Separar en .h y .cpp',[
      {comp:[['persona.h',`#ifndef PERSONA_H
#define PERSONA_H
#include <string>

class Persona {
    std::string nombre;
public:
    Persona(const std::string& n);
    std::string getNombre() const;
};
#endif`],['persona.cpp',`#include "persona.h"

Persona::Persona(const std::string& n) : nombre(n) {}

std::string Persona::getNombre() const {
    return nombre;
}`],['main.cpp',`#include <iostream>
#include "persona.h"

int main() {
    Persona p("Ana");
    std::cout << p.getNombre();
}`]]},
      {lista:[R`El <b>.h</b> declara qué existe y el <b>.cpp</b> dice cómo funciona. Los demás archivos incluyen solo el .h.`,R`<code>Persona::</code> indica que la función pertenece a la clase.`,R`Las <b>guardas</b> <code>#ifndef … #endif</code> evitan que el header se procese dos veces.`,R`En un header no se escribe <code>using namespace std;</code>, porque se le impondría a todo archivo que lo incluya.`]}
    ]);
  }});

registerModule({id:'herencia-cpp', title:'Herencia y virtual en C++', unidad:'I',
  lead:'Clases que extienden a otras, y por qué en C++ hay que pedir el polimorfismo.',
  build(sec){
    tarjeta(sec,'Herencia',[
      {cod:`class Animal {
protected:                       // visible para las subclases
    string nombre;
public:
    Animal(const string& n) : nombre(n) {}
    virtual string hablar() const { return "..."; }
    virtual ~Animal() {}         // destructor virtual
};

class Perro : public Animal {
public:
    Perro(const string& n) : Animal(n) {}   // llama al constructor del padre
    string hablar() const override { return "Guau"; }
};`},
      {lista:[R`<code>: public Animal</code> es la forma de decir «Perro es un Animal».`,R`<b>protected</b> es privado para todos menos para las subclases.`,R`El constructor del padre se llama en la lista de inicialización.`]}
    ]);
    tarjeta(sec,'virtual: quién decide qué método corre',[
      {idea:R`Con un puntero <code>Animal*</code> que apunta a un <code>Perro</code>, C++ por defecto mira el tipo del puntero. Solo si el método es <code>virtual</code> mira el objeto real.`},
      poli('cpp'),
      {lista:[R`<code>override</code> no es obligatorio, pero hace que el compilador avise si te equivocaste en la firma.`,R`Una clase con algún método <code>virtual … = 0</code> es <b>abstracta</b>: no se puede instanciar.`,R`Si la clase se borra a través de un puntero al padre, el destructor debe ser <code>virtual</code>, o no corre el del hijo.`,R`C++ permite herencia múltiple (<code>class A : public B, public C</code>). Java y C# no: allí se usan interfaces.`]}
    ]);
  }});

registerModule({id:'stl', title:'vector, map y tuple', unidad:'I',
  lead:'La biblioteca estándar: contenedores que crecen solos y se liberan solos.',
  build(sec){
    tarjeta(sec,'vector y map',[
      {cod:`#include <vector>
#include <map>

vector<int> notas = {5, 6, 7};
notas.push_back(4);              // agrega al final
notas.size();                    // 4
for (int n : notas) cout << n;   // recorrido

map<string, int> stock;
stock["pan"] = 10;               // crea o reemplaza
if (stock.count("leche")) { }    // ¿existe la clave?`},
      {lista:[R`<code>vector</code> es el reemplazo de los arreglos con <code>new</code>: crece solo y libera su memoria al morir.`,R`<code>map</code> guarda pares clave-valor ordenados por clave. <code>unordered_map</code> no ordena y suele ser más rápido.`,R`Ojo: <code>stock["leche"]</code> crea la clave con valor 0 si no existía. Para solo preguntar se usa <code>count</code> o <code>find</code>.`]}
    ]);
    tarjeta(sec,'tuple y clases anidadas',[
      {cod:`tuple<int, int> tirada = make_tuple(3, 6);
int cara = get<0>(tirada);      // por posición, no por nombre

class Game {
public:
    class Player {               // clase anidada
    public: string nombre; vector<int> dados;
        Player(string n) : nombre(n) {}
    };
    vector<Player> jugadores;
};
Game::Player p("Ana");           // desde afuera se nombra con Game::
g.jugadores.emplace_back("Beto"); // construye directo dentro del vector`},
      {nota:R`<code>emplace_back</code> construye el objeto dentro del vector con esos argumentos. <code>push_back</code> recibe un objeto ya hecho y lo copia o lo mueve.`}
    ]);
  }});

/* ======================= II · Java ======================= */
registerModule({id:'java-basico', title:'Java: clases, tipos y la JVM', unidad:'II',
  lead:'Todo es una clase, y la memoria la maneja el recolector de basura.',
  build(sec){
    tarjeta(sec,'La idea',[
      {idea:R`En Java no hay funciones sueltas ni punteros. Los objetos se crean con <code>new</code> y viven en el montón; las variables guardan <b>referencias</b> a ellos. Cuando nadie los referencia, el <b>recolector de basura</b> los borra.`},
      {tabla:{h:['','Tipos primitivos','Tipos referencia'],f:[
        [R`Ejemplos`,R`<code>int</code>, <code>double</code>, <code>boolean</code>, <code>char</code>`,R`<code>String</code>, arreglos, cualquier clase`],
        [R`Qué guarda la variable`,R`El valor`,R`Una referencia al objeto`],
        [R`Al pasarlo a un método`,R`Se copia el valor`,R`Se copia la referencia: el método puede modificar el objeto`],
        [R`Comparar con ==`,R`Compara valores`,R`Compara si es el mismo objeto. Para el contenido, <code>.equals()</code>`]]}}
    ]);
    tarjeta(sec,'Una clase en Java',[
      {cod:`public class Persona {
    private String nombre;
    private int edad;

    public Persona(String nombre, int edad) {
        this.nombre = nombre;      // this: el atributo, no el parámetro
        this.edad = edad;
    }
    public String getNombre() { return nombre; }
    public void setEdad(int edad) { this.edad = edad; }

    @Override
    public String toString() { return nombre + " (" + edad + ")"; }
}

Persona p = new Persona("Ana", 20);
System.out.println(p);       // usa toString()`},
      {lista:[R`Los modificadores son <code>public</code>, <code>private</code>, <code>protected</code> y, sin palabra, visible en el mismo paquete.`,R`<code>static</code> es de la clase y no de cada objeto: <code>Math.sqrt(2)</code> se llama sin crear un <code>Math</code>.`,R`<code>"a" == "a"</code> puede dar true o false según cómo se crearon los String. Para comparar texto, siempre <code>.equals()</code>.`]}
    ]);
    tarjeta(sec,'Leer datos con Scanner',[
      {cod:`Scanner sc = new Scanner(System.in);
int edad = sc.nextInt();
sc.nextLine();                 // consume el salto de línea pendiente
String nombre = sc.nextLine();`},
      {nota:R`Es el mismo problema que <code>cin</code> con <code>getline</code> en C++: <code>nextInt()</code> deja el salto de línea y el siguiente <code>nextLine()</code> lo lee vacío.`}
    ]);
  }});

registerModule({id:'java-herencia', title:'Herencia, interfaces y polimorfismo en Java', unidad:'II',
  lead:'extends, super, abstract e interface.',
  build(sec){
    tarjeta(sec,'Herencia',[
      {cod:`public class Empleado {
    protected String nombre;
    protected int sueldo;
    public Empleado(String nombre, int sueldo) { this.nombre = nombre; this.sueldo = sueldo; }
    public int calcularPago() { return sueldo; }
}

public class Gerente extends Empleado {
    private int bono;
    public Gerente(String nombre, int sueldo, int bono) {
        super(nombre, sueldo);     // primera línea: constructor del padre
        this.bono = bono;
    }
    @Override
    public int calcularPago() { return super.calcularPago() + bono; }
}`},
      {lista:[R`<code>super(...)</code> llama al constructor del padre y debe ir primero. Si el padre no tiene constructor vacío, es obligatorio.`,R`<code>super.metodo()</code> llama la versión del padre desde la sobrescritura.`,R`<code>@Override</code> pide al compilador que confirme que de verdad sobrescribes algo.`]}
    ]);
    tarjeta(sec,'Polimorfismo',[
      {idea:R`En Java todos los métodos de instancia son virtuales. Con <code>Empleado e = new Gerente(…)</code>, <code>e.calcularPago()</code> corre la versión de Gerente.`},
      poli('java'),
      {cod:`List<Empleado> planilla = new ArrayList<>();
planilla.add(new Empleado("Ana", 800));
planilla.add(new Gerente("Beto", 1000, 300));
int total = 0;
for (Empleado e : planilla) total += e.calcularPago();   // 800 + 1300`},
      {nota:R`Desde una variable <code>Empleado</code> solo se pueden llamar métodos de Empleado. Para uno propio de Gerente hace falta un cast: <code>((Gerente) e).getBono()</code>, y conviene revisar antes con <code>instanceof</code>.`}
    ]);
    tarjeta(sec,'Clases abstractas e interfaces',[
      {cod:`public abstract class Figura {
    public abstract double area();          // sin cuerpo
    public String describir() { return "Área: " + area(); }
}

public interface Dibujable {
    void dibujar();                         // implícitamente public abstract
}

public class Circulo extends Figura implements Dibujable {
    private double r;
    public Circulo(double r) { this.r = r; }
    public double area() { return Math.PI * r * r; }
    public void dibujar() { System.out.println("( )"); }
}`},
      {tabla:{h:['','Clase abstracta','Interfaz'],f:[
        [R`Cuántas se pueden usar`,R`Una (<code>extends</code>)`,R`Varias (<code>implements</code>)`],
        [R`Puede tener atributos`,R`Sí`,R`Solo constantes`],
        [R`Para qué sirve`,R`Compartir código entre clases parecidas`,R`Prometer una capacidad, aunque las clases no se parezcan`]]}}
    ]);
  }});

registerModule({id:'java-colecciones', title:'Colecciones y genéricos en Java', unidad:'II',
  lead:'ArrayList, HashMap y cómo recorrerlos.',
  build(sec){
    tarjeta(sec,'Las más usadas',[
      {cod:`ArrayList<String> nombres = new ArrayList<>();
nombres.add("Ana");
nombres.get(0);            // "Ana"
nombres.size();            // 1
nombres.remove("Ana");

HashMap<String, Integer> stock = new HashMap<>();
stock.put("pan", 10);
stock.getOrDefault("leche", 0);   // 0 si no existe
for (String clave : stock.keySet()) { … }`},
      {lista:[R`Los genéricos (<code>&lt;String&gt;</code>) dicen qué guarda la colección. No aceptan primitivos: se usa <code>Integer</code> en vez de <code>int</code>, y Java convierte solo (autoboxing).`,R`Un arreglo (<code>int[] v = new int[5]</code>) tiene tamaño fijo. <code>ArrayList</code> crece sola.`,R`Borrar de una lista mientras se recorre con for-each lanza <code>ConcurrentModificationException</code>. Se usa un <code>Iterator</code> o <code>removeIf</code>.`]}
    ]);
    tarjeta(sec,'Lo mismo en los tres lenguajes',[
      {comp:[['C++',`vector<string> v = {"Ana", "Beto"};
v.push_back("Caro");
map<string, int> m;
m["pan"] = 10;`],['Java',`ArrayList<String> v = new ArrayList<>(List.of("Ana", "Beto"));
v.add("Caro");
HashMap<String, Integer> m = new HashMap<>();
m.put("pan", 10);`],['C#',`List<string> v = new List<string> { "Ana", "Beto" };
v.Add("Caro");
Dictionary<string, int> m = new Dictionary<string, int>();
m["pan"] = 10;`]]}
    ]);
  }});

registerModule({id:'java-excepciones', title:'Excepciones en Java', unidad:'II',
  lead:'try, catch, finally, y la diferencia entre checked y unchecked.',
  build(sec){
    tarjeta(sec,'try y catch',[
      {cod:`try {
    int edad = Integer.parseInt(texto);       // puede lanzar NumberFormatException
    lista.add(new Persona(nombre, edad));
} catch (NumberFormatException ex) {
    System.out.println("Edad inválida: " + ex.getMessage());
} finally {
    System.out.println("Esto corre siempre");
}`},
      {lista:[R`Cuando algo falla, se lanza una excepción y se salta al primer <code>catch</code> que coincida. Si ninguno coincide, sube al método que llamó.`,R`<code>finally</code> corre haya o no excepción. Sirve para cerrar archivos o conexiones.`,R`Los <code>catch</code> van del más específico al más general: si <code>Exception</code> va primero, los demás nunca se alcanzan.`]}
    ]);
    tarjeta(sec,'Checked y unchecked',[
      {tabla:{h:['','Checked','Unchecked'],f:[
        [R`Ejemplos`,R`<code>IOException</code>, <code>FileNotFoundException</code>`,R`<code>NullPointerException</code>, <code>ArithmeticException</code>`],
        [R`Hereda de`,R`<code>Exception</code>`,R`<code>RuntimeException</code>`],
        [R`El compilador exige manejarla`,R`Sí: con <code>try/catch</code> o con <code>throws</code> en la firma`,R`No`]]}},
      {cod:`public void leer(String ruta) throws IOException {   // la pasa al que llama
    BufferedReader br = new BufferedReader(new FileReader(ruta));
}

throw new IllegalArgumentException("La edad no puede ser negativa");`},
      {nota:R`C# no tiene excepciones checked: ninguna obliga a declararse. C++ tiene <code>try/catch/throw</code>, pero muchas fallas (como dividir por cero) no lanzan excepción.`}
    ]);
  }});

registerModule({id:'swing', title:'Interfaces gráficas con Swing', unidad:'II',
  lead:'Ventanas, componentes y eventos.',
  build(sec){
    tarjeta(sec,'Una ventana con un botón',[
      {cod:`JFrame frame = new JFrame("Registro");
JTextField campo = new JTextField(15);
JButton boton = new JButton("Agregar");
JTextArea area = new JTextArea(10, 30);

boton.addActionListener(e -> {
    area.append(campo.getText() + "\\n");
    campo.setText("");
});

JPanel panel = new JPanel();
panel.add(campo); panel.add(boton);
frame.add(panel, BorderLayout.NORTH);
frame.add(new JScrollPane(area), BorderLayout.CENTER);
frame.pack();
frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
frame.setVisible(true);`},
      {lista:[R`<b>JFrame</b> es la ventana. <b>JLabel</b>, <b>JTextField</b>, <b>JButton</b> y <b>JTextArea</b> son componentes que se agregan a un panel.`,R`Un <b>evento</b> (el clic) llama a un <b>listener</b>, el código que reacciona. Con una lambda <code>e -&gt; { … }</code> se escribe en una línea.`,R`El <b>layout</b> decide dónde queda cada componente: <code>BorderLayout</code> usa NORTH, CENTER, SOUTH…, <code>FlowLayout</code> los pone en fila.`,R`Sin <code>setVisible(true)</code> la ventana no aparece. Sin <code>EXIT_ON_CLOSE</code>, el programa sigue corriendo al cerrarla.`]},
      {nota:R`Para armar un texto largo en un ciclo se usa <code>StringBuilder</code>: concatenar String con + crea un objeto nuevo en cada vuelta.`}
    ]);
  }});

/* ======================= III · C# ======================= */
registerModule({id:'csharp-basico', title:'C#: sintaxis, propiedades y .NET', unidad:'III',
  lead:'Muy parecido a Java, con algunas comodidades propias.',
  build(sec){
    tarjeta(sec,'La idea',[
      {idea:R`C# corre sobre .NET igual que Java sobre la JVM: compila a un código intermedio y tiene recolector de basura. Lo que cambia son detalles de sintaxis y algunas herramientas extra, como las propiedades.`}
    ]);
    tarjeta(sec,'Propiedades',[
      {comp:[['C#',`public class Persona {
    public string Nombre { get; set; }      // propiedad automática
    private int edad;
    public int Edad {
        get { return edad; }
        set { if (value >= 0) edad = value; } // value: lo que se asigna
    }
}

var p = new Persona { Nombre = "Ana", Edad = 20 };
p.Edad = 21;            // se usa como un atributo, pero llama a set`],['Java',`public class Persona {
    private String nombre;
    private int edad;
    public String getNombre() { return nombre; }
    public void setNombre(String n) { nombre = n; }
    public int getEdad() { return edad; }
    public void setEdad(int e) { if (e >= 0) edad = e; }
}

Persona p = new Persona();
p.setEdad(21);`]]},
      {lista:[R`Una propiedad se lee y escribe como un atributo, pero por dentro corre <code>get</code> y <code>set</code>. Reemplaza el par getter y setter de Java.`,R`<code>{ get; private set; }</code> hace que se pueda leer desde afuera pero solo cambiar desde la clase.`,R`Por convención, en C# los métodos y propiedades públicos van con mayúscula: <code>Nombre</code>, <code>CalcularArea()</code>.`]}
    ]);
    tarjeta(sec,'Lo que cambia respecto de Java',[
      {tabla:{h:['','Java','C#'],f:[
        [R`Heredar`,R`<code>class B extends A</code>`,R`<code>class B : A</code>`],
        [R`Implementar interfaz`,R`<code>implements I</code>`,R`<code>: I</code> (después de la clase base)`],
        [R`Llamar al padre`,R`<code>super(…)</code>`,R`<code>: base(…)</code> en el constructor`],
        [R`Texto`,R`<code>String</code>`,R`<code>string</code>`],
        [R`Imprimir`,R`<code>System.out.println</code>`,R`<code>Console.WriteLine</code>`],
        [R`Interpolar`,R`<code>"Hola " + n</code>`,R`<code>$"Hola {n}"</code>`],
        [R`Tipo deducido`,R`<code>var</code> (desde Java 10)`,R`<code>var</code>`],
        [R`Paquetes`,R`<code>package</code> / <code>import</code>`,R`<code>namespace</code> / <code>using</code>`]]}}
    ]);
    tarjeta(sec,'List, LINQ y foreach',[
      {cod:`List<int> notas = new List<int> { 5, 6, 3, 7 };
foreach (int n in notas) Console.WriteLine(n);

var aprobadas = notas.Where(n => n >= 4).ToList();   // LINQ: filtra
double promedio = notas.Average();
int mayor = notas.Max();`},
      {nota:R`LINQ (<code>using System.Linq;</code>) agrega consultas a cualquier colección: <code>Where</code> filtra, <code>Select</code> transforma, <code>OrderBy</code> ordena. Java tiene algo parecido con <code>stream()</code>.`}
    ]);
  }});

registerModule({id:'csharp-poo', title:'Herencia y polimorfismo en C#', unidad:'III',
  lead:'virtual, override, abstract e interfaces.',
  build(sec){
    tarjeta(sec,'virtual y override',[
      {cod:`public abstract class Figura {
    public abstract double CalcularArea();        // obliga a implementarlo
    public virtual string Describir() => $"Área: {CalcularArea()}";
}

public class Rectangulo : Figura {
    public double Ancho { get; set; }
    public double Alto { get; set; }
    public Rectangulo(double a, double h) { Ancho = a; Alto = h; }
    public override double CalcularArea() => Ancho * Alto;
}

public class Cuadrado : Rectangulo {
    public Cuadrado(double lado) : base(lado, lado) { }   // constructor del padre
    public override string Describir() => "Cuadrado. " + base.Describir();
}`},
      {lista:[R`En C# hay que pedir el polimorfismo como en C++: <code>virtual</code> (o <code>abstract</code>) en el padre y <code>override</code> en el hijo.`,R`Si el hijo escribe un método con el mismo nombre sin <code>override</code>, lo <b>oculta</b> en vez de sobrescribirlo, y el compilador avisa que uses <code>new</code> si eso es lo que querías.`,R`<code>=&gt;</code> es un cuerpo de una sola expresión.`,R`<code>sealed</code> impide que una clase se siga heredando.`]}
    ]);
    tarjeta(sec,'Qué método corre en cada lenguaje',[
      poli('cs'),
      {tabla:{h:['','C++','Java','C#'],f:[
        [R`Polimorfismo por defecto`,R`No: hace falta <code>virtual</code>`,R`Sí, siempre`,R`No: <code>virtual</code> + <code>override</code>`],
        [R`Marcar la sobrescritura`,R`<code>override</code> (opcional)`,R`<code>@Override</code> (opcional)`,R`<code>override</code> (obligatorio)`],
        [R`Método sin cuerpo`,R`<code>virtual … = 0;</code>`,R`<code>abstract</code>`,R`<code>abstract</code>`],
        [R`Herencia múltiple de clases`,R`Sí`,R`No, solo interfaces`,R`No, solo interfaces`]]}}
    ]);
  }});

registerModule({id:'wpf', title:'Interfaces con WPF', unidad:'III',
  lead:'XAML para la forma y code-behind para la lógica.',
  build(sec){
    tarjeta(sec,'XAML y code-behind',[
      {comp:[['MainWindow.xaml',`<Window x:Class="App.MainWindow" Title="Biblioteca" Width="400" Height="300">
  <StackPanel Margin="10">
    <TextBox x:Name="txtTitulo" />
    <Button Content="Agregar" Click="BtnAgregar_Click" />
    <ListBox x:Name="lstItems" SelectionChanged="Lst_SelectionChanged" />
    <TextBlock x:Name="lblDetalle" />
  </StackPanel>
</Window>`],['MainWindow.xaml.cs',`public partial class MainWindow : Window {
    public MainWindow() { InitializeComponent(); }

    private void BtnAgregar_Click(object sender, RoutedEventArgs e) {
        lstItems.Items.Add(new Libro(txtTitulo.Text));
        txtTitulo.Text = "";
    }

    private void Lst_SelectionChanged(object sender, SelectionChangedEventArgs e) {
        if (lstItems.SelectedItem is MediaItem item)     // cast seguro
            lblDetalle.Text = item.Describir();          // polimorfismo
    }
}`]]},
      {lista:[R`<b>x:Name</b> crea una variable con ese nombre en el code-behind. <b>Click="…"</b> conecta el evento con un método.`,R`<code>SelectedItem</code> es de tipo <code>object</code>: hay que castearlo antes de usarlo. <code>is MediaItem item</code> revisa el tipo y castea a la vez.`,R`<code>Button</code> muestra <code>Content</code>; <code>TextBox</code> y <code>TextBlock</code> muestran <code>Text</code>.`,R`<code>StackPanel</code> apila hacia abajo y <code>Grid</code> ordena en filas y columnas, como los layouts de Swing.`]},
      {nota:R`El patrón es el mismo que en Swing: un evento llama a un método que actualiza la interfaz. Cambian los nombres y que la forma se escribe aparte, en XAML.`}
    ]);
  }});

/* ======================= IV · Comparar ======================= */
registerModule({id:'comparacion', title:'C++, Java y C# lado a lado', unidad:'IV',
  lead:'Las diferencias que más se preguntan, en una sola página.',
  build(sec){
    tarjeta(sec,'Lo general',[
      {tabla:{h:['','C++','Java','C#'],f:[
        [R`Se ejecuta`,R`Compilado a máquina`,R`Bytecode en la JVM`,R`Código intermedio en .NET`],
        [R`Memoria`,R`Manual (<code>new</code>/<code>delete</code>) o con contenedores`,R`Recolector de basura`,R`Recolector de basura`],
        [R`Punteros`,R`Sí`,R`No, solo referencias`,R`Solo en código <code>unsafe</code>`],
        [R`Funciones fuera de clases`,R`Sí`,R`No`,R`No (salvo <code>static</code> en clases)`],
        [R`Objetos en la pila`,R`Sí`,R`No, siempre en el montón`,R`Solo los <code>struct</code>`],
        [R`Getters y setters`,R`Métodos`,R`Métodos`,R`Propiedades`],
        [R`Excepciones obligadas`,R`No`,R`Sí (checked)`,R`No`]]}}
    ]);
    tarjeta(sec,'La misma clase en los tres',[
      {comp:[['C++',`class Cuenta {
    double saldo;
public:
    Cuenta(double s) : saldo(s) {}
    void depositar(double m) {
        if (m <= 0) throw invalid_argument("monto");
        saldo += m;
    }
    double getSaldo() const { return saldo; }
};`],['Java',`public class Cuenta {
    private double saldo;
    public Cuenta(double s) { saldo = s; }
    public void depositar(double m) {
        if (m <= 0) throw new IllegalArgumentException("monto");
        saldo += m;
    }
    public double getSaldo() { return saldo; }
}`],['C#',`public class Cuenta {
    public double Saldo { get; private set; }
    public Cuenta(double s) { Saldo = s; }
    public void Depositar(double m) {
        if (m <= 0) throw new ArgumentException("monto");
        Saldo += m;
    }
}`]]}
    ]);
    tarjeta(sec,'Lo que más confunde',[
      {lista:[R`<b>Comparar textos:</b> en C++ y C#, <code>==</code> compara el contenido. En Java compara referencias, y para el contenido se usa <code>.equals()</code>.`,R`<b>Pasar objetos:</b> en C++ se copian salvo que uses <code>&amp;</code> o <code>*</code>. En Java y C# se pasa la referencia, así que el método puede modificar el objeto.`,R`<b>Polimorfismo:</b> automático en Java. En C++ y C# hay que escribir <code>virtual</code>.`,R`<b>Llamar al padre:</b> lista de inicialización en C++, <code>super(…)</code> en Java y <code>: base(…)</code> en C#.`]}
    ]);
  }});
})();

/* Repaso del Bootcamp de Lenguajes: un registerModule por tema. */
(()=>{const R=String.raw;

/* ---------------- Unidad I · C y C++ ---------------- */
registerModule({id:'compilacion', title:'Compilar e interpretar', unidad:'I',
  lead:'C y C++ se traducen antes de correr; Python se interpreta mientras corre.',
  build(sec){
    tarjeta(sec,'C++ frente a Python',[
      {lista:[R`<b>C++</b> se compila a un binario antes de ejecutar. El tipado es <b>estático</b>: cada variable se declara con su tipo y muchos errores aparecen al compilar.`,R`<b>Python</b> se interpreta línea a línea. El tipado es <b>dinámico</b>: los tipos existen, pero se descubren al ejecutar, y un error aparece recién cuando se llega a esa línea.`]},
      {nota:R`cin >> nombre corta en el primer espacio. Para leer una línea completa: getline(cin, nombre).`}
    ]);
    tarjeta(sec,'Control de flujo en C',[
      {cod:`do {
    scanf("%d", &opcion);      // & : la dirección donde guardar
    switch (opcion) {
        case 1: comprar(); break;
        case 2: verVentas(); break;
        default: printf("Opción inválida\\n");
    }
} while (opcion != 3);`},
      {nota:R`do-while se ejecuta al menos una vez. Sin break, un case sigue con el siguiente (fallthrough). Sin & en scanf, se escribe en una dirección inválida.`}
    ]);
  }});

registerModule({id:'punteros', title:'Punteros y memoria', unidad:'I',
  lead:'Direcciones, la pila, el montón y cómo se pasan los datos a una función.',
  build(sec){
    tarjeta(sec,'Lo básico',[
      {cod:`int x = 10;
int* p = &x;    // p guarda la dirección de x
cout << *p;     // *p lee lo que hay ahí: 10
*p = 20;        // cambia x a través del puntero`},
      {lista:[R`<b>&x</b> da la dirección de x. <b>*p</b> va a la dirección guardada en p.`,R`Un arreglo pasado a una función es un puntero a su primer elemento: la función modifica el original.`,R`<b>int&amp; n</b> (referencia) es otro nombre para la misma variable. Tampoco copia.`]}
    ]);
    tarjeta(sec,'Pila y montón',[
      {lista:[R`<b>Pila:</b> variables locales. Se liberan solas al terminar la función.`,R`<b>Montón:</b> lo que se pide con <b>new</b>. Dura hasta que se hace <b>delete</b>; si nunca se libera, es una fuga de memoria.`,R`Después de delete, el puntero sigue guardando la dirección: es un <b>puntero colgante</b>. Conviene dejarlo en nullptr.`]},
      {nota:R`Devolver una referencia o un puntero a una variable local es un error: la variable deja de existir al salir de la función.`}
    ]);
  }});

registerModule({id:'clases-cpp', title:'Clases en C++', unidad:'I',
  lead:'Encapsulamiento, constructores y cómo se organiza un proyecto.',
  build(sec){
    tarjeta(sec,'Una clase',[
      {cod:`class Persona {
private:                       // por defecto en class
    string nombre; int edad;
public:
    Persona(const string& n, int e) : nombre(n), edad(e) {}
    string getNombre() const { return nombre; }
};`},
      {lista:[R`En <b>class</b> todo es private por defecto; en <b>struct</b>, public.`,R`<b>this-&gt;nombre</b> distingue el atributo de un parámetro con el mismo nombre.`,R`La <b>lista de inicialización</b> (: nombre(n)) es obligatoria para atributos const o referencias.`,R`Un método <b>const</b> promete no modificar el objeto.`]}
    ]);
    tarjeta(sec,'Headers y Makefile',[
      R`Cada clase va en un <b>.h</b> con la declaración y un <b>.cpp</b> con la implementación (Gamer::metodo). Se incluye el .h, nunca el .cpp.`,
      {cod:`#ifndef GAMER_H
#define GAMER_H
class Gamer { /* ... */ };
#endif`},
      {nota:R`Las guardas evitan que un header se procese dos veces. El Makefile compila cada .cpp por separado y los enlaza.`}
    ]);
  }});

registerModule({id:'stl', title:'vector, tuple y clases anidadas', unidad:'I',
  lead:'Las herramientas del proyecto Dudo.',
  build(sec){
    tarjeta(sec,'Lo que se usa',[
      {cod:`vector<int> dados;  dados.resize(5);           // tamaño dinámico
tuple<int,int> t = make_tuple(3, 6);  get<0>(t);   // dos valores sin struct
jugadores.emplace_back("Jugador 1");               // construye dentro del vector
mt19937 gen(random_device{}());
uniform_int_distribution<> dado(1, 6);  dado(gen);`},
      {lista:[R`Una <b>clase anidada</b> se nombra desde afuera como Game::Player.`,R`get&lt;0&gt; y get&lt;1&gt; leen la tupla por posición, no por nombre.`,R`emplace_back evita una copia extra frente a push_back.`]}
    ]);
  }});

/* ---------------- Unidad II · Java y C# ---------------- */
registerModule({id:'java-herencia', title:'Herencia en Java', unidad:'II',
  lead:'extends, super y polimorfismo.',
  build(sec){
    tarjeta(sec,'Herencia',[
      {cod:`class Gerente extends Empleado {
    public Gerente(String nombre, int sueldo) {
        super(nombre, sueldo);    // primera línea del constructor
    }
    @Override
    public void mostrarInfo() { /* versión propia */ }
}`},
      {lista:[R`<b>super(...)</b> llama al constructor del padre y va primero. Si el padre no tiene constructor vacío y falta, no compila.`,R`En Java todos los métodos de instancia son virtuales: con Empleado e = new Gerente(...), e.mostrarInfo() corre la versión de Gerente.`,R`Desde una variable Empleado solo se pueden llamar métodos de Empleado; para uno propio de Gerente hace falta un cast.`]}
    ]);
  }});

registerModule({id:'java-colecciones', title:'Colecciones, excepciones y Swing', unidad:'II',
  lead:'ArrayList, try/catch y una ventana con botones.',
  build(sec){
    tarjeta(sec,'Colecciones y excepciones',[
      {cod:`ArrayList<Persona> lista = new ArrayList<>();
try {
    int edad = Integer.parseInt(texto);
    lista.add(new Persona(nombre, edad));
} catch (NumberFormatException ex) {
    System.out.println("Edad inválida");
}`},
      {lista:[R`ArrayList crece sola; un arreglo de Java tiene tamaño fijo.`,R`Mezclar nextInt() y nextLine() en Scanner deja la siguiente lectura vacía: queda el salto de línea pendiente.`,R`StringBuilder arma un texto largo en un ciclo sin crear un String nuevo en cada vuelta.`]}
    ]);
    tarjeta(sec,'Swing',[
      R`JFrame es la ventana; JLabel, JTextField, JButton y JTextArea son los componentes. Un botón reacciona con addActionListener. Sin frame.setVisible(true) la ventana no aparece.`
    ]);
  }});

registerModule({id:'csharp', title:'C#: propiedades, virtual y WPF', unidad:'II',
  lead:'POO al estilo de C# y la interfaz en XAML.',
  build(sec){
    tarjeta(sec,'POO en C#',[
      {cod:`public abstract class Figura {
    public virtual double CalcularArea() { return 0; }
}
public class Rectangulo : Figura {
    public double Ancho { get; set; }      // propiedad automática
    public double Alto { get; set; }
    public override double CalcularArea() { return Ancho * Alto; }
}
Console.WriteLine($"Área: {r.CalcularArea()}");`},
      {lista:[R`La herencia se escribe con dos puntos, no con extends. El punto de entrada es static void Main.`,R`Para sobrescribir: <b>virtual</b> en el padre y <b>override</b> en el hijo. <b>abstract</b> no tiene cuerpo y obliga a implementarlo.`,R`Una propiedad { get; set; } reemplaza el par de getter y setter de Java.`]}
    ]);
    tarjeta(sec,'WPF',[
      R`La interfaz se declara en XAML y la lógica va en el code-behind, conectados por x:Name y por eventos como Click="btn1_Click". SelectedItem es object: hay que castearlo antes de usarlo. Un Button muestra Content; un TextBox, Text.`
    ]);
  }});

/* ---------------- Unidad III · Python en el servidor ---------------- */
registerModule({id:'fastapi', title:'APIs con FastAPI', unidad:'III',
  lead:'Endpoints tipados y validados.',
  build(sec){
    tarjeta(sec,'Endpoints',[
      {cod:`app = FastAPI()

class Item(BaseModel):
    nombre: str
    precio: float
    en_stock: bool = True

@app.get("/suma/{a}/{b}")
def sumar(a: int, b: int):
    return {"resultado": a + b}

@app.post("/items/")
def crear(item: Item):
    return {"data": item}`},
      {lista:[R`Los tipos de los parámetros hacen que FastAPI convierta y valide solo. "/suma/2/3" responde {"resultado": 5}.`,R`Si el JSON no calza con el modelo de Pydantic, responde 422 sin ejecutar la función.`,R`Se corre con uvicorn main:app --reload.`]}
    ]);
  }});

registerModule({id:'tiempo-real', title:'Tiempo real y comparación final', unidad:'III',
  lead:'WebSockets y lo que distingue a cada lenguaje del bootcamp.',
  build(sec){
    tarjeta(sec,'WebSockets',[
      R`HTTP responde una vez por pedido. Un <b>WebSocket</b> deja la conexión abierta y el servidor puede enviar cuando quiera. emit(..., to=sid) le habla a un cliente; sin to, a todos. <b>SSE</b> sirve solo del servidor al cliente, para avisos simples.`,
      {nota:R`Como la conexión dura, hay que revisar el token en cada evento sensible y no solo al conectarse.`}
    ]);
    tarjeta(sec,'Comparación',[
      {lista:[R`<b>C/C++:</b> compilado, memoria manual con punteros, new y delete.`,R`<b>Java:</b> compilado a bytecode, recolector de basura, todo dentro de clases, métodos virtuales por defecto.`,R`<b>C#:</b> parecido a Java, con propiedades y virtual/override explícitos.`,R`<b>Python:</b> interpretado y dinámico; en el bootcamp, para el servidor.`]}
    ]);
  }});
})();

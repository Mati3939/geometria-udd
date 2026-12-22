/* Ejercicios de Base de Datos. Formato en assets/app/practicar.js.
   Los pasos con cod muestran código en vez de una fórmula. Las preguntas de
   "cuántas filas" se calculan sobre la base de ejemplo (biblioteca.js). */
(()=>{
const R=String.raw;
const sql=(consulta)=>({modo:'sql', consulta});

/* ---------------- Unidad I ---------------- */
registrarPractica('que-es',[
  {tipo:'alt', q:'¿Qué hace un RDBMS?', op:['Administra la creación, consulta, actualización y protección de una base relacional','Es el lenguaje con que se escriben las consultas','Es el diagrama que muestra las entidades','Es una copia de seguridad de la base'], ok:0,
   pistas:['Fíjate en la G de las siglas: Sistema de Gestión.'], exp:'El RDBMS es el software (SQL Server, PostgreSQL, MySQL) que gestiona la base. SQL es el lenguaje con que se le habla.', ver:'Definiciones'},
  {tipo:'alt', q:'En un sistema de ventas, ¿cuál es una entidad transaccional?', op:['Venta','Cliente','Producto','Sucursal'], ok:0,
   pistas:['Una transacción es un hecho que ocurre entre cosas que ya existen.'], exp:'Una venta cruza un cliente, productos y una sucursal en una fecha. Las otras tres son maestras: existen aunque no se venda nada.', ver:'Maestro y transacción'},
  {tipo:'alt', q:'Intentas borrar un cliente que tiene facturas y la base no te deja. ¿Qué lo impide?', op:['La integridad referencial','La normalización','Un índice','El diccionario de datos'], ok:0,
   pistas:['Las facturas apuntan al cliente con una clave foránea.'], exp:'La integridad referencial impide dejar facturas que apunten a un cliente que ya no existe.', ver:'Maestro y transacción'},
  {tipo:'alt', q:'¿Qué diferencia de fondo hay entre una base relacional y una NoSQL?', op:['La relacional impone integridad referencial entre sus tablas; la NoSQL deja esa tarea al programa','La NoSQL no guarda datos en disco','La relacional no permite consultas','La NoSQL siempre es más lenta'], ok:0,
   pistas:['Piensa en quién se encarga de que los datos relacionados sean coherentes.'], exp:'De esa decisión salen las demás: la relacional es más consistente y la NoSQL escala más fácil con datos variados.', ver:'Relacional y no relacional'},
]);

/* ---------------- Unidad II ---------------- */
registrarPractica('mer',[
  {tipo:'alt', q:'«Cada paciente puede tener varios teléfonos». En el MER, teléfono es…', op:['Un atributo multivaluado','Un atributo derivado','Un atributo compuesto','Una entidad débil'], ok:0,
   pistas:['Un mismo paciente tiene varios valores a la vez.'], exp:'Multivaluado: varios valores para un mismo registro. Se dibuja con elipse doble.', ver:'Simbología de Chen'},
  {tipo:'alt', q:'La edad de una persona, si ya se guarda su fecha de nacimiento, es…', op:['Un atributo derivado','Un atributo clave','Un atributo multivaluado','Una relación'], ok:0,
   pistas:['¿Se puede calcular a partir de otro dato?'], exp:'Derivado: se calcula y no conviene guardarlo, porque cambia solo con el tiempo.', ver:'Simbología de Chen'},
  {tipo:'alt', q:'«La consulta médica de un paciente no tiene sentido sin el paciente». En el MER, Consulta es…', op:['Una entidad débil','Una entidad fuerte','Un atributo compuesto','Una relación N:M'], ok:0,
   pistas:['¿Existe por sí sola?'], exp:'Entidad débil: depende de otra para existir y se dibuja con rectángulo doble.', ver:'Simbología de Chen'},
  {tipo:'des', q:'Del enunciado «Un <b>cliente</b> <u>arrienda</u> <b>vehículos</b> en una <b>sucursal</b>; cada vehículo tiene patente, marca y color», identifica entidades, relaciones y atributos.',
   pistas:['Sustantivos con datos propios son entidades. Verbos son relaciones.','Patente, marca y color describen al vehículo.'],
   pasos:[{cod:'Entidades:  Cliente, Vehículo, Sucursal\nRelación:   Arrienda (Cliente, Vehículo, Sucursal)\nAtributos:  Vehículo(patente PK, marca, color)', nota:'Color no es entidad: solo describe al vehículo.'}],
   res:'Entidades Cliente, Vehículo y Sucursal, unidas por Arrienda. Patente, marca y color son atributos de Vehículo.', ver:'Leer un enunciado'},
]);

registrarPractica('cardinalidades',[
  {tipo:'alt', q:'Un autor escribe varios libros y cada libro tiene un solo autor. ¿Qué cardinalidad tiene Autor–Libro?', op:['1:N','N:M','1:1','N:1 desde Autor'], ok:0,
   pistas:['Un autor, ¿con cuántos libros? Un libro, ¿con cuántos autores?'], exp:'Muchos en un sentido y uno en el otro: 1:N.', ver:'Las dos preguntas'},
  {tipo:'alt', q:'En una relación 1:N entre Autor y Libro, ¿dónde va la clave foránea?', op:['En Libro, apuntando a Autor','En Autor, apuntando a Libro','En una tabla intermedia','En las dos tablas'], ok:0,
   pistas:['La clave del lado 1 baja al lado N.'], pasos:[{cod:'libro(id_libro PK, titulo, id_autor FK → autor)', nota:'Cada libro guarda a su único autor.'}], ver:'Las dos preguntas'},
  {tipo:'des', q:'Un estudiante se inscribe en varios cursos y un curso tiene muchos estudiantes. Pasa esta relación a tablas.',
   pistas:['Es N:M: hace falta una tabla en el medio.'],
   pasos:[{cod:'estudiante(id_estudiante PK, nombre)\ncurso(id_curso PK, nombre)\ninscripcion(id_estudiante FK, id_curso FK, fecha, nota)\n  PK compuesta: (id_estudiante, id_curso)', nota:'La tabla intermedia guarda datos del hecho, como la fecha y la nota.'}],
   res:'Una tabla inscripcion con las dos claves foráneas como clave primaria compuesta.', ver:'Resolver un N:M'},
  {tipo:'num', q:'Un modelo tiene 4 entidades y entre ellas hay dos relaciones 1:N y una N:M. ¿Cuántas tablas tiene al pasarlo a tablas?', ok:5, tol:0,
   pistas:['Las 1:N no crean tabla nueva. La N:M sí.'], pasos:[{tex:'4+0+0+1=5', nota:'Una tabla por entidad y una intermedia por la relación N:M.'}], ver:'Las dos preguntas'},
]);

registrarPractica('claves',[
  {tipo:'alt', q:'¿Por qué el nombre de una persona no sirve como clave primaria?', op:['Porque se puede repetir','Porque es muy largo','Porque es texto','Porque puede cambiar de mayúsculas'], ok:0,
   pistas:['¿Cuántas personas se llaman Juan?'], exp:'La clave primaria tiene que ser única e irrepetible. El RUT sí lo es.', ver:'Claves'},
  {tipo:'alt', q:'En prestamo(id_socio, id_libro, fecha_prestamo), si un socio puede pedir el mismo libro en fechas distintas, ¿cuál es una buena clave primaria?', op:['(id_socio, id_libro, fecha_prestamo)','id_socio','(id_socio, id_libro)','id_libro'], ok:0,
   pistas:['¿Qué combinación no se puede repetir?'], exp:'El mismo socio con el mismo libro se repite en otra fecha, así que la fecha tiene que ser parte de la clave. Otra opción es agregar un id_prestamo propio.', ver:'Claves'},
  {tipo:'num', q:'En la base de la biblioteca, ¿cuántas claves foráneas tiene la tabla <code>prestamo</code>?', ok:2, tol:0,
   pistas:['Mira qué columnas apuntan a otras tablas.'], pasos:[{cod:'prestamo.id_socio → socio\nprestamo.id_libro → libro', nota:''}], lab:sql('SELECT * FROM prestamo;'), ver:'Claves'},
  {tipo:'alt', q:'¿Qué columna NO va en un diccionario de datos?', op:['El valor de cada registro','El tipo de dato','Si acepta nulos','Si es clave primaria o foránea'], ok:0,
   pistas:['El diccionario describe la estructura, no los datos.'], exp:'El diccionario documenta cada atributo: nombre, tipo, largo, nulos, clave y descripción.', ver:'Diccionario de datos'},
]);

registrarPractica('normalizacion',[
  {tipo:'alt', q:'Una tabla tiene la columna <code>telefonos</code> con valores como "111, 222". ¿Qué forma normal no cumple?', op:['1FN','2FN','3FN','FNBC'], ok:0,
   pistas:['Cada celda debe tener un solo valor.'], exp:'Viola 1FN. Se arregla con una tabla telefono(id_persona, telefono).', ver:'Las formas normales'},
  {tipo:'alt', q:'En prestamo(<u>id_socio</u>, <u>id_libro</u>, titulo_libro, fecha), con clave (id_socio, id_libro), ¿qué forma normal no se cumple?', op:['2FN, porque titulo_libro depende solo de id_libro','3FN, porque fecha depende de titulo','1FN, porque hay dos claves','Se cumplen todas'], ok:0,
   pistas:['¿titulo_libro depende de toda la clave o solo de una parte?'], exp:'Una dependencia parcial de la clave compuesta rompe la 2FN. El título va en la tabla libro.', ver:'Las formas normales'},
  {tipo:'des', q:'Lleva a 3FN la tabla libro(<u>id_libro</u>, titulo, id_autor, nombre_autor, pais_autor).',
   pistas:['nombre_autor y pais_autor dependen de id_autor, que no es la clave.'],
   pasos:[{cod:'libro(id_libro PK, titulo, id_autor FK)\nautor(id_autor PK, nombre_autor, pais_autor)', nota:'Se elimina la dependencia transitiva id_libro → id_autor → país.'}],
   res:'Dos tablas: libro con la FK id_autor y autor con su nombre y país.', ver:'Las formas normales'},
  {tipo:'alt', q:'En una tabla sin normalizar, cambiar la dirección de un cliente obliga a editar 40 filas. ¿Qué anomalía es?', op:['De actualización','De inserción','De borrado','Ninguna'], ok:0,
   pistas:['El dato está repetido.'], exp:'Si se olvida una de las 40 filas, la base queda con dos direcciones distintas para el mismo cliente.', ver:'Por qué normalizar'},
]);

/* ---------------- Unidad III ---------------- */
registrarPractica('ddl',[
  {tipo:'des', q:'Escribe el <code>CREATE TABLE</code> de <code>socio</code> con id entero como clave primaria, nombre obligatorio de hasta 80 caracteres, comuna opcional y fecha de alta.',
   pistas:['NOT NULL marca lo obligatorio.'],
   pasos:[{cod:'CREATE TABLE socio (\n  id_socio   INT PRIMARY KEY,\n  nombre     VARCHAR(80) NOT NULL,\n  comuna     VARCHAR(40),\n  fecha_alta DATE\n);', nota:''}],
   res:'Ver el código: PRIMARY KEY en id_socio y NOT NULL en nombre.', ver:'Crear'},
  {tipo:'des', q:'Agrega a la tabla <code>libro</code> una restricción para que el precio nunca sea negativo.',
   pistas:['Una restricción CHECK.'], pasos:[{cod:'ALTER TABLE libro\nADD CONSTRAINT ck_precio CHECK (precio >= 0);', nota:''}],
   res:'ALTER TABLE con un CHECK (precio >= 0).', ver:'Cambiar y borrar'},
  {tipo:'alt', q:'Hay que crear las tablas autor y libro, con libro.id_autor como FK. ¿En qué orden?', op:['Primero autor, después libro','Primero libro, después autor','Da lo mismo','En una sola instrucción'], ok:0,
   pistas:['La FK apunta a una tabla que tiene que existir.'], exp:'La maestra primero. Para borrarlas, al revés: primero libro.', ver:'Crear'},
  {tipo:'alt', q:'¿Cuál vacía una tabla pero deja su estructura?', op:['TRUNCATE TABLE','DROP TABLE','ALTER TABLE','DROP DATABASE'], ok:0,
   pistas:['DROP borra la tabla completa.'], exp:'TRUNCATE borra todas las filas y deja la tabla. DROP la elimina.', ver:'Cambiar y borrar'},
]);

registrarPractica('dml-datos',[
  {tipo:'des', q:'Sube un 10 % el precio de todos los libros de poesía.',
   pistas:['UPDATE con SET y WHERE.'], pasos:[{cod:"UPDATE libro\nSET precio = precio * 1.10\nWHERE genero = 'Poesía';", nota:'Sin el WHERE subirían todos los libros.'}],
   res:'UPDATE … SET precio = precio * 1.10 WHERE genero = \'Poesía\'.', lab:sql("UPDATE libro SET precio = precio * 1.10 WHERE genero = 'Poesía';\nSELECT titulo, precio FROM libro WHERE genero = 'Poesía';"), ver:'Las tres instrucciones'},
  {tipo:'num', q:'¿Cuántas filas modifica <code>UPDATE prestamo SET fecha_devolucion = \'2025-12-01\' WHERE fecha_devolucion IS NULL;</code> en la base de la biblioteca?', ok:5, tol:0,
   pistas:['Cuenta los préstamos sin devolver.'], pasos:[{cod:'SELECT COUNT(*) FROM prestamo WHERE fecha_devolucion IS NULL;   -- 5', nota:'Antes de un UPDATE, el mismo WHERE en un SELECT dice qué filas va a tocar.'}],
   lab:sql('SELECT * FROM prestamo WHERE fecha_devolucion IS NULL;'), ver:'Las tres instrucciones'},
  {tipo:'alt', q:'¿Qué pasa con <code>DELETE FROM socio;</code>?', op:['Intenta borrar todos los socios','Borra la tabla socio','No hace nada porque falta el WHERE','Borra solo el primer socio'], ok:0,
   pistas:['Sin WHERE, la condición se cumple para todas las filas.'], exp:'Borra todas las filas. Con integridad referencial activa, fallará si algún socio tiene préstamos.', lab:sql('DELETE FROM socio;'), ver:'Las tres instrucciones'},
  {tipo:'des', q:'Registra que el socio 8 pidió el libro 2 el 2025-12-05 (id_prestamo 19, sin devolver).',
   pistas:['INSERT INTO con la lista de columnas.'], pasos:[{cod:"INSERT INTO prestamo (id_prestamo, id_socio, id_libro, fecha_prestamo, fecha_devolucion)\nVALUES (19, 8, 2, '2025-12-05', NULL);", nota:''}],
   res:'Un INSERT con fecha_devolucion en NULL.', lab:sql("INSERT INTO prestamo VALUES (19, 8, 2, '2025-12-05', NULL);\nSELECT * FROM prestamo WHERE id_socio = 8;"), ver:'Las tres instrucciones'},
]);

registrarPractica('consultas',[
  {tipo:'num', q:'¿Cuántas filas devuelve <code>SELECT * FROM libro WHERE genero = \'Novela\';</code>?', ok:6, tol:0,
   pistas:['Corre la consulta en el laboratorio o cuenta en la tabla libro.'], pasos:[{cod:"SELECT COUNT(*) FROM libro WHERE genero = 'Novela';   -- 6", nota:''}], lab:sql("SELECT * FROM libro WHERE genero = 'Novela';"), ver:'La forma básica'},
  {tipo:'num', q:'¿Cuántos libros se publicaron entre 1950 y 1970, ambos incluidos?', ok:5, tol:0,
   pistas:['BETWEEN incluye los extremos.'], pasos:[{cod:'SELECT COUNT(*) FROM libro WHERE anio BETWEEN 1950 AND 1970;   -- 5', nota:'Canto general (1950), Bestiario (1951), Rayuela y La ciudad y los perros (1963) y Cien años de soledad (1967).'}], lab:sql('SELECT titulo, anio FROM libro WHERE anio BETWEEN 1950 AND 1970;'), ver:'La forma básica'},
  {tipo:'num', q:'¿Cuántos títulos contienen la palabra "amor"?', ok:2, tol:0,
   pistas:["LIKE '%amor%'."], pasos:[{cod:"SELECT titulo FROM libro WHERE titulo LIKE '%amor%';", nota:'Veinte poemas de amor y El amor en los tiempos del cólera.'}], lab:sql("SELECT titulo FROM libro WHERE titulo LIKE '%amor%';"), ver:'La forma básica'},
  {tipo:'alt', q:'¿Por qué <code>WHERE fecha_devolucion = NULL</code> no devuelve ninguna fila?', op:['Porque nada es igual a NULL: se usa IS NULL','Porque NULL se escribe entre comillas','Porque falta un ORDER BY','Porque la columna es de tipo fecha'], ok:0,
   pistas:['NULL significa "desconocido".'], exp:'Comparar con NULL da desconocido, nunca verdadero. Lo correcto es IS NULL.', lab:sql('SELECT * FROM prestamo WHERE fecha_devolucion = NULL;'), ver:'La forma básica'},
  {tipo:'alt', q:'¿Por qué falla <code>SELECT precio * 1.19 AS con_iva FROM libro WHERE con_iva > 15000;</code> en SQL Server?', op:['El WHERE se ejecuta antes del SELECT, así que el alias todavía no existe','IVA no se puede calcular en SQL','Falta GROUP BY','AS no se puede usar con números'], ok:0,
   pistas:['Revisa el orden de ejecución.'], exp:'Se repite la expresión en el WHERE (precio * 1.19 > 15000) o se usa una subconsulta.', ver:'Orden de ejecución'},
  {tipo:'num', q:'¿Cuántas comunas distintas tienen los socios?', ok:4, tol:0,
   pistas:['COUNT(DISTINCT …).'], pasos:[{cod:'SELECT COUNT(DISTINCT comuna) FROM socio;   -- 4', nota:'Concepción, Talcahuano, San Pedro de la Paz y Chiguayante.'}], lab:sql('SELECT DISTINCT comuna FROM socio;'), ver:'La forma básica'},
]);

registrarPractica('joins',[
  {tipo:'num', q:'¿Cuántas filas devuelve <code>SELECT * FROM libro l JOIN autor a ON a.id_autor = l.id_autor;</code>?', ok:14, tol:0,
   pistas:['Hay 15 libros. ¿Alguno no tiene autor?'], pasos:[{cod:'-- Manual de lectura tiene id_autor NULL: no encuentra pareja\n15 - 1 = 14', nota:''}], lab:sql('SELECT l.titulo, a.nombre FROM libro l JOIN autor a ON a.id_autor = l.id_autor;'), ver:'Los tipos'},
  {tipo:'num', q:'¿Y con <code>LEFT JOIN</code> en vez de <code>JOIN</code>?', ok:15, tol:0,
   pistas:['LEFT JOIN conserva todos los libros.'], pasos:[{cod:'15 filas: el libro sin autor aparece con NULL en nombre', nota:''}], lab:{modo:'join', tipo:'left'}, ver:'Los tipos'},
  {tipo:'des', q:'Lista el nombre del socio y el título de cada libro que tiene prestado sin devolver.',
   pistas:['Une prestamo con socio y con libro.','Filtra fecha_devolucion IS NULL.'],
   pasos:[{cod:'SELECT s.nombre, l.titulo\nFROM prestamo p\nJOIN socio s ON s.id_socio = p.id_socio\nJOIN libro l ON l.id_libro = p.id_libro\nWHERE p.fecha_devolucion IS NULL;', nota:'Devuelve 5 filas.'}],
   res:'Dos JOIN desde prestamo y WHERE fecha_devolucion IS NULL.', lab:sql('SELECT s.nombre, l.titulo\nFROM prestamo p\nJOIN socio s ON s.id_socio = p.id_socio\nJOIN libro l ON l.id_libro = p.id_libro\nWHERE p.fecha_devolucion IS NULL;'), ver:'Varias tablas'},
  {tipo:'num', q:'¿Cuántos libros de autores chilenos hay?', ok:7, tol:0,
   pistas:['JOIN libro con autor y filtra por país.'], pasos:[{cod:"SELECT COUNT(*)\nFROM libro l JOIN autor a ON a.id_autor = l.id_autor\nWHERE a.pais = 'Chile';   -- 7", nota:'Dos de Mistral, dos de Neruda, dos de Allende y uno de Bolaño.'}], lab:sql("SELECT l.titulo, a.nombre FROM libro l JOIN autor a ON a.id_autor = l.id_autor WHERE a.pais = 'Chile';"), ver:'Los tipos'},
  {tipo:'des', q:'Con un <code>LEFT JOIN</code>, lista los libros que nunca se han prestado.',
   pistas:['LEFT JOIN de libro a prestamo, y quedarse con los que no encontraron pareja.'],
   pasos:[{cod:'SELECT l.titulo\nFROM libro l\nLEFT JOIN prestamo p ON p.id_libro = l.id_libro\nWHERE p.id_prestamo IS NULL;', nota:'Devuelve Ternura, Canto general y Manual de lectura.'}],
   res:'LEFT JOIN y WHERE p.id_prestamo IS NULL.', lab:sql('SELECT l.titulo\nFROM libro l\nLEFT JOIN prestamo p ON p.id_libro = l.id_libro\nWHERE p.id_prestamo IS NULL;'), ver:'Los tipos'},
]);

registrarPractica('agrupacion',[
  {tipo:'num', q:'¿Cuál es el precio promedio de los libros?', ok:12700, tol:0.5,
   pistas:['AVG(precio).'], pasos:[{cod:'SELECT AVG(precio) FROM libro;   -- 12700', nota:''}], lab:sql('SELECT AVG(precio) FROM libro;'), ver:'Agregar'},
  {tipo:'num', q:'¿Cuánto suman los precios de los libros de poesía?', ok:42600, tol:0.5,
   pistas:["SUM con WHERE genero = 'Poesía'."], pasos:[{cod:"SELECT SUM(precio) FROM libro WHERE genero = 'Poesía';   -- 42600", nota:'8900 + 7900 + 9900 + 15900.'}], lab:sql("SELECT titulo, precio FROM libro WHERE genero = 'Poesía';"), ver:'Agregar'},
  {tipo:'num', q:'¿Cuántos socios tienen 3 préstamos o más?', ok:3, tol:0,
   pistas:['GROUP BY id_socio y HAVING COUNT(*) >= 3.'], pasos:[{cod:'SELECT id_socio, COUNT(*)\nFROM prestamo\nGROUP BY id_socio\nHAVING COUNT(*) >= 3;', nota:'Ana, Camila y Elisa, con 4 cada una.'}], lab:sql('SELECT s.nombre, COUNT(*) AS prestamos\nFROM prestamo p JOIN socio s ON s.id_socio = p.id_socio\nGROUP BY s.id_socio, s.nombre\nORDER BY prestamos DESC;'), ver:'Agregar'},
  {tipo:'alt', q:'¿Qué está mal en <code>SELECT genero, titulo, COUNT(*) FROM libro GROUP BY genero;</code>?', op:['titulo no está en el GROUP BY ni dentro de una agregada','Falta un WHERE','COUNT(*) no se puede usar con GROUP BY','genero debería ir al final'], ok:0,
   pistas:['Cada grupo tiene varios títulos: ¿cuál mostraría?'], exp:'Toda columna del SELECT sin agregar va en el GROUP BY. SQL Server da error; otros motores muestran un título cualquiera.', ver:'Agregar'},
  {tipo:'alt', q:'Quieres los géneros con un precio promedio sobre 12.000. ¿Dónde va la condición?', op:['En HAVING AVG(precio) > 12000','En WHERE AVG(precio) > 12000','En el ORDER BY','En el SELECT'], ok:0,
   pistas:['La condición es sobre un grupo, no sobre una fila.'], pasos:[{cod:'SELECT genero, AVG(precio)\nFROM libro\nGROUP BY genero\nHAVING AVG(precio) > 12000;', nota:'WHERE no acepta funciones agregadas.'}], lab:sql('SELECT genero, AVG(precio) AS promedio\nFROM libro\nGROUP BY genero\nHAVING AVG(precio) > 12000;'), ver:'Agregar'},
]);

registrarPractica('subconsultas',[
  {tipo:'num', q:'¿Cuántos libros cuestan más que el precio promedio?', ok:8, tol:0,
   pistas:['Compara con (SELECT AVG(precio) FROM libro).'], pasos:[{cod:'SELECT COUNT(*) FROM libro\nWHERE precio > (SELECT AVG(precio) FROM libro);   -- 8', nota:'El promedio es 12.700.'}], lab:sql('SELECT titulo, precio FROM libro\nWHERE precio > (SELECT AVG(precio) FROM libro);'), ver:'Subconsultas'},
  {tipo:'num', q:'¿Cuántos socios nunca han pedido un libro?', ok:1, tol:0,
   pistas:['NOT IN (SELECT id_socio FROM prestamo).'], pasos:[{cod:'SELECT nombre FROM socio\nWHERE id_socio NOT IN (SELECT id_socio FROM prestamo);', nota:'Solo Hugo Vera.'}], lab:sql('SELECT nombre FROM socio\nWHERE id_socio NOT IN (SELECT id_socio FROM prestamo);'), ver:'Subconsultas'},
  {tipo:'num', q:'¿Cuántas filas devuelve <code>SELECT comuna FROM socio UNION SELECT pais FROM autor;</code>?', ok:8, tol:0,
   pistas:['UNION quita repetidos.'], pasos:[{cod:'4 comunas distintas + 4 países distintos = 8', nota:'Con UNION ALL serían 16: 8 socios y 8 autores.'}], lab:sql('SELECT comuna FROM socio\nUNION\nSELECT pais FROM autor;'), ver:'Operaciones de conjuntos'},
  {tipo:'des', q:'Usa <code>EXCEPT</code> para obtener los id de libros que nunca se han prestado.',
   pistas:['Todos los libros menos los que aparecen en prestamo.'], pasos:[{cod:'SELECT id_libro FROM libro\nEXCEPT\nSELECT id_libro FROM prestamo;', nota:'Devuelve 2, 4 y 15.'}],
   res:'SELECT id_libro FROM libro EXCEPT SELECT id_libro FROM prestamo.', lab:sql('SELECT id_libro FROM libro\nEXCEPT\nSELECT id_libro FROM prestamo;'), ver:'Operaciones de conjuntos'},
]);

registrarPractica('vistas-dcl',[
  {tipo:'alt', q:'¿Qué guarda una vista común?', op:['La consulta, no los datos','Una copia de los datos','Un índice','Los permisos de la tabla'], ok:0,
   pistas:['Cada vez que se usa, se vuelve a correr.'], exp:'La vista materializada es la que guarda el resultado y hay que refrescarla.', ver:'Vistas'},
  {tipo:'des', q:'Crea una vista <code>v_libros_chilenos</code> con título y autor de los libros de autores chilenos.',
   pistas:['CREATE VIEW … AS seguido de la consulta con JOIN.'],
   pasos:[{cod:"CREATE VIEW v_libros_chilenos AS\nSELECT l.titulo, a.nombre AS autor\nFROM libro l\nJOIN autor a ON a.id_autor = l.id_autor\nWHERE a.pais = 'Chile';", nota:''}],
   res:'CREATE VIEW con el JOIN y el filtro por país.', lab:sql("CREATE VIEW v_libros_chilenos AS\nSELECT l.titulo, a.nombre AS autor\nFROM libro l JOIN autor a ON a.id_autor = l.id_autor\nWHERE a.pais = 'Chile';\n\nSELECT * FROM v_libros_chilenos;"), ver:'Vistas'},
  {tipo:'des', q:'Da al usuario <code>ayudante</code> permiso para leer e insertar préstamos, pero no para borrarlos.',
   pistas:['GRANT para lo que puede, DENY para lo que no.'], pasos:[{cod:'GRANT SELECT, INSERT ON prestamo TO ayudante;\nDENY DELETE ON prestamo TO ayudante;', nota:'Sin el DENY tampoco podría borrar, pero así queda explícito aunque reciba permisos por un rol.'}],
   res:'GRANT SELECT, INSERT y DENY DELETE sobre prestamo.', ver:'DCL: permisos'},
  {tipo:'alt', q:'¿Qué hace un upsert como <code>MERGE</code>?', op:['Actualiza la fila si existe y la inserta si no','Une dos tablas en una','Borra duplicados','Crea una vista'], ok:0,
   pistas:['Update + insert.'], exp:'Evita tener que preguntar antes si la fila existe.', ver:'Upsert con MERGE'},
]);

/* ---------------- Unidad IV ---------------- */
registrarPractica('tsql',[
  {tipo:'num', q:'¿Qué imprime este código?<pre class="code">DECLARE @i INT = 1, @s INT = 0;\nWHILE @i &lt;= 4\nBEGIN\n    SET @s = @s + @i;\n    SET @i = @i + 1;\nEND\nPRINT @s;</pre>', ok:10, tol:0,
   pistas:['Suma 1 + 2 + 3 + 4.'], pasos:[{cod:'@s: 1, 3, 6, 10', nota:''}], ver:'Variables y control de flujo'},
  {tipo:'alt', q:'¿Qué devuelve <code>SUBSTRING(\'Biblioteca\', 1, 5)</code>?', op:['Biblio','Bibli','iblio','Biblioteca'], ok:1,
   pistas:['Desde la posición 1, 5 caracteres.'], exp:'B-i-b-l-i: «Bibli». En T-SQL las posiciones parten en 1.', ver:'Variables y control de flujo'},
  {tipo:'alt', q:'¿Cuál es una diferencia entre una función y un procedimiento almacenado en SQL Server?', op:['La función se usa dentro de un SELECT y no puede modificar datos; el procedimiento se llama con EXEC y sí puede','El procedimiento siempre devuelve un valor','La función se llama con EXEC','No hay diferencia'], ok:0,
   pistas:['Piensa en dónde se usa cada una.'], exp:'Por eso registrar una devolución (un UPDATE) va en un procedimiento.', ver:'Funciones y procedimientos'},
  {tipo:'des', q:'Escribe un procedimiento <code>socios_de_comuna</code> que reciba una comuna y liste sus socios.',
   pistas:['CREATE PROCEDURE con un parámetro @comuna.'],
   pasos:[{cod:'CREATE PROCEDURE dbo.socios_de_comuna @comuna VARCHAR(40)\nAS\nBEGIN\n    SELECT nombre, fecha_alta\n    FROM socio\n    WHERE comuna = @comuna;\nEND;\n\nEXEC dbo.socios_de_comuna @comuna = \'Concepción\';', nota:''}],
   res:'Un CREATE PROCEDURE con @comuna en el WHERE.', ver:'Funciones y procedimientos'},
]);

registrarPractica('cursores-triggers',[
  {tipo:'alt', q:'¿En qué orden se usa un cursor?', op:['DECLARE, OPEN, FETCH, CLOSE, DEALLOCATE','OPEN, DECLARE, FETCH, CLOSE','DECLARE, FETCH, OPEN, DEALLOCATE','FETCH, OPEN, CLOSE'], ok:0,
   pistas:['Primero se define, luego se abre.'], exp:'El FETCH va dentro de un WHILE @@FETCH_STATUS = 0.', ver:'Cursores'},
  {tipo:'alt', q:'Un trigger AFTER UPDATE sobre libro necesita el precio anterior y el nuevo. ¿De dónde los saca?', op:['Del precio en deleted (anterior) y en inserted (nuevo)','Solo de inserted','De una variable global','De la tabla libro, que todavía tiene el anterior'], ok:0,
   pistas:['Un UPDATE llena las dos tablas especiales.'], exp:'deleted guarda las filas como eran e inserted como quedaron.', ver:'Triggers'},
  {tipo:'des', q:'Escribe un trigger que guarde en <code>auditoria_precio(id_libro, precio_antes, precio_despues, fecha)</code> cada cambio de precio de un libro.',
   pistas:['AFTER UPDATE, uniendo inserted con deleted por id_libro.'],
   pasos:[{cod:'CREATE TRIGGER trg_auditoria_precio\nON libro\nAFTER UPDATE\nAS\nBEGIN\n    INSERT INTO auditoria_precio (id_libro, precio_antes, precio_despues, fecha)\n    SELECT d.id_libro, d.precio, i.precio, GETDATE()\n    FROM deleted d\n    JOIN inserted i ON i.id_libro = d.id_libro\n    WHERE d.precio <> i.precio;\nEND;', nota:'Funciona aunque un UPDATE cambie muchas filas a la vez, porque trabaja sobre el conjunto.'}],
   res:'Un trigger AFTER UPDATE que inserta desde deleted unido con inserted.', ver:'Triggers'},
  {tipo:'alt', q:'¿Por qué se recomienda evitar los cursores cuando se puede?', op:['Procesan fila por fila y son lentos frente a una instrucción sobre todo el conjunto','No se pueden cerrar','No aceptan JOIN','Borran los datos al terminar'], ok:0,
   pistas:['SQL está pensado para trabajar con conjuntos.'], exp:'Un UPDATE con WHERE hace en una pasada lo que un cursor hace en mil vueltas.', ver:'Cursores'},
]);
})();

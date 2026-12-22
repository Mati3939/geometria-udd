/* Repaso de Base de Datos: un registerModule por tema. */
(()=>{const R=String.raw;

/* ---------------- Unidad I ---------------- */
registerModule({id:'que-es', title:'Bases de datos y RDBMS', unidad:'I',
  lead:'Qué es una base de datos, qué hace el gestor y qué significa relacional.',
  build(sec){
    tarjeta(sec,'Definiciones',[
      {lista:[R`<b>Base de datos:</b> una colección organizada de datos que responde a las necesidades de información de una organización. Tiene un asunto: no se mezclan datos sin relación.`,R`<b>RDBMS:</b> el Sistema de Gestión de Bases de Datos Relacionales. Administra crear, consultar, actualizar y proteger los datos. Ejemplos: SQL Server, Oracle, MySQL y PostgreSQL.`,R`<b>Atributo, registro y entidad:</b> el atributo es un dato (nombre), el registro es una fila con todos sus atributos y la entidad es la estructura que comparten (la tabla).`]}
    ]);
    tarjeta(sec,'Maestro y transacción',[
      {tabla:{h:['','Entidad maestra','Entidad transaccional'],f:[
        [R`Qué guarda`,R`Cosas que existen: clientes, libros, productos`,R`Hechos que ocurren entre cosas: ventas, préstamos, pagos`],
        [R`Cómo crece`,R`Poco`,R`Mucho, con cada operación`],
        [R`Clave típica`,R`Simple (un id)`,R`Compuesta o con varias claves foráneas`]]}},
      {nota:R`Integridad referencial: no se puede crear ni borrar un registro de una transacción que apunte a un maestro que no existe. Si intentas borrar un socio que tiene préstamos, la base se niega.`}
    ]);
    tarjeta(sec,'Relacional y no relacional',[
      {tabla:{h:['','Relacional (SQL)','No relacional (NoSQL)'],f:[
        [R`Estructura`,R`Tablas con esquema fijo`,R`Documentos, clave-valor, grafos o columnas`],
        [R`Integridad referencial`,R`Sí, la impone la base`,R`No, la cuida el programa`],
        [R`Lo bueno`,R`Consistencia y consultas que cruzan tablas`,R`Escala y velocidad con datos variados`],
        [R`Ejemplos`,R`SQL Server, PostgreSQL, MySQL`,R`MongoDB, Redis, Cassandra`]]}}
    ]);
  }});

/* ---------------- Unidad II ---------------- */
registerModule({id:'mer', title:'El modelo entidad-relación', unidad:'II',
  lead:'Entidades, relaciones y atributos, y cómo sacarlos de un enunciado.',
  build(sec){
    tarjeta(sec,'Leer un enunciado',[
      R`Un MER se lee como una oración: las <b>entidades</b> son sustantivos y las <b>relaciones</b> son verbos. Subraya los sustantivos del enunciado (candidatos a entidad) y los verbos que los unen (candidatos a relación).`,
      {lista:[R`<b>Proceso:</b> levantamiento (qué información se necesita), agrupación (qué atributos van juntos), diagramación y depuración.`,R`Un sustantivo que solo describe a otro (el color de un auto) es un <b>atributo</b>, no una entidad.`]}
    ]);
    tarjeta(sec,'Simbología de Chen',[
      {tabla:{h:['Símbolo','Qué es','Ejemplo'],f:[
        [R`Rectángulo`,R`Entidad fuerte: existe por sí sola`,R`Paciente`],
        [R`Rectángulo doble`,R`Entidad débil: depende de otra para existir`,R`Consulta de un paciente`],
        [R`Rombo`,R`Relación, con sus cardinalidades a los lados`,R`Atiende`],
        [R`Elipse con nombre subrayado`,R`Atributo clave`,R`rut`],
        [R`Elipse doble`,R`Atributo multivaluado: varios valores a la vez`,R`teléfonos`],
        [R`Elipse punteada`,R`Atributo derivado: se calcula de otro`,R`edad (de la fecha de nacimiento)`],
        [R`Elipse con elipses colgando`,R`Atributo compuesto: tiene partes con sentido`,R`dirección = calle + número + comuna`]]}}
    ]);
  }});

registerModule({id:'cardinalidades', title:'Cardinalidades', unidad:'II',
  lead:'1:1, 1:N y N:M, y cómo se pasan a tablas.',
  build(sec){
    tarjeta(sec,'Las dos preguntas',[
      R`Para cada relación entre A y B se pregunta: ¿un A con cuántos B se puede relacionar? y ¿un B con cuántos A? Si en un sentido es "muchos" y en el otro "uno", es 1:N. Si es "muchos" en ambos, es N:M.`,
      {tabla:{h:['Cardinalidad','Ejemplo','Cómo se implementa'],f:[
        [R`1:1`,R`Persona – Pasaporte`,R`La clave de uno va como foránea única en el otro`],
        [R`1:N`,R`Autor – Libro`,R`La clave del lado 1 baja como foránea al lado N`],
        [R`N:M`,R`Socio – Libro (préstamos)`,R`Una tabla intermedia con las dos claves`]]}}
    ]);
    tarjeta(sec,'Resolver un N:M',[
      {cod:`-- Socio N:M Libro se resuelve con Prestamo en el medio
socio(id_socio PK, nombre, ...)
libro(id_libro PK, titulo, ...)
prestamo(id_prestamo PK, id_socio FK, id_libro FK, fecha_prestamo, ...)`},
      {nota:R`La tabla intermedia casi siempre es una transacción: guarda cuándo ocurrió el cruce y otros datos del hecho.`}
    ]);
  }});

registerModule({id:'claves', title:'Claves y diccionario de datos', unidad:'II',
  lead:'Clave primaria, clave foránea y la ficha de cada atributo.',
  build(sec){
    tarjeta(sec,'Claves',[
      {lista:[R`<b>Clave primaria (PK):</b> identifica cada registro de forma única y no puede ser nula. El nombre no sirve: hay muchos Juanes. El RUT sí.`,R`<b>Simple o compuesta:</b> una sola columna, o varias que juntas identifican el registro (qué trabajador, qué empleador y qué fecha).`,R`<b>Clave foránea (FK):</b> una columna que guarda la PK de otra tabla. Es lo que la base usa para imponer la integridad referencial.`,R`<b>Clave candidata:</b> cualquier columna que podría ser PK. La que no se elige queda como clave alternativa (UNIQUE).`]}
    ]);
    tarjeta(sec,'Diccionario de datos',[
      R`Una tabla por entidad que documenta cada atributo, para que cualquiera pueda construir la base sin preguntar.`,
      {tabla:{h:['Atributo','Tipo','Largo','Nulo','Clave','Descripción'],f:[
        [R`id_socio`,R`INT`,R``,R`No`,R`PK`,R`Identificador del socio`],
        [R`nombre`,R`VARCHAR`,R`80`,R`No`,R``,R`Nombre completo`],
        [R`comuna`,R`VARCHAR`,R`40`,R`Sí`,R``,R`Comuna donde vive`],
        [R`fecha_alta`,R`DATE`,R``,R`No`,R``,R`Día en que se inscribió`]]}}
    ]);
  }});

registerModule({id:'normalizacion', title:'Normalización', unidad:'II',
  lead:'Partir las tablas hasta que cada dato viva en un solo lugar.',
  build(sec){
    tarjeta(sec,'Por qué normalizar',[
      R`Una tabla mal diseñada repite datos, y eso trae <b>anomalías</b>: al actualizar hay que cambiar el mismo dato en muchas filas (si se olvida una, queda inconsistente), al insertar no se puede guardar algo sin inventar otra cosa, y al borrar se pierde información que no se quería perder.`,
      {nota:R`Dependencia funcional: $A\to B$ significa que conociendo $A$ se sabe $B$. Por ejemplo, id_libro → título.`}
    ]);
    tarjeta(sec,'Las formas normales',[
      {tabla:{h:['Forma','Regla','Qué se arregla'],f:[
        [R`1FN`,R`Cada celda tiene un solo valor atómico y no hay grupos repetidos`,R`"teléfonos: 111, 222" en una celda`],
        [R`2FN`,R`1FN y ningún atributo depende solo de una parte de una PK compuesta`,R`En prestamo(id_socio, id_libro, título), título depende solo de id_libro`],
        [R`3FN`,R`2FN y ningún atributo no clave depende de otro atributo no clave`,R`libro(id, id_autor, país_autor): el país depende del autor`],
        [R`FNBC`,R`Todo determinante es clave candidata`,R`Casos con varias claves candidatas solapadas`],
        [R`4FN`,R`FNBC y no hay dependencias multivaluadas independientes en la misma tabla`,R`empleado(id, idioma, habilidad) si idiomas y habilidades no se relacionan`],
        [R`5FN`,R`4FN y la tabla no se puede partir en más sin perder información al unir`,R`Relaciones de tres entidades que en verdad son tres relaciones de a dos`]]}},
      {nota:R`En la práctica casi siempre basta llegar a 3FN. La frase para recordarla: cada atributo depende de la clave, de toda la clave y de nada más que la clave.`}
    ]);
  }});

/* ---------------- Unidad III ---------------- */
registerModule({id:'ddl', title:'DDL: crear y cambiar la estructura', unidad:'III',
  lead:'CREATE, ALTER y DROP para bases, tablas, relaciones e índices.',
  build(sec){
    tarjeta(sec,'Crear',[
      {cod:`CREATE DATABASE biblioteca;
USE biblioteca;

CREATE TABLE autor (
  id_autor INT PRIMARY KEY,
  nombre   VARCHAR(80) NOT NULL,
  pais     VARCHAR(40)
);

CREATE TABLE libro (
  id_libro INT IDENTITY(1,1) PRIMARY KEY,     -- autoincremental en SQL Server
  titulo   VARCHAR(120) NOT NULL,
  id_autor INT,
  precio   INT CHECK (precio >= 0),
  CONSTRAINT fk_libro_autor FOREIGN KEY (id_autor) REFERENCES autor(id_autor)
);

CREATE INDEX ix_libro_titulo ON libro(titulo);`},
      {lista:[R`<b>Restricciones:</b> <code>PRIMARY KEY</code>, <code>FOREIGN KEY</code>, <code>NOT NULL</code>, <code>UNIQUE</code>, <code>CHECK</code> y <code>DEFAULT</code>.`,R`Un <b>índice</b> acelera las búsquedas por esa columna a cambio de hacer más lentas las inserciones.`,R`La tabla maestra se crea primero: una FK no puede apuntar a una tabla que todavía no existe.`]}
    ]);
    tarjeta(sec,'Cambiar y borrar',[
      {cod:`ALTER TABLE socio ADD telefono VARCHAR(20);
ALTER TABLE socio ALTER COLUMN telefono VARCHAR(30);   -- SQL Server
ALTER TABLE socio DROP COLUMN telefono;

DROP INDEX ix_libro_titulo ON libro;
DROP TABLE prestamo;      -- primero las que apuntan a otras
DROP DATABASE biblioteca;`},
      {nota:R`<code>DROP TABLE</code> borra la tabla entera. <code>TRUNCATE TABLE</code> la vacía y deja la estructura. <code>DELETE</code> borra filas y es DML, no DDL.`}
    ]);
  }});

registerModule({id:'dml-datos', title:'DML: insertar, actualizar y borrar', unidad:'III',
  lead:'Mover datos dentro de una estructura que ya existe.',
  build(sec){
    tarjeta(sec,'Las tres instrucciones',[
      {cod:`INSERT INTO socio (id_socio, nombre, comuna, fecha_alta)
VALUES (9, 'Irene Lagos', 'Concepción', '2025-12-01');

UPDATE libro
SET precio = precio * 1.10
WHERE genero = 'Novela';

DELETE FROM prestamo
WHERE fecha_devolucion IS NOT NULL AND fecha_prestamo < '2025-05-01';`},
      {lista:[R`Un <code>UPDATE</code> o <code>DELETE</code> sin <code>WHERE</code> afecta a <b>todas</b> las filas.`,R`Antes de borrar o actualizar, corre la misma condición con <code>SELECT</code> para ver qué filas toca.`,R`Si la integridad referencial está activa, no se puede borrar un autor que tiene libros sin antes borrar o reasignar esos libros.`]}
    ]);
  }});

registerModule({id:'consultas', title:'SELECT: filtrar y ordenar', unidad:'III',
  lead:'Elegir columnas y filas, y el orden en que se ejecuta una consulta.',
  build(sec){
    tarjeta(sec,'La forma básica',[
      {cod:`SELECT titulo, precio
FROM libro
WHERE genero = 'Novela' AND precio > 14000
ORDER BY precio DESC;`},
      {lista:[R`<b>Comparar:</b> <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>BETWEEN 1950 AND 1970</code> (incluye los extremos), <code>IN ('Chile', 'Perú')</code>.`,R`<b>Texto:</b> <code>LIKE '%amor%'</code> busca "amor" en cualquier parte; <code>_</code> es un solo carácter.`,R`<b>Nulos:</b> se pregunta con <code>IS NULL</code> o <code>IS NOT NULL</code>. <code>= NULL</code> nunca es verdadero.`,R`<b>Sin repetidos:</b> <code>SELECT DISTINCT comuna FROM socio</code>.`,R`<b>Primeras filas:</b> <code>SELECT TOP 5</code> en SQL Server, <code>LIMIT 5</code> en MySQL, PostgreSQL y SQLite.`]}
    ]);
    tarjeta(sec,'Orden de ejecución',[
      R`Se escribe en un orden y se ejecuta en otro. Por eso un alias del SELECT no se puede usar en el WHERE.`,
      {tabla:{h:['Paso','Cláusula','Qué hace'],f:[
        [R`1`,R`FROM y JOIN`,R`Arma la tabla de trabajo`],
        [R`2`,R`WHERE`,R`Filtra filas`],
        [R`3`,R`GROUP BY`,R`Agrupa`],
        [R`4`,R`HAVING`,R`Filtra grupos`],
        [R`5`,R`SELECT`,R`Elige y calcula columnas`],
        [R`6`,R`ORDER BY`,R`Ordena (aquí sí se pueden usar alias)`]]}}
    ]);
  }});

registerModule({id:'joins', title:'JOIN: cruzar tablas', unidad:'III',
  lead:'INNER, LEFT, RIGHT y FULL, y cuándo usar cada uno.',
  build(sec){
    tarjeta(sec,'Los tipos',[
      {cod:`SELECT l.titulo, a.nombre AS autor
FROM libro l
INNER JOIN autor a ON a.id_autor = l.id_autor;`},
      {tabla:{h:['JOIN','Qué filas quedan'],f:[
        [R`INNER`,R`Solo las que tienen pareja en las dos tablas`],
        [R`LEFT`,R`Todas las de la izquierda; sin pareja, NULL a la derecha`],
        [R`RIGHT`,R`Todas las de la derecha; sin pareja, NULL a la izquierda`],
        [R`FULL`,R`Todas, de ambos lados`],
        [R`CROSS`,R`Todas las combinaciones posibles (producto cartesiano)`]]}},
      {nota:R`Truco para encontrar lo que no tiene pareja: LEFT JOIN y luego <code>WHERE derecha.id IS NULL</code>. Así se listan los socios que nunca pidieron un libro.`}
    ]);
    tarjeta(sec,'Varias tablas',[
      {cod:`SELECT s.nombre, l.titulo, p.fecha_prestamo
FROM prestamo p
JOIN socio s ON s.id_socio = p.id_socio
JOIN libro l ON l.id_libro = p.id_libro
WHERE p.fecha_devolucion IS NULL;`},
      {nota:R`Cada JOIN necesita su ON. Si lo olvidas, se multiplican las filas.`}
    ]);
  }});

registerModule({id:'agrupacion', title:'Funciones agregadas y GROUP BY', unidad:'III',
  lead:'Resumir muchas filas en un número, por grupo.',
  build(sec){
    tarjeta(sec,'Agregar',[
      {cod:`SELECT genero,
       COUNT(*)    AS libros,
       AVG(precio) AS precio_medio,
       MAX(precio) AS mas_caro
FROM libro
GROUP BY genero
HAVING COUNT(*) >= 2
ORDER BY libros DESC;`},
      {lista:[R`<b>Funciones:</b> <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>.`,R`<code>COUNT(*)</code> cuenta filas. <code>COUNT(columna)</code> no cuenta los NULL. <code>COUNT(DISTINCT columna)</code> cuenta valores distintos.`,R`Toda columna del SELECT que no está dentro de una agregada tiene que ir en el GROUP BY.`,R`<b>WHERE</b> filtra filas antes de agrupar. <b>HAVING</b> filtra grupos después, y es el único que acepta agregadas.`]}
    ]);
  }});

registerModule({id:'subconsultas', title:'Subconsultas y conjuntos', unidad:'III',
  lead:'Una consulta dentro de otra, y UNION, INTERSECT y EXCEPT.',
  build(sec){
    tarjeta(sec,'Subconsultas',[
      {cod:`-- libros más caros que el promedio
SELECT titulo, precio
FROM libro
WHERE precio > (SELECT AVG(precio) FROM libro);

-- socios que nunca pidieron nada
SELECT nombre
FROM socio
WHERE id_socio NOT IN (SELECT id_socio FROM prestamo);

-- lo mismo con EXISTS
SELECT nombre FROM socio s
WHERE NOT EXISTS (SELECT 1 FROM prestamo p WHERE p.id_socio = s.id_socio);`},
      {nota:R`Si la subconsulta devuelve un solo valor, se compara con <code>=</code> o <code>&gt;</code>. Si devuelve una lista, con <code>IN</code>, <code>ANY</code> o <code>ALL</code>. Cuidado: <code>NOT IN</code> con un NULL en la lista no devuelve nada.`}
    ]);
    tarjeta(sec,'Operaciones de conjuntos',[
      {tabla:{h:['Operador','Devuelve'],f:[
        [R`<code>UNION</code>`,R`Lo que está en una o en otra, sin repetidos`],
        [R`<code>UNION ALL</code>`,R`Lo mismo, con repetidos (y más rápido)`],
        [R`<code>INTERSECT</code>`,R`Lo que está en las dos`],
        [R`<code>EXCEPT</code>`,R`Lo de la primera que no está en la segunda (MINUS en Oracle)`]]}},
      {nota:R`Las dos consultas tienen que devolver la misma cantidad de columnas, con tipos compatibles.`}
    ]);
  }});

registerModule({id:'vistas-dcl', title:'Vistas, upserts y permisos', unidad:'III',
  lead:'Guardar una consulta con nombre, insertar o actualizar en un paso, y GRANT.',
  build(sec){
    tarjeta(sec,'Vistas',[
      {cod:`CREATE VIEW v_pendientes AS
SELECT s.nombre, l.titulo, p.fecha_prestamo
FROM prestamo p
JOIN socio s ON s.id_socio = p.id_socio
JOIN libro l ON l.id_libro = p.id_libro
WHERE p.fecha_devolucion IS NULL;

SELECT * FROM v_pendientes;`},
      {lista:[R`Una <b>vista</b> es una consulta guardada con nombre. No guarda datos: cada vez que se usa, corre la consulta.`,R`Una <b>vista materializada</b> sí guarda el resultado, y hay que refrescarla. Sirve para consultas pesadas que se leen mucho.`,R`Las vistas también sirven para seguridad: se da permiso sobre la vista y no sobre las tablas.`]}
    ]);
    tarjeta(sec,'Upsert con MERGE',[
      {cod:`MERGE INTO libro AS destino
USING nuevos_precios AS origen
ON destino.id_libro = origen.id_libro
WHEN MATCHED THEN
  UPDATE SET precio = origen.precio
WHEN NOT MATCHED THEN
  INSERT (id_libro, titulo, precio) VALUES (origen.id_libro, origen.titulo, origen.precio);`},
      {nota:R`Upsert: actualiza si existe e inserta si no. En PostgreSQL y SQLite se escribe <code>INSERT … ON CONFLICT … DO UPDATE</code>.`}
    ]);
    tarjeta(sec,'DCL: permisos',[
      {cod:`CREATE LOGIN ayudante WITH PASSWORD = '…';
CREATE USER ayudante FOR LOGIN ayudante;

GRANT SELECT ON v_pendientes TO ayudante;
GRANT SELECT, INSERT, UPDATE ON prestamo TO ayudante;
REVOKE UPDATE ON prestamo FROM ayudante;
DENY DELETE ON socio TO ayudante;`},
      {nota:R`Principio de mínimo privilegio: cada usuario recibe solo lo que necesita. DENY gana sobre un GRANT.`}
    ]);
  }});

/* ---------------- Unidad IV ---------------- */
registerModule({id:'tsql', title:'T-SQL: variables, control y procedimientos', unidad:'IV',
  lead:'Programar dentro de SQL Server.',
  build(sec){
    tarjeta(sec,'Variables y control de flujo',[
      {cod:`DECLARE @total INT, @mensaje VARCHAR(100);
SET @total = (SELECT COUNT(*) FROM prestamo WHERE fecha_devolucion IS NULL);

IF @total > 3
    SET @mensaje = CONCAT('Hay ', @total, ' préstamos pendientes');
ELSE
    SET @mensaje = 'Todo en orden';

PRINT @mensaje;

DECLARE @i INT = 1;
WHILE @i <= 5
BEGIN
    PRINT @i;
    SET @i = @i + 1;
END`},
      {lista:[R`Las variables empiezan con <code>@</code> y se declaran con su tipo.`,R`Si un IF o un WHILE tiene más de una instrucción, van entre <code>BEGIN</code> y <code>END</code>.`,R`<b>Cadenas:</b> <code>LEN</code>, <code>UPPER</code>, <code>LOWER</code>, <code>SUBSTRING(texto, inicio, largo)</code>, <code>REPLACE</code>, <code>LTRIM</code>, <code>RTRIM</code> y <code>CONCAT</code>.`,R`<code>CASE WHEN … THEN … ELSE … END</code> sirve dentro de un SELECT para clasificar.`]}
    ]);
    tarjeta(sec,'Funciones y procedimientos',[
      {cod:`CREATE FUNCTION dbo.prestamos_de (@id_socio INT)
RETURNS INT
AS
BEGIN
    RETURN (SELECT COUNT(*) FROM prestamo WHERE id_socio = @id_socio);
END;

CREATE PROCEDURE dbo.registrar_devolucion @id_prestamo INT
AS
BEGIN
    UPDATE prestamo SET fecha_devolucion = GETDATE()
    WHERE id_prestamo = @id_prestamo AND fecha_devolucion IS NULL;
END;

SELECT nombre, dbo.prestamos_de(id_socio) FROM socio;
EXEC dbo.registrar_devolucion @id_prestamo = 6;`},
      {tabla:{h:['','Función','Procedimiento'],f:[
        [R`Devuelve`,R`Un valor o una tabla, siempre`,R`Nada obligatorio (puede tener parámetros OUTPUT)`],
        [R`Se usa`,R`Dentro de un SELECT`,R`Con EXEC`],
        [R`Puede modificar datos`,R`No`,R`Sí`]]}}
    ]);
  }});

registerModule({id:'cursores-triggers', title:'Cursores y triggers', unidad:'IV',
  lead:'Recorrer un resultado fila por fila, y reaccionar solos ante un cambio.',
  build(sec){
    tarjeta(sec,'Cursores',[
      {cod:`DECLARE @nombre VARCHAR(80);
DECLARE c CURSOR FOR
    SELECT nombre FROM socio WHERE comuna = 'Concepción';

OPEN c;
FETCH NEXT FROM c INTO @nombre;
WHILE @@FETCH_STATUS = 0
BEGIN
    PRINT 'Aviso para ' + @nombre;
    FETCH NEXT FROM c INTO @nombre;
END
CLOSE c;
DEALLOCATE c;`},
      {lista:[R`Pasos fijos: DECLARE, OPEN, FETCH en un ciclo, CLOSE y DEALLOCATE.`,R`<code>@@FETCH_STATUS = 0</code> significa que se leyó una fila.`,R`Un cursor es lento: si lo mismo se puede con un UPDATE o un SELECT sobre todo el conjunto, se prefiere eso.`]}
    ]);
    tarjeta(sec,'Triggers',[
      {cod:`CREATE TRIGGER trg_no_borrar_con_prestamo
ON socio
INSTEAD OF DELETE
AS
BEGIN
    IF EXISTS (SELECT 1 FROM prestamo p JOIN deleted d ON d.id_socio = p.id_socio
               WHERE p.fecha_devolucion IS NULL)
        RAISERROR('El socio tiene préstamos pendientes', 16, 1);
    ELSE
        DELETE FROM socio WHERE id_socio IN (SELECT id_socio FROM deleted);
END;`},
      {lista:[R`Un <b>trigger</b> corre solo cuando ocurre un INSERT, UPDATE o DELETE sobre la tabla.`,R`<b>AFTER</b> corre después del cambio; <b>INSTEAD OF</b> corre en su lugar.`,R`Dentro se usan las tablas <code>inserted</code> (filas nuevas) y <code>deleted</code> (filas antiguas). Un UPDATE llena las dos.`,R`Usos típicos: auditoría (guardar quién cambió qué), validaciones y mantener totales al día.`]}
    ]);
  }});
})();

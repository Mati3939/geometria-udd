/* Base de ejemplo del laboratorio: una biblioteca. Es SQL estándar que corre en
   SQLite (el motor del laboratorio). Los ejercicios que preguntan "cuántas filas"
   o "qué valor" se calculan sobre exactamente estos datos. */
window.BD_SQL=String.raw`
CREATE TABLE autor (
  id_autor   INTEGER PRIMARY KEY,
  nombre     TEXT NOT NULL,
  pais       TEXT
);
CREATE TABLE libro (
  id_libro   INTEGER PRIMARY KEY,
  titulo     TEXT NOT NULL,
  id_autor   INTEGER REFERENCES autor(id_autor),
  anio       INTEGER,
  genero     TEXT,
  precio     INTEGER
);
CREATE TABLE socio (
  id_socio   INTEGER PRIMARY KEY,
  nombre     TEXT NOT NULL,
  comuna     TEXT,
  fecha_alta TEXT
);
CREATE TABLE prestamo (
  id_prestamo      INTEGER PRIMARY KEY,
  id_socio         INTEGER NOT NULL REFERENCES socio(id_socio),
  id_libro         INTEGER NOT NULL REFERENCES libro(id_libro),
  fecha_prestamo   TEXT NOT NULL,
  fecha_devolucion TEXT
);

INSERT INTO autor VALUES
 (1,'Gabriela Mistral','Chile'),
 (2,'Pablo Neruda','Chile'),
 (3,'Isabel Allende','Chile'),
 (4,'Gabriel García Márquez','Colombia'),
 (5,'Julio Cortázar','Argentina'),
 (6,'Jorge Luis Borges','Argentina'),
 (7,'Mario Vargas Llosa','Perú'),
 (8,'Roberto Bolaño','Chile');

INSERT INTO libro VALUES
 (1,'Desolación',1,1922,'Poesía',8900),
 (2,'Ternura',1,1924,'Poesía',7900),
 (3,'Veinte poemas de amor',2,1924,'Poesía',9900),
 (4,'Canto general',2,1950,'Poesía',15900),
 (5,'La casa de los espíritus',3,1982,'Novela',14900),
 (6,'Paula',3,1994,'Memorias',12900),
 (7,'Cien años de soledad',4,1967,'Novela',16900),
 (8,'El amor en los tiempos del cólera',4,1985,'Novela',13900),
 (9,'Rayuela',5,1963,'Novela',15900),
 (10,'Bestiario',5,1951,'Cuentos',9900),
 (11,'Ficciones',6,1944,'Cuentos',11900),
 (12,'El Aleph',6,1949,'Cuentos',10900),
 (13,'La ciudad y los perros',7,1963,'Novela',14900),
 (14,'Los detectives salvajes',8,1998,'Novela',18900),
 (15,'Manual de lectura',NULL,2020,'Ensayo',6900);

INSERT INTO socio VALUES
 (1,'Ana Rojas','Concepción','2024-03-01'),
 (2,'Benjamín Soto','Talcahuano','2024-05-12'),
 (3,'Camila Fuentes','Concepción','2024-08-20'),
 (4,'Diego Muñoz','San Pedro de la Paz','2025-01-15'),
 (5,'Elisa Pérez','Concepción','2025-03-03'),
 (6,'Felipe Castro','Chiguayante','2025-04-10'),
 (7,'Gabriela Núñez','Talcahuano','2025-06-22'),
 (8,'Hugo Vera','Concepción','2025-09-05');

INSERT INTO prestamo VALUES
 (1,1,7,'2025-03-02','2025-03-16'),
 (2,1,9,'2025-04-01','2025-04-20'),
 (3,2,5,'2025-04-03','2025-04-18'),
 (4,3,7,'2025-04-10','2025-04-30'),
 (5,3,11,'2025-05-02','2025-05-10'),
 (6,3,14,'2025-06-01',NULL),
 (7,4,3,'2025-06-05','2025-06-19'),
 (8,5,7,'2025-07-01','2025-07-14'),
 (9,5,12,'2025-07-01','2025-07-20'),
 (10,5,1,'2025-08-11',NULL),
 (11,6,13,'2025-08-15','2025-09-01'),
 (12,2,9,'2025-09-02','2025-09-15'),
 (13,1,14,'2025-09-10',NULL),
 (14,7,5,'2025-10-01','2025-10-21'),
 (15,4,10,'2025-10-05',NULL),
 (16,3,8,'2025-10-12','2025-10-30'),
 (17,1,6,'2025-11-02','2025-11-20'),
 (18,5,9,'2025-11-05',NULL);
`;

/* Ejercicios de Obtención y Preparación de Datos. Formato en assets/app/practicar.js.
   Las salidas de NumPy y Pandas se comprobaron ejecutando el código (pandas 3,
   que da lo mismo que pandas 2 en estos casos salvo donde se indica). */
(()=>{
const R=String.raw;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const C=s=>'<pre class="code">'+esc(s)+'</pre>';
const K=s=>'<code>'+esc(s)+'</code>';

/* ---------------- Unidad I ---------------- */
registrarPractica('numpy',[
  {tipo:'alt', q:'¿Qué devuelve c.sum(axis=0)?'+C(`c = np.array([[0, 1, 2],
              [3, 4, 5]])`), op:[K('array([3, 5, 7])'),K('array([3, 12])'),K('15'),K('array([0, 3])')], ok:0,
   exp:'axis=0 recorre las filas y las colapsa: queda una suma por columna, 0 + 3, 1 + 4 y 2 + 5.', ver:'axis y vectorizar',
   lab:{modo:'axis', matriz:'0 1 2; 3 4 5', axis:0, fn:'sum'}},
  {tipo:'alt', q:'Con la misma matriz c, ¿qué devuelve c.mean(axis=1)?', op:[K('array([1., 4.])'),K('array([1.5, 2.5, 3.5])'),K('2.5'),K('array([3., 12.])')], ok:0,
   exp:'axis=1 colapsa las columnas: un promedio por fila. (0 + 1 + 2)/3 = 1 y (3 + 4 + 5)/3 = 4.', ver:'axis y vectorizar',
   lab:{modo:'axis', matriz:'0 1 2; 3 4 5', axis:1, fn:'mean'}},
  {tipo:'alt', q:'¿Qué devuelve a @ b?'+C(`a = np.array([[1, 1], [2, 1]])
b = np.array([[2, 4], [3, 4]])`), op:[K('[[5, 8], [7, 12]]'),K('[[2, 4], [6, 4]]'),K('[[3, 5], [5, 5]]'),K('Error: no se pueden multiplicar')], ok:0,
   exp:'@ es la multiplicación de matrices: fila por columna. [[2, 4], [6, 4]] sería a * b, elemento a elemento.', ver:'axis y vectorizar'},
  {tipo:'alt', q:'¿Qué devuelve np.arange(3, 10, 2)?', op:[K('array([3, 5, 7, 9])'),K('array([3, 5, 7, 9, 11])'),K('array([3, 4, 5, 6, 7, 8, 9])'),K('array([3., 5.5, 8., 10.])')], ok:0,
   exp:'Parte en 3, avanza de a 2 y no incluye el 10.', ver:'Arrays'},
  {tipo:'alt', q:'¿Qué forma tiene el resultado?'+C(`np.array([[1], [2]]) + np.array([10, 20, 30])`), op:[K('(2, 3)'),K('(2, 1)'),K('(3,)'),K('Da error')], ok:0,
   exp:'Broadcasting: la columna (2, 1) se estira a 3 columnas y la fila (3,) se estira a 2 filas. Resultado [[11, 21, 31], [12, 22, 32]].', ver:'axis y vectorizar'},
  {tipo:'num', q:R`Un array tiene shape $(4, 3, 2)$. ¿Cuántos elementos tiene en total (size)?`, ok:24, tol:0.001,
   pistas:['size es el producto de las dimensiones.'], pasos:[{tex:R`4\cdot3\cdot2=24`, nota:'ndim es 3, porque la tupla tiene tres números.'}], ver:'Arrays'}
]);

registrarPractica('pandas',[
  {tipo:'alt', q:'¿Qué dtype tiene pd.Series([1, \'texto\', 3.14])?', op:[K('object'),K('float64'),K('int64'),K('string')], ok:0,
   exp:'Mezcla números y texto, así que Pandas no puede usar un tipo numérico y guarda objetos. Con [1, 2, 3.5] sería float64.', ver:'Seleccionar'},
  {tipo:'alt', q:'¿Qué filas quedan?'+C(`df = pd.DataFrame({'nombre': ['Ana', 'Bruno', 'Carlos', 'Diana'],
                   'edad': [25, 30, 35, 28],
                   'salario': [45000, 52000, 48000, 50000]})
df[(df['edad'] < 30) & (df['salario'] > 45000)]`), op:['Solo Diana','Ana y Diana','Bruno y Diana','Ninguna'], ok:0,
   exp:'Menores de 30 son Ana y Diana. De ellas, solo Diana gana más de 45000: Ana gana exactamente 45000.', ver:'Filtrar'},
  {tipo:'alt', q:'Con el mismo df, ¿qué devuelve df.query(\'edad > 25 and salario < 50000\')?', op:['Solo Carlos','Carlos y Diana','Bruno y Carlos','Ana y Carlos'], ok:0,
   exp:'Mayores de 25: Bruno, Carlos y Diana. Con salario menor que 50000 solo queda Carlos; Diana gana exactamente 50000.', ver:'Filtrar'},
  {tipo:'alt', q:'¿Qué imprime?'+C(`s = pd.Series([10, 20, 30], index=[2, 0, 1])
print(s.loc[0], s.iloc[0])`), op:[K('20 10'),K('10 10'),K('10 20'),K('20 20')], ok:0,
   exp:'loc busca la etiqueta 0, que está en la segunda posición: 20. iloc busca la posición 0: 10.', ver:'Seleccionar'},
  {tipo:'alt', q:'¿Qué pasa con df[df[\'edad\'] > 25 and df[\'salario\'] < 50000]?', op:['Da ValueError: con Series hay que usar &','Funciona igual que &','Devuelve un DataFrame vacío','Filtra solo por la primera condición'], ok:0,
   exp:'and pide un solo True o False y una Serie tiene muchos. Hay que escribir (df[\'edad\'] > 25) & (df[\'salario\'] < 50000).', ver:'Filtrar'},
  {tipo:'alt', q:'¿Qué meses quedan?'+C(`ventas = pd.Series({'Ene': 15000, 'Feb': 18000, 'Mar': 9000, 'Abr': 22000})
ventas[ventas > ventas.mean()]`), op:['Feb y Abr','Solo Abr','Ene, Feb y Abr','Ninguno'], ok:0,
   exp:'El promedio es 16000. Lo superan Feb (18000) y Abr (22000).', ver:'Filtrar'}
]);

/* ---------------- Unidad II ---------------- */
registrarPractica('nulos',[
  {tipo:'num', q:'Una columna de salarios es 45000, 48000, 50000, 47000, 300000, 46000 y un nulo. ¿Con qué valor lo llena fillna(s.mean())? Da un decimal.', ok:89333.3, tol:0.1,
   pistas:['La media ignora el nulo: suma los 6 valores y divide por 6.'],
   pasos:[{tex:R`\frac{45000+48000+50000+47000+300000+46000}{6}=\frac{536000}{6}\approx89333{,}3`, nota:'El 300000 arrastra la media muy por encima de lo típico.'}], ver:'Qué hacer',
   lab:{modo:'nulos', datos:'45000 48000 50000 47000 300000 46000 NaN', estrategia:'media'}},
  {tipo:'num', q:'Con la misma columna, ¿con qué valor la llena fillna(s.median())?', ok:47500, tol:0.1,
   pistas:['Ordena los 6 valores y promedia los dos del centro.'],
   pasos:[{tex:R`45000,\ 46000,\ 47000,\ 48000,\ 50000,\ 300000\ \Rightarrow\ \frac{47000+48000}{2}=47500`, nota:'La mediana no se mueve por el outlier: por eso se prefiere en datos sesgados.'}], ver:'Qué hacer',
   lab:{modo:'nulos', datos:'45000 48000 50000 47000 300000 46000 NaN', estrategia:'mediana'}},
  {tipo:'alt', q:'¿Qué devuelve s.interpolate() con s = pd.Series([3, NaN, NaN, 7])?', op:[K('[3.0, 4.33, 5.67, 7.0]'),K('[3.0, 3.0, 3.0, 7.0]'),K('[3.0, 7.0, 7.0, 7.0]'),K('[3.0, 5.0, 5.0, 7.0]')], ok:0,
   exp:'Une 3 y 7 con una recta repartida en tres saltos de 4/3. Las otras son ffill, bfill y llenar con la media.', ver:'Qué hacer',
   lab:{modo:'nulos', datos:'3 NaN NaN 7', estrategia:'interp'}},
  {tipo:'alt', q:'En una encuesta, las personas con ingresos muy altos dejan el ingreso en blanco. ¿Qué mecanismo es?', op:['MNAR','MCAR','MAR','Ninguno: no es un nulo real'], ok:0,
   exp:'La falta depende del propio valor que falta. Es el caso más difícil, porque imputar con la media lo subestima.', ver:'Mecanismos'},
  {tipo:'alt', q:'El salario falta en 40 % de los solteros y en 5 % de los casados, y el estado civil siempre está. ¿Qué mecanismo sugiere?', op:['MAR','MCAR','MNAR','No se puede saber nada'], ok:0,
   exp:'La falta depende de otra variable observada. Se detecta cruzando la máscara de nulos con cada categoría (crosstab).', ver:'Mecanismos'},
  {tipo:'num', q:'Una columna tiene 3 nulos en 12 filas. ¿Qué porcentaje de nulos tiene?', ok:25, tol:0.01,
   pistas:['df.isnull().sum() / len(df) * 100'], pasos:[{tex:R`\frac{3}{12}\cdot100=25\ \%`, nota:''}], ver:'Mecanismos'}
]);

registrarPractica('outliers',[
  {tipo:'num', q:'Para los datos 41, 45, 47, 48, 49, 50, 50, 51, 52, 53, 54, 55, 56, 58, 60, 62, 65, 70, 95, 130, Pandas da Q1 = 49,75 y Q3 = 60,5. ¿Cuál es el límite superior con IQR y factor 1,5? Da tres decimales.', ok:76.625, tol:0.002,
   pistas:['IQR = Q3 − Q1.','Límite superior = Q3 + 1,5 · IQR.'],
   pasos:[{tex:R`IQR=60{,}5-49{,}75=10{,}75`, nota:''},{tex:R`60{,}5+1{,}5\cdot10{,}75=76{,}625`, nota:'95 y 130 quedan fuera.'}], ver:'Métodos',
   lab:{modo:'outliers', metodo:'iqr', k:1.5}},
  {tipo:'alt', q:'Con los mismos datos y Z-score con umbral 3, solo 130 queda fuera; 95 no. ¿Por qué se le escapa el 95?', op:['Los propios outliers inflan la desviación estándar','El Z-score solo detecta valores bajos','95 está bajo la mediana','El umbral 3 es para la mediana'], ok:0,
   exp:'La desviación sale cerca de 19,7, mucho más que el resto de los datos, porque incluye al 95 y al 130. El Z del 95 queda en 1,8.', ver:'Métodos',
   lab:{modo:'outliers', metodo:'z', k:3}},
  {tipo:'alt', q:'¿Qué método conviene en una columna muy sesgada, como salarios, si no se quiere asumir normalidad?', op:['IQR o MAD','Z-score','Ninguno: hay que borrar los valores altos','Solo mirar el promedio'], ok:0,
   exp:'IQR usa cuartiles y MAD usa la mediana: ninguno depende de la media ni de la desviación.', ver:'Métodos',
   lab:{modo:'outliers', metodo:'mad', k:3.5}},
  {tipo:'alt', q:'Las ventas de un día de Black Friday salen como outlier. ¿Qué conviene hacer?', op:['Marcarlo en una columna y analizarlo aparte','Borrar la fila','Reemplazarlo por la media','Reemplazarlo por la mediana'], ok:0,
   exp:'Es un evento real, no un error de captura. Borrarlo o suavizarlo esconde justamente lo que más interesa.', ver:'Qué hacer con ellos'},
  {tipo:'alt', q:'¿Qué pasa con la cantidad de outliers por IQR si se sube el factor de 1,5 a 3?', op:['Quedan menos o los mismos','Quedan más','No cambia nunca','Depende de la media'], ok:0,
   exp:'Los límites se alejan de la caja, así que se perdonan más puntos extremos.', ver:'Métodos',
   lab:{modo:'outliers', metodo:'iqr', k:3}}
]);

registrarPractica('wrangling',[
  {tipo:'alt', q:'¿Qué devuelve?'+C(`pd.cut([18, 30], bins=[0, 18, 30, 45], labels=['a', 'b', 'c'])`), op:[K("['a', 'b']"),K("['b', 'c']"),K("['a', 'c']"),K("['b', 'b']")], ok:0,
   exp:'Por defecto los tramos son (0, 18], (18, 30] y (30, 45]: el borde derecho pertenece al tramo. 18 cae en a y 30 en b.', ver:'cut y qcut',
   lab:{modo:'cut', datos:'0 12 17 18 25 30 31 44 45', bins:'0 18 30 45'}},
  {tipo:'alt', q:'¿Qué devuelve s.map({1: \'FONASA\', 2: \'ISAPRE\'}) con s = pd.Series([1, 2, -88])?', op:[K("['FONASA', 'ISAPRE', NaN]"),K("['FONASA', 'ISAPRE', -88]"),K('KeyError'),K("['FONASA', 'ISAPRE']")], ok:0,
   exp:'map deja NaN en lo que no está en el diccionario, sin avisar. replace habría dejado el −88 como estaba.', ver:'map y replace'},
  {tipo:'num', q:'¿Qué devuelve df.duplicated(subset=[\'id\'], keep=False).sum()?'+C(`df = pd.DataFrame({'id': [1, 2, 2, 3, 3, 3],
                   'v':  [5, 6, 6, 7, 8, 7]})`), ok:5, tol:0.001,
   pistas:['keep=False marca todas las copias, incluida la primera.'],
   pasos:[{tex:R`\text{id }2:\ 2\ \text{filas}\qquad \text{id }3:\ 3\ \text{filas}\qquad 2+3=5`, nota:'Solo el id 1 no se repite.'}], ver:'Muestras y duplicados'},
  {tipo:'num', q:'Con el mismo df, ¿cuántas filas quedan con drop_duplicates(subset=[\'id\'], keep=\'first\')?', ok:3, tol:0.001,
   pistas:['Queda una fila por cada id distinto.'], pasos:[{tex:R`\{1,2,3\}\ \Rightarrow\ 3`, nota:''}], ver:'Muestras y duplicados'},
  {tipo:'alt', q:'¿Cuál es la diferencia entre pd.cut y pd.qcut?', op:['cut usa bordes fijos; qcut usa cuantiles para que los grupos tengan tamaños parecidos','cut redondea y qcut no','qcut solo sirve para fechas','Son iguales, qcut es más rápido'], ok:0,
   exp:'Con cut, si los datos están concentrados, algunos tramos quedan casi vacíos. qcut reparte por cantidad.', ver:'cut y qcut'},
  {tipo:'alt', q:'¿Para qué sirve df.sample(frac=1.0)?', op:['Para barajar las filas','Para copiar el DataFrame sin cambios','Para tomar una fila al azar','Para normalizar los valores'], ok:0,
   exp:'Toma el 100 % de las filas en orden aleatorio.', ver:'Muestras y duplicados'}
]);

registrarPractica('textos',[
  {tipo:'alt', q:'¿Qué pasa con df[\'comuna\'].upper()?', op:['AttributeError: hay que usar .str.upper()','Pasa todo a mayúsculas','Pasa solo la primera fila','Devuelve NaN'], ok:0,
   exp:'upper es un método de los textos de Python, no de la Serie. El accesor .str lo aplica a cada fila.', ver:'El accesor .str'},
  {tipo:'alt', q:'¿Qué devuelve s.str.extract(r\'\\((\\d+)\\)\')[0] con s = [\'(41) 222\', \'(2) 33\', \'sin\']?', op:[K("['41', '2', NaN]"),K("['(41)', '(2)', NaN]"),K("['41', '2', 'sin']"),K("[41, 2, 0]")], ok:0,
   exp:'Devuelve solo lo que está dentro del grupo de captura, los dígitos entre paréntesis. Donde no calza, NaN.', ver:'El accesor .str'},
  {tipo:'alt', q:'¿Qué devuelve s.str.split(\' \', n=1, expand=True) con s = [\'Ana María Pérez\']?', op:['Dos columnas: Ana y María Pérez','Tres columnas: Ana, María y Pérez','Una lista con tres textos','Dos columnas: Ana María y Pérez'], ok:0,
   exp:'n=1 corta solo en el primer espacio, y expand=True pone cada parte en su columna.', ver:'El accesor .str'},
  {tipo:'alt', q:'En pandas 2, ¿para qué sirve na=False en str.contains(\'@\', na=False)?', op:['Para que los nulos queden como False en la máscara','Para eliminar las filas nulas','Para que no distinga mayúsculas','Para que no use regex'], ok:0,
   exp:'Sin él, los nulos quedan como NaN en la máscara y el filtro df[máscara] falla.', ver:'El accesor .str'},
  {tipo:'alt', q:'¿Qué hace df[\'comuna\'].str.strip().str.title() con \'  san PEDRO de la paz \'?', op:[K("'San Pedro De La Paz'"),K("'san pedro de la paz'"),K("'SAN PEDRO DE LA PAZ'"),K("'  San Pedro De La Paz '")], ok:0,
   exp:'strip quita los espacios de los bordes y title pone mayúscula al inicio de cada palabra y minúscula al resto.', ver:'El accesor .str'}
]);

/* ---------------- Unidad III ---------------- */
const VENT=C(`df = pd.DataFrame({
  'categoria': ['Electro', 'Ropa', 'Electro', 'Hogar', 'Ropa', 'Electro', 'Hogar', 'Ropa'],
  'monto':     [100, 50, 300, 80, 70, 200, 40, 90]})`);
registrarPractica('groupby',[
  {tipo:'num', q:'¿Cuánto vale la suma de Electro en df.groupby(\'categoria\')[\'monto\'].sum()?'+VENT, ok:600, tol:0.001,
   pistas:['Junta los montos de las filas Electro.'], pasos:[{tex:R`100+300+200=600`, nota:''}], ver:'agg y transform',
   lab:{modo:'groupby', fn:'sum'}},
  {tipo:'num', q:'Con el mismo df, ¿cuánto vale el promedio de Ropa?', ok:70, tol:0.001,
   pistas:['Ropa tiene 50, 70 y 90.'], pasos:[{tex:R`\frac{50+70+90}{3}=70`, nota:''}], ver:'agg y transform',
   lab:{modo:'groupby', fn:'mean'}},
  {tipo:'num', q:'Con el mismo df, ¿cuántas filas tiene df.groupby(\'categoria\')[\'monto\'].transform(\'sum\')?', ok:8, tol:0.001,
   pistas:['transform devuelve un valor por cada fila original.'], pasos:[{tex:R`8`, nota:'agg daría 3 filas, una por categoría.'}], ver:'agg y transform',
   lab:{modo:'groupby', fn:'sum', transform:true}},
  {tipo:'alt', q:'Un grupo tiene los valores 1 y NaN. ¿Qué dan count y size para ese grupo?', op:['count 1 y size 2','count 2 y size 2','count 1 y size 1','count 2 y size 1'], ok:0,
   exp:'count cuenta solo los valores no nulos; size cuenta todas las filas del grupo.', ver:'agg y transform'},
  {tipo:'num', q:'Una tabla ancha tiene 3 tiendas y las columnas Ene, Feb y Mar. ¿Cuántas filas da melt(id_vars=\'tienda\')?', ok:9, tol:0.001,
   pistas:['Queda una fila por cada combinación tienda y mes.'], pasos:[{tex:R`3\cdot3=9`, nota:''}], ver:'Formato ancho y largo'},
  {tipo:'alt', q:'Se vuelve de largo a ancho con pivot_table sin indicar aggfunc. ¿Por qué los montos enteros salen como 1200.0?', op:['Porque por defecto agrega con mean, que devuelve float','Porque pivot_table convierte todo a texto','Porque melt los había vuelto float','Porque falta ignore_index=True'], ok:0,
   exp:'pivot_table siempre agrega, aunque cada combinación sea única. Por eso conviene comparar con np.allclose y no con equals.', ver:'Formato ancho y largo'}
]);

const MG=C(`empleados = pd.DataFrame({'empleado_id': [1, 2, 3, 4, 5],
    'nombre': ['Ana', 'Bruno', 'Carla', 'Diego', 'Elena'],
    'departamento_id': [10, 20, 10, 30, 40]})
departamentos = pd.DataFrame({'departamento_id': [10, 20, 30, 50],
    'nombre_depto': ['Ventas', 'Marketing', 'IT', 'Finanzas']})`);
registrarPractica('merge',[
  {tipo:'num', q:'¿Cuántas filas tiene pd.merge(empleados, departamentos, on=\'departamento_id\', how=\'inner\')?'+MG, ok:4, tol:0.001,
   pistas:['Solo quedan los empleados cuyo departamento existe.'], pasos:[{tex:R`\text{Ana, Bruno, Carla, Diego}`, nota:'Elena (40) y Finanzas (50) desaparecen sin aviso.'}], ver:'Los cuatro how',
   lab:{modo:'merge', how:'inner'}},
  {tipo:'num', q:'Con las mismas tablas, ¿cuántas filas tiene el merge con how=\'outer\'?', ok:6, tol:0.001,
   pistas:['Están todas las de ambas: las 4 con pareja, Elena y Finanzas.'], pasos:[{tex:R`4+1+1=6`, nota:''}], ver:'Los cuatro how',
   lab:{modo:'merge', how:'outer'}},
  {tipo:'alt', q:'Con how=\'left\', ¿qué queda en nombre_depto para Elena?', op:['NaN','Finanzas','Su fila desaparece','0'], ok:0,
   exp:'left conserva todas las filas de empleados. Elena no tiene pareja, así que la columna de la derecha queda en NaN.', ver:'Los cuatro how',
   lab:{modo:'merge', how:'left'}},
  {tipo:'num', q:'La tabla izquierda tiene 2 filas con clave A y la derecha 3 filas con clave A. ¿Cuántas filas da el merge por esa clave?', ok:6, tol:0.001,
   pistas:['Cada fila de la izquierda se combina con cada fila de la derecha que tenga la misma clave.'], pasos:[{tex:R`2\cdot3=6`, nota:'Por eso conviene revisar si la clave se repite antes de unir.'}], ver:'Los cuatro how'},
  {tipo:'alt', q:'¿Qué índice queda con pd.concat([df1, df2]) si df1 tiene 2 filas y df2 una, ambos con índice desde 0?', op:[K('[0, 1, 0]'),K('[0, 1, 2]'),K('[1, 2, 3]'),K('Da error por índices repetidos')], ok:0,
   exp:'concat conserva los índices originales. Con ignore_index=True se renumeran como [0, 1, 2].', ver:'Los cuatro how'}
]);

registrarPractica('lectura',[
  {tipo:'alt', q:'Un CSV chileno trae 1.234,5 en una columna de montos y usa ; para separar. ¿Qué parámetros faltan?', op:[K("sep=';', decimal=',', thousands='.'"),K("sep=',', decimal='.'"),K("encoding='utf-8'"),K("header=None")], ok:0,
   exp:'Sin ellos, Pandas lee todo en una sola columna o deja los montos como texto.', ver:'Leer CSV, Excel y JSON'},
  {tipo:'alt', q:'read_csv falla con UnicodeDecodeError en un archivo con tildes y eñes. ¿Qué conviene probar?', op:[K("encoding='latin-1'"),K("sep=';'"),K("na_values=['-']"),K("engine='c'")], ok:0,
   exp:'Muchos archivos chilenos vienen en latin-1 o cp1252 y no en utf-8.', ver:'Leer CSV, Excel y JSON'},
  {tipo:'alt', q:'¿Qué devuelve pd.read_excel(\'datos.xlsx\', sheet_name=None)?', op:['Un diccionario con un DataFrame por hoja','Solo la primera hoja','Una lista de nombres de hojas','Un DataFrame con todas las hojas pegadas'], ok:0,
   exp:'Las claves del diccionario son los nombres de las hojas.', ver:'Leer CSV, Excel y JSON'},
  {tipo:'alt', q:'¿Por qué no hay que abrir un archivo Pickle de una fuente desconocida?', op:['Porque al cargarlo puede ejecutar código','Porque es muy lento','Porque pierde los tipos de dato','Porque solo guarda una columna'], ok:0,
   exp:'Pickle reconstruye objetos de Python y eso puede incluir código. Es el más rápido, pero solo para archivos propios.', ver:'Formatos binarios'},
  {tipo:'alt', q:'¿Qué formato conviene para leer solo dos columnas de una tabla enorme?', op:['Parquet','CSV','Pickle','JSON'], ok:0,
   exp:'Parquet guarda por columnas: read_parquet(..., columns=[...]) lee solo esas.', ver:'Formatos binarios'},
  {tipo:'alt', q:'En un CSV los datos faltantes vienen como «-» y «N/A». ¿Cómo se leen como nulos?', op:[K("na_values=['-', 'N/A']"),K("dropna=True"),K("fillna('-')"),K("skiprows=['-']")], ok:0,
   exp:'Si no se declaran, quedan como texto y la columna entera pasa a object.', ver:'Leer CSV, Excel y JSON'}
]);
})();

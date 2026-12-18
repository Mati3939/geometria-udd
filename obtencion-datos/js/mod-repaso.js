/* Repaso de Obtención y Preparación de Datos: un registerModule por tema. */
(()=>{const R=String.raw;

/* ---------------- Unidad I ---------------- */
registerModule({id:'numpy', title:'NumPy: arrays y axis', unidad:'I',
  lead:'Arrays de un solo tipo y operaciones sin ciclos for.',
  build(sec){
    tarjeta(sec,'Arrays',[
      R`Un <b>ndarray</b> guarda datos de un solo tipo (dtype). shape es la forma, ndim la cantidad de ejes y size el total de elementos.`,
      {cod:`np.zeros((2, 5))           # matriz de ceros
np.arange(3, 10, 2)        # array([3, 5, 7, 9])
np.linspace(0, 15, num=5)  # 5 puntos parejos, incluye el 15
c[:, 2]                    # la columna 2 completa`}
    ]);
    tarjeta(sec,'axis y vectorizar',[
      {cod:`c = np.array([[0, 1, 2],
              [3, 4, 5]])
c.sum(axis=0)   # array([3, 5, 7])  colapsa filas: una suma por columna
c.sum(axis=1)   # array([3, 12])    colapsa columnas: una suma por fila
a * b           # elemento a elemento
a @ b           # multiplicación de matrices`},
      {nota:R`Vectorizar es operar el array completo en C, sin un for de Python: suele ser decenas o cientos de veces más rápido. Broadcasting estira un escalar o un array chico a la forma del otro.`}
    ]);
  }});

registerModule({id:'pandas', title:'Pandas: Series y DataFrames', unidad:'I',
  lead:'Seleccionar, filtrar y explorar antes de limpiar.',
  build(sec){
    tarjeta(sec,'Seleccionar',[
      {lista:[R`<code>df['col']</code> entrega una Serie y <code>df[['a','b']]</code> un DataFrame.`,R`<code>df.loc[etiqueta, 'col']</code> busca por <b>etiqueta</b>; <code>df.iloc[0, 1]</code> por <b>posición</b>.`,R`Para explorar: head, info, describe, shape y dtypes.`]},
      {nota:R`Si el índice es numérico, s[0] busca la etiqueta 0, no la primera posición. Para la posición, iloc.`}
    ]);
    tarjeta(sec,'Filtrar',[
      {cod:`df[(df['edad'] < 30) & (df['salario'] > 45000)]
df[~(df['ciudad'] == 'Santiago')]
df.query('edad > 25 and salario < 50000')`},
      {nota:R`Con Series se usa &, | y ~, y cada condición va entre paréntesis. and y or de Python dan error con Series.`}
    ]);
  }});

/* ---------------- Unidad II ---------------- */
registerModule({id:'nulos', title:'Valores nulos', unidad:'II',
  lead:'Por qué falta el dato importa tanto como el dato.',
  build(sec){
    tarjeta(sec,'Mecanismos',[
      {lista:[R`<b>MCAR:</b> falta al azar, sin relación con nada. Solo achica la muestra.`,R`<b>MAR:</b> la falta depende de <b>otra</b> variable que sí se observa (por ejemplo, los solteros responden menos el salario).`,R`<b>MNAR:</b> la falta depende del <b>propio</b> valor (quienes ganan mucho no dicen cuánto). Es la más difícil de corregir.`]},
      {cod:`df.isnull().sum()                    # nulos por columna
df.isnull().sum() / len(df) * 100    # porcentaje`}
    ]);
    tarjeta(sec,'Qué hacer',[
      {lista:[R`<b>Media</b> si la variable es más o menos simétrica; <b>mediana</b> si está sesgada o tiene outliers.`,R`<b>Moda</b> o «Desconocido» para categorías. Mejor aún, la moda dentro de cada grupo.`,R`<b>ffill / bfill</b> copian el anterior o el siguiente; <b>interpolate</b> une los vecinos con una recta. Sirven en series de tiempo.`,R`<b>dropna</b> si falta poco (menos de 5 %) y es MCAR. Una columna con más de 50 % de nulos suele eliminarse.`]},
      {nota:R`Un outlier arrastra la media: con salarios de 45 a 50 mil y uno de 300 mil, imputar con la media pone cerca de 89 mil.`}
    ]);
  }});

registerModule({id:'outliers', title:'Detección de outliers', unidad:'II',
  lead:'Cuatro métodos y una decisión que es de negocio.',
  build(sec){
    tarjeta(sec,'Métodos',[
      {f:R`\text{IQR:}\ \ x<Q_1-1{,}5\,IQR\ \text{ o }\ x>Q_3+1{,}5\,IQR,\qquad IQR=Q_3-Q_1`},
      {f:R`\text{Z-score:}\ \ |z|=\left|\tfrac{x-\bar x}{s}\right|>3\qquad \text{MAD:}\ \ \left|\tfrac{0{,}6745\,(x-\tilde x)}{MAD}\right|>3{,}5`},
      {lista:[R`IQR no asume normalidad y es robusto.`,R`Z-score usa la media y la desviación, que los mismos outliers inflan: en datos sesgados se le escapan.`,R`MAD usa la mediana y es resistente.`,R`Isolation Forest sirve para varias columnas a la vez.`]}
    ]);
    tarjeta(sec,'Qué hacer con ellos',[
      R`Un outlier puede ser un error de captura (se corrige) o un evento real, como un Black Friday (se marca y se analiza aparte). Conviene marcarlo en una columna nueva en vez de borrarlo.`,
      {cod:`Q1, Q3 = df['ventas'].quantile([0.25, 0.75])
IQR = Q3 - Q1
df['es_outlier'] = (df['ventas'] < Q1 - 1.5*IQR) | (df['ventas'] > Q3 + 1.5*IQR)`}
    ]);
  }});

registerModule({id:'wrangling', title:'Duplicados, códigos y tramos', unidad:'II',
  lead:'Muestrear, deduplicar, reemplazar códigos y discretizar.',
  build(sec){
    tarjeta(sec,'Muestras y duplicados',[
      {cod:`df.sample(n=10)                 # cantidad fija
df.sample(frac=0.2)             # fracción
df.duplicated(subset=['id'], keep=False).sum()
df.drop_duplicates(subset=['id'], keep='first')`},
      {nota:R`keep=False marca todas las copias, también la primera. Muestreo estratificado: groupby por la categoría y sample dentro de cada grupo.`}
    ]);
    tarjeta(sec,'map y replace',[
      {cod:`s.replace(-88, np.nan)                 # el código «no sabe» pasa a nulo
s.map({1: 'FONASA', 2: 'ISAPRE'})      # lo que no está en el diccionario queda NaN`},
      {nota:R`replace deja igual lo que no encuentra; map lo convierte en NaN sin avisar.`}
    ]);
    tarjeta(sec,'cut y qcut',[
      R`<b>cut</b> usa bordes fijos y los tramos son $(a,b]$: el borde derecho pertenece al tramo. <b>qcut</b> corta por cuantiles para que los grupos tengan tamaños parecidos.`,
      {cod:`pd.cut(df['edad'], bins=[0, 18, 30, 45, 60, 100], include_lowest=True)
pd.qcut(df['ingreso'], q=5, labels=['Q1', 'Q2', 'Q3', 'Q4', 'Q5'])`}
    ]);
  }});

registerModule({id:'textos', title:'Texto con .str', unidad:'II',
  lead:'Limpiar columnas de texto con el accesor .str y expresiones regulares.',
  build(sec){
    tarjeta(sec,'El accesor .str',[
      R`Los métodos de texto de Python no se aplican directo a una columna: hay que pasar por <b>.str</b>, que los aplica fila por fila y respeta los nulos.`,
      {cod:`df['comuna'].str.strip().str.title()
df['contacto'].str.contains('@', na=False)
df['nombre_completo'].str.split(' ', n=1, expand=True)
df['telefono'].str.extract(r'\\((\\d+)\\)')     # lo que está entre paréntesis`},
      {nota:R`df['col'].upper() da AttributeError. En str.contains, na=False hace que los nulos cuenten como False en la máscara.`}
    ]);
  }});

/* ---------------- Unidad III ---------------- */
registerModule({id:'groupby', title:'groupby, pivot y melt', unidad:'III',
  lead:'Separar en grupos, aplicar una función y combinar.',
  build(sec){
    tarjeta(sec,'agg y transform',[
      {cod:`df.groupby('region')['ingreso'].agg(['count', 'mean', 'std'])
df.groupby('region')['ingreso'].transform('mean')`},
      {nota:R`agg deja una fila por grupo. transform devuelve un valor por cada fila original, listo para pegarlo como columna. count no cuenta nulos; size sí.`}
    ]);
    tarjeta(sec,'Formato ancho y largo',[
      {cod:`largas = anchas.melt(id_vars='tienda', var_name='mes', value_name='monto')
largas.pivot_table(index='tienda', columns='mes', values='monto', aggfunc='mean')`},
      {nota:R`melt pasa de ancho a largo (3 tiendas por 3 meses dan 9 filas). pivot_table vuelve y además agrega: por defecto saca el promedio y ordena las columnas alfabéticamente. pivot sin agregar falla si hay combinaciones repetidas.`}
    ]);
  }});

registerModule({id:'merge', title:'concat, merge y join', unidad:'III',
  lead:'Unir tablas sin perder filas por accidente.',
  build(sec){
    tarjeta(sec,'Los cuatro how',[
      {lista:[R`<b>inner:</b> solo las filas con pareja en las dos tablas. Es el valor por defecto.`,R`<b>left:</b> todas las de la izquierda, con NaN donde no hay pareja.`,R`<b>right:</b> todas las de la derecha.`,R`<b>outer:</b> todas las de ambas.`]},
      {cod:`pd.merge(empleados, departamentos, on='departamento_id', how='left')
pd.merge(ventas, productos, left_on='producto_id', right_on='id')
pd.concat([df1, df2], ignore_index=True)   # apila filas`},
      {nota:R`Con inner, las filas sin pareja desaparecen sin aviso: conviene revisar cuántas filas quedan. Si una clave se repite en ambas tablas, las filas se multiplican.`}
    ]);
  }});

registerModule({id:'lectura', title:'Lectura y formatos', unidad:'III',
  lead:'Leer bien el archivo y guardarlo en el formato que conviene.',
  build(sec){
    tarjeta(sec,'Leer CSV, Excel y JSON',[
      {cod:`pd.read_csv('datos.csv', sep=';', decimal=',', thousands='.',
            encoding='latin-1', na_values=['NA', '-', ''])
pd.read_excel('datos.xlsx', sheet_name=None)   # dict {hoja: DataFrame}
pd.json_normalize(data)                         # aplana JSON anidado`},
      {nota:R`Los datos en español suelen venir con ; como separador y coma decimal. latin-1 o cp1252 resuelven tildes y eñes que fallan con utf-8.`}
    ]);
    tarjeta(sec,'Formatos binarios',[
      {lista:[R`<b>CSV:</b> el más lento, pero lo abre cualquiera.`,R`<b>Pickle:</b> el más rápido, solo Python. Nunca abrir uno de una fuente no confiable: puede ejecutar código.`,R`<b>HDF5:</b> varios DataFrames en un archivo, lectura parcial.`,R`<b>Parquet:</b> por columnas, lee solo las que pides y sirve entre lenguajes.`]}
    ]);
  }});
})();

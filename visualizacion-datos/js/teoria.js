/* Apuntes de Visualización de Datos. Un registerModule por tema. */
(()=>{const R=String.raw;
const fig=n=>({fig:c=>window.VIZ[n](c)});

/* ======================= I · Preparar ======================= */
registerModule({id:'flujo', title:'El flujo de trabajo', unidad:'I',
  lead:'Los cuatro pasos de todo gráfico y las librerías que se usan en cada uno.',
  build(sec){
    tarjeta(sec,'La idea',[
      {idea:R`Un gráfico no parte en el gráfico. Parte en una pregunta y en datos limpios, y termina cuando alguien entiende la respuesta sin que se la expliques.`},
      {lista:[R`<b>1. Preparar:</b> cargar con pandas o Polars, revisar con <code>df.info()</code> y <code>df.describe()</code>, y dejar cada columna con el tipo correcto.`,R`<b>2. Estética:</b> fijar estilo y paleta antes de graficar, por ejemplo <code>sns.set_style("whitegrid")</code>, para que todos los gráficos se vean parejos.`,R`<b>3. Graficar:</b> elegir el tipo según la pregunta: relación, distribución, comparación, composición, evolución o ubicación.`,R`<b>4. Personalizar:</b> título, ejes, leyenda y anotaciones. Sin esto el gráfico no comunica.`]}
    ]);
    tarjeta(sec,'Las librerías',[
      {tabla:{h:['Librería','Para qué sirve','Cómo se usa'],f:[
        [R`matplotlib`,R`El motor base. Control total, más código`,R`<code>plt.plot</code>, <code>plt.bar</code>, <code>ax.set_title</code>`],
        [R`seaborn`,R`Gráficos estadísticos en una línea sobre un DataFrame`,R`<code>sns.histplot(data=df, x=…)</code>`],
        [R`Plotly Express`,R`Gráficos interactivos (zoom, tooltip)`,R`<code>px.scatter(df, x=…, y=…)</code>`],
        [R`Altair`,R`Declarativo: describes qué mostrar, no cómo`,R`<code>alt.Chart(df).mark_bar().encode(…)</code>`],
        [R`Streamlit`,R`Convertir el análisis en una app web`,R`<code>st.plotly_chart(fig)</code>`]]}},
      {comp:[['seaborn',`import seaborn as sns
import matplotlib.pyplot as plt

tips = sns.load_dataset("tips")
sns.scatterplot(data=tips, x="total_bill", y="tip", hue="time")
plt.title("Propina según la cuenta, por horario")
plt.show()`],['Plotly',`import plotly.express as px

tips = px.data.tips()
fig = px.scatter(tips, x="total_bill", y="tip", color="time",
                 title="Propina según la cuenta, por horario")
fig.show()`],['Altair',`import altair as alt
from vega_datasets import data   # o un DataFrame propio

alt.Chart(tips).mark_point().encode(
    x="total_bill", y="tip", color="time",
    tooltip=["total_bill", "tip"]
).properties(title="Propina según la cuenta, por horario")`]]},
      {nota:R`Las tres hacen el mismo gráfico. seaborn es la más corta para explorar, Plotly da interactividad gratis y Altair encaja bien en dashboards.`}
    ]);
  }});

registerModule({id:'limpieza', title:'Dejar los datos listos para graficar', unidad:'I',
  lead:'Unir, tipar, normalizar, quitar duplicados y pasar a formato largo.',
  build(sec){
    tarjeta(sec,'Lo que casi siempre hay que hacer',[
      {lista:[R`<b>Tipos:</b> <code>pd.to_numeric(col, errors="coerce")</code> convierte a número y deja NaN lo que no se puede. Un número guardado como texto se ordena como texto ("10" antes que "9").`,R`<b>Duplicados:</b> <code>df.drop_duplicates()</code> antes de sumar, o los totales salen inflados.`,R`<b>Texto normalizado:</b> mapear variantes a un solo nombre ("DE VALPARAISO" → "Valparaíso"). Es indispensable antes de un mapa.`,R`<b>Unir tablas con columnas distintas:</b> <code>pl.concat([a, b], how="diagonal")</code> en Polars rellena con nulos lo que falte.`]}
    ]);
    tarjeta(sec,'Formato ancho y formato largo',[
      {idea:R`Muchos gráficos (barras apiladas, color por categoría, facetas) piden <b>formato largo</b>: una fila por observación y una columna que dice qué variable es.`},
      {comp:[['Ancho',`   region   ventas_2024   ventas_2025
0  Norte           120           140
1  Sur              90            95`],['melt',`largo = df.melt(id_vars="region",
                value_vars=["ventas_2024", "ventas_2025"],
                var_name="año", value_name="ventas")`],['Largo',`   region           año   ventas
0  Norte   ventas_2024      120
1  Sur     ventas_2024       90
2  Norte   ventas_2025      140
3  Sur     ventas_2025       95`]]},
      {nota:R`Con el formato largo, <code>px.bar(largo, x="region", y="ventas", color="año")</code> dibuja las barras agrupadas sin más trabajo. <code>pivot</code> hace el camino inverso.`}
    ]);
    tarjeta(sec,'Pasar números a categorías',[
      {cod:`# rangos fijos que tú eliges
df["edad_grupo"] = pd.cut(df["edad"], bins=[0, 18, 30, 60, 120],
                          labels=["menor", "joven", "adulto", "mayor"])

# grupos del mismo tamaño (terciles)
df["ingreso_nivel"] = pd.qcut(df["ingreso"], q=3, labels=["Bajo", "Medio", "Alto"])`},
      {nota:R`<code>cut</code> usa límites que tú fijas y los grupos pueden quedar desparejos. <code>qcut</code> usa cuantiles, así que cada grupo tiene más o menos la misma cantidad de filas.`}
    ]);
  }});

/* ======================= II · Elegir ======================= */
registerModule({id:'eleccion', title:'Qué gráfico usar', unidad:'II',
  lead:'La pregunta decide la forma del gráfico, no al revés.',
  build(sec){
    tarjeta(sec,'La idea',[
      {idea:R`No hay un gráfico universal. Primero escribe la pregunta, mira qué tipo de dato tienes y recién ahí eliges.`},
      fig('elegir')
    ]);
    tarjeta(sec,'La tabla para elegir',[
      {tabla:{h:['Pregunta','Gráfico','Función típica'],f:[
        [R`¿Cómo se reparte una variable numérica?`,R`Histograma o KDE`,R`<code>sns.histplot</code>, <code>sns.kdeplot</code>`],
        [R`¿Cómo cambia la dispersión entre grupos?`,R`Boxplot o violín`,R`<code>sns.boxplot</code>, <code>sns.violinplot</code>`],
        [R`¿Se relacionan dos variables numéricas?`,R`Scatter, con tendencia`,R`<code>px.scatter(trendline="ols")</code>`],
        [R`¿Cómo se relacionan muchas a la vez?`,R`Pairplot o matriz de correlación`,R`<code>sns.pairplot</code>, <code>px.imshow(df.corr())</code>`],
        [R`¿Qué categoría tiene más?`,R`Barras, ordenadas`,R`<code>sns.barplot</code>, <code>px.bar</code>`],
        [R`¿Cómo se reparte un total?`,R`Barras apiladas, o torta con 5 o menos partes`,R`<code>px.bar(color=…)</code>`],
        [R`¿Cómo cambió en el tiempo?`,R`Línea`,R`<code>sns.lineplot</code>, <code>px.line</code>`],
        [R`¿Dónde pasa?`,R`Mapa coroplético`,R`<code>px.choropleth</code>`],
        [R`¿Cómo se cruzan dos categorías?`,R`Tabla dinámica o heatmap`,R`<code>df.pivot_table</code>`]]}}
    ]);
    tarjeta(sec,'Errores típicos',[
      {lista:[R`<b>Torta con muchas partes:</b> el ojo compara mal ángulos parecidos. Con más de 5 o 6 categorías, usa barras horizontales ordenadas.`,R`<b>Línea para categorías sin orden:</b> unir regiones con una línea sugiere una tendencia que no existe. Para categorías van barras.`,R`<b>Eje de barras que no parte en 0:</b> exagera diferencias pequeñas. En barras el eje parte en 0; en líneas no es obligatorio.`]}
    ]);
  }});

registerModule({id:'buenas-practicas', title:'Pulir un gráfico', unidad:'II',
  lead:'Título, ejes, color, escala y anotaciones.',
  build(sec){
    tarjeta(sec,'Paso a paso',[
      fig('anatomia'),
      {lista:[R`<b>Título:</b> mejor si dice la conclusión que si nombra la columna.`,R`<b>Ejes:</b> en español, con unidad, nunca el nombre crudo de la columna (<code>sup_m2</code>).`,R`<b>Color con significado:</b> fija qué color va con cada categoría (<code>color_discrete_map</code> en Plotly, <code>alt.Scale(domain=…, range=…)</code> en Altair).`,R`<b>Etiquetas largas:</b> rótalas (<code>xaxis_tickangle=-45</code>) o pasa a barras horizontales.`]}
    ]);
    tarjeta(sec,'Escala logarítmica',[
      fig('escalaLog'),
      {cod:`plt.yscale("log")                     # matplotlib / seaborn
fig.update_yaxes(type="log")          # Plotly

# una regla simple para decidir
if df[col].max() > df[col].median() * 20:
    ax.set_yscale("log")`},
      {nota:R`Un valor extremo no se borra sin revisarlo: puede ser real (una casa de lujo), no un error. La escala log permite verlo sin que aplaste al resto.`}
    ]);
    tarjeta(sec,'Anotar y ordenar',[
      {cod:`fig.add_annotation(x="2025-03", y=980, text="Peak de marzo", showarrow=True)

fig, axes = plt.subplots(1, 3, figsize=(12, 4))   # varios gráficos lado a lado
plt.tight_layout()                                # evita que se monten los textos`}
    ]);
  }});

/* ======================= III · Gráficos ======================= */
registerModule({id:'relacion', title:'Gráficos de relación', unidad:'III',
  lead:'Scatter, tendencia, pairplot y cómo leer una correlación.',
  build(sec){
    tarjeta(sec,'Scatter y sus variantes',[
      {tabla:{h:['Función','Para qué'],f:[
        [R`<code>sns.scatterplot(data, x, y, hue=)</code>`,R`Nube de puntos. <code>hue</code> agrega una tercera variable con color`],
        [R`<code>sns.pairplot(df, hue=)</code>`,R`Todos los pares de variables, con histogramas en la diagonal`],
        [R`<code>sns.lmplot(…, col=, row=)</code>`,R`Scatter con recta de regresión y facetas`],
        [R`<code>px.scatter(…, trendline="ols")</code>`,R`Scatter interactivo con recta de mínimos cuadrados`],
        [R`<code>px.scatter(…, marginal_x="histogram")</code>`,R`Agrega la distribución de cada eje en los bordes`]]}},
      {cod:`fig = px.scatter(df, x="pib_per_capita", y="felicidad",
                 trendline="ols",
                 marginal_x="histogram", marginal_y="histogram",
                 title="¿Cuánta felicidad compra el ingreso?")`}
    ]);
    tarjeta(sec,'Correlación',[
      fig('correlacion'),
      {lista:[R`<code>r</code> va de −1 a 1. El signo dice la dirección y el valor absoluto, qué tan apretados están los puntos alrededor de una recta.`,R`Mide solo relación <b>lineal</b>: una relación en forma de U puede dar r ≈ 0.`,R`Correlación no es causalidad: dos variables pueden subir juntas porque las mueve una tercera.`,R`Con miles de puntos encimados (overplotting), baja la opacidad (<code>alpha=0.2</code>) o usa un heatmap o hexbin.`]}
    ]);
  }});

registerModule({id:'distribucion', title:'Gráficos de distribución', unidad:'III',
  lead:'Histograma, KDE, boxplot y violín.',
  build(sec){
    tarjeta(sec,'Histograma y KDE',[
      fig('bins'),
      {cod:`sns.histplot(df["precio"], bins=30, kde=True)

# comparar la forma entre grupos, no el tamaño
sns.kdeplot(data=df, x="precio", hue="tipo", fill=True, common_norm=False)`},
      {nota:R`Con <code>common_norm=True</code> (lo que viene por defecto) el grupo con más datos se lleva casi toda el área. Para comparar formas se usa <code>False</code>.`}
    ]);
    tarjeta(sec,'Boxplot y violín',[
      {lista:[R`<b>Boxplot:</b> la caja va de Q1 a Q3, la línea es la mediana y los bigotes llegan hasta 1,5·IQR. Lo que queda fuera se dibuja como punto atípico. Sirve para comparar muchos grupos.`,R`<b>Violín:</b> además muestra la forma. Revela dos montañas (bimodalidad) que el boxplot esconde.`]},
      {comp:[['seaborn',`sns.boxplot(data=df, x="competitiva", y="precio_cierre", showmeans=True)
plt.yscale("log")
plt.xlabel("¿Subasta competitiva?")
plt.ylabel("Precio de cierre (escala log)")`],['Plotly',`px.violin(df, x="competitiva", y="precio_cierre",
          box=True, points="outliers", log_y=True)`]]}
    ]);
  }});

registerModule({id:'comparacion', title:'Comparar categorías', unidad:'III',
  lead:'Barras, barras apiladas, radar y heatmaps de correlación.',
  build(sec){
    tarjeta(sec,'Barras',[
      {lista:[R`<code>sns.barplot(data, x, y)</code> dibuja la <b>media</b> por categoría con su intervalo de confianza. Si quieres la suma, usa <code>estimator=sum</code>.`,R`<code>px.bar(…, error_y="error", text_auto=True)</code> muestra la incertidumbre y el valor sobre cada barra.`,R`Ordena las barras por valor, no alfabéticamente: así el ranking se lee solo.`]},
      {cod:`# barras apiladas desde datos en formato largo
px.bar(largo, x="region", y="votos", color="candidato")

# o con pandas
df.groupby(["region", "candidato"]).size().unstack().plot(kind="bar", stacked=True)`}
    ]);
    tarjeta(sec,'Perfil de varios factores',[
      {cod:`px.line_polar(perfil, r="valor", theta="factor", color="grupo",
              line_close=True, title="Perfil de Latinoamérica frente al mundo")`},
      {nota:R`El gráfico polar o radar sirve para comparar el perfil de 2 o 3 grupos en varios factores. Con más grupos se vuelve una maraña.`}
    ]);
    tarjeta(sec,'Matriz de correlación',[
      {cod:`import numpy as np
corr = df.select_dtypes(include=[np.number]).corr()
px.imshow(corr, text_auto=True, color_continuous_scale="RdBu_r", zmin=-1, zmax=1)`},
      {lista:[R`<code>df.corr()</code> ignora en silencio las columnas de texto. Filtrar con <code>select_dtypes</code> deja claro qué entra.`,R`La paleta debe ser <b>divergente</b> (como RdBu) porque la correlación tiene un centro natural en 0.`,R`Para encontrar grupos parecidos se puede reordenar con clustering jerárquico (<code>scipy.cluster.hierarchy.linkage</code>) y dibujar el dendrograma.`]}
    ]);
  }});

registerModule({id:'multivariados', title:'Muchas variables a la vez', unidad:'III',
  lead:'Facetas, categorías paralelas y scatter 3D.',
  build(sec){
    tarjeta(sec,'Facetas',[
      {idea:R`En vez de meter todo en un gráfico, repite el mismo gráfico pequeño para cada grupo, con los mismos ejes. Se llaman <b>small multiples</b> o facetas.`},
      {comp:[['seaborn',`sns.lmplot(data=tips, x="total_bill", y="tip", col="time", row="smoker")`],['Plotly',`px.histogram(tips, x="total_bill", facet_col="time", facet_row="smoker")`]]}
    ]);
    tarjeta(sec,'Categorías paralelas',[
      {cod:`for col in ["pib", "salud", "libertad"]:
    df[col + "_nivel"] = pd.qcut(df[col], q=3, labels=["Bajo", "Medio", "Alto"])

px.parallel_categories(df,
    dimensions=["pib_nivel", "salud_nivel", "libertad_nivel"],
    color="felicidad")`},
      {lista:[R`Cada fila es una línea que cruza las columnas. El grosor de una banda dice cuántas filas siguen ese camino.`,R`Necesita categorías, por eso antes se discretiza con <code>qcut</code>.`,R`Con más de 4 o 5 dimensiones se vuelve ilegible.`]}
    ]);
    tarjeta(sec,'Tres ejes numéricos',[
      {cod:`px.scatter_3d(df, x="salud", y="familia", z="felicidad", color="region")`},
      {nota:R`El 3D se puede girar en pantalla, pero en un informe impreso casi siempre se lee peor que dos gráficos 2D. Úsalo para explorar, no para presentar.`}
    ]);
  }});

/* ======================= IV · Dashboards ======================= */
registerModule({id:'mapas', title:'Mapas coropléticos', unidad:'IV',
  lead:'Pintar regiones o países según un valor.',
  build(sec){
    tarjeta(sec,'Chile por región y el mundo',[
      {comp:[['Chile (GeoJSON)',`fig = px.choropleth_mapbox(
    votos_region, geojson=chile_geojson,
    locations="region_normalizada",
    featureidkey="properties.REGION",   # qué propiedad del GeoJSON calza con locations
    color="total_votos",
    mapbox_style="carto-positron", zoom=3.2,
    center={"lat": -35.6, "lon": -71.5},
    color_continuous_scale="Reds")`],['Mundo',`fig = px.choropleth(
    votos_extranjero, locations="pais",
    locationmode="country names",   # Plotly ya trae los países
    color="total_votos", projection="natural earth")`]]},
      {lista:[R`Un <b>GeoJSON</b> guarda la forma de cada región y sus propiedades (nombre, código).`,R`Para países no hace falta GeoJSON propio. Para regiones o comunas de Chile, sí.`,R`La escala de color debe ser secuencial (de claro a oscuro) si el valor va de poco a mucho.`]}
    ]);
    tarjeta(sec,'La trampa de los nombres',[
      {idea:R`Si el nombre en <code>locations</code> no calza letra por letra con el del GeoJSON, la región queda gris y <b>no aparece ningún error</b>.`},
      {cod:`nombres_csv = set(df["region"].unique())
nombres_geo = {f["properties"]["REGION"] for f in chile_geojson["features"]}
print(nombres_csv - nombres_geo)     # las que no calzan

mapeo = {"DE VALPARAISO": "Valparaíso", "METROPOLITANA DE SANTIAGO": "Metropolitana"}
df["region_normalizada"] = df["region"].str.upper().map(mapeo).fillna(df["region"])`}
    ]);
  }});

registerModule({id:'tablas', title:'Tablas dinámicas', unidad:'IV',
  lead:'Resumir un valor cruzando dos categorías.',
  build(sec){
    tarjeta(sec,'pivot_table',[
      {cod:`tabla = df.pivot_table(index="vendedor",      # filas
                       columns="mes",          # columnas
                       values="monto",         # qué se resume
                       aggfunc="sum",          # cómo
                       fill_value=0)           # combinaciones sin datos`},
      {lista:[R`Sin <code>fill_value=0</code>, cada combinación sin datos queda NaN y rompe los totales.`,R`<code>aggfunc</code> puede ser <code>"sum"</code>, <code>"mean"</code>, <code>"count"</code> o una lista de varias.`,R`<code>margins=True</code> agrega una fila y una columna de totales.`,R`Una tabla dinámica se puede pintar como heatmap con <code>px.imshow(tabla)</code>.`]}
    ]);
  }});

registerModule({id:'streamlit', title:'Dashboards con Streamlit', unidad:'IV',
  lead:'De un notebook a una app web con filtros.',
  build(sec){
    tarjeta(sec,'La idea',[
      {idea:R`Streamlit vuelve a correr el script completo, de arriba a abajo, cada vez que el usuario toca un filtro. Todo lo demás se entiende desde ahí.`},
      {cod:`import streamlit as st
import pandas as pd
import plotly.express as px

st.set_page_config(page_title="Votos 2025", layout="wide")

@st.cache_data                      # se lee y limpia una sola vez
def cargar(ruta):
    df = pd.read_csv(ruta).drop_duplicates()
    return df

df = cargar("votos.csv")
region = st.sidebar.selectbox("Región", sorted(df["region"].unique()))
filtrado = df[df["region"] == region]

col1, col2 = st.columns(2)
col1.metric("Votos totales", f"{filtrado['votos'].sum():,}")
col2.metric("Candidatos", filtrado["candidato"].nunique())
st.plotly_chart(px.bar(filtrado, x="candidato", y="votos"), use_container_width=True)`},
      {lista:[R`Sin <code>@st.cache_data</code>, un CSV grande se vuelve a leer en cada clic y la app se pone lentísima.`,R`Filtros: <code>st.selectbox</code>, <code>st.multiselect</code>, <code>st.radio</code>, <code>st.slider</code>.`,R`Orden: <code>st.columns</code>, <code>st.tabs</code>, <code>st.expander</code>.`,R`Salida: <code>st.plotly_chart</code>, <code>st.altair_chart</code>, <code>st.dataframe</code>, <code>st.download_button</code>.`,R`Se corre con <code>streamlit run app.py</code>.`]}
    ]);
  }});

registerModule({id:'altair', title:'Gráficos declarativos con Altair', unidad:'IV',
  lead:'Columnas que se asignan a canales visuales.',
  build(sec){
    tarjeta(sec,'La gramática',[
      {idea:R`En Altair no dices cómo dibujar. Dices qué marca usar (<code>mark_bar</code>, <code>mark_line</code>, <code>mark_point</code>) y qué columna va en cada canal (<code>x</code>, <code>y</code>, <code>color</code>, <code>tooltip</code>).`},
      {cod:`import altair as alt

grafico = alt.Chart(votos).mark_bar().encode(
    x=alt.X("candidato", sort="-y", axis=alt.Axis(labelAngle=-45)),
    y="votos",
    color=alt.Color("bloque", scale=alt.Scale(
        domain=["rojo", "azul", "morado", "no aplica"],
        range=["#c0392b", "#2e6fe0", "#8e44ad", "#95a5a6"])),
    tooltip=["candidato", "votos"]
).properties(height=400)

st.altair_chart(grafico, use_container_width=True)`},
      {lista:[R`<code>domain</code> y <code>range</code> se emparejan por posición. Si tienen distinto largo, los colores quedan mal asignados y no aparece error.`,R`<code>sort="-y"</code> ordena las barras de mayor a menor.`,R`Por defecto Altair acepta hasta 5000 filas. Con más, conviene agregar los datos antes.`]}
    ]);
  }});

/* ======================= V · Historia ======================= */
registerModule({id:'contexto', title:'Contexto y audiencia', unidad:'V',
  lead:'Antes de graficar: para quién es y qué tiene que hacer con eso.',
  build(sec){
    tarjeta(sec,'Tres preguntas',[
      {lista:[R`<b>¿Quién lo va a ver?</b> Un directorio, la prensa o tu propio equipo necesitan cosas distintas.`,R`<b>¿Qué necesita saber?</b>`,R`<b>¿Qué tiene que hacer después?</b> Un gráfico que no lleva a una decisión rara vez se gana su lugar en un informe.`]}
    ]);
    tarjeta(sec,'La gran idea',[
      {idea:R`Escribe en una frase lo que el gráfico tiene que decir, antes de hacerlo. No «Ventas por región», sino «La región Centro concentra el 60 % de las ventas».`},
      {lista:[R`El mismo dato se presenta distinto según quién lo ve: un mapa interactivo para explorar, una tabla descargable para quien va a trabajar los números.`,R`Si la audiencia tiene 10 segundos, una cifra grande con su variación (<code>st.metric</code>) dice más que un dashboard completo.`]}
    ]);
  }});

registerModule({id:'preatentivos', title:'Dirigir la mirada', unidad:'V',
  lead:'Color, tamaño y posición: lo que el ojo ve antes de pensar.',
  build(sec){
    tarjeta(sec,'Atributos preatentivos',[
      {idea:R`Hay rasgos que el cerebro procesa en una fracción de segundo, sin leer: el color, el tamaño, la posición y la negrita. Usados con intención dicen «mira esto».`},
      fig('preatentivo'),
      {cod:`GRIS = "#95a5a6"
colores = {r: ("#c0392b" if r == "Centro" else GRIS) for r in df["region"].unique()}
fig = px.bar(df.sort_values("votos", ascending=False), x="region", y="votos",
             color="region", color_discrete_map=colores,
             title="Centro concentró el 60 % de los votos")
fig.update_layout(showlegend=False)   # el color ya lo dice`}
    ]);
    tarjeta(sec,'Errores típicos',[
      {lista:[R`<b>Un color saturado por categoría:</b> si todo resalta, nada resalta.`,R`<b>Rojo y verde para opuestos:</b> una parte de la gente no los distingue. Azul y naranja, o la paleta viridis, funcionan para todos.`]}
    ]);
  }});

registerModule({id:'desorden', title:'Sacar lo que sobra', unidad:'V',
  lead:'Data-ink ratio y chartjunk.',
  build(sec){
    tarjeta(sec,'Data-ink ratio',[
      {f:R`\text{data-ink ratio}=\frac{\text{tinta que muestra datos}}{\text{tinta total del gráfico}}`},
      R`La idea viene de Edward Tufte: cada elemento que no muestra un dato es candidato a borrarse. Mientras más cerca de 1, menos ruido compite con la información.`
    ]);
    tarjeta(sec,'Qué se borra casi siempre',[
      {lista:[R`<b>Grillas fuertes:</b> tenues (<code>ax.grid(alpha=0.15)</code>) o fuera.`,R`<b>3D y sombras</b> en barras o tortas: además de sobrar, deforman las áreas.`,R`<b>Bordes de arriba y derecha:</b> <code>ax.spines[["top", "right"]].set_visible(False)</code>.`,R`<b>Leyenda aparte</b> cuando se puede escribir el nombre al final de cada línea.`]},
      {comp:[['Con chartjunk',`plt.pie(votos, labels=candidatos, shadow=True, explode=[.1]*4)
plt.grid(True)
plt.legend(candidatos)`],['Limpio',`plt.pie(votos, labels=candidatos, autopct="%1.0f%%",
        colors=["#c0392b", "#2e6fe0", "#8e44ad", "#95a5a6"])
plt.title("Distribución de votos por candidato")`]]}
    ]);
  }});

registerModule({id:'historia', title:'Contar una historia con datos', unidad:'V',
  lead:'Contexto, hallazgo y qué hacer, en ese orden.',
  build(sec){
    tarjeta(sec,'La estructura',[
      {idea:R`Una presentación de datos se arma como una historia: <b>contexto</b> (dónde estamos), <b>tensión</b> (el hallazgo que importa) y <b>resolución</b> (qué hacer). No como una fila de gráficos sueltos.`},
      {lista:[R`<b>Un gráfico, una idea:</b> si para explicarlo necesitas dos frases distintas, son dos gráficos.`,R`<b>El título es la conclusión:</b> «La participación cayó 8 puntos en el sur», no «Participación por región».`,R`<b>Itera:</b> muéstralo a alguien que no conoce los datos y mira qué pregunta primero. Eso es lo que falta aclarar.`]}
    ]);
    tarjeta(sec,'Un dashboard que cuenta la historia',[
      {cod:`# 1. Contexto: la cifra clave primero
st.metric("Participación total", "8,2 M votos", delta="+3 % vs. 2021")

# 2. Hallazgo: el mapa con lo importante ya anotado
fig = px.choropleth_mapbox(...)
fig.add_annotation(text="Centro concentra el 60 % del padrón", showarrow=True)
st.plotly_chart(fig, use_container_width=True)

# 3. Resolución: el detalle disponible, pero sin competir
with st.expander("Ver y descargar el detalle por región"):
    st.dataframe(tabla)
    st.download_button("Descargar CSV", tabla.to_csv(), "detalle.csv")`},
      {nota:R`Estas lecciones son de Cole Nussbaumer Knaflic, autora de «Storytelling with Data». Su libro es la referencia clásica para este tema.`}
    ]);
  }});
})();

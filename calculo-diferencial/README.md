# Cálculo Diferencial · práctica y laboratorio

App de estudio para Cálculo Diferencial. Se elige un tema, se resuelven
ejercicios tipo prueba uno a la vez y, si hace falta, se mira la función en el
laboratorio.

## Cómo se usa

- **✏️ Practicar** (la portada). Un ejercicio a la vez, pistas de a una y
  resolución paso a paso. En los ejercicios con gráfico, después de la
  resolución se puede abrir el laboratorio con la función del enunciado.
- **🧪 Laboratorio.** Se escribe una función (por ejemplo `x^3 - 3x` o
  `x e^(-x)`) y la app la dibuja con su recta tangente en un punto que se
  arrastra. Muestra f(a), f′(a), la ecuación de la tangente, máximos, mínimos,
  puntos de inflexión, dónde crece y la concavidad. Opcionalmente dibuja f′ y
  una tabla con los valores de f a cada lado de un punto, para límites.
- **📖 Repaso.** Cada tema parte con «Lo esencial» y debajo las explicaciones,
  plegadas.
- El avance se guarda en el navegador.

## Contenido

| Unidad | Temas |
|---|---|
| I · Límites | límites, continuidad, asíntotas |
| II · Derivadas | la derivada, reglas de derivación, regla de la cadena, derivación implícita |
| III · Aplicaciones | L'Hôpital, Rolle y valor medio, razón de cambio, análisis de funciones, optimización |

Los ejercicios están en `js/ej-unidad*.js`; el formato está explicado al
comienzo de `assets/app/practicar.js`.

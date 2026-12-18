# Introducción al Cálculo · práctica y laboratorio

App de estudio para Introducción al Cálculo. Está hecha para practicar: se elige
un tema, se resuelven ejercicios tipo prueba uno a la vez y, si hace falta, se
mueven las funciones en el laboratorio.

## Cómo se usa

- **✏️ Practicar** (la portada). Se elige un tema, o se mezcla una unidad
  entera, y aparece un ejercicio a la vez. Se intenta en papel o se responde
  ahí mismo, se piden pistas de a una y al final se ve la resolución paso a
  paso. En los ejercicios con gráfico, después de la resolución se puede abrir
  el laboratorio con las funciones del enunciado ya cargadas.
- **🧪 Laboratorio.** Funciones lineales, cuadráticas, de valor absoluto, raíz,
  recíprocas, exponenciales, logarítmicas y trigonométricas en un mismo plano.
  Se arrastran con el dedo y la app muestra dominio, recorrido, ceros, vértice,
  asíntotas o período. Con dos funciones indica dónde se cortan y en qué
  intervalos una queda sobre la otra, que es leer una inecuación.
- **📖 Repaso.** Cada tema parte con «Lo esencial»: las fórmulas que hay que
  saber. Debajo están las explicaciones, plegadas, con figuras que se mueven.
- El avance se guarda en el navegador.
- Teclas `1` a `9`: saltar entre temas. `Inicio`: volver a Practicar.
- Botón 🌗: claro, oscuro o automático.

## Contenido

| Unidad | Temas |
|---|---|
| I · Álgebra | números reales, exponentes y radicales; expresiones algebraicas; ecuaciones; valor absoluto; inecuaciones |
| II · Funciones | dominio, recorrido, paridad, composición e inversa; función lineal y cuadrática; exponencial y logarítmica |
| III · Trigonometría | radianes, círculo unitario, identidades y triángulos; funciones trigonométricas y sus inversas |

## Estructura

```
index.html              entrada
assets/app/core.js      navegación, repaso corto, controles, teclado
assets/app/math.js      Plano: dibujo, animación y puntos que se arrastran
assets/app/practicar.js Practicar: temas, ejercicios, pistas, resolución y avance
assets/app/app.css      estilos (claro y oscuro)
js/curso.js             nombres de las unidades y ayudas para escribir el repaso
js/mod-*.js             un archivo por tema
js/mod-laboratorio.js   el laboratorio de funciones (también se usa dentro de los ejercicios)
js/ej-unidad*.js        ejercicios de cada unidad
```

Para agregar ejercicios a un tema basta con editar el `js/ej-unidad*.js` que
corresponda; el formato está explicado al comienzo de `assets/app/practicar.js`.
Es un sitio estático: se publica tal cual con GitHub Pages.

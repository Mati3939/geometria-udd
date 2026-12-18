# Geometría · práctica y laboratorio

App de estudio para Geometría (IIG127A). Está hecha para practicar: se elige un
tema, se resuelven ejercicios tipo prueba uno a la vez y, si hace falta, se
mueve la figura en el laboratorio.

**→ https://mati3939.github.io/geometria-udd/**

## Cómo se usa

- **✏️ Practicar** (la portada). Se elige un tema, o se mezcla una unidad
  entera, y aparece un ejercicio a la vez. Se intenta en papel o se responde
  ahí mismo, se piden pistas de a una y al final se ve la resolución paso a
  paso. En los ejercicios de geometría analítica, después de la resolución se
  puede abrir el laboratorio con la figura del enunciado ya cargada.
- **🧪 Laboratorio.** Un plano libre para agregar rectas, vectores y cónicas
  (con un clic o escribiendo su ecuación general), arrastrarlas con el dedo y
  ver sus elementos y cómo se relacionan.
- **📖 Repaso.** Cada tema parte con «Lo esencial»: las fórmulas que hay que
  saber. Debajo están las explicaciones completas con figuras que se mueven,
  plegadas para abrir solo la que se necesita.
- El avance se guarda en el navegador. Un ejercicio cuenta como logrado cuando
  se responde bien, o cuando se ve la resolución y se marca que salió.
- Teclas `1` a `9`: saltar entre temas. `Inicio`: volver a Practicar.
- Botón 🌗: claro, oscuro o automático.

Funciona igual en el teléfono, la tablet y el computador, y una vez cargada no
necesita conexión.

## Contenido

| Unidad | Temas |
|---|---|
| I · Trigonometría | identidades fundamentales, suma y diferencia, ángulo doble y medio, producto a suma, ecuaciones trigonométricas, funciones inversas, teoremas del seno y del coseno, aplicaciones |
| II · Geometría analítica | vectores en el plano, producto punto, ecuaciones de la recta, relaciones entre rectas, circunferencia, elipse, parábola, hipérbola |
| III · Rectas y planos | vectores en el espacio, el plano, la recta en el espacio, distancias, paralelismo y perpendicularidad, rectas y planos |

## Estructura

```
index.html              entrada
assets/app/core.js      navegación por unidad y tema, controles, teclado
assets/app/math.js      Plano y Espacio: dibujo, animación con barra de tiempo y manijas
assets/app/practicar.js Practicar: temas, ejercicios, pistas, resolución y avance
assets/app/app.css      estilos (claro y oscuro)
js/mod-*.js             un archivo por tema
js/ej-unidad*.js        ejercicios de cada unidad
js/ej-mas.js            más ejercicios tipo prueba, pistas y figuras para el laboratorio
js/mod-laboratorio.js   el laboratorio (también se usa dentro de los ejercicios)
```

Para agregar ejercicios a un tema basta con editar el `js/ej-unidad*.js` que
corresponda; el formato está explicado al comienzo de `assets/app/practicar.js`.

# Geometría — apuntes animados

Material de apoyo para las monitorías de Geometría (IIG127A). Cada tema del ramo
se explica con figuras que se pueden mover: se elige la unidad, se elige el tema
que complica, se manipula el dibujo y al final se comprueba lo aprendido con
preguntas.

**→ https://mati3939.github.io/geometria-udd/**

## Cómo se usa

- Las unidades están en la barra de arriba. Al pasar el cursor por una se abre la
  lista de sus temas.
- **Puntos arrastrables.** Los puntos con halo dentro de las figuras se arrastran
  con el mouse o con el dedo: la punta de un vector, el foco de una cónica, el
  centro de una circunferencia, un punto del círculo unitario… Los deslizadores
  de cada tarjeta siguen ahí y se mueven junto con el arrastre.
- **Animaciones quietas.** Las figuras animadas parten detenidas. La barra
  «recorrer a mano» lleva la animación al instante que interesa, y ▶ la
  reproduce.
- **Pon a prueba lo que viste.** Cada tema termina con preguntas cortas
  (alternativas o un número) que explican la respuesta y llevan de vuelta a la
  tarjeta donde se ve la idea, y con un ejercicio tipo prueba resuelto paso a
  paso. El avance se guarda en el navegador y se ve en el mapa del ramo.
- Teclas `1` a `9`: saltar entre los temas de la unidad actual. `Inicio`: volver
  al mapa del ramo.
- Botón 🌗: claro, oscuro o automático.
- Cada tema tiene su propia dirección (`#identidades-fundamentales`), así que se
  puede compartir el enlace de uno puntual.

Funciona igual en el teléfono y en el computador, y una vez cargada no necesita
conexión.

## Contenido

| Unidad | Temas |
|---|---|
| I · Trigonometría | identidades fundamentales, suma y diferencia, ángulo doble y medio, producto a suma, ecuaciones trigonométricas, funciones inversas, teoremas del seno y del coseno, aplicaciones |
| II · Geometría analítica | vectores en el plano, producto punto, ecuaciones de la recta, relaciones entre rectas, circunferencia, elipse, parábola, hipérbola |
| III · Rectas y planos | vectores en el espacio, el plano, la recta en el espacio, distancias, paralelismo y perpendicularidad, rectas y planos |

Además, el **🧪 Laboratorio** es un plano libre para agregar rectas, vectores y
cónicas y ver cómo se relacionan.

## Estructura

```
index.html              entrada
assets/app/core.js      navegación por unidad y tema, controles, teclado
assets/app/math.js      Plano y Espacio: dibujo, animación con barra de tiempo y manijas
assets/app/practica.js  tarjeta «Pon a prueba lo que viste» y avance guardado
assets/app/app.css      estilos (claro y oscuro)
js/mod-*.js             un archivo por tema
js/ej-unidad*.js        preguntas y ejercicios de cada unidad
```

Para agregar preguntas a un tema basta con editar el `js/ej-unidad*.js` que
corresponda; el formato está explicado al comienzo de `assets/app/practica.js`.

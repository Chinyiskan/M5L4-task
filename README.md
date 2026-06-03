# PokéCard — Búsqueda en Tiempo Real
### Ejercicio en Clase | Módulo 5, Lección 4

---

## 📡 El Cliente

**DexLab Studios** es una startup que construye herramientas para
coleccionistas y competidores de Pokémon. Su producto estrella es
una app de consulta rápida para jugadores que necesitan revisar
stats en medio de un torneo — sin abrir el juego, sin navegar wikis.

El equipo de diseño ya entregó todo terminado. HTML, CSS, animaciones,
galería de sprites, barras de estadísticas, badges de tipos con color
dinámico. Solo falta una cosa: el cerebro.

El Tech Lead abrió dos tickets esta mañana. Son tuyos.

---

## 📁 Estructura del proyecto

PokéCard/
├── index.html          ← No tocar
├── style.css           ← No tocar
└── scripts/
    ├── ui.js           ← No tocar
    └── app.js          ← Aquí trabajas tú


---

## ⚙️ Funciones disponibles en ui.js

No necesitas saber cómo están implementadas — solo cómo llamarlas:

| Función | Cuándo llamarla |
|---|---|
| `mostrarCargando()` | Antes de hacer el fetch |
| `mostrarPokemon(datos)` | Cuando el fetch fue exitoso |
| `mostrarError(mensaje)` | Cuando algo salió mal |

---

## 🎫 TICKET 1 — Completar buscarPokemon()

El esqueleto de la función ya está en `app.js` con los pasos
numerados en orden. Tu trabajo es completar cada TODO siguiendo
las pistas de los comentarios.

El flujo completo que debe quedar:

1. Mostrar el estado de carga
2. Limpiar el nombre que escribió el usuario
3. Validar que no esté vacío
4. Hacer el fetch a la PokeAPI
5. Verificar que la respuesta sea exitosa
6. Convertir la respuesta a JSON
7. Mostrar el Pokémon en pantalla
8. Atrapar cualquier error y mostrarlo

---

## 🎫 TICKET 2 — Conectar el botón y el teclado

Debajo de la función principal hay dos TODOs:

El primero conecta el clic del botón `buscar-btn` — cuando el
usuario haga clic, lee el valor del input y llama a `buscarPokemon()`.

El segundo conecta el evento `keypress` del input `pokemon-input` —
si la tecla presionada es `"Enter"`, dispara la misma búsqueda.

---

## ✅ Estado esperado al terminar

- Escribes **"pikachu"** → aparece la tarjeta completa con sprite,
  tipos, stats y habilidades
- Escribes **"asdfgh"** → aparece la tarjeta de error con mensaje
- Dejas el input vacío y buscas → aparece error de validación
- Mientras carga → aparece el spinner antes de la tarjeta
- Presionas **Enter** → funciona igual que el botón

---

## 🔥 BONUS — Búsqueda por número

Si terminas antes, el Tech Lead tiene un ticket extra:

La PokeAPI también acepta el número del Pokémon como búsqueda.
El problema es que si el usuario escribe `"  025  "` con espacios,
o `"PIKACHU"` en mayúsculas, la búsqueda falla.

Tu función ya maneja esos casos con `.trim()` y `.toLowerCase()`.
Pero ahora el Tech Lead quiere que además valides que si el usuario
escribe un número, sea un número positivo mayor a cero.

Pista: `isNaN()` te dice si algo no es un número.
Con eso y un `if` puedes construir la validación completa.
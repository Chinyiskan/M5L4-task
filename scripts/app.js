// ==========================================================================
// POKÉCARD - CONTROLADOR PRINCIPAL
// Tu trabajo está aquí. ui.js ya está listo — no lo toques.
// Las funciones mostrarCargando(), mostrarPokemon() y mostrarError()
// ya existen y están listas para que las llames cuando las necesites.
// ==========================================================================


// ────────────────────────────────────────────────────────────
// SECCIÓN 1 — FUNCIÓN PRINCIPAL
//
// 🎫 TICKET 1 — Completa la función buscarPokemon
// El esqueleto ya está armado. Tu trabajo es rellenar
// cada paso en el orden correcto.
// ────────────────────────────────────────────────────────────

async function buscarPokemon(nombre) {

    // Paso 1 — Llama a mostrarCargando() antes de cualquier otra cosa
    // TODO


    try {

        // Paso 2 — Limpia el nombre: pásalo a minúsculas y quítale espacios
        // Pista: .toLowerCase() y .trim()
        let nombreLimpio = // TODO


        // Paso 3 — Valida que nombreLimpio no esté vacío
        // Si está vacío, lanza un error con throw new Error("mensaje")
        // TODO


        // Paso 4 — Haz el fetch a la PokeAPI
        // URL: "https://pokeapi.co/api/v2/pokemon/" + nombreLimpio
        let respuesta = // TODO


        // Paso 5 — Verifica respuesta.ok
        // Si es false, lanza un error con throw new Error("mensaje")
        // TODO


        // Paso 6 — Convierte la respuesta a JSON con await
        let datos = // TODO


        // Paso 7 — Llama a mostrarPokemon() pasándole datos
        // TODO


    } catch (error) {

        // Paso 8 — Llama a mostrarError() pasándole error.message
        // TODO

    }
}


// ────────────────────────────────────────────────────────────
// SECCIÓN 2 — EVENT LISTENERS
//
// 🎫 TICKET 2 — Conecta el botón y el teclado
// Lee el valor del input, llama a buscarPokemon()
// Los ids que necesitas: "buscar-btn" y "pokemon-input"
// ────────────────────────────────────────────────────────────

let botonBuscar = document.getElementById("buscar-btn");
let inputPokemon = document.getElementById("pokemon-input");

// Conecta el clic del botón
// TODO


// Conecta el evento "keypress" del input
// Si evento.key === "Enter", dispara la búsqueda
// TODO


// ════════════════════════════════════════════════════════════
// 🔥 BONUS — Búsqueda por número
// ════════════════════════════════════════════════════════════
//
// La PokeAPI también acepta el número del Pokémon.
// El problema: si el usuario escribe un número, debe ser
// un entero positivo mayor a cero.
//
// Después del Paso 2, agrega una validación extra:
// · Usa isNaN(nombreLimpio) para saber si es un número
// · Si NO es NaN (o sea, sí es número) verifica que sea mayor a 0
// · Si no cumple, lanza un error con throw new Error("mensaje")
//
// Pista: !isNaN("025") devuelve true — es un número
//        !isNaN("pikachu") devuelve false — no es número
//        Number("025") lo convierte a entero para compararlo
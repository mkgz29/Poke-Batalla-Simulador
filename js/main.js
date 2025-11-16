/* Datos de los Poke */

const pokemons = [
    {
        nombre: "Pikachu",
        vida: 100,
        ataque: 35,
    },
    {
        nombre: "Charmander",
        vida: 100,
        ataque: 40,
    },
    {
        nombre: "Squirtle",
        vida: 100,
        ataque: 30,
    },
    {
        nombre: "Volvasor",
        vida: 100,
        ataque: 35,
    }
]

/* Variables globales */

let pokemonJugador = null;
let pokemonEnemigo = null;

/* Funcion para seleccionar */
function seleccionarPokemon(index) {
    pokemonJugador = {...pokemons[index]};

    /* Elegir enemigo */
    const indexEnemigo = Math.floor(Math.random() * pokemons.length);
    pokemonEnemigo = {...pokemons[indexEnemigo]};

    guardarPartida();

    iniciarBatalla();
}

/* Funcion para iniciar batalla */

function iniciarBatalla(){
    document.getElementById("seleccion").style.display = "none";
    document.getElementById("batalla").style.display = "block";
    actualizarVista();
}


/* Refrescar html */
function actualizarVista(){

    /* Jugador */
    document.getElementById("jugador").innerHTML = `
<h3>${pokemonJugador.nombre}</h3>
<p>❤️ Vida: ${pokemonJugador.vida}</p>
<p>⚔️ Ataque: ${pokemonJugador.ataque}</p>
`;
    /* Enemigo */
    document.getElementById("enemigo").innerHTML = `
<h3>${pokemonEnemigo.nombre}</h3>
<p>❤️ Vida: ${pokemonEnemigo.vida}</p>
<p>⚔️ Ataque: ${pokemonEnemigo.ataque}</p>
`;
}


function atacar(){
    pokemonEnemigo.vida -= pokemonJugador.ataque;
    mostrarMensaje(`${pokemonJugador.nombre} ataco!🔪`)

    if (pokemonEnemigo.vida <= 0){
        mostrarMensaje(`😎¡Ganaste! ${pokemonEnemigo.nombre} fue derrotado`);
        return;
    } 
    actualizarVista();
    guardarPartida();

    setTimeout(() => {
        pokemonJugador.vida -= pokemonEnemigo.ataque;
        mostrarMensaje(`${pokemonEnemigo.nombre} contraataco 💢`)

        if (pokemonJugador.vida <= 0){
            mostrarMensaje(`😫 Perdiste  ${pokemonJugador.nombre} fue derrotado`);
        }

        actualizarVista();
        guardarPartida();
    
    }, 1000); /* Cada 1 segundo */
}

function curar(){
    pokemonJugador.vida  = Math.min(pokemonJugador.vida + 20, 100);/* Use math.min para no exceder mas 100 en el porcentaje de vida  */
    mostrarMensaje(`${pokemonJugador.nombre} se curo +20 puntos de vida ❤ `)
    actualizarVista();
    guardarPartida();
}

function mostrarMensaje(texto) {
    document.getElementById("mensajes").textContent = texto;
}

function guardarPartida() {
    const partida = {
        jugador: pokemonJugador,
        enemigo: pokemonEnemigo
    };
    localStorage.setItem("pokeBatalla", JSON.stringify(partida));
}

function cargarPartida (){
    const guardado = locaStorage.getItem("pokeBatalla");
    if (guardado){
        const partida = JSON.parse(guardado);
        pokemonJugador = partida.jugador;
        pokemonEnemigo = partida.enemigo;
        iniciarBatalla();
    }
}

/* Lista de eventos */

document.getElementById("pikachu").addEventListener("click", () => seleccionarPokemon(0));
document.getElementById("charmander").addEventListener("click", () => seleccionarPokemon(1));
document.getElementById("squirtle").addEventListener("click", () => seleccionarPokemon(2));
document.getElementById("volvasor").addEventListener("click", () => seleccionarPokemon(3));
document.getElementById("atacar").addEventListener("click", atacar);
document.getElementById("curar").addEventListener("click", curar);

/* cargar al iniciar */
window.addEventListener("load", cargarPartida);
const comenzar = document.getElementById("comenzar");

const musica =
    document.getElementById("musica");

const escenaRecuerdos =
    document.querySelector(".escena-recuerdos");

const volver =
    document.getElementById("volver");

comenzar.addEventListener("click", () => {

    escenaRecuerdos.classList.add("activa");

    musica.play().catch(() => {

        console.log(
            "La música necesita interacción del usuario."
        );

    });

});


volver.addEventListener("click", () => {

    escenaRecuerdos.classList.remove("activa");

});

const estrella = document.querySelector(".estrella-recuerdo");

estrella.addEventListener("click", () => {

    const mensaje = estrella.dataset.mensaje;

    const ventana = document.createElement("div");

    ventana.className = "ventana-recuerdo";

    ventana.innerHTML = `

        <div class="tarjeta-recuerdo">

            <button class="cerrar">
                ×
            </button>

            <div class="corazon">
                ❤️
            </div>

            <h2>
                Un recuerdo para ti
            </h2>

            <p>
                ${mensaje}
            </p>

        </div>

    `;

    document.body.appendChild(ventana);

    const cerrar = ventana.querySelector(".cerrar");

    cerrar.addEventListener("click", () => {

        ventana.remove();

    });

});

const historia = {

    nombre: "Nuestro Universo ❤️",

    subtitulo: "Hay un lugar en el universo...",

    fraseFinal: "Siempre voy a elegirte a ti. 💖"

};

const nombreHistoria =
    document.getElementById("nombreHistoria");

const subtituloHistoria =
    document.getElementById("subtituloHistoria");

nombreHistoria.textContent =
    historia.nombre;

subtituloHistoria.textContent =
    historia.subtitulo;

const recuerdos = [

    {
        titulo: "Nuestro primer recuerdo",

        fecha: "14 de febrero de 2026",

        lugar: "Lima, Perú",

        mensaje:
        "Hay momentos que parecen pequeños, pero terminan convirtiéndose en recuerdos que queremos guardar para siempre.",

        foto:
        "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800"
    },

    {
        titulo: "Un momento especial",

        fecha: "14 de febrero de 2026",

        lugar: "Lima, Perú",

        mensaje:
        "Cada momento contigo tiene algo especial que hace que quiera guardar esta historia para siempre.",

        foto:
        "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=800"
    },

    {
        titulo: "Y esto apenas comienza",

        fecha: "14 de febrero de 2026",

        lugar: "Lima, Perú",

        mensaje:
        "Todavía quedan muchísimas historias por escribir. Y espero que podamos vivirlas juntos.",

        foto:
        "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800"
    }

];

let recuerdoActual = 0;

const progresoRecuerdos =
    document.getElementById(
        "progresoRecuerdos"
    );

const fotoRecuerdo =
    document.getElementById("fotoRecuerdo");

const tituloRecuerdo =
    document.getElementById("tituloRecuerdo");

const mensajeRecuerdo =
    document.getElementById("mensajeRecuerdo");

const fechaRecuerdo =
    document.getElementById("fechaRecuerdo");

const lugarRecuerdo =
    document.getElementById("lugarRecuerdo");

const totalRecuerdos =
    document.getElementById("totalRecuerdos");

const siguienteRecuerdo =
    document.getElementById("siguienteRecuerdo");

function mostrarRecuerdo(){

    const recuerdo =
        recuerdos[recuerdoActual];

    const tarjeta =
        document.querySelector(".recuerdo");

    tarjeta.classList.remove("animando");

    void tarjeta.offsetWidth;

    fotoRecuerdo.src =
        recuerdo.foto;

    tituloRecuerdo.textContent =
        recuerdo.titulo;

    mensajeRecuerdo.textContent =
        recuerdo.mensaje;

    fechaRecuerdo.textContent =
    "📅 " + recuerdo.fecha;

    lugarRecuerdo.textContent =
    "📍 " + recuerdo.lugar;

    tarjeta.classList.add("animando");

    actualizarProgreso();

}

function actualizarProgreso(){

    progresoRecuerdos.innerHTML = "";

    recuerdos.forEach(
        (recuerdo, indice) => {

            const punto =
                document.createElement("div");

            punto.classList.add(
                "punto-recuerdo"
            );

            if(
                indice === recuerdoActual
            ){

                punto.classList.add(
                    "activo"
                );

            }

            progresoRecuerdos.appendChild(
                punto
            );

            if(
                indice <
                recuerdos.length - 1
            ){

                const linea =
                    document.createElement(
                        "div"
                    );

                linea.classList.add(
                    "linea-recuerdo"
                );

                const progreso =
                    document.createElement(
                        "span"
                    );

                if(
                    indice <
                    recuerdoActual
                ){

                    progreso.style.width =
                        "100%";

                }

                linea.appendChild(
                    progreso
                );

                progresoRecuerdos.appendChild(
                    linea
                );

            }

        }
    );

}

siguienteRecuerdo.addEventListener(
    "click",
    () => {

        if(
            recuerdoActual <
            recuerdos.length - 1
        ){

            recuerdoActual++;

            mostrarRecuerdo();

        }else{

            mostrarFinal();

        }

    }
);

function mostrarFinal(){

    const final =
        document.createElement("div");

    final.className = "pantalla-final";

    final.innerHTML = `

        <div class="final-contenido">

            <div class="final-corazon">
                ❤️
            </div>

            <p class="final-subtitulo">
                Y si llegaste hasta aquí...
            </p>

            <h2>
                Nuestra historia
                apenas comienza
            </h2>

            <p class="final-mensaje">
                Hay historias que comienzan
                con un pequeño momento,
                pero terminan convirtiéndose
                en algo que queremos guardar
                para siempre.
            </p>

            <div class="final-estrellas">
                ✨ ⭐ ✨
            </div>
           
            <p class="final-frase">
               ${historia.fraseFinal}
            </p>

            <button
                class="btn-final"
                id="volverRecuerdos"
            >
                ← Volver a nuestra historia
            </button>

        </div>

    `;

    document.body.appendChild(final);

    setTimeout(() => {

        final.classList.add("visible");

    }, 50);


    const volverRecuerdos =
        document.getElementById(
            "volverRecuerdos"
        );


    volverRecuerdos.addEventListener(
        "click",
        () => {

            final.classList.remove(
                "visible"
            );

            setTimeout(() => {

                final.remove();

                recuerdoActual = 0;

                mostrarRecuerdo();

            }, 500);

        }
    );

}

const botonMusica =
    document.getElementById("botonMusica");


botonMusica.addEventListener(
    "click",
    () => {

        if(musica.paused){

            musica.play();

            botonMusica.textContent = "🔊";

        }else{

            musica.pause();

            botonMusica.textContent = "🔇";

        }

    }
);

mostrarRecuerdo();
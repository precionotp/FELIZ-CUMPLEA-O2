
const inicio = document.getElementById("inicio");
const expediente = document.getElementById("expediente");
const revelacion = document.getElementById("revelacion");

const botonIniciar = document.getElementById("iniciar");
const botonRevelar = document.getElementById("revelar");

let ocupado = false;

// Comunicación por voz
function hablar(mensaje, continuar) {
    if (!("speechSynthesis" in window)) {
        continuar();
        return;
    }

    window.speechSynthesis.cancel();

    const voz = new SpeechSynthesisUtterance(mensaje);
    voz.lang = "es-ES";
    voz.rate = 0.88;
    voz.pitch = 0.9;
    voz.volume = 1;

    voz.onend = continuar;
    voz.onerror = continuar;

    window.speechSynthesis.speak(voz);
}

// Mostrar expediente
botonIniciar.addEventListener("click", function () {
    if (ocupado) return;
    ocupado = true;

    botonIniciar.disabled = true;
    botonIniciar.textContent = "VERIFICANDO IDENTIDAD...";

    hablar(
        "Atención, agente Madelin. Se requiere su atención inmediata. Ha sido seleccionada para una operación especial. Mantenga la calma y siga las instrucciones del sistema.",
        function () {
            inicio.classList.add("oculto");
            expediente.classList.remove("oculto");
            window.scrollTo(0, 0);
            ocupado = false;
        }
    );

    // Protección si la voz no responde
    setTimeout(function () {
        if (ocupado) {
            inicio.classList.add("oculto");
            expediente.classList.remove("oculto");
            window.scrollTo(0, 0);
            ocupado = false;
        }
    }, 15000);
});

// Revelación final
botonRevelar.addEventListener("click", function () {
    if (ocupado) return;
    ocupado = true;

    botonRevelar.disabled = true;
    botonRevelar.textContent = "DESCIFRANDO MENSAJE...";

    hablar(
        "Agente Madelin. La última fase de esta operación está preparada. Procediendo con la transmisión.",
        function () {
            expediente.classList.add("oculto");
            revelacion.classList.remove("oculto");
            window.scrollTo(0, 0);

            hablar(
                "Atención, agente Madelin. Misión completada. Feliz cumpleaños. Que tenga un excelente día."
            );

            ocupado = false;
        }
    );

    setTimeout(function () {
        if (ocupado) {
            expediente.classList.add("oculto");
            revelacion.classList.remove("oculto");
            window.scrollTo(0, 0);
            ocupado = false;
        }
    }, 15000);
});

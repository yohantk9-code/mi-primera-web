
// Buscamos el botón en HTML
const boton = document.getElementById("miBoton");

// Buscamos el espacio donde aparecerá el mensaje
const mensaje = document.getElementById("mensaje");

// Cuando alguien pulse el botón...
boton.addEventListener("click", function() {

    // Mostramos este mensaje
    mensaje.textContent = "¡Lo lograste! Tu primera web funciona.";

});

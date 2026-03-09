const campoTexto = document.getElementById("campoTexto");
campoTexto.addEventListener("keydown", function(event) {
    console.log("Tecla: " + event.key + " - Código: " + event.code);
});
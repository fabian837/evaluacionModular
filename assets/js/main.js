//Validación de Formulario
const formulario = document.querySelector("#form");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const correo = document.querySelector("#ingresarCorreo").value;

    const mensaje = document.querySelector(".ejecutarAlerta");

    if (correo === "") {
        mensaje.textContent = "Ha habido un error, no ingresaste tu correo";
        mensaje.style.color = "#ff0000";
    } else {
        mensaje.textContent = "Correo enviado correctamente";
        mensaje.style.color = "#2E8160 !important"
    }

});

//Cambio de Nombre

const nombre = document.querySelector(".deku");
const textoOriginal = nombre.textContent;




setInterval(function() {

    if (nombre.textContent === "Izuku Midoriya") {
        nombre.textContent = "Nombre de Héroe: Deku";
        nombre.style.fontSize = "30px";
        nombre.style.color = "#2E8160 !important"
    } else {
        nombre.textContent = "Izuku Midoriya";

    }

}, 5000);



const boton = document.getElementById("cambioTono");

boton.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        boton.textContent = "Activar Modo Claro";
    } else {
        boton.textContent = "Activar Modo Oscuro";
    }

});




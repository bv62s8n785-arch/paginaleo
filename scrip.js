// ======== FORMULARIO DE GUSTOS ========
// document.getElementById debe coincidir con el id del formulario
const form = document.getElementById("formularioGustos");

// addEventListener permite detectar acciones
// "submit" es el evento que se dispara al enviar el formulario
form.addEventListener("submit", function(evento) {
    // preventDefault evita que la página se recargue al enviar el formulario
    evento.preventDefault();

    // Buscamos el elemento que tiene el id="nombre"
    // .value nos permite obtener el valor del input (lo que se escribe)
    const nombre = document.getElementById("nombre").value;

    // alert muestra un mensaje en pantalla
    // Se muestra el nombre ingresado
    alert("Gracias por participar, " + nombre + "!");
});
/* =========== SELECCIÓN DE PRODUCTO =========== */

/* Chicos, getElementById nos permite seleccionar
los elementos de nuestro HTML.

Recuerden que los id deben coincidir exactamente
con los que escribimos en el HTML. */

const tarjeta = document.getElementById("tarjetaProducto");
const seleccionar = document.getElementById("seleccionarProducto");
const retirar = document.getElementById("retirarProducto");
const mensaje = document.getElementById("mensajeProducto");


/* =========== BOTÓN SELECCIONAR =========== */

/* addEventListener detecta cuando el usuario
hace clic en el botón. */

seleccionar.addEventListener("click", function() {

    /* classList.add agrega clases de Bootstrap.

    border: agrega un borde.
    border-success: cambia el borde a verde.
    border-3: aumenta el grosor del borde.
    shadow: agrega una sombra. */

    tarjeta.classList.add("border", "border-success",
                          "border-3", "shadow");

    /* textContent modifica el contenido del texto. */

    mensaje.textContent = "¡Producto seleccionado!";

    /* display: block permite mostrar el mensaje. */

    mensaje.style.display = "block";

});


/* =========== BOTÓN RETIRAR SELECCIÓN =========== */

retirar.addEventListener("click", function() {

    /* classList.remove elimina las clases
    que agregamos anteriormente. */

    tarjeta.classList.remove("border", "border-success",
                             "border-3", "shadow");

    /* display: none permite ocultar el mensaje. */

    mensaje.style.display = "none";

});
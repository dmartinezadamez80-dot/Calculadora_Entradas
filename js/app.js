/*
=====================================================
CALCULADORA UNIVERSAL (FUNCIONA SIEMPRE)
=====================================================
*/

document.addEventListener("DOMContentLoaded", () => {
/*Espera a que cargue todo el HTML antes de ejecutar el código*/

    const inputs = document.querySelectorAll(".cantidad");
    //Aquí seleccionas todos los inputs que tengan la clase .cantidad.

// Ocultar popup al cargar página
document.getElementById("popup").style.display = "none";

    /*
    ----------------------------------------
    ACTUALIZAR SUBTOTAL INDIVIDUAL
    ----------------------------------------
    */

    function actualizar(input) {
    //recibe un input concreto y calcula su subtotal.

        let cantidad = parseInt(input.value, 10); //se insertan numeros enteros para las entradas
        let precio = parseFloat(input.dataset.precio); //se muestran decimales en el precio
        let idSubtotal = input.dataset.subtotal;

        let subtotal = cantidad * precio;
        //Multiplicas cantidad por precio para obtener el subtotal de ese sector.

        document.getElementById(idSubtotal).textContent =
            subtotal.toFixed(2) + " €";
        //Buscas el elemento con ese id y le cambias el texto. toFixed(2) hace que salga con dos decimales, por ejemplo 240.00 €. 
    }

    /*
    ----------------------------------------
    EVENTOS EN TODOS LOS INPUTS
    ----------------------------------------
    */

    inputs.forEach(input => {

        input.addEventListener("input", () => {
            actualizar(input);
        });

    });

    //actualiza el precio en tiempo real

    /*
    ----------------------------------------
    CALCULAR TOTAL FINAL
    ----------------------------------------
    */

    window.calcularTotal = function () {

        let total = 0;

        inputs.forEach(input => {

            let cantidad = Number(input.value);
            let precio = Number(input.dataset.precio);

            total += cantidad * precio;

        });
        //se realiza todo el calculo final

        let iva = total * 0.21;

        let final = total + iva;
        //se calcula el IVA sobre el total

        document.getElementById("resultadoFinal").innerHTML = `
            Subtotal: ${total.toFixed(2)} € <br>
            IVA (21%): ${iva.toFixed(2)} € <br>
            <strong>Total: ${final.toFixed(2)} €</strong>
        `;
        //Muestras el resultado en pantalla usando HTML dentro del elemento resultadoFinal.
    };

});

/*
=====================================================
VALIDACIONES DEL FORMULARIO
=====================================================
*/

// Inputs
const nombre = document.getElementById("nombre");
const apellidos = document.getElementById("apellidos");
const dni = document.getElementById("dni");
const email = document.getElementById("email");
//Aquí se guardan referencias a los inputs del formulario para no buscarlos cada vez.

/*
----------------------------------------
VALIDAR NOMBRE
----------------------------------------
*/

nombre.addEventListener("keyup", () => {
//Cada vez que el usuario suelta una tecla en el campo nombre, se ejecuta la validación.

    if (nombre.value.length < 3) {
        document.getElementById("mensajeNombre").textContent =
            "El nombre debe tener mínimo 3 caracteres";
    } else {
        document.getElementById("mensajeNombre").textContent = "";
    }
    //indica el mensaje de error si no se cumple la condicion
});

/*
----------------------------------------
VALIDAR APELLIDOS
----------------------------------------
*/

apellidos.addEventListener("keyup", () => {

    if (apellidos.value.length < 3) {
        document.getElementById("mensajeApellidos").textContent =
            "Los apellidos deben tener mínimo 3 caracteres";
    } else {
        document.getElementById("mensajeApellidos").textContent = "";
    }

});

/*
----------------------------------------
VALIDAR DNI
----------------------------------------
*/

dni.addEventListener("keyup", () => {

    if (dni.value.length < 8) {
        document.getElementById("mensajeDni").textContent =
            "DNI incorrecto";
    } else {
        document.getElementById("mensajeDni").textContent = "";
    }

});

/*
----------------------------------------
VALIDAR EMAIL
----------------------------------------
*/

email.addEventListener("keyup", () => {

    // Expresión regular email
    let expresion = /\S+@\S+\.\S+/;

    if (!expresion.test(email.value)) {

        document.getElementById("mensajeEmail").textContent =
            "Introduce un email válido";

    } else {

        document.getElementById("mensajeEmail").textContent = "";

    }

});

/*
=====================================================
ENVÍO DEL FORMULARIO
=====================================================
*/

document.getElementById("formulario")
    .addEventListener("submit", function(event) {
//Reconoce los datos del envio del formulario

        // Evitar recarga
        event.preventDefault();

        // Mostrar popup
        document.getElementById("popup").style.display = "flex";

});

/*
=====================================================
CERRAR POPUP
=====================================================
*/

function cerrarPopup() {

    document.getElementById("popup").style.display = "none";

}

/*
=====================================================
GALERÍA CON MINIATURAS
=====================================================
*/

// seleccionar miniaturas
const miniaturas = document.querySelectorAll(".thumb");

// imagen principal
const fotoGrande = document.getElementById("fotoGrande");

// recorrer miniaturas
miniaturas.forEach(miniatura => {

    miniatura.addEventListener("click", () => {

        // cambiar imagen principal
        fotoGrande.src = miniatura.src;

        // quitar active de todas
        miniaturas.forEach(img => {
            img.classList.remove("active");
        });

        // activar actual
        miniatura.classList.add("active");

    });

});
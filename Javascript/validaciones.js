
const formulario = document.querySelector('.formulario');
const nombreInput = document.getElementById('nombre');
const emailInput = document.getElementById('email');
const mensajeTextarea = document.getElementById('mensaje');


function mostrarError(input, mensaje) {
    alert(`Error en el campo ${input.name}: ${mensaje}`);
    input.focus(); 
}


function esEmailValido(email) {

    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}


function validarFormulario(e) {

    e.preventDefault(); 


    if (nombreInput.value.trim() === '') {
        mostrarError(nombreInput, 'El nombre es obligatorio.');
        return; 
    }

    if (emailInput.value.trim() === '') {
        mostrarError(emailInput, 'El correo electrónico es obligatorio.');
        return;
    }

    if (mensajeTextarea.value.trim() === '') {
        mostrarError(mensajeTextarea, 'El mensaje no puede estar vacío.');
        return;
    }
    

    if (!esEmailValido(emailInput.value.trim())) {
        mostrarError(emailInput, 'El formato del correo electrónico no es válido.');
        return;
    }


    alert('¡Mensaje enviado con éxito! (En un proyecto real, se enviaría a un servidor)');
    formulario.reset(); 
}


formulario.addEventListener('submit', validarFormulario);
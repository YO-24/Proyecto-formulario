document.getElementById('registroForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita la recarga de la página
    validarFormulario();
});

function validarFormulario() {
    limpiarErrores();

    let esValido = true;
    
    let listaErrores = [];

    const nombre = document.getElementById('nombre').value.trim();
    const rut = document.getElementById('rut').value.trim();
    const fecha = document.getElementById('fecha').value.trim();
    const cv = document.getElementById('cv').value;
    const email = document.getElementById('email').value.trim();
    const genero = document.getElementById('genero').value;
    const password = document.getElementById('password').value;
    const repassword = document.getElementById('repassword').value;

    
    if (nombre === '') {
        mostrarError('err-nombre', 'El nombre es obligatorio.');
        listaErrores.push('Nombre vacío');
        esValido = false;
    }

    if (rut === '') {
        mostrarError('err-rut', 'El RUT es obligatorio.');
        esValido = false;
    } else if (!validarRutChileno(rut)) {
        mostrarError('err-rut', 'Formato de RUT inválido.');
        listaErrores.push('RUT inválido');
        esValido = false;
    }

    if (fecha !== '') {
        const regexFecha = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[012])\/\d{4}$/;
        if (!regexFecha.test(fecha)) {
            mostrarError('err-fecha', 'Formato incorrecto (dd/MM/yyyy).');
            esValido = false;
        }
    }

    if (cv !== '') {
        const extension = cv.split('.').pop().toLowerCase();
        if (extension !== 'pdf' && extension !== 'docx') {
            mostrarError('err-cv', 'Solo archivos .pdf o .docx permitidos.');
            esValido = false;
        }
    }

    if (email === '') {
        mostrarError('err-email', 'El email es obligatorio.');
        esValido = false;
    } else {
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email)) {
            mostrarError('err-email', 'Estructura de email incorrecta.');
            esValido = false;
        }
    }

    if (password === '') {
        mostrarError('err-password', 'La contraseña es obligatoria.');
        esValido = false;
    } else {
        const regexPass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,12}$/;
        if (!regexPass.test(password)) {
            mostrarError('err-password', 'Debe tener 8-12 caract., Mayús, minús, número y especial.');
            esValido = false;
        }
    }

    if (repassword === '') {
        mostrarError('err-repassword', 'Debe repetir la contraseña.');
        esValido = false;
    } else if (password !== repassword) {
        mostrarError('err-repassword', 'Las contraseñas no coinciden.');
        esValido = false;
    }

    if (esValido) {
        const datosUsuario = {
            nombre: nombre,
            rut: rut,
            fechaNacimiento: fecha || 'No especificada',
            email: email,
            genero: genero || 'No especificado'
        };
        
        console.log("Datos a enviar:", datosUsuario);
        alert('¡Validación exitosa! Los datos han sido guardados correctamente.\n\nUsuario registrado: ' + datosUsuario.nombre);
        limpiarFormulario(); 
    }
}

function mostrarError(idElemento, mensaje) {
    document.getElementById(idElemento).innerText = mensaje;
}

function limpiarErrores() {
    const mensajesError = document.querySelectorAll('.error-msg');
    mensajesError.forEach(span => {
        span.innerText = '';
    });
}

function limpiarFormulario() {
    document.getElementById('registroForm').reset();
    limpiarErrores();
}

function validarRutChileno(rutCompleto) {
    if (!/^[0-9]+[-|‐]{1}[0-9kK]{1}$/.test(rutCompleto)) return false;
    let tmp = rutCompleto.split('-');
    let digv = tmp[1]; 
    let rut = tmp[0];
    if (digv == 'K') digv = 'k';
    return (dv(rut) == digv);
}

function dv(T) {
    let M = 0, S = 1;
    for (; T; T = Math.floor(T / 10))
        S = (S + T % 10 * (9 - M++ % 6)) % 11;
    return S ? S - 1 : 'k';
}
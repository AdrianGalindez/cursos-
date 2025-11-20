// Array para almacenar usuarios (simulado en memoria)
let usuarios = [];

// Obtener elementos del DOM
const form = document.querySelector('.auth-box form');
const inputNombres = form.querySelector('input[placeholder="Nombres"]');
const inputApellidos = form.querySelector('input[placeholder="Apellidos"]');
const inputCorreo = form.querySelector('input[placeholder="Correo"]');
const inputPassword = form.querySelector('input[placeholder="Contraseña"]');

// Función para validar solo letras y espacios
function validarSoloLetras(texto) {
    const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    return regex.test(texto);
}

// Función para validar formato de email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Función para validar contraseña
function validarPassword(password) {
    // Longitud entre 8 y 15 caracteres
    if (password.length < 8 || password.length > 15) {
        return {
            valido: false,
            mensaje: "La contraseña debe tener entre 8 y 15 caracteres"
        };
    }
    
    // Al menos un caracter especial
    const regex = /[!@#$%^&*(),.?":{}|<>]/;
    if (!regex.test(password)) {
        return {
            valido: false,
            mensaje: "La contraseña debe contener al menos un caracter especial (!@#$%^&*...)"
        };
    }
    
    return { valido: true };
}

// Función para mostrar mensajes
function mostrarMensaje(mensaje, tipo) {
    // Eliminar mensaje anterior si existe
    const mensajeAnterior = document.querySelector('.mensaje-validacion');
    if (mensajeAnterior) {
        mensajeAnterior.remove();
    }
    
    // Crear nuevo mensaje
    const div = document.createElement('div');
    div.className = 'mensaje-validacion';
    div.textContent = mensaje;
    div.style.cssText = `
        padding: 12px;
        margin: 15px 0;
        border-radius: 8px;
        text-align: center;
        font-size: 14px;
        animation: fadeIn 0.3s ease;
    `;
    
    if (tipo === 'error') {
        div.style.backgroundColor = '#ffebee';
        div.style.color = '#c62828';
        div.style.border = '1px solid #ef5350';
    } else {
        div.style.backgroundColor = '#e8f5e9';
        div.style.color = '#2e7d32';
        div.style.border = '1px solid #66bb6a';
    }
    
    // Insertar antes del formulario
    const authBox = document.querySelector('.auth-box');
    authBox.insertBefore(div, form);
    
    // Si es éxito, limpiar formulario después de 2 segundos
    if (tipo === 'exito') {
        setTimeout(() => {
            form.reset();
            div.remove();
        }, 2000);
    }
}

// Event listener para el envío del formulario
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Obtener valores
    const nombres = inputNombres.value.trim();
    const apellidos = inputApellidos.value.trim();
    const correo = inputCorreo.value.trim();
    const password = inputPassword.value;
    
    // Validar nombres
    if (!nombres) {
        mostrarMensaje('Por favor, ingresa tus nombres', 'error');
        inputNombres.focus();
        return;
    }
    
    if (!validarSoloLetras(nombres)) {
        mostrarMensaje('Los nombres solo pueden contener letras', 'error');
        inputNombres.focus();
        return;
    }
    
    // Validar apellidos
    if (!apellidos) {
        mostrarMensaje('Por favor, ingresa tus apellidos', 'error');
        inputApellidos.focus();
        return;
    }
    
    if (!validarSoloLetras(apellidos)) {
        mostrarMensaje('Los apellidos solo pueden contener letras', 'error');
        inputApellidos.focus();
        return;
    }
    
    // Validar correo
    if (!correo) {
        mostrarMensaje('Por favor, ingresa tu correo', 'error');
        inputCorreo.focus();
        return;
    }
    
    if (!validarEmail(correo)) {
        mostrarMensaje('Por favor, ingresa un correo válido', 'error');
        inputCorreo.focus();
        return;
    }
    
    // Verificar si el correo ya existe
    if (usuarios.some(usuario => usuario.correo === correo)) {
        mostrarMensaje('Este correo ya está registrado', 'error');
        inputCorreo.focus();
        return;
    }
    
    // Validar contraseña
    if (!password) {
        mostrarMensaje('Por favor, ingresa tu contraseña', 'error');
        inputPassword.focus();
        return;
    }
    
    const validacionPassword = validarPassword(password);
    if (!validacionPassword.valido) {
        mostrarMensaje(validacionPassword.mensaje, 'error');
        inputPassword.focus();
        return;
    }
    
    // Si todas las validaciones pasan, crear usuario
    const nuevoUsuario = {
        id: Date.now(), // ID único basado en timestamp
        nombres: nombres,
        apellidos: apellidos,
        correo: correo,
        password: password, // En producción, esto debería estar encriptado
        fechaRegistro: new Date().toISOString()
    };
    
    // Agregar a la lista de usuarios
    usuarios.push(nuevoUsuario);
    
    // Mostrar mensaje de éxito
    mostrarMensaje('¡Registro exitoso! Usuario creado correctamente', 'exito');
    
    // Log para verificar (puedes removerlo en producción)
    console.log('Usuario registrado:', nuevoUsuario);
    console.log('Total de usuarios:', usuarios.length);
    console.log('Lista de usuarios:', usuarios);
});

// Agregar estilos para la animación
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);
// 4.1 Obtener los elementos
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const edad = document.getElementById("edad");
const btnEnviar = document.getElementById("btnEnviar");
const formulario = document.getElementById("formulario");

// 4.2 Validar nombre
function validarNombre() {
    if (nombre.value.length < 3) {
        nombre.classList.add("invalido");
        document.getElementById("errorNombre").textContent =
            "Debe tener más de 3 caracteres";
        return false;
    } else {
        nombre.classList.remove("invalido");
        nombre.classList.add("valido");
        document.getElementById("errorNombre").textContent = "";
        return true;
    }
}

// 4.3 Validar correo
function validarCorreo() {
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(correo.value)) {
        correo.classList.add("invalido");
        document.getElementById("errorCorreo").textContent =
            "Correo electrónico no válido";
        return false;
    } else {
        correo.classList.remove("invalido");
        correo.classList.add("valido");
        document.getElementById("errorCorreo").textContent = "";
        return true;
    }
}

// 4.4 Validar contraseña
function validarPassword() {
    const regexPassword = /^(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
    if (!regexPassword.test(password.value)) {
        password.classList.add("invalido");
        document.getElementById("errorPassword").textContent =
            "Debe tener al menos 8 caracteres, un número y un carácter especial (%!@#$%^&*)";
        return false;
    } else {
        password.classList.remove("invalido");
        password.classList.add("valido");
        document.getElementById("errorPassword").textContent = "";
        return true;
    }
}

// 4.5 Confirmar contraseña
function validarConfirmacion() {
    if (password.value !== confirmPassword.value || confirmPassword.value === "") {
        confirmPassword.classList.add("invalido");
        document.getElementById("errorConfirm").textContent =
            "Las contraseñas no coinciden";
        return false;
    } else {
        confirmPassword.classList.remove("invalido");
        confirmPassword.classList.add("valido");
        document.getElementById("errorConfirm").textContent = "";
        return true;
    }
}

// 4.6 Validar edad
function validarEdad() {
    if (edad.value < 18 || edad.value === "") {
        edad.classList.add("invalido");
        document.getElementById("errorEdad").textContent =
            "Debe ser mayor o igual a 18 años";
        return false;
    } else {
        edad.classList.remove("invalido");
        edad.classList.add("valido");
        document.getElementById("errorEdad").textContent = "";
        return true;
    }
}

// 4.7 Validar todo el formulario
function validarFormulario() {
    if (
        validarNombre() &&
        validarCorreo() &&
        validarPassword() &&
        validarConfirmacion() &&
        validarEdad()
    ) {
        btnEnviar.disabled = false;
    } else {
        btnEnviar.disabled = true;
    }
}

// 4.8 Validaciones en tiempo real
nombre.addEventListener("input", validarFormulario);
correo.addEventListener("input", validarFormulario);
password.addEventListener("input", validarFormulario);
confirmPassword.addEventListener("input", validarFormulario);
edad.addEventListener("input", validarFormulario);

// 4.9 Enviar formulario
formulario.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Formulario enviado correctamente ✅");
});

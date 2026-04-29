// Archivo: ../controlador/loginadministrador.js
// Controlador para el login del administrador - Redirige a admin-dashboard.html

// Credenciales predefinidas (cámbialas según necesites)
const CREDENCIALES = {
    usuario: "admin_revista",
    contrasena: "Admin2025",
    codigo: "RC-ADMIN-2025"
};

document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("loginForm");
    const inputUser = document.getElementById("adminUser");
    const inputPass = document.getElementById("adminPass");
    const inputCode = document.getElementById("adminCode");
    const errorDiv = document.getElementById("errorMsg");

    // Función para mostrar errores
    function mostrarError(mensaje) {
        errorDiv.textContent = mensaje;
        errorDiv.style.display = "block";
        errorDiv.style.backgroundColor = "#f8d7da";
        errorDiv.style.color = "#721c24";
        errorDiv.style.border = "1px solid #f5c6cb";
        setTimeout(() => {
            errorDiv.style.display = "none";
        }, 4000);
    }

    // Función para limpiar errores
    function limpiarError() {
        errorDiv.textContent = "";
        errorDiv.style.display = "none";
        errorDiv.style.backgroundColor = "";
        errorDiv.style.color = "";
        errorDiv.style.border = "";
    }

    // Validar campos vacíos
    function camposValidos() {
        const usuario = inputUser.value.trim();
        const password = inputPass.value.trim();
        const codigo = inputCode.value.trim();

        if (usuario === "") {
            mostrarError("❌ El nombre de administrador es obligatorio.");
            inputUser.focus();
            return false;
        }
        if (password === "") {
            mostrarError("❌ La contraseña es obligatoria.");
            inputPass.focus();
            return false;
        }
        if (codigo === "") {
            mostrarError("❌ El código de autenticación es obligatorio.");
            inputCode.focus();
            return false;
        }
        return true;
    }

    // Autenticar al administrador
    function autenticar(event) {
        event.preventDefault();
        limpiarError();

        if (!camposValidos()) return;

        const usuarioIngresado = inputUser.value.trim();
        const passwordIngresada = inputPass.value.trim();
        const codigoIngresado = inputCode.value.trim();

        // Verificar credenciales
        if (usuarioIngresado === CREDENCIALES.usuario &&
            passwordIngresada === CREDENCIALES.contrasena &&
            codigoIngresado === CREDENCIALES.codigo) {

            // Guardar sesión en sessionStorage
            sessionStorage.setItem("adminAutenticado", "true");
            sessionStorage.setItem("adminNombre", usuarioIngresado);
            sessionStorage.setItem("adminLoginTime", Date.now());

            // Mostrar mensaje de éxito
            errorDiv.style.backgroundColor = "#d4edda";
            errorDiv.style.color = "#155724";
            errorDiv.style.border = "1px solid #c3e6cb";
            errorDiv.textContent = "✅ Acceso concedido. Redirigiendo al panel...";
            errorDiv.style.display = "block";

            // Redirigir directamente al panel de administración
            setTimeout(() => {
                window.location.href = "admin-dashboard.html";
            }, 1000);
        } else {
            let mensaje = "⛔ ACCESO DENEGADO: ";
            if (usuarioIngresado !== CREDENCIALES.usuario) {
                mensaje += "Nombre de administrador incorrecto.";
            } else if (passwordIngresada !== CREDENCIALES.contrasena) {
                mensaje += "Contraseña inválida.";
            } else if (codigoIngresado !== CREDENCIALES.codigo) {
                mensaje += "Código de autenticación erróneo.";
            } else {
                mensaje += "Credenciales no coinciden.";
            }
            mostrarError(mensaje);
            // Limpiar campos sensibles
            inputPass.value = "";
            inputCode.value = "";
            inputPass.focus();
        }
    }

    // Asignar evento al formulario
    form.addEventListener("submit", autenticar);

    // Si ya hay sesión activa, redirigir sin preguntar
    if (sessionStorage.getItem("adminAutenticado") === "true") {
        const tiempoSesion = sessionStorage.getItem("adminLoginTime");
        if (tiempoSesion && (Date.now() - parseInt(tiempoSesion) < 3600000)) {
            window.location.href = "../vista/admin-dashboard.html";
        } else {
            sessionStorage.removeItem("adminAutenticado");
            sessionStorage.removeItem("adminNombre");
            sessionStorage.removeItem("adminLoginTime");
        }
    }
});
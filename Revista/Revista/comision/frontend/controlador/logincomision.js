// Archivo: ../controlador/logincomision.js
// Controlador para el acceso de la Comisión de la Revista Científica
// Redirección tras login: ../vista/revisor.html

// Credenciales predefinidas (compatibles con el formulario)
// Para mantener la compatibilidad, se definen en un objeto fácil de modificar
const CREDENCIALES_COMISION = {
    usuario: "comision_revista",    // coincide con el placeholder del input
    contrasena: "Comision2025",     // contraseña de ejemplo
    codigo: "RC-COM-2025"           // código de autenticación
};

// Ejecutar cuando el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", function() {
    // Obtener elementos del DOM
    const inputUser = document.getElementById("comisionUser");
    const inputPass = document.getElementById("comisionPass");
    const inputCode = document.getElementById("comisionCode");
    const btnIngresar = document.querySelector(".btn-ingresar");
    const errorDiv = document.getElementById("errorMsg");

    // Función para mostrar mensajes de error
    function mostrarError(mensaje) {
        if (!errorDiv) return;
        errorDiv.textContent = mensaje;
        errorDiv.style.display = "block";
        errorDiv.style.backgroundColor = "#f8d7da";
        errorDiv.style.color = "#721c24";
        errorDiv.style.border = "1px solid #f5c6cb";
        // Limpiar automáticamente después de 4 segundos
        setTimeout(() => {
            if (errorDiv) errorDiv.style.display = "none";
        }, 4000);
    }

    // Función para limpiar mensaje de éxito/error
    function limpiarError() {
        if (!errorDiv) return;
        errorDiv.textContent = "";
        errorDiv.style.display = "none";
        errorDiv.style.backgroundColor = "";
        errorDiv.style.color = "";
        errorDiv.style.border = "";
    }

    // Función para mostrar mensaje de éxito (antes de redirigir)
    function mostrarExito(mensaje) {
        if (!errorDiv) return;
        errorDiv.textContent = mensaje;
        errorDiv.style.display = "block";
        errorDiv.style.backgroundColor = "#d4edda";
        errorDiv.style.color = "#155724";
        errorDiv.style.border = "1px solid #c3e6cb";
    }

    // Validar que ningún campo esté vacío
    function camposValidos() {
        const usuario = inputUser.value.trim();
        const password = inputPass.value.trim();
        const codigo = inputCode.value.trim();

        if (usuario === "") {
            mostrarError("❌ El nombre de comisión es obligatorio.");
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

    // Función principal de autenticación
    function autenticarComision(event) {
        // Prevenir envío del formulario si existe
        if (event) event.preventDefault();

        limpiarError();

        if (!camposValidos()) return;

        const usuarioIngresado = inputUser.value.trim();
        const passwordIngresada = inputPass.value.trim();
        const codigoIngresado = inputCode.value.trim();

        // Bloquear botón para evitar múltiples envíos
        btnIngresar.disabled = true;
        const textoOriginal = btnIngresar.textContent;
        btnIngresar.textContent = "VERIFICANDO...";

        // Simular un pequeño delay para mejorar la experiencia
        setTimeout(() => {
            // Comparar credenciales
            const usuarioCorrecto = (usuarioIngresado === CREDENCIALES_COMISION.usuario);
            const passCorrecta = (passwordIngresada === CREDENCIALES_COMISION.contrasena);
            const codigoCorrecto = (codigoIngresado === CREDENCIALES_COMISION.codigo);

            if (usuarioCorrecto && passCorrecta && codigoCorrecto) {
                // --- AUTENTICACIÓN EXITOSA ---
                // Guardar sesión en sessionStorage (usamos clave específica de comisión)
                sessionStorage.setItem("comisionAutenticado", "true");
                sessionStorage.setItem("comisionNombre", usuarioIngresado);
                sessionStorage.setItem("comisionLoginTime", Date.now());

                mostrarExito("✅ Acceso concedido. Redirigiendo al panel de revisión...");

                // Redirigir a ../vista/revisor.html después de 1.2 segundos
                setTimeout(() => {
                    window.location.href = "../vista/revisor.html";
                }, 1200);
            } else {
                // --- AUTENTICACIÓN FALLIDA ---
                let mensaje = "⛔ ACCESO DENEGADO: ";
                if (!usuarioCorrecto) {
                    mensaje += "Nombre de comisión incorrecto. ";
                } else if (!passCorrecta) {
                    mensaje += "Contraseña inválida. ";
                } else if (!codigoCorrecto) {
                    mensaje += "Código de autenticación erróneo. ";
                } else {
                    mensaje += "Credenciales no coinciden. ";
                }

                mostrarError(mensaje);

                // Limpiar campos sensibles por seguridad
                inputPass.value = "";
                inputCode.value = "";
                inputPass.focus();
            }

            // Reactivar botón (solo si no hubo redirección, pero en error sí)
            btnIngresar.disabled = false;
            btnIngresar.textContent = textoOriginal;
        }, 800);
    }

    // Asignar evento click al botón
    if (btnIngresar) {
        btnIngresar.addEventListener("click", autenticarComision);
    }

    // Soporte para la tecla "Enter" en cualquier campo
    const inputs = [inputUser, inputPass, inputCode];
    inputs.forEach(input => {
        if (input) {
            input.addEventListener("keypress", function(event) {
                if (event.key === "Enter") {
                    event.preventDefault();
                    autenticarComision();
                }
            });
        }
    });

    // Si el formulario existe (por si se añade <form> en el HTML), prevenir envío tradicional
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", autenticarComision);
    }

    // Verificar si ya existe una sesión activa de comisión (para redirigir automáticamente)
    const sesionComision = sessionStorage.getItem("comisionAutenticado");
    if (sesionComision === "true") {
        const tiempoSesion = sessionStorage.getItem("comisionLoginTime");
        const ahora = Date.now();
        // Si la sesión tiene menos de 1 hora, redirigir
        if (tiempoSesion && (ahora - parseInt(tiempoSesion) < 3600000)) {
            window.location.href = "../vista/revisor.html";
        } else {
            // Sesión expirada, limpiar datos
            sessionStorage.removeItem("comisionAutenticado");
            sessionStorage.removeItem("comisionNombre");
            sessionStorage.removeItem("comisionLoginTime");
        }
    }
});
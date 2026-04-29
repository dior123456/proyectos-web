// ============================================================
// admin-dashboard.js - Panel de Administración AAUCA
// Dependencias: Bootstrap 5 (CSS/JS ya cargados en el HTML)
// ============================================================

(function() {
    "use strict";

    // ---------- 1. VERIFICACIÓN DE SESIÓN ----------
    const autenticado = sessionStorage.getItem("adminAutenticado");
    const tiempoLogin = sessionStorage.getItem("adminLoginTime");
    const ahora = Date.now();
    const sesionValida = (autenticado === "true" && tiempoLogin && (ahora - parseInt(tiempoLogin) < 3600000));

    if (!sesionValida) {
        // Limpiar cualquier residuo y redirigir al login
        sessionStorage.removeItem("adminAutenticado");
        sessionStorage.removeItem("adminNombre");
        sessionStorage.removeItem("adminLoginTime");
        window.location.href = "loginadministrador.html";
        return; // Detener ejecución del script
    }

    // Renovar timestamp de sesión (cada vez que carga el panel)
    sessionStorage.setItem("adminLoginTime", Date.now());

    // Mostrar nombre del administrador (si existe el elemento)
    const nombreAdmin = sessionStorage.getItem("adminNombre");
    if (nombreAdmin) {
        const nombreElemento = document.querySelector(".text-muted small strong");
        if (nombreElemento) nombreElemento.innerText = nombreAdmin;
    }

    // ---------- 2. SISTEMA DE PESTAÑAS (Gestión de tablas) ----------
    const selectGestion = document.getElementById("gestionSelect");
    if (selectGestion) {
        const tablas = {
            usuarios: document.getElementById("tablaUsuarios"),
            comisiones: document.getElementById("tablaComisiones"),
            libros: document.getElementById("tablaLibros"),
            pagos: document.getElementById("tablaPagos"),
            notificaciones: document.getElementById("tablaNotificaciones"),
            configuracion: document.getElementById("tablaConfiguracion")
        };

        function mostrarTabla(tipo) {
            Object.keys(tablas).forEach(key => {
                const tabla = tablas[key];
                if (tabla) {
                    if (key === tipo) tabla.classList.remove("d-none");
                    else tabla.classList.add("d-none");
                }
            });
        }

        selectGestion.addEventListener("change", (e) => mostrarTabla(e.target.value));
        // Mostrar tabla de usuarios por defecto
        mostrarTabla("usuarios");
    }

    // ---------- 3. BOTÓN CERRAR SESIÓN ----------
    const btnCerrar = document.getElementById("btnCerrarSesion");
    if (btnCerrar) {
        btnCerrar.addEventListener("click", () => {
            sessionStorage.clear(); // Elimina todos los datos de sesión
            window.location.href = "loginadministrador.html";
        });
    }

    // ---------- 4. FUNCIONES SIMULADAS PARA TODOS LOS BOTONES ----------
    // Usuarios
    window.editarUsuario = (id) => alert(`✏️ Editar usuario ID: ${id} (simulación)`);
    window.suspenderUsuario = (id) => alert(`⛔ Suspender usuario ID: ${id} (simulación)`);
    window.eliminarUsuario = (id) => { if(confirm(`¿Eliminar usuario ID: ${id}?`)) alert(`✅ Usuario ${id} eliminado (simulación)`); };
    window.resetPass = (id) => alert(`🔐 Restablecer contraseña para usuario ID: ${id} (se enviaría un correo)`);
    window.aprobarUsuario = (id) => alert(`✅ Usuario ID: ${id} aprobado (simulación)`);
    window.rechazarUsuario = (id) => alert(`❌ Usuario ID: ${id} rechazado (simulación)`);
    window.verDetallesUsuario = (id) => alert(`🔍 Ver detalles del usuario ID: ${id}`);

    // Comisiones
    window.editarComision = (id) => alert(`✏️ Editar comisión ID: ${id}`);
    window.designarMiembros = (id) => alert(`👥 Designar miembros a comisión ID: ${id}`);
    window.eliminarComision = (id) => { if(confirm(`¿Eliminar comisión ID: ${id}?`)) alert(`Comisión ${id} eliminada`); };
    window.crearComision = () => alert("➕ Crear nueva comisión (formulario simulado)");

    // Libros
    window.editarLibro = (titulo) => alert(`✏️ Editar libro: "${titulo}"`);
    window.eliminarLibro = (titulo) => { if(confirm(`¿Eliminar libro "${titulo}"?`)) alert(`Libro "${titulo}" eliminado`); };
    window.aprobarLibro = (titulo) => alert(`✅ Libro "${titulo}" aprobado`);
    window.rechazarLibro = (titulo) => alert(`❌ Libro "${titulo}" rechazado`);
    window.forzarRevision = (titulo) => alert(`🔄 Forzar revisión de libro: "${titulo}"`);
    window.verMetadatos = (titulo) => alert(`📄 Ver metadatos de "${titulo}"`);

    // Pagos y comisiones económicas
    window.editarPrecioPublicacion = () => alert("💰 Editar precio base para subir un libro (simulación)");
    window.modificarComisionRevista = () => alert("📊 Modificar porcentaje de comisión de la revista");
    window.cambiarPrecioMinimo = () => alert("💲 Cambiar precio mínimo de venta de libros");

    // Notificaciones
    window.editarPlantilla = (tipo) => alert(`📝 Editar plantilla de notificación: "${tipo}"`);
    window.probarEnvio = (tipo) => alert(`📧 Enviar correo de prueba para: "${tipo}"`);
    window.enviarNotificacionMasiva = () => {
        const asunto = document.querySelector("#tablaNotificaciones input")?.value || "sin asunto";
        alert(`📢 Enviar notificación masiva a todos los usuarios. Asunto: "${asunto}"`);
    };
    window.enviarPorCategoria = () => alert("📨 Enviar notificación por categoría (simulación)");
    window.verLogsNotificaciones = () => alert("📜 Ver logs de notificaciones enviadas");

    // Configuración general
    window.agregarCategoria = () => alert("🏷️ Agregar / Renombrar / Eliminar categorías");
    window.cambiarLimiteArchivo = () => alert("📎 Cambiar límite de tamaño de archivo");
    window.editarTiposArchivo = () => alert("📄 Editar tipos de archivo permitidos (PDF, DOC, etc.)");
    window.editarRequisitosPublicacion = () => alert("📑 Editar requisitos de publicación (mínimo 10 páginas, etc.)");
    window.editarTerminos = () => alert("⚖️ Editar Términos y condiciones");
    window.editarPoliticaPrivacidad = () => alert("🔒 Editar Política de privacidad");

    // ---------- 5. ASIGNACIÓN AUTOMÁTICA A BOTONES SIN ONCLICK (OPCIONAL) ----------
    // Por si algunos botones del HTML no tienen definido el atributo onclick,
    // se pueden enlazar mediante selectores. Pero el HTML original ya tiene muchos onclick.
    // Solo añadimos esta mejora para los que falten (como "Ver metadatos").
    document.querySelectorAll("#tablaLibros .btn-outline-secondary").forEach(btn => {
        if (btn.innerText.includes("Ver metadatos") && !btn.hasAttribute("onclick")) {
            const libroTitulo = btn.closest("tr")?.cells[0]?.innerText;
            btn.setAttribute("onclick", `verMetadatos("${libroTitulo}")`);
        }
    });

    // Para el botón "Ver detalles" en la tabla de usuarios
    document.querySelectorAll("#tablaUsuarios .btn-outline-secondary").forEach(btn => {
        if (btn.innerText.includes("Ver detalles") && !btn.hasAttribute("onclick")) {
            const userId = btn.closest("tr")?.cells[0]?.innerText;
            btn.setAttribute("onclick", `verDetallesUsuario(${userId})`);
        }
    });

    // Para el botón "Forzar revisión" en la tabla de libros
    document.querySelectorAll("#tablaLibros .btn-outline-secondary").forEach(btn => {
        if (btn.innerText.includes("Forzar revisión") && !btn.hasAttribute("onclick")) {
            const libroTitulo = btn.closest("tr")?.cells[0]?.innerText;
            btn.setAttribute("onclick", `forzarRevision("${libroTitulo}")`);
        }
    });

    // Para "Ver logs" en notificaciones
    const logsLink = document.querySelector("#tablaNotificaciones a");
    if (logsLink && logsLink.innerText.includes("Ver logs") && !logsLink.hasAttribute("onclick")) {
        logsLink.setAttribute("href", "javascript:void(0)");
        logsLink.setAttribute("onclick", "verLogsNotificaciones()");
    }

    console.log("Panel de administración cargado correctamente - todas las funciones simuladas disponibles.");
})();
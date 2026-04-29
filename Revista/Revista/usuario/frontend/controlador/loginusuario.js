/**
 * CONTROLADOR DE LOGIN - USUARIO
 * Maneja la autenticación de usuarios registrados
 */

class UsuarioLoginController {
  constructor() {
    this.credentials = this.loadCredentials();
    this.init();
  }

  init() {
    console.log("✓ Usuario Login inicializado");
    this.attachEventListeners();
    this.displayDemoCredentials();
  }

  attachEventListeners() {
    const loginBtn = document.querySelector(".btn-ingresar");
    if (loginBtn) {
      loginBtn.addEventListener("click", () => this.handleLogin());
    }

    const inputs = document.querySelectorAll(".input-group input");
    inputs.forEach((input) => {
      input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") this.handleLogin();
      });
    });

    // Enlace a registro
    const registerLink = document.querySelector(".register-link a");
    if (registerLink) {
      registerLink.addEventListener("click", (e) => {
        e.preventDefault();
        alert(
          "📋 Registro en construcción.\n\nPor ahora usa las credenciales de demostración."
        );
      });
    }
  }

  handleLogin() {
    const userEmail = document.getElementById("userEmail").value.trim();
    const userPassword = document.getElementById("userPassword").value.trim();
    const userCode = document.getElementById("userCode").value.trim();
    const errorMsg = document.getElementById("errorMsg");

    errorMsg.textContent = "";

    if (!userEmail || !userPassword || !userCode) {
      this.showError("⚠ Todos los campos son obligatorios", errorMsg);
      return;
    }

    // Validar formato de email
    if (!this.isValidEmail(userEmail)) {
      this.showError("⚠ El email no es válido", errorMsg);
      return;
    }

    const validUser = this.credentials.find(
      (cred) =>
        cred.email === userEmail &&
        cred.password === userPassword &&
        cred.code === userCode
    );

    if (!validUser) {
      this.showError(
        "✗ Credenciales inválidas. Verifica email, contraseña y código",
        errorMsg
      );
      return;
    }

    this.loginSuccess(validUser);
  }

  isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  loginSuccess(user) {
    const sessionData = {
      userId: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      loginTime: new Date().toISOString(),
      isAuthenticated: true,
    };

    localStorage.setItem("usuarioSession", JSON.stringify(sessionData));
    console.log("✓ Login exitoso:", user.email);

    setTimeout(() => {
      window.location.href = "usuarioregistrado.html";
    }, 500);
  }

  showError(message, element) {
    element.textContent = message;
    element.style.color = "#d9534f";
    console.warn(message);
  }

  displayDemoCredentials() {
    const credentialsDiv = document.querySelector(".credenciales-demo");
    if (credentialsDiv) {
      credentialsDiv.innerHTML = `
        <strong>Demo Credentials:</strong><br>
        Email: <strong>usuario@ejemplo.com</strong><br>
        Pass: <strong>user123</strong><br>
        Code: <strong>USR001</strong>
      `;
    }
  }

  loadCredentials() {
    return [
      {
        id: 1,
        name: "Juan Usuario",
        email: "usuario@ejemplo.com",
        password: "user123",
        code: "USR001",
        role: "registrado",
      },
      {
        id: 2,
        name: "María García",
        email: "maria@ejemplo.com",
        password: "maria456",
        code: "USR002",
        role: "registrado",
      },
      {
        id: 3,
        name: "Carlos López",
        email: "carlos@ejemplo.com",
        password: "carlos789",
        code: "USR003",
        role: "registrado",
      },
    ];
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new UsuarioLoginController();
});

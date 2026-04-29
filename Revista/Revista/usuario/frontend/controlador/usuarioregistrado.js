/**
 * CONTROLADOR - USUARIO REGISTRADO
 * Panel principal del usuario registrado con publicaciones y gestión de artículos
 */

class UsuarioRegistradoController {
  constructor() {
    this.sessionData = this.checkAuth();
    this.articles = this.loadArticles();
    this.categories = this.loadCategories();
    this.init();
  }

  init() {
    if (!this.sessionData) {
      window.location.href = "loginusuario.html";
      return;
    }

    console.log("✓ Panel de Usuario Registrado inicializado");
    this.setupHeader();
    this.setupNavigation();
    this.renderInitialContent();
    this.attachEventListeners();
  }

  checkAuth() {
    const session = localStorage.getItem("usuarioSession");
    if (!session) return null;
    try {
      const data = JSON.parse(session);
      return data.isAuthenticated ? data : null;
    } catch (e) {
      return null;
    }
  }

  setupHeader() {
    const heroUserName = document.getElementById("heroUserName");
    if (heroUserName) {
      heroUserName.textContent = this.sessionData.name.split(" ")[0];
    }

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => this.logout());
    }
  }

  setupNavigation() {
    const navLinks = document.querySelectorAll(".main-nav a");
    navLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        navLinks.forEach((l) => l.classList.remove("active"));
        link.classList.add("active");

        const action = link.getAttribute("href");
        this.navigateTo(action);
      });
    });
  }

  navigateTo(section) {
    // Ocultar todas las secciones
    document.getElementById("inicioSection").style.display = "none";
    document.getElementById("publicarSection").style.display = "none";
    document.getElementById("categoriasSection").style.display = "none";

    // Mostrar sección seleccionada
    switch (section) {
      case "#inicio":
        this.showInicio();
        break;
      case "#publicar":
        this.showPublicar();
        break;
      case "#categorias":
        this.showCategorias();
        break;
      default:
        this.showInicio();
    }
  }

  renderInitialContent() {
    this.updateStats();
    this.renderArticles();
    this.setupQuickActions();
  }

  updateStats() {
    const countLibrary = document.getElementById("countLibrary");
    const countPending = document.getElementById("countPending");
    const countApproved = document.getElementById("countApproved");

    const published = this.articles.filter((a) => a.status === "published").length;
    const pending = this.articles.filter((a) => a.status === "pending").length;
    const approved = this.articles.filter((a) => a.status === "approved").length;

    if (countLibrary) countLibrary.textContent = published;
    if (countPending) countPending.textContent = pending;
    if (countApproved) countApproved.textContent = approved;
  }

  renderArticles() {
    const booksContainer = document.getElementById("booksLibraryContainer");
    if (!booksContainer) return;

    const userArticles = this.articles.filter(
      (a) => a.authorId === this.sessionData.userId
    );

    if (userArticles.length === 0) {
      booksContainer.innerHTML = `
        <div class="empty-message">
          <i class="fas fa-inbox"></i> No tienes artículos publicados aún.
        </div>
      `;
      return;
    }

    booksContainer.innerHTML = userArticles
      .map(
        (article) => `
      <div class="book-item">
        <div class="book-avatar"><i class="fas fa-file-pdf"></i></div>
        <div class="book-title">${article.title}</div>
        <div class="book-author">
          <i class="fas fa-user"></i> ${article.author}
        </div>
        <div class="book-category">
          <span class="categoria-badge">${article.category}</span>
        </div>
        <div class="book-actions">
          <button class="btn-download" onclick="usuarioController.downloadArticle(${article.id})">
             Descargar
          </button>
          <button class="btn-view" onclick="usuarioController.viewArticle(${article.id})">
             Ver
          </button>
        </div>
        <small style="display: block; margin-top: 0.5rem; color: #999;">
          Estado: <strong>${this.getStatusLabel(article.status)}</strong>
        </small>
      </div>
    `
      )
      .join("");
  }

  getStatusLabel(status) {
    const labels = {
      published: "✓ Publicado",
      pending: " En revisión",
      approved: "✓ Aprobado",
      rejected: "✗ Rechazado",
    };
    return labels[status] || status;
  }

  setupQuickActions() {
    const quickActionsDiv = document.querySelector(".card-panel:nth-of-type(2)");
    if (!quickActionsDiv) return;

    const actionsHTML = `
      <button class="btn-gold" onclick="usuarioController.showPublicar()">
         Publicar nuevo artículo
      </button>
      <button class="btn-gold" onclick="usuarioController.showCategorias()">
         Ver categorías
      </button>
      <button class="btn-gold" onclick="usuarioController.downloadGuide()">
         Descargar guía
      </button>
      <button class="btn-gold" onclick="usuarioController.contactSupport()">
         Contactar soporte
      </button>
    `;

    const actionContainer = quickActionsDiv.querySelector(".message-area");
    if (actionContainer) {
      actionContainer.innerHTML = actionsHTML;
    }
  }

  showInicio() {
    document.getElementById("inicioSection").style.display = "block";
    this.renderArticles();
  }

  showPublicar() {
    document.getElementById("publicarSection").style.display = "block";
    this.setupPublishForm();
  }

  setupPublishForm() {
    const form = document.querySelector(".form-subir");
    if (!form) return;

    const submitBtn = form.querySelector(".btn-gold");
    if (!submitBtn) {
      const button = document.createElement("button");
      button.className = "btn-gold";
      button.textContent = "✓ Enviar para revisión";
      button.type = "button";
      button.addEventListener("click", () => this.submitArticle());
      form.appendChild(button);
    }
  }

  submitArticle() {
    // Recopilar datos del formulario
    const title = document.querySelector(
      '.form-subir input[placeholder="Título del artículo"]'
    )?.value;
    const author = document.querySelector(
      '.form-subir input[placeholder="Tu nombre"]'
    )?.value;
    const category = document.querySelector(".form-subir select")?.value;
    const abstract = document.querySelector(
      '.form-subir input[placeholder="Resumen"]'
    )?.value;

    if (!title || !author || !category || !abstract) {
      alert("⚠ Por favor completa todos los campos");
      return;
    }

    const newArticle = {
      id: this.articles.length + 1,
      title: title,
      author: author,
      category: category,
      abstract: abstract,
      status: "pending",
      authorId: this.sessionData.userId,
      uploadDate: new Date().toLocaleDateString(),
    };

    this.articles.push(newArticle);
    localStorage.setItem("usuarioArticles", JSON.stringify(this.articles));

    alert(
      `✓ Artículo "${title}" enviado para revisión\n\nLa comisión lo revisará en los próximos días.`
    );

    // Limpiar formulario
    document.querySelector(".form-subir").reset();

    // Volver a inicio
    this.navigateTo("#inicio");
  }

  showCategorias() {
    document.getElementById("categoriasSection").style.display = "block";
    this.renderCategories();

    const backBtn = document.getElementById("backToHomeFromCategoriasBtn");
    if (backBtn) {
      backBtn.addEventListener("click", () => this.navigateTo("#inicio"));
    }
  }

  renderCategories() {
    const categoriasGrid = document.querySelector(".categorias-grid");
    if (!categoriasGrid) return;

    categoriasGrid.innerHTML = this.categories
      .map(
        (cat) => `
      <div class="categoria-card">
        <i class="${cat.icon}"></i>
        <h3>${cat.name}</h3>
        <p>${cat.description}</p>
      </div>
    `
      )
      .join("");
  }

  downloadArticle(articleId) {
    const article = this.articles.find((a) => a.id === articleId);
    if (article) {
      alert(
        `✓ Descargando: ${article.title}\n\n(En producción, esto iniciará la descarga)`
      );
    }
  }

  viewArticle(articleId) {
    const article = this.articles.find((a) => a.id === articleId);
    if (article) {
      alert(
        ` visualizando: ${article.title}\n\nAutor: ${article.author}\nCategoría: ${article.category}`
      );
    }
  }

  downloadGuide() {
    alert(" Descargando guía de publicación...\n(En producción, se descargará el PDF)");
  }

  contactSupport() {
    const email = prompt(
      " ¿Cuál es tu mensaje de soporte?",
      "Tengo una pregunta..."
    );
    if (email) {
      alert("✓ Tu mensaje ha sido enviado al equipo de soporte");
    }
  }

  logout() {
    localStorage.removeItem("usuarioSession");
    window.location.href = "loginusuario.html";
  }

  attachEventListeners() {
    // Navegar a secciones con el menú
    const navLinks = document.querySelectorAll(".main-nav a");
    navLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (href === "#inicio") {
          this.navigateTo("#inicio");
          e.preventDefault();
        } else if (href === "#publicar") {
          this.navigateTo("#publicar");
          e.preventDefault();
        } else if (href === "#categorias") {
          this.navigateTo("#categorias");
          e.preventDefault();
        }
      });
    });
  }

  loadArticles() {
    const stored = localStorage.getItem("usuarioArticles");
    if (stored) return JSON.parse(stored);

    return [
      {
        id: 1,
        title: "Análisis económico del mercado latinoamericano",
        author: "Juan Usuario",
        category: "Economía",
        abstract: "Un análisis profundo de las tendencias económicas...",
        status: "published",
        authorId: 1,
        uploadDate: "20/04/2026",
      },
      {
        id: 2,
        title: "Innovación en sistemas empresariales",
        author: "Juan Usuario",
        category: "Administración",
        abstract: "Estrategias modernas para la gestión empresarial...",
        status: "pending",
        authorId: 1,
        uploadDate: "23/04/2026",
      },
    ];
  }

  loadCategories() {
    return [
      {
        name: "Economía",
        icon: "fas fa-chart-line",
        description: "Análisis económicos y financieros",
      },
      {
        name: "Administración",
        icon: "fas fa-briefcase",
        description: "Gestión empresarial y organizacional",
      },
      {
        name: "Ingenierías",
        icon: "fas fa-cog",
        description: "Proyectos y desarrollos tecnológicos",
      },
      {
        name: "Medicina",
        icon: "fas fa-heartbeat",
        description: "Investigación médica y salud",
      },
      {
        name: "Interpretación",
        icon: "fas fa-book",
        description: "Análisis crítico y hermenéutica",
      },
    ];
  }
}

// Variable global para acceso desde HTML
let usuarioController;

document.addEventListener("DOMContentLoaded", () => {
  usuarioController = new UsuarioRegistradoController();

  // Mostrar sección de inicio por defecto
  usuarioController.navigateTo("#inicio");
});

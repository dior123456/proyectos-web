/**
 * CONTROLADOR - USUARIO VISITANTE
 * Panel de visualización pública de artículos (solo lectura)
 */

class UsuarioVisitanteController {
  constructor() {
    this.articles = this.loadArticles();
    this.categories = this.loadCategories();
    this.selectedCategory = "Todas";
    this.init();
  }

  init() {
    console.log("✓ Panel de Usuario Visitante inicializado");
    this.setupNavigation();
    this.renderArticles();
    this.setupCategoryFilters();
    this.attachEventListeners();
  }

  setupNavigation() {
    const navLinks = document.querySelectorAll(".main-nav a");
    navLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        navLinks.forEach((l) => l.classList.remove("active"));
        link.classList.add("active");

        const href = link.getAttribute("href");
        if (href === "#inicio") {
          document.getElementById("resumen-articulos").scrollIntoView({
            behavior: "smooth",
          });
        }
      });
    });
  }

  attachEventListeners() {
    // Botones del modal
    const openRegisterBtn = document.getElementById("openRegisterModal");
    const openLoginBtn = document.getElementById("openLoginModal");

    if (openRegisterBtn) {
      openRegisterBtn.addEventListener("click", () => {
        window.location.href = "loginusuario.html";
      });
    }

    if (openLoginBtn) {
      openLoginBtn.addEventListener("click", () => {
        window.location.href = "loginusuario.html";
      });
    }

    // Botones del hero
    const heroBtns = document.querySelectorAll(".hero-buttons button");
    heroBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        window.location.href = "loginusuario.html";
      });
    });
  }

  setupCategoryFilters() {
    const filtros = document.querySelectorAll(".filtro-btn");
    filtros.forEach((btn) => {
      btn.addEventListener("click", () => {
        filtros.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const category = btn.textContent.trim();
        this.selectedCategory = category;
        this.renderArticles();
      });
    });
  }

  renderArticles() {
    const librosGrid = document.querySelector(".libros-grid");
    if (!librosGrid) return;

    let filtered = this.articles;

    if (this.selectedCategory !== "Todas") {
      filtered = filtered.filter((a) => a.category === this.selectedCategory);
    }

    if (filtered.length === 0) {
      librosGrid.innerHTML = `
        <div class="empty-message" style="grid-column: 1/-1; text-align: center; padding: 3rem;">
          <i class="fas fa-inbox" style="font-size: 2rem; margin-bottom: 1rem; color: #999;"></i>
          <p style="color: #999;">No hay artículos en esta categoría</p>
        </div>
      `;
      return;
    }

    librosGrid.innerHTML = filtered
      .map(
        (article) => `
      <div class="libro-card">
        <div class="libro-icon"><i class="fas fa-file-pdf"></i></div>
        <h3>${article.title}</h3>
        <div class="autor">
          <i class="fas fa-user"></i> ${article.author}
        </div>
        <div class="resumen-completo">
          <strong>${article.abstract}</strong>
        </div>
        <div class="detalles-libro">
          <i class="fas fa-calendar"></i> ${article.publishDate}
        </div>
        <div class="categoria-info">
          <span class="categoria-badge">${article.category}</span>
        </div>
        <div class="acciones-libro">
          <button class="btn-preview" onclick="visitanteController.viewArticlePreview(${article.id})">
             Vista previa
          </button>
        </div>
        <div class="mensaje-restriccion">
          <i class="fas fa-lock"></i>
          <span>Para descargar, <a href="loginusuario.html">inicia sesión</a> o <a href="loginusuario.html">regístrate</a></span>
        </div>
      </div>
    `
      )
      .join("");
  }

  setupCategorySection() {
    const categoriasGrid = document.querySelector(".categorias-grid");
    if (!categoriasGrid) return;

    categoriasGrid.innerHTML = this.categories
      .map(
        (cat) => `
      <div class="categoria-card" onclick="visitanteController.filterByCategory('${cat.name}')">
        <i class="${cat.icon}"></i>
        <h3>${cat.name}</h3>
        <p>${cat.description}</p>
      </div>
    `
      )
      .join("");
  }

  filterByCategory(category) {
    const filtros = document.querySelectorAll(".filtro-btn");
    filtros.forEach((btn) => {
      if (btn.textContent.trim() === category) {
        btn.click();
        document.querySelector(".libros-section").scrollIntoView({
          behavior: "smooth",
        });
      }
    });
  }

  viewArticlePreview(articleId) {
    const article = this.articles.find((a) => a.id === articleId);
    if (article) {
      alert(
        ` Vista Previa: ${article.title}\n\nAutor: ${article.author}\nCategoría: ${article.category}\n\n${article.abstract}\n\n⚠ Para descargar el artículo completo, inicia sesión o regístrate.`
      );
    }
  }

  loadArticles() {
    const stored = localStorage.getItem("visitanteArticles");
    if (stored) return JSON.parse(stored);

    return [
      {
        id: 1,
        title: "Análisis de mercado en economías emergentes",
        author: "Dr. Fernando García",
        category: "Economía",
        abstract:
          "Estudio comprehensivo sobre las tendencias de mercado en América Latina y su impacto global.",
        publishDate: "15/04/2026",
      },
      {
        id: 2,
        title: "Gestión estratégica en empresas modernas",
        author: "Dra. Martha López",
        category: "Administración",
        abstract:
          "Nuevas metodologías para la administración empresarial en el contexto digital.",
        publishDate: "10/04/2026",
      },
      {
        id: 3,
        title: "Inteligencia artificial en ingeniería",
        author: "Ing. Roberto Sánchez",
        category: "Ingenierías",
        abstract:
          "Aplicaciones prácticas de IA en procesos industriales y automatización.",
        publishDate: "08/04/2026",
      },
      {
        id: 4,
        title: "Avances en medicina regenerativa",
        author: "Dra. Julia Martínez",
        category: "Medicina",
        abstract:
          "Últimos descubrimientos en terapia celular y medicina personalizada.",
        publishDate: "05/04/2026",
      },
      {
        id: 5,
        title: "Hermenéutica del texto digital",
        author: "Dr. Carlos Moreno",
        category: "Interpretación",
        abstract:
          "Nuevas perspectivas sobre la lectura crítica en el contexto digital.",
        publishDate: "01/04/2026",
      },
      {
        id: 6,
        title: "Sostenibilidad en cadenas de suministro",
        author: "Ing. Ana Ramírez",
        category: "Ingenierías",
        abstract:
          "Estrategias para implementar prácticas sostenibles en la logística moderna.",
        publishDate: "28/03/2026",
      },
      {
        id: 7,
        title: "Políticas públicas y desarrollo económico",
        author: "Ec. Luis Delgado",
        category: "Economía",
        abstract:
          "Análisis de políticas públicas que promueven el desarrollo económico sostenible.",
        publishDate: "25/03/2026",
      },
      {
        id: 8,
        title: "Liderazgo en tiempos de incertidumbre",
        author: "Dr. Miguel Rojas",
        category: "Administración",
        abstract:
          "Competencias esenciales para líderes en contextos de cambio acelerado.",
        publishDate: "20/03/2026",
      },
      {
        id: 9,
        title: "Oncología complementaria",
        author: "Dra. Patricia Vega",
        category: "Medicina",
        abstract:
          "Combinación de tratamientos convencionales con terapias complementarias.",
        publishDate: "18/03/2026",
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
let visitanteController;

document.addEventListener("DOMContentLoaded", () => {
  visitanteController = new UsuarioVisitanteController();
  visitanteController.setupCategorySection();
});

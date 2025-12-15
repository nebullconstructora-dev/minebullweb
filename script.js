document.addEventListener("DOMContentLoaded", () => {
  // Año
  document.getElementById("year").textContent = new Date().getFullYear();

  // Menú móvil
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  navToggle?.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks?.addEventListener("click", (e) => {
    if (e.target.tagName.toLowerCase() === "a") navLinks.classList.remove("open");
  });

  // Indicador de scroll
  const bar = document.getElementById("scrollBar");
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const p = docH > 0 ? (scrollTop / docH) * 100 : 0;
    if (bar) bar.style.width = `${p}%`;

    // Fondo “se mueve” suave
    const orb1 = document.querySelector(".bg-orb-1");
    const orb2 = document.querySelector(".bg-orb-2");
    orb1 && (orb1.style.transform = `translate3d(0, ${scrollTop * 0.04}px, 0)`);
    orb2 && (orb2.style.transform = `translate3d(0, ${scrollTop * 0.025}px, 0)`);
  }, { passive: true });

  // Reveal al aparecer
  const revealEls = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) en.target.classList.add("in");
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));

  // Accordion servicios
  document.querySelectorAll(".service-item").forEach((item) => {
    const head = item.querySelector(".service-head");
    const body = item.querySelector(".service-body");

    head.addEventListener("click", () => {
      const isOpen = item.classList.toggle("open");
      head.setAttribute("aria-expanded", String(isOpen));
      body.hidden = !isOpen;
    });

    // Tabs internos
    const tabs = item.querySelectorAll(".tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        const serviceKey = item.dataset.service;
        const tabKey = tab.dataset.tab;
        renderServiceContent(serviceKey, tabKey);
      });
    });

    // Render inicial por cada servicio
    const firstTab = item.querySelector(".tab.active");
    if (firstTab) renderServiceContent(item.dataset.service, firstTab.dataset.tab);
  });

  // Datos de sub-servicios (texto)
  const SERVICE_DATA = {
    construccion: {
      c1: { title: "Construcción de viviendas", desc: "Ejecución completa y controlada, con planificación por etapas.", list: ["Planificación y cubicación", "Coordinación de especialidades", "Terminaciones según estándar"] },
      c2: { title: "Construcción de chalets", desc: "Diseños funcionales con identidad arquitectónica y eficiencia.", list: ["Aislación y terminaciones", "Optimización de espacios", "Soluciones estructurales"] },
      c3: { title: "Zonas de difícil acceso", desc: "Llegamos con equipamiento inalámbrico y logística optimizada.", list: ["Herramientas de larga duración", "Ejecución eficiente", "Soluciones adaptadas al terreno"] },
      c4: { title: "Obras civiles menores y mayores", desc: "Soluciones para fundaciones, muros, radieres y más.", list: ["Ejecución segura", "Materiales según norma", "Trabajo por etapas"] },
      c5: { title: "Construcción industrial ligera", desc: "Estructuras ligeras y soluciones modulares según necesidad.", list: ["Montaje rápido", "Diseño ampliable", "Soluciones prácticas"] }
    },
    remodelacion: {
      r1: { title: "Remodelación de casas", desc: "Modernización completa o parcial con mejoras funcionales y estéticas.", list: ["Cocina y baño", "Revestimientos", "Instalaciones"] },
      r2: { title: "Locales comerciales", desc: "Adecuación según rubro, flujo de clientes y normativa.", list: ["Distribución", "Terminaciones", "Optimización de espacios"] },
      r3: { title: "Ampliaciones habitacionales", desc: "Más metros, mejor distribución y mejor calidad de vida.", list: ["Anteproyecto", "Ejecución estructural", "Terminaciones"] },
      r4: { title: "Mejoras interiores", desc: "Renovación de espacios internos con soluciones modernas.", list: ["Yeso/cartón", "Pisos", "Iluminación"] },
      r5: { title: "Mejoras exteriores", desc: "Fachadas, terrazas y soluciones para exteriores.", list: ["Terrazas", "Revestimientos", "Protecciones climáticas"] }
    },
    arquitectura: {
      a1: { title: "Planos arquitectónicos", desc: "Documentación clara para construir con precisión.", list: ["Plantas y elevaciones", "Detalles", "Especificaciones"] },
      a2: { title: "Render 3D y maquetas", desc: "Visualización realista antes de construir.", list: ["Modelado 3D", "Imágenes", "Ajustes con el cliente"] },
      a3: { title: "Proyectos completos", desc: "Desde el diseño hasta la coordinación de especialidades.", list: ["Arquitectura", "Estructuras", "Instalaciones"] },
      a4: { title: "Regularizaciones municipales", desc: "Ordenamos y dejamos el proyecto en regla.", list: ["Revisión", "Documentación", "Tramitación"] },
      a5: { title: "Permisos de obra nueva/ampliación", desc: "Asesoría y gestión según el caso.", list: ["Requisitos", "Planos", "Ingreso de expediente"] }
    },
    paisajismo: {
      p1: { title: "Diseño de áreas verdes", desc: "Propuestas funcionales y estéticas para exteriores.", list: ["Zonificación", "Selección vegetal", "Riego/soluciones"] },
      p2: { title: "Instalación de jardines", desc: "Ejecución y montaje con terminación prolija.", list: ["Preparación de terreno", "Plantación", "Terminaciones"] },
      p3: { title: "Obras exteriores", desc: "Terrazas, accesos y mejoras exteriores.", list: ["Terrazas", "Senderos", "Soluciones de drenaje"] }
    },
    inmobiliario: {
      i1: { title: "Casas para venta directa", desc: "Construcción de viviendas para comercialización.", list: ["Estándar moderno", "Terminaciones", "Entrega lista"] },
      i2: { title: "Proyectos en verde", desc: "Desarrollo con terrenos urbanizados y rol propio.", list: ["Planificación", "Propuesta", "Ejecución"] },
      i3: { title: "Terreno + propuesta", desc: "Presentamos el terreno y opciones de diseño/arquitectura.", list: ["Propuestas", "Opciones de estilo", "Cubicación"] },
      i4: { title: "Cliente participa desde cero", desc: "Distribuciones, terminaciones y estilo definidos contigo.", list: ["Definición de programa", "Elección de terminaciones", "Acompañamiento total"] }
    }
  };

  function renderServiceContent(serviceKey, tabKey) {
    const data = SERVICE_DATA?.[serviceKey]?.[tabKey];
    if (!data) return;

    const containerId = `${serviceKey}Text`;
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <h4>${escapeHtml(data.title)}</h4>
      <p>${escapeHtml(data.desc)}</p>
      <ul>
        ${data.list.map(li => `<li>${escapeHtml(li)}</li>`).join("")}
      </ul>
    `;
  }

  function escapeHtml(str){
    return String(str).replace(/[&<>"']/g, (m) => ({
      "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
    }[m]));
  }

  // Galería modal
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modalImg");
  const modalClose = document.getElementById("modalClose");

  document.querySelectorAll(".gitem").forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-full");
      modalImg.src = src;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    modalImg.src = "";
  };

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  window.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  // Formulario (simple)
  const form = document.getElementById("quote-form");
  const msg = document.getElementById("form-message");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = form.nombre.value.trim();
    const email = form.email.value.trim();
    const telefono = form.telefono.value.trim();
    const servicio = form.servicio.value.trim();
    const mensaje = form.mensaje.value.trim();

    if (!nombre || !email || !telefono || !servicio || !mensaje) {
      msg.textContent = "Completa todos los campos para enviar tu cotización.";
      msg.style.color = "var(--bad)";
      return;
    }
    msg.textContent = "¡Listo! Recibimos tu solicitud. Te contactaremos a la brevedad.";
    msg.style.color = "var(--ok)";
    form.reset();
  });
});
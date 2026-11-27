// ConectaFP · Lógica de Prototipo Visual SPA (sin backend real)

(function () {
  const state = {
    role: "alumno", // 'alumno' | 'empresa' | 'profesor'
    activeTab: "home",
    searchQuery: "",
    cycleFilter: "Todos",
    modalityFilter: "Todas",
    appliedOfferIds: new Set([1, 2, 3, 6]),
    dropdownOpen: false,
    instituteSearch: "",
    instituteCycleFilter: "Todos",
    offers: [...PROTOTYPE_DATA.offers],
    applications: [...PROTOTYPE_DATA.studentApplications],
    events: [...PROTOTYPE_DATA.events],
    draftOffer: {
      title: "Desarrollador/a Python & Automatización IA",
      cycle: "DAW",
      modality: "Híbrido",
      hours: 400,
      city: "Sevilla (Híbrido)",
      description: "Colabora en el diseño de microservicios Python, integraciones API y automatización de flujos empresariales con seguimiento semanal.",
      image: "assets/company-tech.jpg"
    }
  };

  const NAV_CONFIG = {
    alumno: [
      { id: "home", label: "Inicio · Ofertas", icon: "briefcase" },
      { id: "applications", label: "Mis Candidaturas", icon: "clipboard", count: () => state.applications.length },
      { id: "events", label: "Eventos Presenciales", icon: "calendar" },
      { id: "student-profile", label: "Mi Perfil", icon: "user" },
      { id: "about", label: "Sobre nosotros", icon: "info" }
    ],
    empresa: [
      { id: "home", label: "Inicio · Ofertas", icon: "briefcase" },
      { id: "create-offer", label: "Crear Oferta", icon: "plus" },
      { id: "company-applicants", label: "Candidaturas", icon: "users", count: () => PROTOTYPE_DATA.companyApplicants.length },
      { id: "company-profile", label: "Perfil de Empresa", icon: "building" },
      { id: "about", label: "Sobre nosotros", icon: "info" }
    ],
    profesor: [
      { id: "home", label: "Inicio · Ofertas", icon: "briefcase" },
      { id: "institute-students", label: "Alumnos y Prácticas", icon: "graduation", count: () => PROTOTYPE_DATA.instituteStudents.length },
      { id: "institute-agreements", label: "Convenios FFEOE", icon: "fileCheck" },
      { id: "about", label: "Sobre nosotros", icon: "info" }
    ]
  };

  const DEFAULT_TAB_BY_ROLE = {
    alumno: "home",
    empresa: "create-offer",
    profesor: "institute-students"
  };

  // ---------- Helpers ----------
  function el(id) {
    return document.getElementById(id);
  }

  function showToast(message) {
    const root = el("toast-root");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span style="color:#FFD43B; display:inline-flex;">${ICONS.checkCircle}</span><span>${message}</span>`;
    root.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 2900);
  }

  function closeModal() {
    el("modal-root").innerHTML = "";
  }

  function openModal(title, bodyHtml) {
    const root = el("modal-root");
    root.innerHTML = `
      <div class="modal-backdrop" id="modal-backdrop">
        <div class="modal-box" role="dialog" aria-modal="true">
          <div class="modal-header">
            <h3 class="modal-title">${title}</h3>
            <button class="modal-close" id="modal-close-btn" aria-label="Cerrar">${ICONS.close}</button>
          </div>
          <div class="modal-body">${bodyHtml}</div>
        </div>
      </div>
    `;
    el("modal-close-btn").addEventListener("click", closeModal);
    el("modal-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "modal-backdrop") closeModal();
    });
    bindSharedLinks(root);
  }

  function bindSharedLinks(scope) {
    const target = scope || document;
    target.querySelectorAll("[data-open-company]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openCompanyProfileModal(btn.dataset.openCompany);
      });
    });
    target.querySelectorAll("[data-open-student]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openStudentProfileModal(btn.dataset.openStudent);
      });
    });
    target.querySelectorAll("[data-open-agreement]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openAgreementModal(btn.dataset.openAgreement);
      });
    });
  }

  function switchRole(newRole) {
    state.role = newRole;
    state.activeTab = DEFAULT_TAB_BY_ROLE[newRole];
    state.dropdownOpen = false;
    const persona = PROTOTYPE_DATA.personas[newRole];
    renderAll();
    showToast(`Vista cambiada a: ${persona.label} (${persona.name})`);
  }

  function setTab(tabId) {
    state.activeTab = tabId;
    state.dropdownOpen = false;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Floating Prototype Role Switcher ----------
  function renderRoleSwitcher() {
    const roles = [
      { id: "alumno", label: "Alumno", icon: "graduation" },
      { id: "empresa", label: "Empresa", icon: "building" },
      { id: "profesor", label: "Profesor", icon: "shield" }
    ];
    const current = roles.find((r) => r.id === state.role) || roles[0];
    const container = el("role-switcher");

    container.innerHTML = `
      <div class="proto-fab-menu" role="menu">
        <div class="proto-fab-card">
          <div class="proto-fab-title">Vista prototipo</div>
          ${roles
            .map(
              (r) => `
            <button class="proto-btn ${state.role === r.id ? "active" : ""}" data-role="${r.id}" role="menuitem">
              <span class="proto-btn-left">
                ${ICONS[r.icon]}
                <span>${r.label}</span>
              </span>
              <span class="proto-active-pip"></span>
            </button>`
            )
            .join("")}
        </div>
      </div>
      <button type="button" class="proto-fab-btn" id="proto-fab-trigger" title="Cambiar vista (${current.label})">
        ${ICONS[current.icon]}
        <span class="proto-fab-dot"></span>
      </button>
    `;

    el("proto-fab-trigger").addEventListener("click", (e) => {
      e.stopPropagation();
      container.classList.toggle("open");
    });

    container.querySelectorAll(".proto-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        container.classList.remove("open");
        switchRole(btn.dataset.role);
      });
    });
  }

  function renderNav() {
    const nav = el("main-nav");
    const items = NAV_CONFIG[state.role];
    nav.innerHTML = items
      .map((item) => {
        const countBadge = typeof item.count === "function" ? `<span class="nav-count">${item.count()}</span>` : "";
        return `
        <button class="nav-item ${state.activeTab === item.id ? "active" : ""}" data-tab="${item.id}">
          ${ICONS[item.icon]}
          <span>${item.label}</span>
          ${countBadge}
        </button>`;
      })
      .join("");

    nav.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => setTab(btn.dataset.tab));
    });
  }

  function renderUserCircle() {
    const persona = PROTOTYPE_DATA.personas[state.role];
    const container = el("header-user");

    const dropdownLinksByRole = {
      alumno: [
        { tab: "student-profile", icon: "user", label: "Mi perfil y CV" },
        { tab: "applications", icon: "clipboard", label: "Mis candidaturas" },
        { tab: "events", icon: "calendar", label: "Eventos presenciales" },
        { tab: "about", icon: "info", label: "Sobre ConectaFP · FAQ" }
      ],
      empresa: [
        { tab: "company-profile", icon: "building", label: "Perfil de empresa y ofertas" },
        { tab: "create-offer", icon: "plus", label: "Publicar nueva oferta" },
        { tab: "company-applicants", icon: "users", label: "Candidaturas recibidas" },
        { tab: "about", icon: "info", label: "Sobre ConectaFP · FAQ" }
      ],
      profesor: [
        { tab: "institute-students", icon: "graduation", label: "Panel de alumnos y prácticas" },
        { tab: "institute-agreements", icon: "fileCheck", label: "Convenios FFEOE" },
        { tab: "about", icon: "info", label: "Sobre ConectaFP · FAQ" }
      ]
    };

    const roleLinks = dropdownLinksByRole[state.role] || [];

    container.innerHTML = `
      <button class="user-circle-btn" id="user-circle-btn" aria-expanded="${state.dropdownOpen}" title="${persona.name} · ${persona.label}">
        <div class="user-avatar-ring">
          <img src="${persona.avatar}" alt="${persona.name}" class="user-avatar-img" />
          <span class="user-status-dot" title="Sesión iniciada"></span>
        </div>
        <span class="user-chevron">${ICONS.chevronDown}</span>
      </button>

      <div class="user-dropdown ${state.dropdownOpen ? "open" : ""}" id="user-dropdown">
        <div class="user-dropdown-head">
          <img src="${persona.avatar}" alt="${persona.name}" />
          <div>
            <div class="user-dropdown-name">${persona.name}</div>
            <div class="user-dropdown-sub">${persona.roleTitle}</div>
            <div class="user-dropdown-sub" style="color:#1F5FA8; font-weight:600;">${persona.organization}</div>
          </div>
        </div>
        ${roleLinks
          .map(
            (lnk) => `
          <button class="dropdown-action" data-go="${lnk.tab}">
            ${ICONS[lnk.icon]}
            <span>${lnk.label}</span>
          </button>`
          )
          .join("")}
        <div style="border-top:1px solid #E2E8F0; margin:8px 0; padding-top:8px; font-size:0.74rem; color:#64748B;">
          Cambiar vista rápida:
        </div>
        <button class="dropdown-action" data-switch="alumno">${ICONS.graduation}<span>Vista Alumno</span></button>
        <button class="dropdown-action" data-switch="empresa">${ICONS.building}<span>Vista Empresa</span></button>
        <button class="dropdown-action" data-switch="profesor">${ICONS.shield}<span>Vista Instituto / Profesor</span></button>
      </div>
    `;

    el("user-circle-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      state.dropdownOpen = !state.dropdownOpen;
      renderUserCircle();
    });

    container.querySelectorAll("[data-go]").forEach((b) => {
      b.addEventListener("click", () => setTab(b.dataset.go));
    });
    container.querySelectorAll("[data-switch]").forEach((b) => {
      b.addEventListener("click", () => switchRole(b.dataset.switch));
    });
  }

  // ---------- VIEW: HOME (OFERTAS GRID + BARRA DE BÚSQUEDA) ----------
  function renderOfferCard(offer) {
    const isAlumno = state.role === "alumno";
    const isApplied = isAlumno && state.appliedOfferIds.has(offer.id);

    let actionButtonHtml = "";
    if (isAlumno) {
      const btnClass = isApplied ? "btn btn-applied btn-sm" : "btn btn-yellow btn-sm";
      const btnText = isApplied ? `${ICONS.check}<span>Aplicado</span>` : `<span>Aplicar</span>`;
      actionButtonHtml = `<button class="${btnClass}" data-apply="${offer.id}">${btnText}</button>`;
    } else {
      actionButtonHtml = `<button class="btn btn-outline btn-sm" data-detail="${offer.id}">${ICONS.eye}<span>Ver oferta</span></button>`;
    }

    return `
      <article class="offer-card" data-offer-id="${offer.id}">
        <div class="offer-media">
          <img src="${offer.image}" alt="${offer.company}" />
          <div class="offer-media-overlay"></div>
          <div class="offer-top-badges">
            <span class="badge-cycle">${offer.cycle} · ${offer.modality}</span>
          </div>
        </div>
        <div class="offer-body">
          <div class="offer-company-meta">
            <button type="button" class="offer-company-link" data-open-company="${offer.company}" title="Ver perfil de ${offer.company}">
              ${offer.verified ? ICONS.shield : ICONS.building}
              <span>${offer.company}</span>
            </button>
            <span>${offer.city}</span>
          </div>
          <h3 class="offer-title" data-detail="${offer.id}">${offer.title}</h3>
          <p class="offer-desc">${offer.description}</p>
          <div class="offer-tags">
            ${offer.tags.slice(0, 3).map((t) => `<span class="tag-pill">${t}</span>`).join("")}
          </div>
          <div class="offer-footer">
            <span class="offer-hours" title="Horas totales de prácticas FFEOE">
              ${ICONS.clock}
              <span>${offer.hours} h · FFEOE</span>
            </span>
            ${actionButtonHtml}
          </div>
        </div>
      </article>
    `;
  }

  function getFilteredOffers() {
    const q = state.searchQuery.trim().toLowerCase();
    return state.offers.filter((o) => {
      const matchesQuery =
        !q ||
        o.title.toLowerCase().includes(q) ||
        o.company.toLowerCase().includes(q) ||
        o.description.toLowerCase().includes(q) ||
        o.tags.some((t) => t.toLowerCase().includes(q));
      const matchesCycle = state.cycleFilter === "Todos" || o.cycle === state.cycleFilter;
      const matchesModality = state.modalityFilter === "Todas" || o.modality === state.modalityFilter;
      return matchesQuery && matchesCycle && matchesModality;
    });
  }

  function renderHome() {
    const filtered = getFilteredOffers();
    const cycles = ["Todos", "DAW", "DAM", "ASIR", "Marketing", "Administración", "Robótica"];

    return `
      <section class="hero-strip">
        <div class="hero-strip-content">
          <div class="hero-kicker">
            ${ICONS.sparkles}
            <span>Conexión directa Talento FP · Empresas · Centros Educativos</span>
          </div>
          <h1 class="hero-title">Encuentra tus prácticas de FP <span>sin barreras administrativas</span></h1>
          <p class="hero-subtitle">
            Empresas verificadas, horarios compatibles con tus estudios y generación automática de acuerdos FFEOE para alumnos, tutores y responsables de selección.
          </p>
        </div>
        ${SVG_GRAPHICS.heroNetwork()}
      </section>

      <section class="search-panel" aria-label="Buscador de ofertas de prácticas">
        <div class="search-top-row">
          <div class="search-input-wrap">
            ${ICONS.search}
            <input
              type="search"
              id="offer-search-input"
              class="search-input"
              placeholder="Buscar por puesto, empresa, tecnología (Python, React, ERP...) o ciudad"
              value="${state.searchQuery}"
            />
          </div>
          <select id="modality-select" class="search-select" aria-label="Filtrar por modalidad">
            <option value="Todas" ${state.modalityFilter === "Todas" ? "selected" : ""}>Todas las modalidades</option>
            <option value="Presencial" ${state.modalityFilter === "Presencial" ? "selected" : ""}>Presencial</option>
            <option value="Híbrido" ${state.modalityFilter === "Híbrido" ? "selected" : ""}>Híbrido</option>
            <option value="Full Teletrabajo" ${state.modalityFilter === "Full Teletrabajo" ? "selected" : ""}>Full Teletrabajo</option>
          </select>
        </div>

        <div class="filter-chips-row">
          <div class="chips-group" role="group" aria-label="Filtrar por ciclo formativo">
            ${cycles
              .map(
                (c) => `
              <button class="filter-chip ${state.cycleFilter === c ? "active" : ""}" data-cycle="${c}">${c}</button>
            `
              )
              .join("")}
          </div>
          <span class="results-counter">${filtered.length} ofertas disponibles</span>
        </div>
      </section>

      ${
        filtered.length > 0
          ? `<section class="offers-grid" id="offers-grid">${filtered.map(renderOfferCard).join("")}</section>`
          : `<section class="card-panel" style="text-align:center; padding:42px 20px;">
              <div style="display:flex; justify-content:center; margin-bottom:14px;">${SVG_GRAPHICS.emptyState()}</div>
              <h3 style="margin:0 0 6px; color:#14365F;">No hay ofertas que coincidan con tu búsqueda</h3>
              <p style="margin:0 0 16px; color:#64748B; font-size:0.9rem;">Prueba limpiando los filtros o buscando otra tecnología o ciclo de FP.</p>
              <button class="btn btn-blue" id="reset-filters-btn">Restablecer filtros</button>
            </section>`
      }
    `;
  }

  function attachHomeEvents() {
    const searchInput = el("offer-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        const gridWrap = el("app-main");
        const cursorPos = e.target.selectionStart;
        gridWrap.innerHTML = renderHome();
        attachHomeEvents();
        const freshInput = el("offer-search-input");
        freshInput.focus();
        freshInput.setSelectionRange(cursorPos, cursorPos);
      });
    }

    const modSelect = el("modality-select");
    if (modSelect) {
      modSelect.addEventListener("change", (e) => {
        state.modalityFilter = e.target.value;
        renderMainOnly();
      });
    }

    document.querySelectorAll("[data-cycle]").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.cycleFilter = chip.dataset.cycle;
        renderMainOnly();
      });
    });

    const resetBtn = el("reset-filters-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.searchQuery = "";
        state.cycleFilter = "Todos";
        state.modalityFilter = "Todas";
        renderMainOnly();
      });
    }

    document.querySelectorAll("[data-apply]").forEach((btn) => {
      btn.addEventListener("click", () => handleApplyOffer(Number(btn.dataset.apply)));
    });

    document.querySelectorAll("[data-detail]").forEach((titleEl) => {
      titleEl.addEventListener("click", () => openOfferModal(Number(titleEl.dataset.detail)));
    });

    bindSharedLinks(el("app-main"));
  }

  function handleApplyOffer(offerId) {
    const offer = state.offers.find((o) => o.id === offerId);
    if (!offer) return;

    if (state.role !== "alumno") {
      openOfferModal(offerId);
      return;
    }

    if (state.appliedOfferIds.has(offerId)) {
      showToast(`Ya has enviado tu candidatura a "${offer.company}". Revisa el estado en Mis Candidaturas.`);
      return;
    }

    state.appliedOfferIds.add(offerId);
    state.applications.unshift({
      id: "app-" + Date.now(),
      offerId: offer.id,
      title: offer.title,
      company: offer.company,
      city: offer.city,
      hours: offer.hours,
      image: offer.image,
      appliedDate: "Hoy (Prototipo)",
      stepIndex: 1,
      statusLabel: "Candidatura enviada",
      statusClass: "status-sent",
      note: "Tu perfil y CV de ConectaFP han sido enviados automáticamente al responsable de selección."
    });
    renderNav();
    renderMainOnly();
    showToast(`Candidatura enviada a ${offer.company} (${offer.hours} h)`);
  }

  function openOfferModal(offerId) {
    const o = state.offers.find((x) => x.id === offerId);
    if (!o) return;
    openModal(
      o.title,
      `
      <img src="${o.image}" alt="${o.company}" style="width:100%; height:200px; object-fit:cover; border-radius:10px; margin-bottom:16px;" />
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <button type="button" class="link-inline" data-open-company="${o.company}" style="color:#1F5FA8; font-weight:800; font-size:0.98rem;">
            ${ICONS.building}<span>${o.company}</span>
          </button>
          <span style="color:#64748B; font-size:0.86rem;"> · ${o.city}</span>
        </div>
        <span class="offer-hours">${ICONS.clock}<span>${o.hours} h · FFEOE</span></span>
      </div>
      <p style="color:#334155; font-size:0.93rem; margin:0 0 14px;">${o.description}</p>
      <div style="background:#F2F7FD; border:1px solid #C8DDF3; border-radius:10px; padding:14px; font-size:0.86rem; display:grid; gap:7px; margin-bottom:16px;">
        <div><strong>Ciclo recomendado:</strong> ${o.cycle} (${o.modality})</div>
        <div><strong>Horario orientativo:</strong> ${o.schedule}</div>
        <div><strong>Tutor de empresa:</strong> ${o.tutor}</div>
        <div><strong>Qué ofrece la empresa:</strong> ${o.benefits}</div>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <button class="btn btn-outline btn-sm" id="modal-company-profile-btn">${ICONS.building}<span>Ver perfil de empresa</span></button>
        <div style="display:flex; gap:10px;">
          <button class="btn btn-outline" id="modal-cancel-btn">Cerrar</button>
          ${
            state.role === "alumno"
              ? `<button class="btn btn-yellow" id="modal-apply-btn">${state.appliedOfferIds.has(o.id) ? "Ya aplicada ✓" : "Aplicar ahora"}</button>`
              : ""
          }
        </div>
      </div>
      `
    );
    el("modal-cancel-btn").addEventListener("click", closeModal);
    el("modal-company-profile-btn")?.addEventListener("click", () => openCompanyProfileModal(o.company));
    const applyBtn = el("modal-apply-btn");
    if (applyBtn) {
      applyBtn.addEventListener("click", () => {
        handleApplyOffer(o.id);
        closeModal();
      });
    }
  }

  // ---------- VIEW ALUMNO: MIS CANDIDATURAS ----------
  function renderApplications() {
    const steps = ["1. Enviada", "2. En revisión", "3. Entrevista", "4. Seleccionado / FFEOE"];
    return `
      <div class="section-head">
        <div class="section-title-wrap">
          <div class="section-icon-box">${ICONS.clipboard}</div>
          <div>
            <h1 class="section-title">Mis Candidaturas</h1>
            <p class="section-sub">Seguimiento transparente del estado de tus solicitudes de prácticas en tiempo real.</p>
          </div>
        </div>
        <button class="btn btn-outline" id="back-to-offers-btn">${ICONS.search}<span>Buscar más ofertas</span></button>
      </div>

      <div class="applications-list">
        ${state.applications
          .map(
            (app) => `
          <article class="app-card">
            <img src="${app.image}" alt="${app.company}" class="app-thumb" />
            <div>
              <div class="app-header">
                <div>
                  <h3 class="app-title">${app.title}</h3>
                  <div class="app-meta">
                    <button type="button" class="link-inline" data-open-company="${app.company}" style="color:#1F5FA8; font-weight:700;">
                      ${ICONS.building}<span>${app.company}</span>
                    </button>
                    <span>${ICONS.mapPin}${app.city}</span>
                    <span>${ICONS.clock}${app.hours} h FFEOE</span>
                    <span>${ICONS.calendar}Aplicada: ${app.appliedDate}</span>
                  </div>
                </div>
                <span class="status-badge ${app.statusClass}">${app.statusLabel}</span>
              </div>

              <div class="stepper" aria-label="Progreso de candidatura">
                ${steps
                  .map((label, idx) => {
                    const stepNum = idx + 1;
                    const cls = stepNum < app.stepIndex ? "done" : stepNum === app.stepIndex ? "current" : "";
                    return `
                    <div class="step-item ${cls}">
                      <div class="step-bar"></div>
                      <span class="step-label">${label}</span>
                    </div>`;
                  })
                  .join("")}
              </div>

              <div class="app-note-box">
                <span>${app.note}</span>
                ${
                  app.stepIndex === 4
                    ? `<button class="btn btn-blue btn-sm" data-open-agreement="Laura Gómez">${ICONS.fileCheck}<span>Ver Pre-Acuerdo FFEOE</span></button>`
                    : ""
                }
              </div>
            </div>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  // ---------- VIEW ALUMNO: EVENTOS PRESENCIALES ----------
  function renderEvents() {
    return `
      <div class="section-head">
        <div class="section-title-wrap">
          <div class="section-icon-box">${ICONS.calendar}</div>
          <div>
            <h1 class="section-title">Eventos Presenciales de Empresas</h1>
            <p class="section-sub">Jornadas de puertas abiertas, talleres técnicos y speed networking para conocer empresas cara a cara.</p>
          </div>
        </div>
      </div>

      <div class="events-grid">
        ${state.events
          .map(
            (ev) => `
          <article class="event-card">
            <div class="event-media">
              <img src="${ev.image}" alt="${ev.title}" />
              <span class="event-date-badge">${ev.dateBadge}</span>
            </div>
            <div class="event-body">
              <div class="event-org">${ev.organizer}</div>
              <h3 class="event-title">${ev.title}</h3>
              <p style="margin:0; font-size:0.86rem; color:#475569; flex:1;">${ev.description}</p>
              <div class="event-details">
                <span>${ICONS.mapPin}${ev.location}</span>
                <span>${ICONS.users}${ev.spots}</span>
              </div>
              <button class="btn ${ev.registered ? "btn-applied" : "btn-yellow"}" style="width:100%;" data-event-toggle="${ev.id}">
                ${ev.registered ? `${ICONS.check}<span>Plaza reservada</span>` : `<span>Inscribirme al evento</span>`}
              </button>
            </div>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  // ---------- VIEW ALUMNO: MI PERFIL (CV, BIOGRAFÍA, DESCRIPCIÓN) ----------
  function renderStudentProfile() {
    const p = PROTOTYPE_DATA.personas.alumno;
    return `
      <div class="section-head">
        <div class="section-title-wrap">
          <div class="section-icon-box">${ICONS.user}</div>
          <div>
            <h1 class="section-title">Mi Perfil Profesional FP</h1>
            <p class="section-sub">Tu carta de presentación verificada para demostrar competencias y potencial a las empresas.</p>
          </div>
        </div>
        <button class="btn btn-yellow" id="edit-profile-toast">${ICONS.sparkles}<span>Actualizar perfil (Prototipo)</span></button>
      </div>

      <div class="profile-layout">
        <aside class="profile-sidebar-card">
          <div class="profile-banner-mini"></div>
          <img src="${p.avatar}" alt="${p.name}" class="profile-avatar-lg" />
          <div class="profile-side-body">
            <h2 class="profile-name">${p.name}</h2>
            <p class="profile-role">${p.roleTitle}</p>
            <span class="status-badge status-selected" style="margin-bottom:8px;">
              ${ICONS.shield}<span>Alumna verificada · ${p.organization}</span>
            </span>

            <div class="profile-info-list">
              <div class="profile-info-item">${ICONS.graduation}<span>${p.organization}</span></div>
              <div class="profile-info-item">${ICONS.mapPin}<span>${p.location}</span></div>
              <div class="profile-info-item">${ICONS.clock}<span>${p.availability}</span></div>
              <div class="profile-info-item">${ICONS.award}<span>${p.languages.join(" · ")}</span></div>
            </div>
          </div>
        </aside>

        <div class="profile-main-stack">
          <section class="card-panel">
            <h3 style="margin:0 0 6px; color:#14365F; font-size:1.05rem;">Titular y Biografía</h3>
            <p style="margin:0 0 10px; font-weight:700; color:#1F5FA8; font-size:0.92rem;">${p.headline}</p>
            <p style="margin:0 0 14px; color:#334155; font-size:0.9rem;">${p.bio}</p>
            <h4 style="margin:0 0 6px; color:#14365F; font-size:0.95rem;">Descripción general y objetivos en prácticas</h4>
            <p style="margin:0; color:#475569; font-size:0.89rem;">${p.generalDesc}</p>
          </section>

          <section class="card-panel">
            <h3 style="margin:0 0 12px; color:#14365F; font-size:1.05rem;">Currículum Vitae (CV)</h3>
            <div class="cv-preview-box">
              <div class="cv-file-info">
                ${SVG_GRAPHICS.cvDocument()}
                <div>
                  <div style="font-weight:800; color:#14365F; font-size:0.95rem;">${p.cvFile}</div>
                  <div style="font-size:0.81rem; color:#64748B;">PDF Verificado · ${p.cvUpdated} · Incluye portfolio de clase</div>
                </div>
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button class="btn btn-outline btn-sm" id="preview-cv-btn">${ICONS.eye}<span>Vista previa CV</span></button>
                <button class="btn btn-blue btn-sm" id="download-cv-btn">${ICONS.download}<span>Descargar PDF</span></button>
              </div>
            </div>
          </section>

          <section class="card-panel">
            <h3 style="margin:0 0 8px; color:#14365F; font-size:1.05rem;">Competencias Técnicas y Transversales</h3>
            <div class="skills-wrap">
              ${p.skills.map((s, idx) => `<span class="skill-chip ${idx < 3 ? "highlight" : ""}">${s}</span>`).join("")}
            </div>
            <h4 style="margin:18px 0 10px; color:#14365F; font-size:0.95rem;">Proyectos destacados en el ciclo</h4>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">
              ${p.projects
                .map(
                  (proj) => `
                <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:13px;">
                  <div style="font-weight:700; color:#14365F; font-size:0.91rem;">${proj.name}</div>
                  <div style="font-size:0.77rem; font-weight:700; color:#1F5FA8; margin:3px 0 6px;">${proj.stack}</div>
                  <div style="font-size:0.82rem; color:#64748B;">${proj.desc}</div>
                </div>`
                )
                .join("")}
            </div>
          </section>
        </div>
      </div>
    `;
  }

  // ---------- VIEW EMPRESA: CREAR OFERTA ----------
  function renderCreateOffer() {
    const d = state.draftOffer;
    const previewOffer = {
      id: 999,
      title: d.title || "Título de la oferta de prácticas",
      company: PROTOTYPE_DATA.personas.empresa.companyProfile.name,
      city: d.city || "Sevilla",
      cycle: d.cycle,
      modality: d.modality,
      hours: d.hours || 400,
      image: d.image,
      verified: true,
      description: d.description || "Describe aquí las tareas de aprendizaje y el acompañamiento que tendrá el alumno.",
      tags: [d.cycle, d.modality, "Mentoría FP"]
    };

    return `
      <div class="section-head">
        <div class="section-title-wrap">
          <div class="section-icon-box">${ICONS.plus}</div>
          <div>
            <h1 class="section-title">Publicar Nueva Oferta de Prácticas</h1>
            <p class="section-sub">Crea una plaza de prácticas en menos de 2 minutos. ConectaFP gestionará los convenios FFEOE automáticamente.</p>
          </div>
        </div>
      </div>

      <div class="create-offer-grid">
        <form class="card-panel" id="create-offer-form">
          <div class="form-grid">
            <div class="form-group full">
              <label class="form-label" for="draft-title">Título del puesto en prácticas</label>
              <input class="form-control" id="draft-title" value="${d.title}" required />
            </div>

            <div class="form-group">
              <label class="form-label" for="draft-cycle">Ciclo de FP requerido</label>
              <select class="form-control" id="draft-cycle">
                ${["DAW", "DAM", "ASIR", "Marketing", "Administración", "Robótica"]
                  .map((c) => `<option value="${c}" ${d.cycle === c ? "selected" : ""}>${c}</option>`)
                  .join("")}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" for="draft-hours">Horas totales FFEOE</label>
              <input type="number" class="form-control" id="draft-hours" value="${d.hours}" min="100" max="600" />
            </div>

            <div class="form-group">
              <label class="form-label" for="draft-modality">Modalidad</label>
              <select class="form-control" id="draft-modality">
                <option value="Híbrido" ${d.modality === "Híbrido" ? "selected" : ""}>Híbrido</option>
                <option value="Presencial" ${d.modality === "Presencial" ? "selected" : ""}>Presencial</option>
                <option value="Full Teletrabajo" ${d.modality === "Full Teletrabajo" ? "selected" : ""}>Full Teletrabajo</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" for="draft-city">Ubicación</label>
              <input class="form-control" id="draft-city" value="${d.city}" />
            </div>

            <div class="form-group full">
              <label class="form-label" for="draft-image">Imagen corporativa de la tarjeta</label>
              <select class="form-control" id="draft-image">
                <option value="assets/company-tech.jpg" ${d.image === "assets/company-tech.jpg" ? "selected" : ""}>Oficina Desarrollo Software</option>
                <option value="assets/company-cloud.jpg" ${d.image === "assets/company-cloud.jpg" ? "selected" : ""}>Centro Operaciones Cloud</option>
                <option value="assets/company-design.jpg" ${d.image === "assets/company-design.jpg" ? "selected" : ""}>Estudio Diseño y Producto</option>
                <option value="assets/company-finance.jpg" ${d.image === "assets/company-finance.jpg" ? "selected" : ""}>Consultoría y Administración</option>
              </select>
            </div>

            <div class="form-group full">
              <label class="form-label" for="draft-desc">Breve descripción de tareas y aprendizaje</label>
              <textarea class="form-control" id="draft-desc" rows="3">${d.description}</textarea>
            </div>
          </div>

          <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:18px; padding-top:16px; border-top:1px solid #E2E8F0;">
            <button type="submit" class="btn btn-yellow">${ICONS.plus}<span>Publicar Oferta en el Portal</span></button>
          </div>
        </form>

        <div>
          <div style="font-size:0.82rem; font-weight:700; color:#1F5FA8; text-transform:uppercase; letter-spacing:0.04em; margin-bottom:10px;">
            Vista previa en tiempo real (Home)
          </div>
          ${renderOfferCard(previewOffer)}
        </div>
      </div>
    `;
  }

  // ---------- VIEW EMPRESA: CANDIDATURAS RECIBIDAS ----------
  function renderCompanyApplicants() {
    return `
      <div class="section-head">
        <div class="section-title-wrap">
          <div class="section-icon-box">${ICONS.users}</div>
          <div>
            <h1 class="section-title">Candidaturas Recibidas</h1>
            <p class="section-sub">Perfiles de estudiantes FP pre-filtrados por afinidad y validados por su centro educativo.</p>
          </div>
        </div>
      </div>

      <div class="applications-list">
        ${PROTOTYPE_DATA.companyApplicants
          .map(
            (cand) => `
          <div class="card-panel" style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
            <div style="display:flex; align-items:center; gap:14px;">
              ${
                cand.avatar
                  ? `<img src="${cand.avatar}" alt="${cand.studentName}" style="width:52px; height:52px; border-radius:50%; object-fit:cover; border:2px solid #1F5FA8;" />`
                  : `<div class="student-initials" style="width:52px; height:52px; font-size:1rem;">${cand.studentName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}</div>`
              }
              <div>
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                  <strong style="color:#14365F; font-size:1.02rem;">${cand.studentName}</strong>
                  <span class="tag-pill">${cand.cycle}</span>
                  <span class="skill-chip highlight" style="padding:2px 9px; font-size:0.74rem;">${cand.matchScore}</span>
                </div>
                <div style="font-size:0.84rem; color:#64748B; margin-top:3px;">
                  ${cand.center} · Postula a: <strong style="color:#334155;">${cand.offerTitle}</strong>
                </div>
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
              <span class="status-badge ${cand.statusClass}">${cand.status}</span>
              <button class="btn btn-outline btn-sm" data-view-cand="${cand.studentName}">${ICONS.eye}<span>Ver perfil y CV</span></button>
              <button class="btn btn-blue btn-sm" data-invite-cand="${cand.studentName}">${ICONS.calendar}<span>Citar entrevista</span></button>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  // ---------- VIEW EMPRESA: PERFIL DE EMPRESA ----------
  function renderCompanyProfile() {
    const cp = PROTOTYPE_DATA.personas.empresa.companyProfile;
    const companyOffers = state.offers.filter((o) => o.company.includes("NubeSur"));

    return `
      <div class="company-hero-card">
        <div class="company-cover">
          <img src="${cp.bannerImage}" alt="${cp.name}" />
          <div class="company-cover-grad"></div>
        </div>
        <div class="company-hero-bottom">
          <div class="company-id-block">
            <div class="company-emblem">${SVG_GRAPHICS.companyEmblem(cp.initials)}</div>
            <div>
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <h1 style="margin:0; font-size:1.38rem; font-weight:800; color:#14365F;">${cp.name}</h1>
                <span class="status-badge status-selected">${ICONS.shield}<span>Empresa Colaboradora Verificada</span></span>
              </div>
              <div style="font-size:0.88rem; color:#475569; margin-top:4px;">${cp.sector} · ${cp.size}</div>
            </div>
          </div>
          <button class="btn btn-yellow" id="go-create-offer-btn">${ICONS.plus}<span>Nueva Oferta de Prácticas</span></button>
        </div>
      </div>

      <div class="kpi-grid" style="grid-template-columns: repeat(3, minmax(0,1fr));">
        ${cp.stats
          .map(
            (st) => `
          <div class="kpi-card">
            <div>
              <div class="kpi-val">${st.value}</div>
              <div class="kpi-label">${st.label}</div>
            </div>
            <div class="kpi-icon yellow">${ICONS.award}</div>
          </div>`
          )
          .join("")}
      </div>

      <div class="profile-layout" style="grid-template-columns: 1.25fr 0.95fr;">
        <div class="profile-main-stack">
          <section class="card-panel">
            <h3 style="margin:0 0 10px; color:#14365F;">Descripción de la Empresa</h3>
            <p style="margin:0 0 14px; color:#334155; font-size:0.92rem;">${cp.description}</p>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; font-size:0.85rem; color:#475569; background:#F8FAFC; padding:12px; border-radius:10px;">
              <div><strong>Tutor responsable:</strong><br/>${cp.tutorEmpresa}</div>
              <div><strong>Web corporativa:</strong><br/>${cp.website}</div>
            </div>
          </section>

          <section class="card-panel">
            <h3 style="margin:0 0 10px; color:#14365F;">Campos de Trabajo y Especialización</h3>
            <div class="skills-wrap">
              ${cp.workFields.map((f, i) => `<span class="skill-chip ${i < 2 ? "highlight" : ""}">${f}</span>`).join("")}
            </div>
          </section>
        </div>

        <section class="card-panel">
          <h3 style="margin:0 0 14px; color:#14365F;">Ofertas Publicadas (${companyOffers.length})</h3>
          <div style="display:flex; flex-direction:column; gap:12px;">
            ${companyOffers
              .map(
                (o) => `
              <div style="border:1px solid #E2E8F0; border-radius:10px; padding:14px; background:#F8FBFF;">
                <div style="display:flex; justify-content:space-between; gap:10px; align-items:start;">
                  <strong style="color:#14365F; font-size:0.95rem;">${o.title}</strong>
                  <span class="status-badge status-selected">Activa</span>
                </div>
                <div style="font-size:0.82rem; color:#64748B; margin:6px 0 10px;">
                  ${o.cycle} · ${o.modality} · ${o.hours} h FFEOE
                </div>
                <img src="${o.image}" alt="${o.title}" style="width:100%; height:110px; object-fit:cover; border-radius:8px;" />
              </div>`
              )
              .join("")}
          </div>
        </section>
      </div>
    `;
  }

  // ---------- VIEW INSTITUTO / PROFESOR: ALUMNOS, PRÁCTICAS Y ACUERDOS ----------
  function renderInstituteStudents() {
    const q = state.instituteSearch.trim().toLowerCase();
    const list = PROTOTYPE_DATA.instituteStudents.filter((s) => {
      const matchText = !q || s.name.toLowerCase().includes(q) || s.selectedCompany.toLowerCase().includes(q);
      const matchCycle = state.instituteCycleFilter === "Todos" || s.cycle.includes(state.instituteCycleFilter);
      return matchText && matchCycle;
    });

    const signedCount = PROTOTYPE_DATA.instituteStudents.filter((s) => s.agreementComplete).length;
    const activeCount = PROTOTYPE_DATA.instituteStudents.filter((s) => s.hoursDone > 0 && s.hoursDone < s.hoursTotal).length;

    return `
      <div class="section-head">
        <div class="section-title-wrap">
          <div class="section-icon-box">${ICONS.graduation}</div>
          <div>
            <h1 class="section-title">Panel del Centro · IES Valle del Sol</h1>
            <p class="section-sub">Seguimiento integral de candidaturas, empresas asignadas, progreso de prácticas y acuerdos FFEOE firmados.</p>
          </div>
        </div>
        <button class="btn btn-blue" id="export-ffeoe-btn">${ICONS.fileCheck}<span>Generar lote FFEOE (Prototipo)</span></button>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div>
            <div class="kpi-val">${PROTOTYPE_DATA.instituteStudents.length}</div>
            <div class="kpi-label">Alumnos en seguimiento</div>
          </div>
          <div class="kpi-icon">${ICONS.users}</div>
        </div>
        <div class="kpi-card">
          <div>
            <div class="kpi-val">${activeCount}</div>
            <div class="kpi-label">En prácticas activas</div>
          </div>
          <div class="kpi-icon yellow">${ICONS.clock}</div>
        </div>
        <div class="kpi-card">
          <div>
            <div class="kpi-val">${signedCount} / ${PROTOTYPE_DATA.instituteStudents.length}</div>
            <div class="kpi-label">Acuerdos firmados (3 partes)</div>
          </div>
          <div class="kpi-icon">${ICONS.fileCheck}</div>
        </div>
        <div class="kpi-card">
          <div>
            <div class="kpi-val">98%</div>
            <div class="kpi-label">Tiempo ahorrado en FFEOE</div>
          </div>
          <div class="kpi-icon yellow">${ICONS.sparkles}</div>
        </div>
      </div>

      <section class="table-card">
        <div class="table-toolbar">
          <div class="search-input-wrap" style="max-width:360px;">
            ${ICONS.search}
            <input type="search" id="inst-search" class="search-input" placeholder="Buscar alumno o empresa asignada..." value="${state.instituteSearch}" />
          </div>
          <div class="chips-group">
            ${["Todos", "DAW", "DAM", "ASIR", "Administración", "Robótica"]
              .map(
                (c) => `
              <button class="filter-chip ${state.instituteCycleFilter === c ? "active" : ""}" data-inst-cycle="${c}">${c}</button>`
              )
              .join("")}
          </div>
        </div>

        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>Alumno y Ciclo</th>
                <th>Estado Candidaturas</th>
                <th>Empresa Seleccionada</th>
                <th>Transcurso de las Prácticas</th>
                <th>Acuerdo Firmado (3 Partes)</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              ${list
                .map((s) => {
                  const pct = s.hoursTotal ? Math.round((s.hoursDone / s.hoursTotal) * 100) : 0;
                  return `
                  <tr>
                    <td>
                      <div class="student-cell">
                        <div class="student-initials">${s.initials}</div>
                        <div>
                          <button type="button" class="link-inline" data-open-student="${s.name}" style="font-weight:700; color:#14365F;">
                            ${s.name}
                          </button>
                          <div style="font-size:0.78rem; color:#64748B;">${s.cycle}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style="font-size:0.83rem; font-weight:600; color:#334155;">${s.applicationsSummary}</div>
                    </td>
                    <td>
                      ${
                        s.selectedCompany.includes("proceso")
                          ? `<div style="font-weight:700; color:#92400E;">${s.selectedCompany}</div>`
                          : `<button type="button" class="link-inline" data-open-company="${s.selectedCompany}" style="font-weight:700; color:#1F5FA8;">${ICONS.building}<span>${s.selectedCompany}</span></button>`
                      }
                    </td>
                    <td>
                      <div style="display:flex; align-items:center; gap:10px;">
                        ${SVG_GRAPHICS.progressRing(pct)}
                        <div>
                          <div style="font-weight:700; color:#14365F; font-size:0.82rem;">${s.practicePhase}</div>
                          <div style="font-size:0.76rem; color:#64748B;">${s.hoursDone} / ${s.hoursTotal} h · ${s.lastCheck}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span class="status-badge ${s.agreementComplete ? "status-signed" : "status-pending"}">
                        ${s.agreementStatus}
                      </span>
                      <div class="tri-inline">
                        <span class="${s.signatures.alumno ? "ok" : "wait"}">Alumno ${s.signatures.alumno ? "✓" : "·"}</span>
                        <span class="${s.signatures.empresa ? "ok" : "wait"}">Empresa ${s.signatures.empresa ? "✓" : "·"}</span>
                        <span class="${s.signatures.centro ? "ok" : "wait"}">Centro ${s.signatures.centro ? "✓" : "·"}</span>
                      </div>
                    </td>
                    <td>
                      <div style="display:flex; gap:6px; flex-wrap:wrap;">
                        <button class="btn btn-outline btn-sm" data-open-student="${s.name}" title="Ver perfil del alumno">
                          ${ICONS.user}<span>Perfil</span>
                        </button>
                        <button class="btn btn-outline btn-sm" data-open-agreement="${s.name}" title="Ver acuerdo FFEOE">
                          ${ICONS.fileCheck}<span>Acuerdo</span>
                        </button>
                      </div>
                    </td>
                  </tr>`;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderInstituteAgreements() {
    return `
      <div class="section-head">
        <div class="section-title-wrap">
          <div class="section-icon-box">${ICONS.fileCheck}</div>
          <div>
            <h1 class="section-title">Gestión Automatizada de Convenios FFEOE</h1>
            <p class="section-sub">Generación automática de anexos y firma digital tripartita (Alumno · Empresa · Centro Educativo).</p>
          </div>
        </div>
      </div>

      <div class="card-panel" style="display:flex; align-items:center; justify-content:space-between; gap:24px; margin-bottom:28px; background:linear-gradient(120deg, #F2F7FD 0%, #FFFFFF 100%); flex-wrap:wrap;">
        <div style="max-width:650px;">
          <span class="badge-cycle" style="display:inline-block; margin-bottom:10px;">Automatización FFEOE ConectaFP</span>
          <h2 style="margin:0 0 8px; color:#14365F; font-size:1.22rem;">Cero papeleo manual para tutores y empresas</h2>
          <p style="margin:0; color:#475569; font-size:0.9rem;">
            Cada vez que una empresa selecciona a un estudiante, ConectaFP rellena automáticamente los datos del centro, código de ciclo, horas, tutor laboral y tutor docente, enviándolo a firma digital por las 3 partes.
          </p>
        </div>
        ${SVG_GRAPHICS.instituteAutomationBanner()}
      </div>

      <div class="offers-grid">
        ${PROTOTYPE_DATA.instituteStudents
          .filter((s) => !s.selectedCompany.includes("proceso"))
          .map(
            (s) => `
          <article class="card-panel" style="display:flex; flex-direction:column; gap:14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
              <div>
                <button type="button" class="link-inline" data-open-student="${s.name}" style="font-weight:800; color:#14365F; font-size:1.02rem;">
                  ${s.name}
                </button>
                <div style="font-size:0.83rem; color:#1F5FA8; font-weight:600; margin-top:3px;">
                  ${s.cycle} · <button type="button" class="link-inline" data-open-company="${s.selectedCompany}">${s.selectedCompany}</button>
                </div>
              </div>
              ${SVG_GRAPHICS.ffeoeSeal(s.agreementComplete)}
            </div>
            <div class="tri-inline">
              <span class="${s.signatures.alumno ? "ok" : "wait"}">Alumno ${s.signatures.alumno ? "✓" : "⏳"}</span>
              <span class="${s.signatures.empresa ? "ok" : "wait"}">Empresa ${s.signatures.empresa ? "✓" : "⏳"}</span>
              <span class="${s.signatures.centro ? "ok" : "wait"}">Centro ${s.signatures.centro ? "✓" : "⏳"}</span>
            </div>
            <div style="font-size:0.83rem; color:#64748B;">Estado: <strong style="color:#14365F;">${s.agreementStatus}</strong></div>
            <button class="btn btn-outline btn-sm" style="margin-top:auto;" data-open-agreement="${s.name}">
              ${ICONS.fileCheck}<span>Abrir documento FFEOE</span>
            </button>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  function openAgreementModal(studentName) {
    const stu =
      PROTOTYPE_DATA.instituteStudents.find((s) => s.name === studentName) ||
      PROTOTYPE_DATA.instituteStudents[0];
    openModal(
      `Acuerdo de Prácticas FFEOE · ${stu.name}`,
      `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:16px; padding:16px; background:#F8FAFC; border:1px solid #CBD5E1; border-radius:12px; margin-bottom:16px;">
        <div>
          <div style="font-size:0.74rem; font-weight:800; color:#1F5FA8; text-transform:uppercase;">Documento Oficial Generado · ConectaFP</div>
          <div style="font-size:1.05rem; font-weight:800; color:#14365F; margin-top:2px;">Convenio de Colaboración FFEOE Nº 2026-${stu.id.toUpperCase()}</div>
          <div style="font-size:0.84rem; color:#475569; margin-top:4px;">Centro: IES Valle del Sol · Empresa: <strong>${stu.selectedCompany}</strong></div>
        </div>
        ${SVG_GRAPHICS.ffeoeSeal(stu.agreementComplete)}
      </div>

      <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; margin-bottom:16px;">
        <div style="padding:12px; border-radius:10px; border:1px solid ${stu.signatures.alumno ? "#A7F3D0" : "#FDE68A"}; background:${stu.signatures.alumno ? "#ECFDF5" : "#FFFBEB"};">
          <div style="font-size:0.75rem; font-weight:700; color:#475569;">1. Alumno/a</div>
          <div style="font-weight:800; color:#14365F; margin:3px 0;">${stu.name}</div>
          <div style="font-size:0.78rem; font-weight:700;">${stu.signatures.alumno ? "Firmado digitalmente ✓" : "Pendiente ⏳"}</div>
        </div>
        <div style="padding:12px; border-radius:10px; border:1px solid ${stu.signatures.empresa ? "#A7F3D0" : "#FDE68A"}; background:${stu.signatures.empresa ? "#ECFDF5" : "#FFFBEB"};">
          <div style="font-size:0.75rem; font-weight:700; color:#475569;">2. Empresa</div>
          <div style="font-weight:800; color:#14365F; margin:3px 0;">${stu.selectedCompany}</div>
          <div style="font-size:0.78rem; font-weight:700;">${stu.signatures.empresa ? "Firmado digitalmente ✓" : "Pendiente ⏳"}</div>
        </div>
        <div style="padding:12px; border-radius:10px; border:1px solid ${stu.signatures.centro ? "#A7F3D0" : "#FDE68A"}; background:${stu.signatures.centro ? "#ECFDF5" : "#FFFBEB"};">
          <div style="font-size:0.75rem; font-weight:700; color:#475569;">3. Instituto FP</div>
          <div style="font-weight:800; color:#14365F; margin:3px 0;">IES Valle del Sol</div>
          <div style="font-size:0.78rem; font-weight:700;">${stu.signatures.centro ? "Validado y firmado ✓" : "Pendiente ⏳"}</div>
        </div>
      </div>

      <div style="font-size:0.85rem; color:#334155; background:#F2F7FD; padding:12px 14px; border-radius:10px; margin-bottom:16px;">
        <strong>Resumen de prácticas:</strong> ${stu.cycle} · ${stu.hoursTotal} horas totales · Estado actual: <strong>${stu.practicePhase}</strong> (${stu.hoursDone} h completadas).
      </div>

      <div style="display:flex; justify-content:flex-end; gap:10px;">
        <button class="btn btn-outline" id="modal-close-agr">Cerrar</button>
        <button class="btn btn-yellow" id="modal-dl-agr">${ICONS.download}<span>Descargar Convenio PDF</span></button>
      </div>
      `
    );
    el("modal-close-agr").addEventListener("click", closeModal);
    el("modal-dl-agr").addEventListener("click", () => {
      showToast(`Convenio FFEOE de ${stu.name} descargado (Prototipo)`);
      closeModal();
    });
  }

  function findCompanyProfile(companyName) {
    const companies = PROTOTYPE_DATA.companies || {};
    if (companies[companyName]) return companies[companyName];
    const match = Object.values(companies).find(
      (c) => companyName.includes(c.shortName) || c.name.includes(companyName)
    );
    return match || Object.values(companies)[0];
  }

  function openCompanyProfileModal(companyName) {
    const c = findCompanyProfile(companyName);
    const companyOffers = state.offers.filter(
      (o) => o.company === c.shortName || o.company === c.name || o.company.includes(c.shortName.split(" ")[0])
    );

    openModal(
      `Perfil de Empresa · ${c.name}`,
      `
      <div style="position:relative; height:150px; border-radius:12px; overflow:hidden; margin-bottom:14px;">
        <img src="${c.bannerImage}" alt="${c.name}" style="width:100%; height:100%; object-fit:cover;" />
        <div style="position:absolute; inset:0; background:linear-gradient(180deg, rgba(20,54,95,0.12) 0%, rgba(20,54,95,0.75) 100%);"></div>
        <div style="position:absolute; bottom:12px; left:14px; right:14px; display:flex; align-items:center; justify-content:space-between; gap:10px; color:#FFFFFF;">
          <div style="display:flex; align-items:center; gap:10px;">
            ${SVG_GRAPHICS.companyEmblem(c.initials)}
            <div>
              <div style="font-weight:800; font-size:1.06rem;">${c.name}</div>
              <div style="font-size:0.78rem; color:#E2ECF8;">${c.location} · ${c.size}</div>
            </div>
          </div>
          <span class="badge-verified">${ICONS.shield}<span>Verificada</span></span>
        </div>
      </div>

      <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; margin-bottom:14px; text-align:center;">
        <div style="background:#F2F7FD; padding:10px; border-radius:10px; border:1px solid #C8DDF3;">
          <div style="font-weight:800; color:#14365F; font-size:1.1rem;">${c.stats.students}</div>
          <div style="font-size:0.74rem; color:#64748B;">Alumnos FP acogidos</div>
        </div>
        <div style="background:#FFF8D8; padding:10px; border-radius:10px; border:1px solid #F5DF86;">
          <div style="font-weight:800; color:#14365F; font-size:1.1rem;">${c.stats.hireRate}</div>
          <div style="font-size:0.74rem; color:#64748B;">Inserción laboral</div>
        </div>
        <div style="background:#ECFDF5; padding:10px; border-radius:10px; border:1px solid #A7F3D0;">
          <div style="font-weight:800; color:#065F46; font-size:1.1rem;">${c.stats.rating}</div>
          <div style="font-size:0.74rem; color:#64748B;">Valoración centros</div>
        </div>
      </div>

      <p style="margin:0 0 12px; font-size:0.89rem; color:#334155;">${c.description}</p>

      <div style="margin-bottom:14px;">
        <div style="font-size:0.82rem; font-weight:800; color:#14365F; margin-bottom:6px;">Campos de trabajo</div>
        <div class="skills-wrap">
          ${c.workFields.map((w, idx) => `<span class="skill-chip ${idx === 0 ? "highlight" : ""}">${w}</span>`).join("")}
        </div>
      </div>

      <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px; font-size:0.83rem; color:#475569; margin-bottom:14px;">
        <div><strong>Sector:</strong> ${c.sector}</div>
        <div><strong>Tutor de empresa:</strong> ${c.tutorEmpresa} · <strong>Web:</strong> ${c.website}</div>
      </div>

      <div>
        <div style="font-size:0.82rem; font-weight:800; color:#14365F; margin-bottom:8px;">Ofertas activas de ${c.shortName} (${companyOffers.length})</div>
        <div style="display:grid; gap:8px;">
          ${companyOffers
            .map(
              (o) => `
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 12px; background:#F2F7FD; border:1px solid #C8DDF3; border-radius:9px;">
              <div>
                <div style="font-weight:700; color:#14365F; font-size:0.87rem;">${o.title}</div>
                <div style="font-size:0.77rem; color:#64748B;">${o.cycle} · ${o.modality} · ${o.hours} h FFEOE</div>
              </div>
              <button class="btn btn-blue btn-sm" data-modal-offer="${o.id}">Ver oferta</button>
            </div>`
            )
            .join("")}
        </div>
      </div>
      `
    );

    el("modal-root")
      .querySelectorAll("[data-modal-offer]")
      .forEach((b) => {
        b.addEventListener("click", () => openOfferModal(Number(b.dataset.modalOffer)));
      });
  }

  function openStudentProfileModal(studentName) {
    const profiles = PROTOTYPE_DATA.studentProfiles || {};
    const st = profiles[studentName] || Object.values(profiles)[0];

    openModal(
      `Perfil del Alumno/a · ${st.name}`,
      `
      <div style="display:flex; align-items:center; gap:16px; padding-bottom:14px; border-bottom:1px solid #E2E8F0; margin-bottom:14px; flex-wrap:wrap;">
        ${
          st.avatar
            ? `<img src="${st.avatar}" alt="${st.name}" style="width:72px; height:72px; border-radius:50%; object-fit:cover; border:3px solid #1F5FA8;" />`
            : `<div class="student-initials" style="width:72px; height:72px; font-size:1.3rem;">${st.initials}</div>`
        }
        <div style="flex:1; min-width:200px;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <h3 style="margin:0; color:#14365F; font-size:1.15rem;">${st.name}</h3>
            <span class="status-badge status-selected">${ICONS.shield}<span>Verificado · ${st.center}</span></span>
          </div>
          <div style="font-weight:700; color:#1F5FA8; font-size:0.86rem; margin-top:3px;">${st.cycle}</div>
          <div style="font-size:0.81rem; color:#64748B; margin-top:2px;">${st.location} · ${st.availability}</div>
        </div>
      </div>

      <div style="margin-bottom:14px;">
        <div style="font-weight:700; color:#14365F; font-size:0.9rem; margin-bottom:4px;">${st.headline}</div>
        <p style="margin:0; font-size:0.88rem; color:#334155;">${st.bio}</p>
      </div>

      <div style="margin-bottom:14px;">
        <div style="font-size:0.82rem; font-weight:800; color:#14365F; margin-bottom:6px;">Competencias e idiomas</div>
        <div class="skills-wrap">
          ${st.skills.map((sk, idx) => `<span class="skill-chip ${idx < 2 ? "highlight" : ""}">${sk}</span>`).join("")}
          ${st.languages.map((l) => `<span class="skill-chip">${l}</span>`).join("")}
        </div>
      </div>

      <div class="cv-preview-box" style="margin-bottom:14px; padding:12px 14px;">
        <div class="cv-file-info">
          ${SVG_GRAPHICS.cvDocument()}
          <div>
            <div style="font-weight:800; color:#14365F; font-size:0.9rem;">${st.cvFile}</div>
            <div style="font-size:0.78rem; color:#64748B;">Currículum verificado por ${st.center}</div>
          </div>
        </div>
        <button class="btn btn-blue btn-sm" id="modal-dl-student-cv">${ICONS.download}<span>Descargar CV</span></button>
      </div>

      <div>
        <div style="font-size:0.82rem; font-weight:800; color:#14365F; margin-bottom:8px;">Proyectos académicos destacados</div>
        <div style="display:grid; gap:8px;">
          ${st.projects
            .map(
              (pr) => `
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:9px; padding:10px 12px;">
              <div style="font-weight:700; color:#14365F; font-size:0.86rem;">${pr.name} <span style="color:#1F5FA8; font-size:0.77rem;">(${pr.stack})</span></div>
              <div style="font-size:0.81rem; color:#64748B; margin-top:2px;">${pr.desc}</div>
            </div>`
            )
            .join("")}
        </div>
      </div>
      `
    );

    el("modal-dl-student-cv")?.addEventListener("click", () => {
      showToast(`Descargando ${st.cvFile} (Prototipo)`);
    });
  }

  // ---------- MAIN VIEW DISPATCHER ----------
  function renderMainOnly() {
    const main = el("app-main");
    switch (state.activeTab) {
      case "home":
        main.innerHTML = renderHome();
        attachHomeEvents();
        break;
      case "applications":
        main.innerHTML = renderApplications();
        const backBtn = el("back-to-offers-btn");
        if (backBtn) backBtn.addEventListener("click", () => setTab("home"));
        break;
      case "events":
        main.innerHTML = renderEvents();
        document.querySelectorAll("[data-event-toggle]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const ev = state.events.find((x) => x.id === btn.dataset.eventToggle);
            if (!ev) return;
            ev.registered = !ev.registered;
            renderMainOnly();
            showToast(ev.registered ? `Plaza reservada en "${ev.title}"` : `Inscripción cancelada para "${ev.title}"`);
          });
        });
        break;
      case "student-profile":
        main.innerHTML = renderStudentProfile();
        el("edit-profile-toast")?.addEventListener("click", () => showToast("Modo prototipo: edición de perfil guardada visualmente."));
        el("download-cv-btn")?.addEventListener("click", () => showToast("Descargando CV_Laura_Gomez_DAW_2026.pdf (Prototipo)"));
        el("preview-cv-btn")?.addEventListener("click", () => {
          const p = PROTOTYPE_DATA.personas.alumno;
          openModal(
            `Vista previa · ${p.cvFile}`,
            `
            <div style="border:1px solid #CBD5E1; border-radius:10px; padding:18px; background:#FFFFFF;">
              <div style="display:flex; align-items:center; gap:14px; border-bottom:2px solid #1F5FA8; padding-bottom:12px; margin-bottom:12px;">
                <img src="${p.avatar}" alt="${p.name}" style="width:62px; height:62px; border-radius:50%; object-fit:cover;" />
                <div>
                  <h3 style="margin:0; color:#14365F;">${p.name}</h3>
                  <div style="color:#1F5FA8; font-weight:700; font-size:0.86rem;">${p.roleTitle} · ${p.organization}</div>
                  <div style="color:#64748B; font-size:0.8rem;">${p.email} · ${p.phone} · ${p.location}</div>
                </div>
              </div>
              <p style="font-size:0.87rem; color:#334155;">${p.bio}</p>
              <h4 style="margin:12px 0 6px; color:#14365F; font-size:0.9rem;">Competencias</h4>
              <p style="font-size:0.84rem; color:#475569; margin:0;">${p.skills.join(" · ")}</p>
            </div>
            `
          );
        });
        break;
      case "create-offer":
        main.innerHTML = renderCreateOffer();
        attachCreateOfferEvents();
        break;
      case "company-applicants":
        main.innerHTML = renderCompanyApplicants();
        document.querySelectorAll("[data-view-cand]").forEach((b) => {
          b.addEventListener("click", () => openStudentProfileModal(b.dataset.viewCand));
        });
        document.querySelectorAll("[data-invite-cand]").forEach((b) => {
          b.addEventListener("click", () => showToast(`Invitación de entrevista enviada a ${b.dataset.inviteCand}`));
        });
        break;
      case "company-profile":
        main.innerHTML = renderCompanyProfile();
        el("go-create-offer-btn")?.addEventListener("click", () => setTab("create-offer"));
        break;
      case "institute-students":
        main.innerHTML = renderInstituteStudents();
        attachInstituteEvents();
        break;
      case "institute-agreements":
        main.innerHTML = renderInstituteAgreements();
        break;
      case "about":
        main.innerHTML = renderAbout();
        attachAboutEvents();
        break;
    }

    bindSharedLinks(main);
  }

  // ---------- VIEW COMÚN: SOBRE NOSOTROS & FAQ ----------
  function renderAbout() {
    const ab = PROTOTYPE_DATA.about;
    return `
      <div class="about-stack">
        <!-- Qué somos y qué hacemos + CTA 1 -->
        <section class="hero-strip" style="margin-bottom:0;">
          <div class="hero-strip-content">
            <div class="hero-kicker">
              ${ICONS.info}
              <span>Sobre ConectaFP</span>
            </div>
            <h1 class="hero-title">${ab.whoWeAre.title}</h1>
            <p class="hero-subtitle" style="margin-bottom:10px; font-weight:600; color:#FFFFFF;">${ab.whoWeAre.lead}</p>
            <p class="hero-subtitle" style="margin-bottom:20px;">${ab.whoWeAre.body}</p>
            <button type="button" class="btn btn-yellow" data-go-home>
              <span>Explorar ofertas activas</span>
              ${ICONS.arrowRight}
            </button>
          </div>
          ${SVG_GRAPHICS.heroNetwork()}
        </section>

        <!-- De dónde surge la idea -->
        <section class="about-origin-card">
          <div class="about-origin-text">
            <h2>${ab.origin.title}</h2>
            ${ab.origin.paragraphs.map((p) => `<p>${p}</p>`).join("")}
          </div>
          ${SVG_GRAPHICS.aboutOriginGraphic()}
        </section>

        <!-- Nuestras preocupaciones -->
        <section>
          <div class="section-head" style="margin-bottom:18px;">
            <div class="section-title-wrap">
              <div class="section-icon-box">${ICONS.shield}</div>
              <div>
                <h2 class="section-title">Nuestras preocupaciones y retos</h2>
                <p class="section-sub">Los problemas reales de la Formación Profesional que queremos resolver.</p>
              </div>
            </div>
          </div>
          <div class="concerns-grid">
            ${ab.concerns
              .map(
                (c) => `
              <article class="concern-card">
                <div class="concern-icon">${ICONS[c.icon]}</div>
                <div>
                  <h3 style="margin:0 0 6px; font-size:1.02rem; font-weight:700; color:#14365F;">${c.title}</h3>
                  <p style="margin:0; font-size:0.88rem; color:#475569; line-height:1.55;">${c.desc}</p>
                </div>
              </article>
            `
              )
              .join("")}
          </div>
        </section>

        <!-- Qué aportamos a cada perfil + CTA 2 -->
        <section>
          <div class="pillars-grid" style="margin-bottom:22px;">
            ${ab.pillars
              .map(
                (p) => `
              <article class="pillar-card">
                <div style="display:flex; align-items:center; gap:9px; color:#1F5FA8; margin-bottom:8px;">
                  ${ICONS[p.icon]}
                  <h3 style="margin:0; font-size:1rem; font-weight:800; color:#14365F;">${p.role}</h3>
                </div>
                <p style="margin:0; font-size:0.88rem; color:#475569; line-height:1.55;">${p.desc}</p>
              </article>
            `
              )
              .join("")}
          </div>

          <div class="about-cta-band">
            <div>
              <h3 style="margin:0 0 4px; font-size:1.12rem; font-weight:800; color:#14365F;">Descubre las oportunidades ya publicadas</h3>
              <p style="margin:0; font-size:0.88rem; color:#475569;">Empresas verificadas de distintos sectores buscan alumnado de FP para este trimestre.</p>
            </div>
            <button type="button" class="btn btn-blue" data-go-home>
              ${ICONS.briefcase}
              <span>Ir al buscador de ofertas</span>
            </button>
          </div>
        </section>

        <!-- Preguntas Frecuentes (FAQ) -->
        <section id="about-faq-section">
          <div class="section-head" style="margin-bottom:18px;">
            <div class="section-title-wrap">
              <div class="section-icon-box">${ICONS.help}</div>
              <div>
                <h2 class="section-title">Preguntas Frecuentes (FAQ)</h2>
                <p class="section-sub">Dudas habituales para estudiantes, empresas y centros educativos.</p>
              </div>
            </div>
          </div>

          <div class="faq-list" id="faq-list">
            ${ab.faqs
              .map(
                (item, idx) => `
              <div class="faq-item ${idx === 0 ? "open" : ""}" data-faq-item="${idx}">
                <button type="button" class="faq-question" aria-expanded="${idx === 0 ? "true" : "false"}">
                  <span>${item.q}</span>
                  <span class="faq-chevron">${ICONS.chevronDown}</span>
                </button>
                <div class="faq-answer">${item.a}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </section>

        <!-- CTA 3 final -->
        <section class="about-cta-band" style="background:linear-gradient(120deg, #14365F 0%, #1F5FA8 100%); border-color:#14365F; color:#FFFFFF;">
          <div>
            <h3 style="margin:0 0 4px; font-size:1.18rem; font-weight:800; color:#FFFFFF;">¿Listo para conectar talento y empresa?</h3>
            <p style="margin:0; font-size:0.89rem; color:#DCEAF9;">Vuelve al inicio para explorar todas las ofertas de prácticas disponibles.</p>
          </div>
          <button type="button" class="btn btn-yellow" data-go-home>
            <span>Volver al Inicio · Ver ofertas</span>
            ${ICONS.arrowRight}
          </button>
        </section>
      </div>
    `;
  }

  function attachAboutEvents() {
    document.querySelectorAll("[data-go-home]").forEach((btn) => {
      btn.addEventListener("click", () => setTab("home"));
    });

    document.querySelectorAll(".faq-question").forEach((qBtn) => {
      qBtn.addEventListener("click", () => {
        const item = qBtn.closest(".faq-item");
        if (!item) return;
        const willOpen = !item.classList.contains("open");
        item.classList.toggle("open", willOpen);
        qBtn.setAttribute("aria-expanded", String(willOpen));
      });
    });
  }

  function attachCreateOfferEvents() {
    const mapFields = [
      ["draft-title", "title"],
      ["draft-cycle", "cycle"],
      ["draft-hours", "hours"],
      ["draft-modality", "modality"],
      ["draft-city", "city"],
      ["draft-image", "image"],
      ["draft-desc", "description"]
    ];

    mapFields.forEach(([id, key]) => {
      const node = el(id);
      if (!node) return;
      node.addEventListener("input", (e) => {
        state.draftOffer[key] = key === "hours" ? Number(e.target.value) || 400 : e.target.value;
        const previewCol = document.querySelector(".create-offer-grid > div:last-child");
        if (previewCol) {
          const d = state.draftOffer;
          previewCol.innerHTML = `
            <div style="font-size:0.82rem; font-weight:700; color:#1F5FA8; text-transform:uppercase; letter-spacing:0.04em; margin-bottom:10px;">
              Vista previa en tiempo real (Home)
            </div>
            ${renderOfferCard({
              id: 999,
              title: d.title || "Título de la oferta de prácticas",
              company: PROTOTYPE_DATA.personas.empresa.companyProfile.name,
              city: d.city || "Sevilla",
              cycle: d.cycle,
              modality: d.modality,
              hours: d.hours || 400,
              image: d.image,
              verified: true,
              description: d.description || "Descripción de la oferta...",
              tags: [d.cycle, d.modality, "Mentoría FP"]
            })}
          `;
        }
      });
    });

    el("create-offer-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = state.draftOffer;
      state.offers.unshift({
        id: Date.now(),
        title: d.title,
        company: PROTOTYPE_DATA.personas.empresa.companyProfile.name,
        companyInitials: "NS",
        city: d.city,
        cycle: d.cycle,
        modality: d.modality,
        hours: d.hours,
        image: d.image,
        verified: true,
        tutor: "José Antonio Morales",
        description: d.description,
        tags: [d.cycle, d.modality, "Nueva"],
        schedule: "Lunes a Viernes · 09:00 - 15:00",
        benefits: "Mentoría directa y gestión automática FFEOE."
      });
      showToast("Oferta publicada en el Home de ConectaFP (Prototipo)");
      setTab("home");
    });
  }

  function attachInstituteEvents() {
    const instInput = el("inst-search");
    if (instInput) {
      instInput.addEventListener("input", (e) => {
        state.instituteSearch = e.target.value;
        const pos = e.target.selectionStart;
        renderMainOnly();
        const fresh = el("inst-search");
        fresh.focus();
        fresh.setSelectionRange(pos, pos);
      });
    }
    document.querySelectorAll("[data-inst-cycle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.instituteCycleFilter = btn.dataset.instCycle;
        renderMainOnly();
      });
    });
    el("export-ffeoe-btn")?.addEventListener("click", () => {
      showToast("Lote de acuerdos FFEOE exportado en formato oficial (Prototipo)");
    });
  }

  function renderAll() {
    renderRoleSwitcher();
    renderNav();
    renderUserCircle();
    renderMainOnly();
  }

  // Global listeners
  document.addEventListener("click", (e) => {
    if (state.dropdownOpen && !e.target.closest("#header-user")) {
      state.dropdownOpen = false;
      renderUserCircle();
    }
    if (!e.target.closest("#role-switcher")) {
      el("role-switcher")?.classList?.remove("open");
    }
  });

  el("brand-home-btn").addEventListener("click", () => setTab("home"));
  el("footer-about-btn")?.addEventListener("click", () => setTab("about"));

  renderAll();
})();

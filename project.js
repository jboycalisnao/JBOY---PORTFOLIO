(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data || !data.projects || !data.projects.length) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  const project =
    data.projects.find((p) => p.id === requestedId) || data.projects[0];

  const root = document.documentElement;
  const sidebar = document.getElementById("outline-sidebar");
  const toggleOutlineBtn = document.getElementById("toggle-outline");
  const viewerCanvas = document.getElementById("viewer-canvas");
  const zoomStage = document.getElementById("zoom-stage");
  const a4Sheet = document.querySelector(".a4-sheet");
  const zoomLabel = document.getElementById("zoom-label");
  const zoomInBtn = document.getElementById("zoom-in");
  const zoomOutBtn = document.getElementById("zoom-out");
  const zoomFitBtn = document.getElementById("zoom-fit");
  const printPdfBtn = document.getElementById("print-pdf-btn");

  const lightbox = document.getElementById("lightbox-dialog");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  let currentZoom = 1;

  function applyZoom(nextZoom) {
    currentZoom = Math.min(1.4, Math.max(0.65, Math.round(nextZoom * 100) / 100));
    root.style.setProperty("--zoom", String(currentZoom));
    zoomLabel.textContent = `${Math.round(currentZoom * 100)}%`;
    syncStageHeight();
  }

  function syncStageHeight() {
    if (window.innerWidth <= 840 || currentZoom === 1) {
      zoomStage.style.height = "auto";
      return;
    }
    const baseHeight = a4Sheet.offsetHeight;
    zoomStage.style.height = `${Math.ceil(baseHeight * currentZoom)}px`;
  }

  function fitToWidth() {
    if (window.innerWidth <= 840) return;
    const available = viewerCanvas.clientWidth - 48;
    const sheetWidth = a4Sheet.offsetWidth;
    if (sheetWidth > 0) {
      applyZoom(Math.min(1.15, available / sheetWidth));
    }
  }

  function openLightbox(shot) {
    lightboxImg.src = shot.src;
    lightboxImg.alt = shot.title;
    lightboxCaption.textContent = shot.caption;
    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
    }
  }

  function renderProject() {
    const filename = project.docFilename || `${project.id}.pdf`;
    document.title = `${filename} — ${data.meta.domain}`;
    document.getElementById("toolbar-filename").textContent = filename;

    document.getElementById("proj-title").textContent = project.name;
    document.getElementById("proj-subtitle").textContent = `${project.role} · ${project.organization}`;
    document.getElementById("proj-summary").textContent = project.summary;
    document.getElementById("proj-footer-domain").textContent = `${data.meta.domain} · ${filename}`;

    const metaList = document.getElementById("proj-meta");
    metaList.innerHTML = "";
    [
      `Timeline: ${project.year}`,
      `Author: ${data.profile.name}`,
      `Screens: ${project.screenshots.length}`,
    ].forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      metaList.appendChild(li);
    });

    const bulletsEl = document.getElementById("proj-bullets");
    bulletsEl.innerHTML = "";
    project.highlights.forEach((h) => {
      const li = document.createElement("li");
      li.textContent = h;
      bulletsEl.appendChild(li);
    });

    const gallery = document.getElementById("proj-gallery");
    gallery.innerHTML = "";
    project.screenshots.forEach((shot) => {
      const figure = document.createElement("figure");
      figure.className = "proj-figure";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "proj-figure-btn";
      btn.title = "Click to inspect full screenshot";
      btn.addEventListener("click", () => openLightbox(shot));

      const img = document.createElement("img");
      img.src = shot.src;
      img.alt = shot.title;
      img.loading = "lazy";
      img.addEventListener("load", syncStageHeight);

      btn.appendChild(img);

      const figcaption = document.createElement("figcaption");
      figcaption.className = "proj-figcaption";
      figcaption.textContent = shot.caption;

      figure.append(btn, figcaption);
      gallery.appendChild(figure);
    });

    const otherNav = document.getElementById("outline-other-projects");
    otherNav.innerHTML = "";
    data.projects.forEach((p) => {
      const a = document.createElement("a");
      a.href = `project.html?id=${encodeURIComponent(p.id)}`;
      a.className = `outline-link${p.id === project.id ? " is-active" : ""}`;
      a.textContent = p.name;
      otherNav.appendChild(a);
    });

    syncStageHeight();
  }

  function setSidebarCollapsed(collapsed) {
    sidebar.classList.toggle("is-collapsed", collapsed);
    toggleOutlineBtn.setAttribute("aria-expanded", String(!collapsed));
  }

  function setupInteractions() {
    if (window.innerWidth <= 960) {
      setSidebarCollapsed(true);
    }

    toggleOutlineBtn.addEventListener("click", () => {
      setSidebarCollapsed(!sidebar.classList.contains("is-collapsed"));
    });

    zoomInBtn.addEventListener("click", () => applyZoom(currentZoom + 0.1));
    zoomOutBtn.addEventListener("click", () => applyZoom(currentZoom - 0.1));
    zoomFitBtn.addEventListener("click", fitToWidth);
    printPdfBtn.addEventListener("click", () => window.print());

    lightboxClose.addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.close();
    });

    document.querySelectorAll(".outline-link[data-section]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const id = link.getAttribute("data-section");
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        if (window.innerWidth <= 960) {
          setSidebarCollapsed(true);
        }
      });
    });

    viewerCanvas.addEventListener("scroll", () => {
      const sections = ["proj-header", "proj-overview", "proj-highlights", "proj-screenshots"];
      const canvasTop = viewerCanvas.getBoundingClientRect().top;
      let current = sections[0];

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top - canvasTop <= 140) {
          current = id;
        }
      }

      document.querySelectorAll(".outline-link[data-section]").forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("data-section") === current);
      });
    });

    window.addEventListener("resize", syncStageHeight);
    if (typeof ResizeObserver === "function") {
      new ResizeObserver(syncStageHeight).observe(a4Sheet);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncStageHeight);
    }

    window.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "=" || e.key === "+") {
        applyZoom(currentZoom + 0.1);
      } else if (e.key === "-") {
        applyZoom(currentZoom - 0.1);
      }
    });
  }

  renderProject();
  setupInteractions();
})();

(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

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
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const printPdfBtn = document.getElementById("print-pdf-btn");
  const toastEl = document.getElementById("toast");

  const dialog = document.getElementById("project-dialog");
  const dialogClose = document.getElementById("dialog-close");

  let currentZoom = 1;
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`Copied ${label}: ${text}`),
        () => showToast(text)
      );
    } else {
      showToast(text);
    }
  }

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

  function renderDocument() {
    document.title = `${data.meta.filename} — ${data.meta.domain}`;
    document.getElementById("toolbar-filename").textContent = data.meta.filename;
    document.getElementById("cv-name").textContent = data.profile.name;
    document.getElementById("cv-title").textContent = data.profile.title;
    document.getElementById("cv-summary").textContent = data.profile.summary;
    document.getElementById("cv-footer-domain").textContent = data.meta.domain;
    document.getElementById("cv-footer-updated").textContent = `Updated ${data.meta.lastUpdated}`;

    const contactList = document.getElementById("cv-contact");
    contactList.innerHTML = "";

    const emailItem = document.createElement("li");
    const emailBtn = document.createElement("button");
    emailBtn.type = "button";
    emailBtn.className = "cv-inline-btn";
    emailBtn.textContent = data.profile.email;
    emailBtn.title = "Click to copy email";
    emailBtn.addEventListener("click", () => copyText(data.profile.email, "email"));
    emailItem.appendChild(emailBtn);
    contactList.appendChild(emailItem);

    const links = [];
    if (data.profile.phone) {
      links.push({
        label: data.profile.phone,
        href: `tel:${data.profile.phone.replace(/\s+/g, "")}`,
        external: false,
      });
    }
    if (data.profile.website) {
      links.push({ label: data.meta.domain, href: data.profile.website, external: true });
    }
    if (data.profile.github) {
      links.push({
        label: data.profile.github.replace(/^https?:\/\//, ""),
        href: data.profile.github,
        external: true,
      });
    }
    if (data.profile.linkedin) {
      links.push({
        label: data.profile.linkedin.replace(/^https?:\/\//, ""),
        href: data.profile.linkedin,
        external: true,
      });
    }

    links.forEach(({ label, href, external }) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = href;
      if (external) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.textContent = label;
      li.appendChild(a);
      contactList.appendChild(li);
    });

    const locItem = document.createElement("li");
    locItem.textContent = data.profile.location;
    contactList.appendChild(locItem);

    renderProjects();
    renderOutlineProjects();
    renderExperience();
    renderTechStack();
    renderSkills();
    renderEducation();
    syncStageHeight();
  }

  function renderProjects() {
    const container = document.getElementById("cv-projects");
    if (!container || !data.projects) return;
    container.innerHTML = "";

    data.projects.forEach((project) => {
      const entry = document.createElement("article");
      entry.className = "project-entry";
      entry.id = `proj-${project.id}`;

      const top = document.createElement("div");
      top.className = "project-top";

      const titleGroup = document.createElement("div");
      titleGroup.className = "project-title-group";

      const titleLink = document.createElement("a");
      titleLink.className = "project-trigger project-doc-link";
      titleLink.href = `project.html?id=${encodeURIComponent(project.id)}`;
      titleLink.textContent = project.name;

      const roleSpan = document.createElement("span");
      roleSpan.className = "project-role";
      roleSpan.textContent = `${project.role} · ${project.year}`;

      titleGroup.append(titleLink, roleSpan);

      const links = document.createElement("div");
      links.className = "project-links";

      const docLink = document.createElement("a");
      docLink.className = "pdf-link";
      docLink.href = `project.html?id=${encodeURIComponent(project.id)}`;
      docLink.textContent = `Open (${project.screenshots.length} screens) →`;
      links.appendChild(docLink);

      top.append(titleGroup, links);

      const summary = document.createElement("p");
      summary.className = "project-summary";
      summary.textContent = project.summary;

      entry.append(top, summary);
      container.appendChild(entry);
    });
  }

  function renderOutlineProjects() {
    const container = document.getElementById("outline-projects");
    if (!container || !data.projects) return;
    container.innerHTML = "";
    data.projects.forEach((project) => {
      const a = document.createElement("a");
      a.href = `project.html?id=${encodeURIComponent(project.id)}`;
      a.className = "outline-sublink";
      a.textContent = project.name;
      container.appendChild(a);
    });
  }

  function renderExperience() {
    const container = document.getElementById("cv-experience");
    container.innerHTML = "";
    data.experience.forEach((item) => {
      const block = document.createElement("div");
      const top = document.createElement("div");
      top.className = "exp-top";

      const left = document.createElement("div");
      const role = document.createElement("span");
      role.className = "exp-role";
      role.textContent = item.role;

      const company = document.createElement("span");
      company.className = "exp-company";
      company.textContent = ` — ${item.company} (${item.location})`;

      left.append(role, company);

      const period = document.createElement("span");
      period.className = "exp-period";
      period.textContent = item.period;

      top.append(left, period);

      const ul = document.createElement("ul");
      ul.className = "exp-bullets";
      item.bullets.forEach((b) => {
        const li = document.createElement("li");
        li.textContent = b;
        ul.appendChild(li);
      });

      block.append(top, ul);
      container.appendChild(block);
    });
  }

  const TECH_ICONS = {
    react: '<circle cx="8" cy="8" r="1.4" fill="currentColor"/><ellipse cx="8" cy="8" rx="6.2" ry="2.4" stroke="currentColor" stroke-width="1.1" fill="none"/><ellipse cx="8" cy="8" rx="6.2" ry="2.4" transform="rotate(60 8 8)" stroke="currentColor" stroke-width="1.1" fill="none"/><ellipse cx="8" cy="8" rx="6.2" ry="2.4" transform="rotate(120 8 8)" stroke="currentColor" stroke-width="1.1" fill="none"/>',
    vite: '<path d="M13.5 2.5L8 13.5L2.5 2.5L8 5L13.5 2.5Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" fill="none"/>',
    tailwind: '<path d="M4.5 6.5C5.2 4.8 6.4 4 8 4C10.2 4 10.6 5.6 11.7 5.9C12.4 6.1 13.1 5.8 13.7 5.1C13 6.8 11.8 7.6 10.2 7.6C8 7.6 7.6 6 6.5 5.7C5.8 5.5 5.1 5.8 4.5 6.5ZM2.3 10.9C3 9.2 4.2 8.4 5.8 8.4C8 8.4 8.4 10 9.5 10.3C10.2 10.5 10.9 10.2 11.5 9.5C10.8 11.2 9.6 12 8 12C5.8 12 5.4 10.4 4.3 10.1C3.6 9.9 2.9 10.2 2.3 10.9Z" fill="currentColor"/>',
    expo: '<path d="M2.5 12.5L7.3 3.8C7.6 3.2 8.4 3.2 8.7 3.8L13.5 12.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" fill="none"/><path d="M4.8 10.5H11.2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    electron: '<circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.1" fill="none"/><circle cx="8" cy="8" r="1.5" fill="currentColor"/><circle cx="12.5" cy="5.5" r="1" fill="currentColor"/><circle cx="3.5" cy="10.5" r="1" fill="currentColor"/>',
    python: '<path d="M8 2.2C5.6 2.2 5.8 3.3 5.8 4.5V5.8H9.2V6.4H4.4C3.1 6.4 2.2 7.4 2.2 9C2.2 10.6 3 11.6 4.4 11.6H5.6V10.1C5.6 8.9 6.5 8 7.8 8H10.2C11.1 8 11.8 7.3 11.8 6.4V3.9C11.8 2.9 10.8 2.2 8 2.2Z" stroke="currentColor" stroke-width="1.1" fill="none"/><path d="M8 13.8C10.4 13.8 10.2 12.7 10.2 11.5V10.2H6.8V9.6H11.6C12.9 9.6 13.8 8.6 13.8 7C13.8 5.4 13 4.4 11.6 4.4H10.4V5.9C10.4 7.1 9.5 8 8.2 8H5.8C4.9 8 4.2 8.7 4.2 9.6V12.1C4.2 13.1 5.2 13.8 8 13.8Z" stroke="currentColor" stroke-width="1.1" fill="none"/>',
    csharp: '<path d="M8 2L13.2 5V11L8 14L2.8 11V5L8 2Z" stroke="currentColor" stroke-width="1.2" fill="none"/><path d="M9.5 6.4C9.1 6 8.6 5.8 8 5.8C6.8 5.8 6 6.7 6 8C6 9.3 6.8 10.2 8 10.2C8.6 10.2 9.1 10 9.5 9.6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" fill="none"/>',
    arduino: '<circle cx="5.2" cy="8" r="2.7" stroke="currentColor" stroke-width="1.2" fill="none"/><circle cx="10.8" cy="8" r="2.7" stroke="currentColor" stroke-width="1.2" fill="none"/><path d="M4.2 8H6.2M9.8 8H11.8M10.8 7V9" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>',
    supabase: '<path d="M8.8 13.8C8.4 14.3 7.6 14 7.6 13.3V8.8H3.4C2.7 8.8 2.3 8 2.8 7.5L7.2 2.2C7.6 1.7 8.4 2 8.4 2.7V7.2H12.6C13.3 7.2 13.7 8 13.2 8.5L8.8 13.8Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" fill="none"/>',
    postgres: '<ellipse cx="8" cy="4.2" rx="4.8" ry="1.8" stroke="currentColor" stroke-width="1.2" fill="none"/><path d="M3.2 4.2V11.8C3.2 12.8 5.3 13.6 8 13.6C10.7 13.6 12.8 12.8 12.8 11.8V4.2" stroke="currentColor" stroke-width="1.2" fill="none"/><path d="M3.2 8C3.2 9 5.3 9.8 8 9.8C10.7 9.8 12.8 9 12.8 8" stroke="currentColor" stroke-width="1.1" fill="none"/>',
    neon: '<rect x="2.8" y="2.8" width="10.4" height="10.4" rx="2" stroke="currentColor" stroke-width="1.2" fill="none"/><path d="M5.5 10.5V5.5L10.5 10.5V5.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    prisma: '<path d="M8 2.2L13 11.8L7.2 13.8L3 11.5L8 2.2Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" fill="none"/><path d="M8 2.2L7.2 13.8" stroke="currentColor" stroke-width="1.1"/>',
    redis: '<path d="M8 2.5L13.5 5.3L8 8L2.5 5.3L8 2.5Z" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round" fill="none"/><path d="M2.5 8L8 10.7L13.5 8M2.5 10.7L8 13.4L13.5 10.7" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    pocketbase: '<rect x="3" y="2.8" width="10" height="10.4" rx="2" stroke="currentColor" stroke-width="1.2" fill="none"/><path d="M5.5 6.2H10.5M5.5 9.2H8.8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    cloudflare: '<path d="M4.5 11.8H12C13.1 11.8 14 10.9 14 9.8C14 8.8 13.2 8 12.2 7.9C11.9 5.9 10.2 4.4 8.1 4.4C6.2 4.4 4.6 5.7 4.2 7.5C2.9 7.7 2 8.7 2 10C2 11 2.9 11.8 4.5 11.8Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" fill="none"/>',
    vercel: '<path d="M8 2.8L13.6 12.6H2.4L8 2.8Z" fill="currentColor"/>',
    netlify: '<path d="M8 2L14 8L8 14L2 8L8 2Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" fill="none"/><path d="M5.2 8H10.8M8 5.2V10.8" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>',
    server: '<rect x="2.5" y="2.8" width="11" height="4.2" rx="1" stroke="currentColor" stroke-width="1.2" fill="none"/><rect x="2.5" y="9" width="11" height="4.2" rx="1" stroke="currentColor" stroke-width="1.2" fill="none"/><circle cx="4.8" cy="4.9" r="0.7" fill="currentColor"/><circle cx="4.8" cy="11.1" r="0.7" fill="currentColor"/>',
    gemini: '<path d="M8 2C8.4 5.4 10.6 7.6 14 8C10.6 8.4 8.4 10.6 8 14C7.6 10.6 5.4 8.4 2 8C5.4 7.6 7.6 5.4 8 2Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" fill="none"/>',
    ses: '<path d="M2.5 4.2H13.5V11.8H2.5V4.2Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" fill="none"/><path d="M2.5 4.6L8 8.8L13.5 4.6" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" fill="none"/>',
    zoho: '<rect x="2.5" y="3.5" width="11" height="9" rx="2" stroke="currentColor" stroke-width="1.2" fill="none"/><path d="M5.2 6.5H10.8L5.2 9.5H10.8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    mail: '<rect x="2.5" y="3.8" width="11" height="8.4" rx="1.2" stroke="currentColor" stroke-width="1.2" fill="none"/><path d="M3 4.5L8 8.4L13 4.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    google: '<path d="M13.2 8.1C13.2 7.7 13.2 7.3 13.1 7H8V9.1H11C10.8 9.9 10.3 10.6 9.6 11V12.4H11.5C12.6 11.4 13.2 9.9 13.2 8.1Z" fill="currentColor"/><path d="M8 13.5C9.5 13.5 10.7 13 11.5 12.4L9.6 11C9.1 11.3 8.6 11.5 8 11.5C6.6 11.5 5.4 10.5 5 9.2H3V10.7C3.9 12.4 5.8 13.5 8 13.5Z" stroke="currentColor" stroke-width="1.1" fill="none"/><path d="M5 9.2C4.9 8.8 4.8 8.4 4.8 8C4.8 7.6 4.9 7.2 5 6.8V5.3H3C2.6 6.1 2.4 7 2.4 8C2.4 9 2.6 9.9 3 10.7L5 9.2Z" stroke="currentColor" stroke-width="1.1" fill="none"/><path d="M8 4.5C8.8 4.5 9.5 4.8 10.1 5.3L11.6 3.8C10.6 2.9 9.4 2.5 8 2.5C5.8 2.5 3.9 3.6 3 5.3L5 6.8C5.4 5.5 6.6 4.5 8 4.5Z" stroke="currentColor" stroke-width="1.1" fill="none"/>',
    microsoft: '<rect x="2.5" y="2.5" width="4.8" height="4.8" fill="currentColor"/><rect x="8.7" y="2.5" width="4.8" height="4.8" fill="currentColor"/><rect x="2.5" y="8.7" width="4.8" height="4.8" fill="currentColor"/><rect x="8.7" y="8.7" width="4.8" height="4.8" fill="currentColor"/>',
    docker: '<path d="M2.2 8.8H13.5C13.3 11.2 11.4 12.8 8.2 12.8C4.8 12.8 2.5 11.2 2.2 8.8Z" stroke="currentColor" stroke-width="1.1" fill="none"/><rect x="4" y="6.3" width="2" height="1.8" stroke="currentColor" stroke-width="1" fill="none"/><rect x="6.5" y="6.3" width="2" height="1.8" stroke="currentColor" stroke-width="1" fill="none"/><rect x="9" y="6.3" width="2" height="1.8" stroke="currentColor" stroke-width="1" fill="none"/><rect x="6.5" y="4" width="2" height="1.8" stroke="currentColor" stroke-width="1" fill="none"/>',
    dokploy: '<rect x="2.8" y="2.8" width="10.4" height="10.4" rx="2" stroke="currentColor" stroke-width="1.2" fill="none"/><path d="M5.5 8L7.5 10L10.8 6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    terminal: '<rect x="2.2" y="3" width="11.6" height="10" rx="1.5" stroke="currentColor" stroke-width="1.2" fill="none"/><path d="M4.6 6.2L6.8 8L4.6 9.8M8 10H11" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    activity: '<path d="M2 8.5H4.4L6.2 4.2L9.2 11.8L11.2 8.5H14" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    git: '<circle cx="5" cy="4.2" r="1.4" stroke="currentColor" stroke-width="1.1" fill="none"/><circle cx="5" cy="11.8" r="1.4" stroke="currentColor" stroke-width="1.1" fill="none"/><circle cx="11" cy="6.2" r="1.4" stroke="currentColor" stroke-width="1.1" fill="none"/><path d="M5 5.6V10.4M6.2 5.2L9.8 6" stroke="currentColor" stroke-width="1.1" fill="none"/>',
    github: '<path d="M8 2.2C4.8 2.2 2.2 4.8 2.2 8C2.2 10.6 3.9 12.7 6.2 13.5C6.5 13.5 6.6 13.4 6.6 13.2V12C5 12.3 4.7 11.2 4.7 11.2C4.4 10.5 4 10.3 4 10.3C3.5 9.9 4.1 9.9 4.1 9.9C4.7 10 5 10.6 5 10.6C5.5 11.5 6.4 11.2 6.7 11C6.7 10.6 6.9 10.3 7.1 10.1C5.8 10 4.4 9.5 4.4 7.3C4.4 6.7 4.6 6.1 5.1 5.7C5 5.5 4.8 4.9 5.1 4.1C5.1 4.1 5.6 3.9 6.7 4.7C7.1 4.6 7.6 4.5 8 4.5C8.4 4.5 8.9 4.6 9.3 4.7C10.4 3.9 10.9 4.1 10.9 4.1C11.2 4.9 11 5.5 10.9 5.7C11.4 6.1 11.6 6.7 11.6 7.3C11.6 9.5 10.2 10 8.9 10.1C9.1 10.3 9.3 10.7 9.3 11.3V13.2C9.3 13.4 9.4 13.5 9.7 13.5C12.1 12.7 13.8 10.6 13.8 8C13.8 4.8 11.2 2.2 8 2.2Z" fill="currentColor"/>',
    gitlab: '<path d="M8 13.6L10.3 6.6H5.7L8 13.6Z" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round" fill="none"/><path d="M8 13.6L5.7 6.6H2.6L8 13.6ZM2.6 6.6L3.6 3.4C3.7 3.1 4.1 3.1 4.2 3.4L5.7 6.6H2.6ZM8 13.6L10.3 6.6H13.4L8 13.6ZM13.4 6.6L12.4 3.4C12.3 3.1 11.9 3.1 11.8 3.4L10.3 6.6H13.4Z" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round" fill="none"/>',
    canva: '<circle cx="8" cy="8" r="5.6" stroke="currentColor" stroke-width="1.2" fill="none"/><path d="M9.8 6.4C9.4 6 8.9 5.8 8.3 5.8C7 5.8 6.2 6.8 6.2 8C6.2 9.2 7 10.2 8.3 10.2C8.9 10.2 9.4 10 9.8 9.6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" fill="none"/>',
  };

  function createTechIcon(iconKey) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("class", "tech-icon");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = TECH_ICONS[iconKey] || TECH_ICONS.server;
    return svg;
  }

  function renderTechStack() {
    const container = document.getElementById("cv-tech-stack");
    if (!container || !data.techStack) return;
    container.innerHTML = "";

    data.techStack.forEach((group) => {
      const row = document.createElement("div");
      row.className = "tech-group";

      const label = document.createElement("div");
      label.className = "tech-group-label";
      label.textContent = group.category;

      const chips = document.createElement("div");
      chips.className = "tech-chips";

      group.items.forEach((item) => {
        const chip = document.createElement("span");
        chip.className = "tech-chip";
        chip.append(createTechIcon(item.icon), document.createTextNode(item.name));
        chips.appendChild(chip);
      });

      row.append(label, chips);
      container.appendChild(row);
    });
  }

  function renderSkills() {
    const container = document.getElementById("cv-skills");
    container.innerHTML = "";
    data.skills.forEach((group) => {
      const dt = document.createElement("dt");
      dt.textContent = group.category;
      const dd = document.createElement("dd");
      dd.textContent = group.items.join(" · ");
      container.append(dt, dd);
    });
  }

  function renderEducation() {
    const container = document.getElementById("cv-education");
    container.innerHTML = "";
    data.education.forEach((edu) => {
      const block = document.createElement("div");
      const top = document.createElement("div");
      top.className = "exp-top";

      const left = document.createElement("div");
      const degree = document.createElement("span");
      degree.className = "exp-role";
      degree.textContent = edu.degree;

      left.append(degree);

      const period = document.createElement("span");
      period.className = "exp-period";
      period.textContent = edu.period;

      top.append(left, period);

      const details = document.createElement("p");
      details.className = "project-summary";
      details.textContent = `${edu.institution} · ${edu.details}`;

      block.append(top, details);
      container.appendChild(block);
    });
  }

  function openProjectDialog(project) {
    document.getElementById("dialog-meta").textContent = `${project.role} · ${project.year}`;
    document.getElementById("dialog-title").textContent = project.name;
    document.getElementById("dialog-summary").textContent = project.summary;

    const tagsEl = document.getElementById("dialog-tags");
    tagsEl.innerHTML = "";
    project.tags.forEach((t) => {
      const span = document.createElement("span");
      span.className = "tag-item";
      span.textContent = t;
      tagsEl.appendChild(span);
    });

    const highlightsEl = document.getElementById("dialog-highlights");
    highlightsEl.innerHTML = "";
    project.highlights.forEach((h) => {
      const li = document.createElement("li");
      li.textContent = h;
      highlightsEl.appendChild(li);
    });

    const liveLink = document.getElementById("dialog-live");
    const repoLink = document.getElementById("dialog-repo");
    liveLink.href = project.liveUrl || "#";
    liveLink.style.display = project.liveUrl ? "inline-flex" : "none";
    repoLink.href = project.repoUrl || "#";
    repoLink.style.display = project.repoUrl ? "inline-flex" : "none";

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    }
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

    copyEmailBtn.addEventListener("click", () => copyText(data.profile.email, "email"));
    printPdfBtn.addEventListener("click", () => window.print());

    dialogClose.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });

    document.querySelectorAll(".outline-link").forEach((link) => {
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
      const sections = [
        "sec-header",
        "sec-summary",
        "sec-projects",
        "sec-experience",
        "sec-tech-stack",
        "sec-education",
        "sec-skills",
      ];
      const canvasTop = viewerCanvas.getBoundingClientRect().top;
      let current = sections[0];

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top - canvasTop <= 140) {
          current = id;
        }
      }

      document.querySelectorAll(".outline-link").forEach((link) => {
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

  renderDocument();
  setupInteractions();
})();

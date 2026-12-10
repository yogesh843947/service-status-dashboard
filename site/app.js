document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "serviceStatusDashboardItemsV1";
 
  const defaultServices = [
    {
      name: "Web Portal",
      status: "Operational",
      summary: "All endpoints responding normally.",
      updatedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    },
    {
      name: "Metrics Pipeline",
      status: "Operational",
      summary: "Ingestion within normal latency thresholds.",
      updatedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }
  ];
 
  const form = document.getElementById("incident-form");
  const serviceList = document.getElementById("service-list");
  const nameInput = document.getElementById("service-name");
  const statusSelect = document.getElementById("service-status");
  const notesInput = document.getElementById("incident-notes");
  const resetBtn = document.getElementById("reset-demo-btn");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
 
  if (!form || !serviceList || !nameInput || !statusSelect) {
    return;
  }
 
  let activeFilter = "All";
  let services = loadServices();
 
  function loadServices() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [...defaultServices];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...defaultServices];
    } catch {
      return [...defaultServices];
    }
  }
 
  function saveServices() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(services));
    } catch {
      // Ignore storage quota or private mode errors
    }
  }
 
  function getBadgeClass(status) {
    if (status === "Operational") return "badge badge-operational";
    if (status === "Degraded") return "badge badge-degraded";
    return "badge badge-outage";
  }
 
  function renderServices() {
    serviceList.innerHTML = "";
 
    const visible =
      activeFilter === "All"
        ? services
        : services.filter((item) => item.status === activeFilter);
 
    if (visible.length === 0) {
      const empty = document.createElement("p");
      empty.className = "service-summary";
      empty.textContent = `No services with status "${activeFilter}".`;
      serviceList.appendChild(empty);
      return;
    }
 
    visible.forEach((svc) => {
      const card = document.createElement("div");
      card.className = "service-card";
 
      const details = document.createElement("div");
 
      const title = document.createElement("div");
      title.className = "service-title";
      title.textContent = svc.name;
      details.appendChild(title);
 
      if (svc.summary) {
        const note = document.createElement("div");
        note.className = "service-summary";
        note.textContent = svc.summary;
        details.appendChild(note);
      }
 
      if (svc.updatedAt) {
        const meta = document.createElement("div");
        meta.className = "service-meta";
        meta.textContent = `Updated at ${svc.updatedAt}`;
        details.appendChild(meta);
      }
 
      const badge = document.createElement("span");
      badge.className = getBadgeClass(svc.status);
      badge.textContent = svc.status;
 
      card.appendChild(details);
      card.appendChild(badge);
      serviceList.appendChild(card);
    });
  }
 
  form.addEventListener("submit", (event) => {
    event.preventDefault();
 
    const name = nameInput.value.trim();
    const status = statusSelect.value || "Operational";
    const summary = notesInput ? notesInput.value.trim() : "";
 
    if (!name) {
      nameInput.focus();
      return;
    }
 
    const entry = {
      name,
      status,
      summary,
      updatedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };
 
    const existingIndex = services.findIndex(
      (item) => item.name.toLowerCase() === name.toLowerCase()
    );
 
    if (existingIndex >= 0) {
      services[existingIndex] = entry;
    } else {
      services.push(entry);
    }
 
    saveServices();
    renderServices();
    form.reset();
  });
 
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "All";
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderServices();
    });
  });
 
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      services = [...defaultServices];
      activeFilter = "All";
      filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.filter === "All"));
      saveServices();
      renderServices();
    });
  }
 
  renderServices();
});
has context menu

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
 
  const incidentFormEl = document.getElementById("incident-form");
  const serviceListEl = document.getElementById("service-list");
  const serviceNameEl = document.getElementById("service-name");
  const serviceStatusEl = document.getElementById("service-status");
  const incidentNotesEl = document.getElementById("incident-notes");
  const statusFilterEl = document.getElementById("status-filter");
  const resetBtnEl = document.getElementById("reset-demo-btn");
  const nameErrorEl = document.getElementById("service-name-error");
 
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
 
  function validateForm() {
    const rawName = serviceNameEl ? serviceNameEl.value.trim() : "";
    const isValid = rawName.length > 0;
 
    if (nameErrorEl) {
      nameErrorEl.textContent = isValid ? "" : "Please enter a service name.";
    }
 
    return isValid;
  }
 
  function renderServices(filterValue = "All") {
    if (!serviceListEl) return;
 
    const selectedFilter =
      filterValue || (statusFilterEl ? statusFilterEl.value : "All") || "All";
 
    serviceListEl.innerHTML = "";
 
    const visible =
      selectedFilter === "All"
        ? services
        : services.filter((item) => item.status === selectedFilter);
 
    if (visible.length === 0) {
      const empty = document.createElement("p");
      empty.className = "service-summary";
      empty.textContent = `No services with status "${selectedFilter}".`;
      serviceListEl.appendChild(empty);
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
      serviceListEl.appendChild(card);
    });
  }
 
  if (statusFilterEl) {
    statusFilterEl.addEventListener("change", (event) => {
      renderServices(event.target.value);
    });
  }
 
  if (incidentFormEl) {
    incidentFormEl.addEventListener("submit", (event) => {
      event.preventDefault();
 
      if (!validateForm() || !serviceNameEl || !serviceStatusEl) {
        if (serviceNameEl) serviceNameEl.focus();
        return;
      }
 
      const name = serviceNameEl.value.trim();
      const status = serviceStatusEl.value || "Operational";
      const summary = incidentNotesEl ? incidentNotesEl.value.trim() : "";
 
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
      renderServices(statusFilterEl ? statusFilterEl.value : "All");
      incidentFormEl.reset();
      if (nameErrorEl) nameErrorEl.textContent = "";
    });
  }
 
  if (resetBtnEl) {
    resetBtnEl.addEventListener("click", () => {
      services = [...defaultServices];
      if (statusFilterEl) statusFilterEl.value = "All";
      if (nameErrorEl) nameErrorEl.textContent = "";
      saveServices();
      renderServices("All");
    });
  }
 
  renderServices(statusFilterEl ? statusFilterEl.value : "All");
});

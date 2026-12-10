document.addEventListener("DOMContentLoaded", () => {
  const form =
    document.getElementById("incident-form") || document.querySelector("form");
  const serviceList =
    document.getElementById("service-list") ||
    document.querySelector("[data-service-list]");
  const nameInput =
    document.getElementById("service-name") ||
    document.querySelector('input[name="serviceName"], input[name="name"]');
  const statusSelect =
    document.getElementById("service-status") ||
    document.querySelector('select[name="status"]');
  const notesInput =
    document.getElementById("incident-notes") ||
    document.querySelector('input[name="summary"], textarea[name="summary"]');
  const statusFilterEl =
    document.getElementById("status-filter") ||
    document.querySelector("[data-status-filter]");
 
  const services = [];
 
  function renderServices(filterStatus = "All") {
    if (!serviceList) return;
    serviceList.innerHTML = "";
 
    const filtered =
      !filterStatus || filterStatus === "All"
        ? services
        : services.filter((s) => s.status === filterStatus);
 
    filtered.forEach((svc) => {
      const card = document.createElement("div");
      card.className = "service-item";
 
      const title = document.createElement("strong");
      title.textContent = `${svc.name} — ${svc.status}`;
      card.appendChild(title);
 
      if (svc.summary) {
        const note = document.createElement("div");
        note.textContent = svc.summary;
        card.appendChild(note);
      }
 
      serviceList.appendChild(card);
    });
  }
 
  if (statusFilterEl) {
    statusFilterEl.addEventListener("change", (event) => {
      renderServices(event.target.value);
    });
  }
 
  if (form && nameInput && statusSelect) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
 
      const name = nameInput.value.trim();
      const status = statusSelect.value || "Operational";
      const summary = notesInput ? notesInput.value.trim() : "";
 
      if (!name) {
        nameInput.focus();
        return;
      }
 
      const existingIndex = services.findIndex(
        (item) => item.name.toLowerCase() === name.toLowerCase()
      );
 
      const entry = { name, status, summary };
      if (existingIndex >= 0) {
        services[existingIndex] = entry;
      } else {
        services.push(entry);
      }
 
      renderServices(statusFilterEl ? statusFilterEl.value : "All");
      form.reset();
    });
  }
 
  renderServices();
});
 

// site/app.js
const SERVICES = [
  {
    name: "Employee Portal",
    status: "Operational",
    update: "Sign-in and navigation are working normally."
  },
  {
    name: "Payments API",
    status: "Degraded",
    update: "Payment confirmations may take longer than usual."
  },
  {
    name: "Notification Service",
    status: "Outage",
    update: "Email notifications are temporarily unavailable."
  }
];

const STATUS_CLASS = {
  Operational: "status-operational",
  Degraded: "status-degraded",
  Outage: "status-outage"
};

const filterSelect = document.getElementById("status-filter");
const serviceListEl = document.getElementById("service-list");
const incidentForm = document.getElementById("incident-form");
const serviceSelect = document.getElementById("incident-service");
const summaryInput = document.getElementById("incident-summary");
const serviceErrorEl = document.getElementById("service-error");
const summaryErrorEl = document.getElementById("summary-error");
const feedbackEl = document.getElementById("form-feedback");

function renderServices() {
  const selectedStatus = filterSelect.value;
  const filtered =
    selectedStatus === "All"
      ? SERVICES
      : SERVICES.filter((item) => item.status === selectedStatus);

  serviceListEl.innerHTML = "";

  if (filtered.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No services match this status.";
    serviceListEl.appendChild(empty);
    return;
  }

  filtered.forEach((service) => {
    const card = document.createElement("article");
    card.className = "service-card";

    const info = document.createElement("div");
    const title = document.createElement("h3");
    title.className = "service-name";
    title.textContent = service.name;

    const update = document.createElement("p");
    update.className = "service-update";
    update.textContent = service.update;

    info.appendChild(title);
    info.appendChild(update);

    const badge = document.createElement("span");
    badge.className = `status-badge ${STATUS_CLASS[service.status] || ""}`;
    badge.textContent = service.status;

    card.appendChild(info);
    card.appendChild(badge);
    serviceListEl.appendChild(card);
  });
}

function validateForm() {
  let valid = true;
  serviceErrorEl.textContent = "";
  summaryErrorEl.textContent = "";
  feedbackEl.textContent = "";

  const chosenService = serviceSelect.value;
  if (!chosenService) {
    serviceErrorEl.textContent = "Please select an affected service.";
    valid = false;
  }

  const trimmedSummary = summaryInput.value.trim();
  if (trimmedSummary.length < 10 || trimmedSummary.length > 120) {
    summaryErrorEl.textContent =
      "Incident summary must be between 10 and 120 characters after trimming spaces.";
    valid = false;
  }

  return { valid, chosenService };
}

filterSelect.addEventListener("change", renderServices);

incidentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const { valid, chosenService } = validateForm();
  if (!valid) {
    return;
  }

  serviceErrorEl.textContent = "";
  summaryErrorEl.textContent = "";
  feedbackEl.textContent = `Demo report accepted for ${chosenService}.`;
});

renderServices();

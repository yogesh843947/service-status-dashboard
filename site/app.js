
const RELEASE_VERSION = "Release v1";
 
const SERVICES = [
  {
    name: "Employee Portal",//code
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
 
const releaseBadgeEl = document.getElementById("release-badge");
const countOperationalEl = document.getElementById("count-operational");
const countDegradedEl = document.getElementById("count-degraded");
const countOutageEl = document.getElementById("count-outage");
const statusFilterEl = document.getElementById("status-filter");
const serviceRowsEl = document.getElementById("service-rows");
const incidentFormEl = document.getElementById("incident-form");
const serviceSelectEl = document.getElementById("service-select");
const incidentSummaryEl = document.getElementById("incident-summary");
const serviceErrorEl = document.getElementById("service-error");
const summaryErrorEl = document.getElementById("summary-error");
const formFeedbackEl = document.getElementById("form-feedback");
 
function getBadgeClass(status) {
  switch (status) {
    case "Operational":
      return "badge-operational";
    case "Degraded":
      return "badge-degraded";
    case "Outage":
      return "badge-outage";
    default:
      return "";
  }
}
 
function renderCounts(services) {
  const operational = services.filter((s) => s.status === "Operational").length;
  const degraded = services.filter((s) => s.status === "Degraded").length;
  const outage = services.filter((s) => s.status === "Outage").length;
 
  countOperationalEl.textContent = String(operational);
  countDegradedEl.textContent = String(degraded);
  countOutageEl.textContent = String(outage);
}
 
function renderServices(selectedStatus) {
  const filtered =
    selectedStatus === "All statuses"
      ? SERVICES
      : SERVICES.filter((service) => service.status === selectedStatus);
 
  serviceRowsEl.innerHTML = "";
 
  filtered.forEach((service) => {
    const tr = document.createElement("tr");
 
    const nameTd = document.createElement("td");
    nameTd.textContent = service.name;
 
    const statusTd = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = `badge ${getBadgeClass(service.status)}`;
    badge.textContent = service.status;
    statusTd.appendChild(badge);
 
    const updateTd = document.createElement("td");
    updateTd.textContent = service.update;
 
    tr.appendChild(nameTd);
    tr.appendChild(statusTd);
    tr.appendChild(updateTd);
    serviceRowsEl.appendChild(tr);
  });
}
 
function validateForm() {
  let isValid = true;
  serviceErrorEl.textContent = "";
  summaryErrorEl.textContent = "";
 
  const chosenService = serviceSelectEl.value;
  const validServices = SERVICES.map((s) => s.name);
 
  if (!chosenService || chosenService === "Select a service" || !validServices.includes(chosenService)) {
    serviceErrorEl.textContent = "Please select a valid service.";
    isValid = false;
  }
 
  const trimmedSummary = incidentSummaryEl.value.trim();
  if (trimmedSummary.length < 10 || trimmedSummary.length > 120) {
    summaryErrorEl.textContent = "Incident summary must be between 10 and 120 characters after trimming spaces.";
    isValid = false;
  }
 
  return isValid;
}
 
statusFilterEl.addEventListener("change", (event) => {
  renderServices(event.target.value);
});
 
incidentFormEl.addEventListener("submit", (event) => {
  event.preventDefault();
  formFeedbackEl.textContent = "";
 
  if (!validateForm()) {
    return;
  }
 
  const serviceName = serviceSelectEl.value;
  incidentSummaryEl.value = "";
  serviceErrorEl.textContent = "";
  summaryErrorEl.textContent = "";
  formFeedbackEl.textContent = `Demo report accepted for ${serviceName}.`;
});
 
releaseBadgeEl.textContent = RELEASE_VERSION;
renderCounts(SERVICES);
renderServices(statusFilterEl.value);

// Initial Data & Storage
const STORAGE_KEY = "blood_locator_data_v3";
const LOGIN_KEY = "blood_locator_admin_login";

const ADMIN_USER = "admin";
const ADMIN_PASS = "@1234";

const defaultData = {
 version: 1,
 centers: [
  {
    id: 1,
    name: "Huraymila General Hospital Blood Center",
    city: "Huraymila",
    address: "King Abdulaziz Rd, Huraymila",
    phone: "+966 11 526 1200",
    hours: "Sun - Thu: 8:00 AM - 4:00 PM",
    map: "https://maps.google.com/?q=Huraymila+General+Hospital"
  },
  {
    id: 2,
    name: "King Fahad Hospital Blood Bank",
    city: "Jeddah",
    address: "Al Andalus District, Jeddah",
    phone: "+966 12 660 6111",
    hours: "Sun - Thu: 8:00 AM - 8:00 PM",
    map: "https://maps.google.com/?q=King+Fahad+Hospital+Jeddah"
  },
  {
    id: 3,
    name: "Blood Donation Center at King Khalid University Hospital",
    city: "Riyadh",
    address: "Sheikh Hassan bin Abdullah Al-Sheikh, Riyadh",
    phone: "+966 9200 04071",
    hours: "Sunday, Tuesday–Thursday 8:00 AM–3:30 PM, and Monday 9:00 AM–3:30 PM",
    map: "https://maps.google.com/?q=King+Khalid+University+Hospital+Riyadh"
  },
  {
    id: 4,
    name: "Blood Bank at King Saud Medical City Hospital",
    city: "Riyadh",
    address: "JMHQ+6XV, Imam Abdulaziz bin Muhammad bin Saud Branch Road, Alishah, Al-Shumaisi, Riyadh 12746",
    phone: "+966 11 837 1777",
    hours: "Sunday–Thursday 8:00 AM–8:00 PM, and Friday and Saturday 11:00 AM–7:00 PM",
    map: "https://maps.google.com/?q=King+Saud+Medical+City+Riyadh"
  },
  {
    id: 5,
    name: "Dr. Sulaiman Al-Habib Hospital",
    city: "Jeddah",
    address: "M47C+2PQ, Al-Muhammadiyah, Jeddah 23618",
    phone: "+966 12 577 7777",
    hours: "From 9:00 AM to 7:00 PM",
    map: "https://maps.google.com/?q=Dr+Sulaiman+Al+Habib+Hospital+Jeddah"
  },
  {
    id: 6,
    name: "Blood Bank at King Fahad Specialist Hospital in Dammam",
    city: "Dammam",
    address: "Al-Muraykabat District, Othman bin Affan Street",
    phone: "+966 13 841 5389",
    hours: "Sunday - Thursday: 8:00 AM - 3:00 PM",
    map: "https://maps.google.com/?q=King+Fahad+Specialist+Hospital+Dammam"
  },
  {
    id: 7,
    name: "Dammi Center (1) – Abu Bakr Al-Siddiq Road",
    city: "Al-Qassim",
    address: "Abu Bakr Al Siddiq Road 7662 - Al Nahda District - Buraidah 52388 - 3717",
    phone: "+966 920015156",
    hours: "Daily from 4:00 PM to 9:00 PM",
    map: "https://maps.google.com/?q=Abu+Bakr+Al+Siddiq+Road+Buraidah"
  }
],
  
 requests: [
  { id: 101, centerId: 3, bloodType: "O+", urgency: "Normal", status: "Closed", date: "2026-12-01" },
  { id: 102, centerId: 3, bloodType: "B-", urgency: "Urgent", status: "Active", date: "2026-12-01" },
  { id: 103, centerId: 7, bloodType: "O-", urgency: "Normal", status: "Active", date: "2026-12-01" },
  { id: 104, centerId: 1, bloodType: "A-", urgency: "Normal", status: "Closed", date: "2026-12-01" },
  { id: 105, centerId: 7, bloodType: "A+", urgency: "Urgent", status: "Active", date: "2026-12-01" },
  { id: 106, centerId: 6, bloodType: "AB-", urgency: "Normal", status: "Closed", date: "2026-12-01" },
  { id: 107, centerId: 6, bloodType: "A-", urgency: "Urgent", status: "Active", date: "2026-12-01" },
  { id: 108, centerId: 5, bloodType: "B+", urgency: "Urgent", status: "Closed", date: "2026-12-01" },
  { id: 109, centerId: 5, bloodType: "B+", urgency: "Urgent", status: "Active", date: "2026-12-01" },
  { id: 110, centerId: 1, bloodType: "O+", urgency: "Urgent", status: "Active", date: "2026-12-01" },
  { id: 111, centerId: 4, bloodType: "A-", urgency: "Normal", status: "Active", date: "2026-12-01" },
  { id: 112, centerId: 2, bloodType: "B-", urgency: "Normal", status: "Active", date: "2026-12-01" },
  { id: 113, centerId: 1, bloodType: "AB-", urgency: "Normal", status: "Active", date: "2026-12-01" },
  { id: 114, centerId: 2, bloodType: "A+", urgency: "Urgent", status: "Active", date: "2026-12-01" },
  { id: 115, centerId: 1, bloodType: "O-", urgency: "Normal", status: "Active", date: "2026-12-01" },
  { id: 116, centerId: 2, bloodType: "B-", urgency: "Normal", status: "Active", date: "2026-12-01" },
  { id: 117, centerId: 1, bloodType: "AB+", urgency: "Urgent", status: "Closed", date: "2026-12-01" },
  { id: 118, centerId: 1, bloodType: "AB-", urgency: "Urgent", status: "Active", date: "2026-12-01" },
  { id: 119, centerId: 1, bloodType: "A+", urgency: "Normal", status: "Active", date: "2026-11-29" },
  { id: 120, centerId: 2, bloodType: "B-", urgency: "Urgent", status: "Closed", date: "2026-11-30" }
],
};
function cloneDefaults() {
  return JSON.parse(JSON.stringify(defaultData));
}
function loadData() {
  const defaults = cloneDefaults();
  const savedRaw = localStorage.getItem(STORAGE_KEY);

  if (!savedRaw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
    return defaults;
  }

  const saved = JSON.parse(savedRaw);
  const currentVer = saved.version || 0;
  const targetVer = defaults.version || 1;

  if (currentVer < targetVer) {
    const updated = {
      ...saved,
      version: targetVer,
      centers: defaults.centers,
      requests: defaults.requests
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  }

  return saved;
}
/*function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    const initial = cloneDefaults();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
    return initial;
  }
  return JSON.parse(saved);
}
function loadData() {
  const initial = cloneDefaults();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  return initial;
}*/

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function isLoggedIn() {
  return localStorage.getItem(LOGIN_KEY) === "true";
}

function updateLoginView() {
  const loginBox = document.getElementById("loginBox");
  const managementBox = document.getElementById("managementBox");
  if (!loginBox || !managementBox) return;

  if (isLoggedIn()) {
    loginBox.style.display = "none";
    managementBox.style.display = "block";
  } else {
    loginBox.style.display = "block";
    managementBox.style.display = "none";
  }
}

let state = loadData();

// Navigation Tabs
document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".section").forEach((s) => s.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
    renderAll();
  });
});

// Login & Logout
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const user = document.getElementById("loginUser").value.trim();
  const pass = document.getElementById("loginPass").value.trim();
  const msg = document.getElementById("loginMsg");
 
if (!/^[A-Za-z\u0600-\u06FF]+$/.test(user) || !/^(?=.*@)[0-9@]+$/.test(pass)) {
    msg.textContent = "Username: letters only. Password: numbers & @ only.";
    return;
  }

  localStorage.setItem(LOGIN_KEY, "true");
  msg.textContent = "";
  e.target.reset();
  renderAll();
});
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem(LOGIN_KEY);
  renderAll();
});
// Render Functions
function populateCityFilter() {
  const citySelect = document.getElementById("cityFilter");
  const currentVal = citySelect.value;
  const cities = [...new Set(state.centers.map((c) => c.city))].sort();
  citySelect.innerHTML =
    `<option value="">All Cities</option>` +
    cities.map((city) => `<option value="${escapeHtml(city)}">${escapeHtml(city)}</option>`).join("");
  citySelect.value = cities.includes(currentVal) ? currentVal : "";
}

function renderCenters() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const city = document.getElementById("cityFilter").value;

  const filtered = state.centers.filter((center) => {
    const matchesText =
      center.name.toLowerCase().includes(query) ||
      center.address.toLowerCase().includes(query) ||
      center.city.toLowerCase().includes(query);
    const matchesCity = !city || center.city === city;
    return matchesText && matchesCity;
  });

  const grid = document.getElementById("centersGrid");
  if (!filtered.length) {
    grid.innerHTML = `<div class="card"><p class="meta">No matching blood donation centers found.</p></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((center) => {
      const activeReqs = state.requests.filter(
        (r) => r.centerId === center.id && r.status === "Active"
      );
      const reqText = activeReqs.length
        ? activeReqs.map((r) => `${r.bloodType} (${r.urgency})`).join(", ")
        : "No active requests";

      return `
        <div class="card">
          <div>
            <h3>${escapeHtml(center.name)}</h3>
            <p class="meta"><strong>City:</strong> ${escapeHtml(center.city)}</p>
            <p class="meta"><strong>Address:</strong> ${escapeHtml(center.address)}</p>
            <p class="meta"><strong>Phone:</strong> ${escapeHtml(center.phone)}</p>
            <p class="meta"><strong>Working Hours:</strong> ${escapeHtml(center.hours)}</p>
            <p class="meta"><strong>Requests:</strong> ${escapeHtml(reqText)}</p>
          </div>
          <div class="card-actions">
            <button class="btn btn-sm" onclick="openCenterModal(${center.id})">View Details</button>
            ${
              center.map
                ? `<a class="btn btn-outline btn-sm" href="${escapeAttr(center.map)}" target="_blank">Open Map</a>`
                : ""
            }
          </div>
        </div>
      `;
    })
    .join("");
}

function renderRequests() {
  const tbody = document.getElementById("requestsTableBody");
  const bloodFilterEl = document.getElementById("reqBloodFilter");
  const selectedBlood = bloodFilterEl ? bloodFilterEl.value : "";

  const filteredRequests = state.requests.filter((req) => {
    return !selectedBlood || req.bloodType === selectedBlood;
  });

  if (!filteredRequests.length) {
    tbody.innerHTML = `<tr><td colspan="6">No matching donation requests found.</td></tr>`;
    return;
  }

  tbody.innerHTML = filteredRequests
    .map((req) => {
      const center = state.centers.find((c) => c.id === req.centerId);
      const badgeClass = req.status === "Closed" ? "badge-closed" : "badge-active";

      return `
        <tr>
          <td>${escapeHtml(center ? center.name : "Unknown Center")}</td>
          <td>${escapeHtml(center ? center.city : "-")}</td>
          <td><strong>${escapeHtml(req.bloodType)}</strong></td>
          <td>${escapeHtml(req.urgency)}</td>
          <td><span class="badge ${badgeClass}">${escapeHtml(req.status)}</span></td>
          <td>${escapeHtml(req.date)}</td>
        </tr>
      `;
    })
    .join("");
}

function renderManageTab() {
  updateLoginView();
  if (!isLoggedIn()) return;

  const select = document.getElementById("requestCenterSelect");
  select.innerHTML = state.centers
    .map((c) => `<option value="${c.id}">${escapeHtml(c.name)} (${escapeHtml(c.city)})</option>`)
    .join("");

  const centersBody = document.getElementById("manageCentersBody");
  centersBody.innerHTML = state.centers
    .map(
      (c) => `
      <tr>
        <td>${escapeHtml(c.name)}</td>
        <td>${escapeHtml(c.city)}</td>
        <td>${escapeHtml(c.phone)}</td>
        <td>
          <div class="card-actions" style="margin-top:0;">
            <button class="btn btn-outline btn-sm" onclick="startEditCenter(${c.id})">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteCenter(${c.id})">Delete</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");

  const reqBody = document.getElementById("manageRequestsBody");
  if (!state.requests.length) {
    reqBody.innerHTML = `<tr><td colspan="5">No donation requests available.</td></tr>`;
    return;
  }

  reqBody.innerHTML = state.requests
    .map((r) => {
      const center = state.centers.find((c) => c.id === r.centerId);
      return `
        <tr>
          <td>${escapeHtml(center ? center.name : "Unknown Center")}</td>
          <td><strong>${escapeHtml(r.bloodType)}</strong></td>
          <td>${escapeHtml(r.urgency)}</td>
          <td>${escapeHtml(r.status)}</td>
          <td>
            ${
              r.status === "Active"
                ? `<button class="btn btn-outline btn-sm" onclick="closeRequest(${r.id})">Close Request</button>`
                : `<span class="meta">Closed</span>`
            }
          </td>
        </tr>
      `;
    })
    .join("");
}

// Modal & Management Actions
window.openCenterModal = function (id) {
  const center = state.centers.find((c) => c.id === id);
  if (!center) return;
  const activeReqs = state.requests.filter((r) => r.centerId === id && r.status === "Active");

  document.getElementById("modalTitle").textContent = center.name;
  document.getElementById("modalBody").innerHTML = `
    <p class="meta"><strong>City:</strong> ${escapeHtml(center.city)}</p>
    <p class="meta"><strong>Address:</strong> ${escapeHtml(center.address)}</p>
    <p class="meta"><strong>Phone:</strong> ${escapeHtml(center.phone)}</p>
    <p class="meta"><strong>Working Hours:</strong> ${escapeHtml(center.hours)}</p>
    <p class="meta"><strong>Active Requests:</strong> ${
      activeReqs.length ? activeReqs.map((r) => `${r.bloodType} (${r.urgency})`).join(", ") : "None"
    }</p>
    <div class="card-actions" style="margin-top: 16px;">
      ${
        center.map
          ? `<a class="btn btn-sm" href="${escapeAttr(center.map)}" target="_blank">View Location on Map</a>`
          : ""
      }
      <button class="btn btn-outline btn-sm" onclick="closeModal()">Close</button>
    </div>
  `;
  document.getElementById("detailsModal").classList.add("open");
};

window.closeModal = function () {
  document.getElementById("detailsModal").classList.remove("open");
};

window.startEditCenter = function (id) {
  const center = state.centers.find((c) => c.id === id);
  if (!center) return;
  document.getElementById("editCenterId").value = center.id;
  document.getElementById("centerName").value = center.name;
  document.getElementById("centerCity").value = center.city;
  document.getElementById("centerAddress").value = center.address;
  document.getElementById("centerPhone").value = center.phone;
  document.getElementById("centerHours").value = center.hours;
  document.getElementById("centerMap").value = center.map || "";
  document.getElementById("centerFormTitle").textContent = "Edit Donation Center";
  document.getElementById("centerSubmitBtn").textContent = "Update Center";
  document.getElementById("cancelEditBtn").style.display = "inline-flex";
};

function resetCenterForm() {
  document.getElementById("centerForm").reset();
  document.getElementById("editCenterId").value = "";
  document.getElementById("centerFormTitle").textContent = "Add New Donation Center";
  document.getElementById("centerSubmitBtn").textContent = "Save Center";
  document.getElementById("cancelEditBtn").style.display = "none";
}

window.deleteCenter = function (id) {
  state.centers = state.centers.filter((c) => c.id !== id);
  state.requests = state.requests.filter((r) => r.centerId !== id);
  saveData(state);
  renderAll();
};

window.closeRequest = function (id) {
  const req = state.requests.find((r) => r.id === id);
  if (req) {
    req.status = "Closed";
    saveData(state);
    renderAll();
  }
};

// Event Listeners & Helpers
document.getElementById("centerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const editId = Number(document.getElementById("editCenterId").value);
  const payload = {
    name: document.getElementById("centerName").value.trim(),
    city: document.getElementById("centerCity").value.trim(),
    address: document.getElementById("centerAddress").value.trim(),
    phone: document.getElementById("centerPhone").value.trim(),
    hours: document.getElementById("centerHours").value.trim(),
    map: document.getElementById("centerMap").value.trim()
  };

  if (editId) {
    state.centers = state.centers.map((c) => (c.id === editId ? { ...c, ...payload } : c));
    alert("Donation center updated successfully.");
  } else {
    state.centers.push({ id: Date.now(), ...payload });
    alert("Donation center added successfully.");
  }

  saveData(state);
  resetCenterForm();
  renderAll();
});

document.getElementById("cancelEditBtn").addEventListener("click", resetCenterForm);

document.getElementById("addRequestForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const newReq = {
    id: Date.now(),
    centerId: Number(document.getElementById("requestCenterSelect").value),
    bloodType: document.getElementById("requestBloodType").value,
    urgency: document.getElementById("requestUrgency").value,
    status: "Active",
    date: new Date().toISOString().slice(0, 10)
  };
  state.requests.unshift(newReq);
  saveData(state);
  e.target.reset();
  renderAll();
  alert("Donation request saved successfully.");
});

document.getElementById("searchInput").addEventListener("input", renderCenters);
document.getElementById("cityFilter").addEventListener("change", renderCenters);
document.getElementById("resetFiltersBtn").addEventListener("click", () => {
  document.getElementById("searchInput").value = "";
  document.getElementById("cityFilter").value = "";
  renderCenters();
});
document.getElementById("searchInput").addEventListener("input", renderCenters);
document.getElementById("cityFilter").addEventListener("change", renderCenters);

document.getElementById("resetFiltersBtn").addEventListener("click", () => {
  document.getElementById("searchInput").value = "";
  document.getElementById("cityFilter").value = "";
  renderCenters();
});

document.getElementById("reqBloodFilter")?.addEventListener("change", renderRequests);
document.getElementById("resetReqFiltersBtn")?.addEventListener("click", () => {
  if (document.getElementById("reqBloodFilter")) {
    document.getElementById("reqBloodFilter").value = "";
  }
  renderRequests();
});

document.getElementById("restoreDefaultsBtn").addEventListener("click", () => {
  state = cloneDefaults();
  saveData(state);
  resetCenterForm();
  renderAll();
});

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("detailsModal").addEventListener("click", (e) => {
  if (e.target.id === "detailsModal") closeModal();
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str) {
  return String(str).replace(/"/g, "&quot;");
}

function renderAll() {
  populateCityFilter();
  renderCenters();
  renderRequests();
  renderManageTab();
}

renderAll();

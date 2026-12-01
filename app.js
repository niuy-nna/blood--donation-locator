// Initial Data & Storage
const STORAGE_KEY = "blood_locator_data_v4";
const LOGIN_KEY = "blood_locator_admin_login";
const LANG_KEY = "blood_locator_lang";

const translations = {
  en: {
    langBtn: "العربية",
    brandName: "Blood Donation & Centers Locator",
    tabCenters: "Donation Centers",
    tabRequests: "Donation Requests",
    tabInfo: "Donation Information",
    tabManage: "Center Management",
    searchPlaceholder: "Search by center name or address...",
    allCities: "All Cities",
    resetSearch: "Reset Search",
    noMatchingCenters: "No matching blood donation centers found.",
    labelCityCard: "City:",
    labelAddressCard: "Address:",
    labelPhoneCard: "Phone:",
    labelHoursCard: "Working Hours:",
    labelRequestsCard: "Requests:",
    labelActiveRequestsModal: "Active Requests:",
    noActiveRequests: "No active requests",
    noneText: "None",
    btnViewDetails: "View Details",
    btnOpenMap: "Open Map",
    btnViewOnMap: "View Location on Map",
    btnClose: "Close",
    publishedRequestsTitle: "Published Blood Donation Requests",
    noRequests: "No donation requests available.",
    unknownCenter: "Unknown Center",
    thCenter: "Center",
    thCity: "City",
    thBloodType: "Blood Type",
    thUrgency: "Urgency",
    thStatus: "Status",
    thDate: "Date",
    thCenterName: "Center Name",
    thPhone: "Phone",
    thActions: "Actions",
    thAction: "Action",
    statusActive: "Active",
    statusClosed: "Closed",
    urgencyNormal: "Normal",
    urgencyUrgent: "Urgent",
    btnCloseRequest: "Close Request",
    btnEdit: "Edit",
    btnDelete: "Delete",
    infoTitle: "Blood Donation Information & Preparation",
    eligibilityTitle: "Basic Donor Eligibility",
    elig1: "Be generally healthy and feeling well on the day of donation.",
    elig2: "Meet the minimum age and weight requirements set by the donation center.",
    elig3: "Bring a valid national ID or official identification document.",
    prepTitle: "Before & After Donation",
    prep1: "Drink plenty of water and have a light, healthy meal before donating.",
    prep2: "Avoid heavy physical exercise immediately after donating blood.",
    prep3: "Rest briefly and follow the center staff instructions after donation.",
    adminLoginTitle: "Admin Login",
    adminLoginDesc: "Enter any username and a password containing '@' with numbers or symbols to open Center Management.",
    labelUsername: "Username",
    labelPassword: "Password",
    btnLogin: "Login",
    btnLogout: "Logout",
    msgMissingUser: "Please enter a username.",
    msgInvalidPass: "Password must include '@' along with numbers or symbols.",
    addCenterTitle: "Add New Donation Center",
    editCenterTitle: "Edit Donation Center",
    labelCenterName: "Center Name",
    labelCity: "City",
    labelAddress: "Address",
    labelPhone: "Phone Number",
    labelHours: "Working Hours",
    labelMap: "Map Link (Optional)",
    btnSaveCenter: "Save Center",
    btnUpdateCenter: "Update Center",
    btnCancelEdit: "Cancel Edit",
    publishReqTitle: "Publish Donation Request",
    labelSelectCenter: "Select Center",
    labelBloodType: "Blood Type",
    labelUrgency: "Urgency Level",
    btnSaveRequest: "Save Request",
    manageCentersHeading: "Manage Donation Centers",
    manageRequestsHeading: "Manage Donation Requests",
    btnResetData: "Reset Sample Data",
    alertCenterUpdated: "Donation center updated successfully.",
    alertCenterAdded: "Donation center added successfully.",
    alertRequestSaved: "Donation request saved successfully.",
    footerEmailLabel: "Email:",
    footerPhoneLabel: "Phone:",
    footerLocationLabel: "Location:",
    footerCityValue: "Riyadh"
  },
  ar: {
    langBtn: "English",
    brandName: "دليل مراكز التبرع بالدم",
    tabCenters: "مراكز التبرع",
    tabRequests: "طلبات التبرع",
    tabInfo: "معلومات التبرع",
    tabManage: "إدارة المراكز",
    searchPlaceholder: "ابحث باسم المركز أو العنوان...",
    allCities: "جميع المدن",
    resetSearch: "إعادة البحث",
    noMatchingCenters: "لا توجد مراكز تبرع مطابقة لبحثك.",
    labelCityCard: "المدينة:",
    labelAddressCard: "العنوان:",
    labelPhoneCard: "الهاتف:",
    labelHoursCard: "ساعات العمل:",
    labelRequestsCard: "الطلبات:",
    labelActiveRequestsModal: "الطلبات النشطة:",
    noActiveRequests: "لا توجد طلبات نشطة",
    noneText: "لا يوجد",
    btnViewDetails: "عرض التفاصيل",
    btnOpenMap: "فتح الخريطة",
    btnViewOnMap: "عرض الموقع على الخريطة",
    btnClose: "إغلاق",
    publishedRequestsTitle: "طلبات التبرع بالدم المنشورة",
    noRequests: "لا توجد طلبات تبرع متاحة.",
    unknownCenter: "مركز غير معروف",
    thCenter: "المركز",
    thCity: "المدينة",
    thBloodType: "فصيلة الدم",
    thUrgency: "الأهمية",
    thStatus: "الحالة",
    thDate: "التاريخ",
    thCenterName: "اسم المركز",
    thPhone: "الهاتف",
    thActions: "الإجراءات",
    thAction: "إجراء",
    statusActive: "نشط",
    statusClosed: "مغلق",
    urgencyNormal: "عادي",
    urgencyUrgent: "عاجل",
    btnCloseRequest: "إغلاق الطلب",
    btnEdit: "تعديل",
    btnDelete: "حذف",
    infoTitle: "معلومات التبرع بالدم والاستعداد له",
    eligibilityTitle: "الشروط الأساسية للتبرع",
    elig1: "أن يكون المتبرع بصحة جيدة ويشعر بحالة جيدة يوم التبرع.",
    elig2: "استيفاء الحد الأدنى للعمر والوزن المعتمد في مركز التبرع.",
    elig3: "إحضار هوية وطنية سارية أو وثيقة تعريف رسمية.",
    prepTitle: "قبل التبرع وبعده",
    prep1: "شرب كمية كافية من الماء وتناول وجبة خفيفة وصحية قبل التبرع.",
    prep2: "تجنب المجهود البدني الشاق مباشرة بعد التبرع بالدم.",
    prep3: "الراحة لفترة قصيرة واتباع تعليمات طاقم المركز بعد التبرع.",
    adminLoginTitle: "تسجيل دخول المشرف",
    adminLoginDesc: "أدخل أي اسم مستخدم وكلمة مرور تحتوي على '@' مع أرقام أو رموز لفتح إدارة المراكز.",
    labelUsername: "اسم المستخدم",
    labelPassword: "كلمة المرور",
    btnLogin: "دخول",
    btnLogout: "تسجيل الخروج",
    msgMissingUser: "يرجى إدخال اسم المستخدم.",
    msgInvalidPass: "يجب أن تحتوي كلمة المرور على '@' مع أرقام أو رموز.",
    addCenterTitle: "إضافة مركز تبرع جديد",
    editCenterTitle: "تعديل مركز التبرع",
    labelCenterName: "اسم المركز",
    labelCity: "المدينة",
    labelAddress: "العنوان",
    labelPhone: "رقم الهاتف",
    labelHours: "ساعات العمل",
    labelMap: "رابط الخريطة (اختياري)",
    btnSaveCenter: "حفظ المركز",
    btnUpdateCenter: "تحديث المركز",
    btnCancelEdit: "إلغاء التعديل",
    publishReqTitle: "نشر طلب تبرع",
    labelSelectCenter: "اختر المركز",
    labelBloodType: "فصيلة الدم",
    labelUrgency: "مستوى الأهمية",
    btnSaveRequest: "حفظ الطلب",
    manageCentersHeading: "إدارة مراكز التبرع",
    manageRequestsHeading: "إدارة طلبات التبرع",
    btnResetData: "استعادة البيانات الافتراضية",
    alertCenterUpdated: "تم تحديث بيانات المركز بنجاح.",
    alertCenterAdded: "تم إضافة المركز بنجاح.",
    alertRequestSaved: "تم حفظ طلب التبرع بنجاح.",
    footerEmailLabel: "البريد الإلكتروني:",
    footerPhoneLabel: "رقم التواصل:",
    footerLocationLabel: "الموقع:",
    footerCityValue: "الرياض"
  }
};

const cityArabicMap = {
  "Huraymila": "حريملاء",
  "Jeddah": "جدة",
  "Riyadh": "الرياض",
  "Dammam": "الدمام",
  "Al-Qassim": "القصيم"
};

const centerArabicMap = {
  1: {
    name: "مركز التبرع بالدم بمستشفى حريملاء العام",
    address: "طريق الملك عبدالعزيز، حريملاء",
    hours: "الأحد - الخميس: 8:00 ص - 4:00 م"
  },
  2: {
    name: "بنك الدم بمستشفى الملك فهد العام بجدة",
    address: "حي الأندلس، جدة",
    hours: "الأحد - الخميس: 8:00 ص - 8:00 م"
  },
  3: {
    name: "مركز التبرع بالدم بمستشفى الملك خالد الجامعي",
    address: "الشيخ حسن بن عبدالله آل الشيخ، الرياض",
    hours: "الأحد، الثلاثاء - الخميس 8:00 ص - 3:30 م، والاثنين 9:00 ص - 3:30 م"
  },
  4: {
    name: "بنك الدم بمدينة الملك سعود الطبية",
    address: "طريق الإمام عبدالعزيز بن محمد بن سعود الفرعي، العليشة، الشميسي، الرياض 12746",
    hours: "الأحد - الخميس 8:00 ص - 8:00 م، والجمعة والسبت 11:00 ص - 7:00 م"
  },
  5: {
    name: "مستشفى الدكتور سليمان الحبيب – المحمدية",
    address: "حي المحمدية، جدة 23618",
    hours: "من 9:00 ص إلى 7:00 م"
  },
  6: {
    name: "بنك الدم بمستشفى الملك فهد التخصصي بالدمام",
    address: "حي المريكبات، شارع عثمان بن عفان، الدمام",
    hours: "الأحد - الخميس: 8:00 ص - 3:00 م"
  },
  7: {
    name: "مركز دمي (1) – طريق أبي بكر الصديق",
    address: "طريق أبي بكر الصديق 7662 - حي النهضة - بريدة 52388 - 3717",
    hours: "يومياً من 4:00 م إلى 9:00 م"
  }
};

let currentLang = localStorage.getItem(LANG_KEY) || "en";

function t(key) {
  return (translations[currentLang] && translations[currentLang][key]) || translations.en[key] || key;
}

function localizeCity(city) {
  if (currentLang === "ar" && cityArabicMap[city]) return cityArabicMap[city];
  return city;
}

function localizeCenter(center) {
  if (currentLang === "ar" && centerArabicMap[center.id]) {
    return {
      ...center,
      name: centerArabicMap[center.id].name,
      address: centerArabicMap[center.id].address,
      hours: centerArabicMap[center.id].hours
    };
  }
  return center;
}

function localizeUrgency(urgency) {
  if (urgency === "Urgent") return t("urgencyUrgent");
  return t("urgencyNormal");
}

function localizeStatus(status) {
  if (status === "Closed") return t("statusClosed");
  return t("statusActive");
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  document.getElementById("langToggleBtn").textContent = t("langBtn");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  document.getElementById("searchInput").placeholder = t("searchPlaceholder");

  const isEditing = Boolean(document.getElementById("editCenterId").value);
  document.getElementById("centerFormTitle").textContent = isEditing
    ? t("editCenterTitle")
    : t("addCenterTitle");
  document.getElementById("centerSubmitBtn").textContent = isEditing
    ? t("btnUpdateCenter")
    : t("btnSaveCenter");
}

const defaultData = {
  centers: [
    {
      id: 1,
      name: "Huraymila General Hospital Blood Center",
      city: "Huraymila",
      address: "King Abdulaziz Rd, Huraymila",
      phone: "+966 11 526 1200",
      hours: "Sun - Thu: 8:00 AM - 4:00 PM",
      map: "https://maps.google.com/?q=Huraymila+General+Hospital+Blood+Center"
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
      hours: "Sunday, Tuesday-Thursday 8:00 AM-3:30 PM, and Monday 9:00 AM-3:30 PM",
      map: "https://maps.google.com/?q=King+Khalid+University+Hospital+Riyadh"
    },
    {
      id: 4,
      name: "Blood Bank at King Saud Medical City Hospital",
      city: "Riyadh",
      address: "JMHQ+6XV, Imam Abdulaziz bin Muhammad bin Saud Branch Rd, Alishah, Al Shumaisi, Riyadh 12746",
      phone: "+966 11 837 1777",
      hours: "Sunday-Thursday 8:00 AM-8:00 PM, and Friday and Saturday 11:00 AM-7:00 PM",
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
      map: "https://maps.google.com/?q=Dammi+Center+Buraidah+Al+Qassim"
    }
  ],
  requests: [
    { id: 101, centerId: 1, bloodType: "O+", urgency: "Urgent", status: "Active", date: "2026-11-28" },
    { id: 102, centerId: 1, bloodType: "AB-", urgency: "Normal", status: "Active", date: "2026-11-28" },
    { id: 103, centerId: 1, bloodType: "O-", urgency: "Normal", status: "Active", date: "2026-11-28" },
    { id: 104, centerId: 1, bloodType: "AB-", urgency: "Urgent", status: "Active", date: "2026-11-28" },
    { id: 105, centerId: 1, bloodType: "A+", urgency: "Normal", status: "Active", date: "2026-11-28" },
    { id: 106, centerId: 2, bloodType: "B-", urgency: "Normal", status: "Active", date: "2026-11-29" },
    { id: 107, centerId: 2, bloodType: "A+", urgency: "Urgent", status: "Active", date: "2026-11-29" },
    { id: 108, centerId: 2, bloodType: "B-", urgency: "Normal", status: "Active", date: "2026-11-29" },
    { id: 109, centerId: 3, bloodType: "O+", urgency: "Normal", status: "Active", date: "2026-11-29" },
    { id: 110, centerId: 3, bloodType: "B-", urgency: "Urgent", status: "Active", date: "2026-11-29" },
    { id: 111, centerId: 4, bloodType: "A-", urgency: "Normal", status: "Active", date: "2026-11-30" },
    { id: 112, centerId: 5, bloodType: "B+", urgency: "Urgent", status: "Active", date: "2026-11-30" },
    { id: 113, centerId: 6, bloodType: "A-", urgency: "Urgent", status: "Active", date: "2026-11-30" },
    { id: 114, centerId: 7, bloodType: "O-", urgency: "Normal", status: "Active", date: "2026-11-30" },
    { id: 115, centerId: 7, bloodType: "A+", urgency: "Urgent", status: "Active", date: "2026-11-30" }
  ]
};

function cloneDefaults() {
  return JSON.parse(JSON.stringify(defaultData));
}

function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    const initial = cloneDefaults();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
    return initial;
  }
  return JSON.parse(saved);
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function isLoggedIn() {
  return Boolean(localStorage.getItem(LOGIN_KEY));
}

function isValidAdminPassword(pass) {
  return /@/.test(pass) && pass.trim().length >= 2;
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

document.getElementById("langToggleBtn").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "ar" : "en";
  localStorage.setItem(LANG_KEY, currentLang);
  renderAll();
});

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
  const pass = document.getElementById("loginPass").value;
  const msg = document.getElementById("loginMsg");

  if (!user) {
    msg.textContent = t("msgMissingUser");
  } else if (!isValidAdminPassword(pass)) {
    msg.textContent = t("msgInvalidPass");
  } else {
    localStorage.setItem(LOGIN_KEY, user);
    msg.textContent = "";
    e.target.reset();
    renderAll();
  }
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
    `<option value="">${escapeHtml(t("allCities"))}</option>` +
    cities
      .map(
        (city) =>
          `<option value="${escapeHtml(city)}">${escapeHtml(localizeCity(city))}</option>`
      )
      .join("");
  citySelect.value = cities.includes(currentVal) ? currentVal : "";
}

function renderCenters() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const city = document.getElementById("cityFilter").value;

  const filtered = state.centers.filter((center) => {
    const localized = localizeCenter(center);
    const localizedCity = localizeCity(center.city);
    const matchesText =
      center.name.toLowerCase().includes(query) ||
      center.address.toLowerCase().includes(query) ||
      center.city.toLowerCase().includes(query) ||
      localized.name.toLowerCase().includes(query) ||
      localized.address.toLowerCase().includes(query) ||
      localizedCity.toLowerCase().includes(query);
    const matchesCity = !city || center.city === city;
    return matchesText && matchesCity;
  });

  const grid = document.getElementById("centersGrid");
  if (!filtered.length) {
    grid.innerHTML = `<div class="card"><p class="meta">${escapeHtml(t("noMatchingCenters"))}</p></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((rawCenter) => {
      const center = localizeCenter(rawCenter);
      const activeReqs = state.requests.filter(
        (r) => r.centerId === center.id && r.status === "Active"
      );
      const reqText = activeReqs.length
        ? activeReqs.map((r) => `${r.bloodType} (${localizeUrgency(r.urgency)})`).join(", ")
        : t("noActiveRequests");

      return `
        <div class="card">
          <div>
            <h3>${escapeHtml(center.name)}</h3>
            <p class="meta"><strong>${escapeHtml(t("labelCityCard"))}</strong> ${escapeHtml(localizeCity(center.city))}</p>
            <p class="meta"><strong>${escapeHtml(t("labelAddressCard"))}</strong> ${escapeHtml(center.address)}</p>
            <p class="meta"><strong>${escapeHtml(t("labelPhoneCard"))}</strong> ${escapeHtml(center.phone)}</p>
            <p class="meta"><strong>${escapeHtml(t("labelHoursCard"))}</strong> ${escapeHtml(center.hours)}</p>
            <p class="meta"><strong>${escapeHtml(t("labelRequestsCard"))}</strong> ${escapeHtml(reqText)}</p>
          </div>
          <div class="card-actions">
            <button class="btn btn-sm" type="button" onclick="openCenterModal(${center.id})">${escapeHtml(t("btnViewDetails"))}</button>
            ${
              center.map
                ? `<a class="btn btn-outline btn-sm" href="${escapeAttr(center.map)}" target="_blank">${escapeHtml(t("btnOpenMap"))}</a>`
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
  if (!state.requests.length) {
    tbody.innerHTML = `<tr><td colspan="6">${escapeHtml(t("noRequests"))}</td></tr>`;
    return;
  }

  tbody.innerHTML = state.requests
    .map((req) => {
      const rawCenter = state.centers.find((c) => c.id === req.centerId);
      const center = rawCenter ? localizeCenter(rawCenter) : null;
      const badgeClass = req.status === "Closed" ? "badge-closed" : "badge-active";

      return `
        <tr>
          <td>${escapeHtml(center ? center.name : t("unknownCenter"))}</td>
          <td>${escapeHtml(center ? localizeCity(center.city) : "-")}</td>
          <td><strong>${escapeHtml(req.bloodType)}</strong></td>
          <td>${escapeHtml(localizeUrgency(req.urgency))}</td>
          <td><span class="badge ${badgeClass}">${escapeHtml(localizeStatus(req.status))}</span></td>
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
    .map((rawC) => {
      const c = localizeCenter(rawC);
      return `<option value="${rawC.id}">${escapeHtml(c.name)} (${escapeHtml(localizeCity(rawC.city))})</option>`;
    })
    .join("");

  const centersBody = document.getElementById("manageCentersBody");
  centersBody.innerHTML = state.centers
    .map((rawC) => {
      const c = localizeCenter(rawC);
      return `
      <tr>
        <td>${escapeHtml(c.name)}</td>
        <td>${escapeHtml(localizeCity(c.city))}</td>
        <td>${escapeHtml(c.phone)}</td>
        <td>
          <div class="card-actions" style="margin-top:0;">
            <button class="btn btn-outline btn-sm" type="button" onclick="startEditCenter(${rawC.id})">${escapeHtml(t("btnEdit"))}</button>
            <button class="btn btn-danger btn-sm" type="button" onclick="deleteCenter(${rawC.id})">${escapeHtml(t("btnDelete"))}</button>
          </div>
        </td>
      </tr>
    `;
    })
    .join("");

  const reqBody = document.getElementById("manageRequestsBody");
  if (!state.requests.length) {
    reqBody.innerHTML = `<tr><td colspan="5">${escapeHtml(t("noRequests"))}</td></tr>`;
    return;
  }

  reqBody.innerHTML = state.requests
    .map((r) => {
      const rawCenter = state.centers.find((c) => c.id === r.centerId);
      const center = rawCenter ? localizeCenter(rawCenter) : null;
      return `
        <tr>
          <td>${escapeHtml(center ? center.name : t("unknownCenter"))}</td>
          <td><strong>${escapeHtml(r.bloodType)}</strong></td>
          <td>${escapeHtml(localizeUrgency(r.urgency))}</td>
          <td>${escapeHtml(localizeStatus(r.status))}</td>
          <td>
            ${
              r.status === "Active"
                ? `<button class="btn btn-outline btn-sm" type="button" onclick="closeRequest(${r.id})">${escapeHtml(t("btnCloseRequest"))}</button>`
                : `<span class="meta">${escapeHtml(t("statusClosed"))}</span>`
            }
          </td>
        </tr>
      `;
    })
    .join("");
}

// Modal & Management Actions
window.openCenterModal = function (id) {
  const rawCenter = state.centers.find((c) => c.id === id);
  if (!rawCenter) return;
  const center = localizeCenter(rawCenter);
  const activeReqs = state.requests.filter((r) => r.centerId === id && r.status === "Active");

  document.getElementById("modalTitle").textContent = center.name;
  document.getElementById("modalBody").innerHTML = `
    <p class="meta"><strong>${escapeHtml(t("labelCityCard"))}</strong> ${escapeHtml(localizeCity(center.city))}</p>
    <p class="meta"><strong>${escapeHtml(t("labelAddressCard"))}</strong> ${escapeHtml(center.address)}</p>
    <p class="meta"><strong>${escapeHtml(t("labelPhoneCard"))}</strong> ${escapeHtml(center.phone)}</p>
    <p class="meta"><strong>${escapeHtml(t("labelHoursCard"))}</strong> ${escapeHtml(center.hours)}</p>
    <p class="meta"><strong>${escapeHtml(t("labelActiveRequestsModal"))}</strong> ${
      activeReqs.length
        ? activeReqs.map((r) => `${r.bloodType} (${localizeUrgency(r.urgency)})`).join(", ")
        : escapeHtml(t("noneText"))
    }</p>
    <div class="card-actions" style="margin-top: 16px;">
      ${
        center.map
          ? `<a class="btn btn-sm" href="${escapeAttr(center.map)}" target="_blank">${escapeHtml(t("btnViewOnMap"))}</a>`
          : ""
      }
      <button class="btn btn-outline btn-sm" type="button" onclick="closeModal()">${escapeHtml(t("btnClose"))}</button>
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
  document.getElementById("centerFormTitle").textContent = t("editCenterTitle");
  document.getElementById("centerSubmitBtn").textContent = t("btnUpdateCenter");
  document.getElementById("cancelEditBtn").style.display = "inline-flex";
};

function resetCenterForm() {
  document.getElementById("centerForm").reset();
  document.getElementById("editCenterId").value = "";
  document.getElementById("centerFormTitle").textContent = t("addCenterTitle");
  document.getElementById("centerSubmitBtn").textContent = t("btnSaveCenter");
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
    alert(t("alertCenterUpdated"));
  } else {
    state.centers.push({ id: Date.now(), ...payload });
    alert(t("alertCenterAdded"));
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
  alert(t("alertRequestSaved"));
});

document.getElementById("searchInput").addEventListener("input", renderCenters);
document.getElementById("cityFilter").addEventListener("change", renderCenters);

document.getElementById("resetFiltersBtn").addEventListener("click", () => {
  document.getElementById("searchInput").value = "";
  document.getElementById("cityFilter").value = "";
  renderCenters();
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
  applyLanguage();
  populateCityFilter();
  renderCenters();
  renderRequests();
  renderManageTab();
}

renderAll();
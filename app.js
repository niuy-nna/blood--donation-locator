// ==========================================
// 1. Initial Data & Storage Configuration
// ==========================================
const STORAGE_KEY = "blood_locator_data_v4";
const LOGIN_KEY = "blood_locator_admin_login";
const LANG_KEY = "blood_locator_lang";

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
    { id: 112, centerId: 5,
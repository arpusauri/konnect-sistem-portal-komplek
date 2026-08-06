import { useState } from "react";
import Home from "./components/Home";
import Report from "./components/Report";
import Admin from "./components/Admin";
import logoConnect from "/assets/images/logo-konnect.jpeg";

// 1. Initial Data Issues
const INITIAL_ISSUES = [
  {
    id: 1,
    title: "Jalan Blok C Rusak",
    description:
      "Ada lubang besar di jalan depan rumah no 45-47, sudah seminggu dan membahayakan",
    location: "Blok C, Jalan Utama",
    photo: "https://placehold.co/300?text=Jalan+Rusak",
    status: "in-progress",
    reportedBy: "Pak Budi (Rumah C-45)",
    createdAt: "2026-08-01T10:30:00",
    updatedAt: "2026-08-04T14:20:00",
  },
  {
    id: 2,
    title: "Lampu Taman Mati",
    description:
      "Lampu di taman bermain sudah 3 hari tidak menyala, gelapan malam hari",
    location: "Taman Bermain, Kompleks Utama",
    photo: "https://placehold.co/300?text=Lampu+Mati",
    status: "reported",
    reportedBy: "Ibu Siti (Rumah B-12)",
    createdAt: "2026-08-03T16:45:00",
    updatedAt: "2026-08-03T16:45:00",
  },
];

// 2. Initial Data Pengumuman (INI YANG TADI BELUM ADA)
const INITIAL_ANNOUNCEMENTS = [
  {
    id: 1,
    title: "Kerja Bakti Massal Jelang Musim Hujan",
    content:
      "Diharapkan kehadiran seluruh warga Blok A - Blok C pada hari Minggu jam 07.00 WIB untuk pembersihan saluran air.",
    date: "2026-08-04",
    category: "Kegiatan",
  },
  {
    id: 2,
    title: "Jadwal Fogging Nyamuk DBD",
    content:
      "Pelaksanaan fogging akan dilaksanakan hari Sabtu besok jam 08.00 WIB. Mohon warga menutup makanan.",
    date: "2026-08-02",
    category: "Kesehatan",
  },
];

export default function App() {
  const [currentView, setCurrentView] = useState("home");
  const [issues, setIssues] = useState(INITIAL_ISSUES);
  const [announcements] = useState(INITIAL_ANNOUNCEMENTS);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1
            onClick={() => setCurrentView("home")}
            className="text-2xl font-bold cursor-pointer tracking-wide flex items-center gap-2"
          >
            <img
              src="/assets/images/logo-konnect.jpeg"
              alt="Logo"
              className="w-10 h-10 rounded-full"
            />
            <span></span> Konnect
          </h1>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentView("home")}
              className={`px-3.5 py-2 rounded-lg font-medium text-sm transition-all cursor-pointer ${
                currentView === "home"
                  ? "bg-white text-indigo-600 shadow font-bold"
                  : "bg-indigo-500/50 hover:bg-indigo-700"
              }`}
            >
              Beranda
            </button>
            <button
              onClick={() => setCurrentView("report")}
              className={`px-3.5 py-2 rounded-lg font-medium text-sm transition-all cursor-pointer ${
                currentView === "report"
                  ? "bg-white text-indigo-600 shadow font-bold"
                  : "bg-indigo-500/50 hover:bg-indigo-700"
              }`}
            >
              Lapor Masalah
            </button>
            <button
              onClick={() => setCurrentView("admin")}
              className={`px-3.5 py-2 rounded-lg font-medium text-sm transition-all cursor-pointer ${
                currentView === "admin"
                  ? "bg-white text-indigo-600 shadow font-bold"
                  : "bg-indigo-500/50 hover:bg-indigo-700"
              }`}
            >
              Dashboard Admin
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {currentView === "home" && (
          <Home
            issues={issues}
            announcements={announcements}
            onNavigate={(view) => setCurrentView(view)}
          />
        )}
        {currentView === "report" && (
          <Report issues={issues} setIssues={setIssues} />
        )}
        {currentView === "admin" && (
          <Admin issues={issues} setIssues={setIssues} />
        )}
      </main>
    </div>
  );
}

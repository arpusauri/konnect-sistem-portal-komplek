import React from "react";

export default function Home({ announcements = [], onNavigate }) {
  // Ambil 2 pengumuman paling baru untuk preview
  const recentAnnouncements = announcements.slice(0, 2);

  return (
    <div className="space-y-8">
      {/* 🚀 HERO BANNER */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 text-white rounded-2xl p-6 sm:p-10 shadow-xl">
        <div className="relative z-10 max-w-2xl">
          <span className="bg-indigo-500/40 text-indigo-100 text-xs font-semibold px-3 py-1 rounded-full border border-indigo-300/30">
            Portal Resmi Warga Komplek
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-3 leading-tight">
            Selamat Datang di Portal{" "}
            <span className="text-yellow-300">Konnect</span>
          </h1>
          <p className="mt-3 text-indigo-100 text-sm sm:text-base leading-relaxed">
            Wadah komunikasi dan pelayanan digital warga. Laporkan masalah
            fasilitas komplek, pantau pengumuman, dan hubungi kontak darurat
            dengan mudah.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate("report")}
              className="bg-white text-indigo-700 hover:bg-indigo-50 font-bold px-5 py-2.5 rounded-lg shadow-md transition-all active:scale-95 text-sm cursor-pointer"
            >
              📝 Buat Laporan Warga
            </button>
            <button
              onClick={() => onNavigate("admin")}
              className="bg-indigo-800/60 hover:bg-indigo-800 text-white font-semibold px-5 py-2.5 rounded-lg border border-indigo-400/30 transition-all text-sm cursor-pointer"
            >
              📊 Dashboard Admin
            </button>
          </div>
        </div>

        {/* Aksesori Dekorasi Background */}
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-purple-500/20 rounded-full blur-2xl pointer-events-none"></div>
      </div>

      {/* 📢 PENGUMUMAN TERKINI (FULL WIDTH / SEBESAR HERO BANNER) */}
      <section className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
        <div className="flex justify-between items-center border-b border-gray-100 pb-4">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <span>📌</span> Pengumuman Terbaru
          </h2>
          <button
            onClick={() => onNavigate("report")}
            className="text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-800 transition cursor-pointer"
          >
            Lihat Semua &rarr;
          </button>
        </div>

        {recentAnnouncements.length === 0 ? (
          <div className="p-8 rounded-xl border border-dashed border-gray-200 text-center text-gray-400">
            Belum ada pengumuman
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentAnnouncements.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-xl border border-gray-100 bg-gradient-to-br from-white to-gray-50/50 hover:border-indigo-200 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="bg-purple-100 text-purple-700 text-xs font-bold px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                    <span className="text-xs text-gray-400">
                      📅 {item.date}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-800 text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed">
                    {item.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 🚨 KONTAK DARURAT KOMPLEK */}
      <section className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm">
        <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span>🚨</span> Kontak Darurat Komplek
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-red-50 rounded-xl border border-red-100">
            <p className="text-xs text-red-600 font-semibold">
              Pos Satpam Utama
            </p>
            <p className="text-base font-bold text-red-900 mt-1">
              📞 0812-3456-7890
            </p>
            <span className="text-[11px] text-red-500">24 Jam Standby</span>
          </div>

          <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
            <p className="text-xs text-blue-600 font-semibold">
              Ketua RT 02 / RW 05
            </p>
            <p className="text-base font-bold text-blue-900 mt-1">
              📞 0857-1122-3344
            </p>
            <span className="text-[11px] text-blue-500">Pak Hendra</span>
          </div>

          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
            <p className="text-xs text-emerald-600 font-semibold">
              Ambulans / Kesehatan
            </p>
            <p className="text-base font-bold text-emerald-900 mt-1">
              📞 0811-9988-7766
            </p>
            <span className="text-[11px] text-emerald-500">Klinik Komplek</span>
          </div>
        </div>
      </section>
    </div>
  );
}

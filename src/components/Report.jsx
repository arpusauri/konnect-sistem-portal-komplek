import { useState } from "react";

export default function Report({ issues = [], setIssues }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    reportedBy: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [viewMode, setViewMode] = useState("form");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.description.trim() ||
      !formData.location.trim() ||
      !formData.reportedBy.trim()
    ) {
      alert("Semua field wajib diisi!");
      return;
    }

    const nextId =
      issues.length > 0 ? Math.max(...issues.map((i) => i.id)) + 1 : 1;

    const newIssue = {
      id: nextId,
      ...formData,
      photo: `https://placehold.co/600x400/e2e8f0/475569?text=${encodeURIComponent(
        formData.title,
      )}`,
      status: "reported",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setIssues([newIssue, ...issues]);
    setSubmitted(true);
    setFormData({ title: "", description: "", location: "", reportedBy: "" });

    // Sembunyikan notifikasi setelah 4 detik
    setTimeout(() => setSubmitted(false), 4000);
  };

  // Helper untuk format badge status
  const getStatusConfig = (status) => {
    switch (status) {
      case "reported":
        return {
          label: "📌 Baru Masuk",
          bg: "bg-yellow-100 text-yellow-800 border-yellow-400",
        };
      case "assigned":
        return {
          label: "👤 Diproses",
          bg: "bg-blue-100 text-blue-800 border-blue-400",
        };
      case "in-progress":
        return {
          label: "🛠️ Sedang Dikerjakan",
          bg: "bg-orange-100 text-orange-800 border-orange-400",
        };
      case "resolved":
      case "done":
        return {
          label: "✅ Selesai",
          bg: "bg-green-100 text-green-800 border-green-400",
        };
      default:
        return {
          label: status,
          bg: "bg-gray-100 text-gray-800 border-gray-400",
        };
    }
  };

  // Helper untuk format tanggal
  const formatDate = (isoString) => {
    if (!isoString) return "";
    return new Date(isoString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-6">
      {/* Navigasi Tab */}
      <div className="flex gap-4 border-b border-gray-200">
        <button
          onClick={() => setViewMode("form")}
          className={`px-6 py-3 font-semibold border-b-2 transition-all cursor-pointer ${
            viewMode === "form"
              ? "border-indigo-600 text-indigo-600 font-bold"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          📝 Form Laporan
        </button>
        <button
          onClick={() => setViewMode("history")}
          className={`px-6 py-3 font-semibold border-b-2 transition-all cursor-pointer ${
            viewMode === "history"
              ? "border-indigo-600 text-indigo-600 font-bold"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          📋 Riwayat Laporan ({issues.length})
        </button>
      </div>

      {/* TAB FORM LAPORAN */}
      {viewMode === "form" && (
        <div className="max-w-2xl mx-auto">
          {submitted && (
            <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4 rounded-lg shadow-sm transition-all">
              <div className="flex items-center justify-between">
                <div className="flex gap-3 items-center">
                  <span className="text-2xl">🎉</span>
                  <div>
                    <h3 className="font-bold text-green-800">
                      Laporan Berhasil Terkirim!
                    </h3>
                    <p className="text-green-700 text-sm">
                      Laporan kamu sudah masuk ke sistem dan akan diproses
                      pengurus.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setViewMode("history")}
                  className="text-xs bg-green-600 hover:bg-green-700 text-white font-bold px-3 py-1.5 rounded transition"
                >
                  Lihat Riwayat &rarr;
                </button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <span>📝</span> Lapor Masalah Komplek
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Judul Masalah <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Contoh: Jalan Rusak, Lampu Mati, Saluran Tersumbat"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Deskripsi Detail <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Jelaskan masalah secara detail. Kapan dimulai? Sudah berapa lama?"
                  rows="4"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none text-sm"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Lokasi Masalah <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Contoh: Blok C Jalan Utama"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Nama & No. Rumah <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="reportedBy"
                    value={formData.reportedBy}
                    onChange={handleChange}
                    placeholder="Contoh: Pak Budi (C-45)"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-all shadow-md active:scale-[0.99] cursor-pointer text-sm"
              >
                📤 Kirim Laporan Sekarang
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB RIWAYAT */}
      {viewMode === "history" && (
        <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <span>📋</span> Daftar Laporan Warga
          </h2>

          {issues.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <span className="text-4xl block mb-2">📭</span>
              <p>Belum ada laporan yang masuk.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {issues.map((issue) => {
                const statusInfo = getStatusConfig(issue.status);
                return (
                  <div
                    key={issue.id}
                    className={`p-5 rounded-xl border border-gray-200 bg-white hover:shadow-md transition-shadow`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <h4 className="font-bold text-gray-800 text-base">
                        {issue.title}
                      </h4>
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full border w-fit ${statusInfo.bg}`}
                      >
                        {statusInfo.label}
                      </span>
                    </div>

                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      {issue.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-gray-500 pt-3 border-t border-gray-100">
                      <div className="flex flex-wrap gap-4">
                        <span>
                          📍 <strong>Lokasi:</strong> {issue.location}
                        </span>
                        <span>
                          👤 <strong>Pelapor:</strong> {issue.reportedBy}
                        </span>
                      </div>
                      {issue.createdAt && (
                        <span className="text-gray-400">
                          🕒 {formatDate(issue.createdAt)}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

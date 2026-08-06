import { useState } from "react";

const INITIAL_ISSUES = [
  {
    id: 1,
    title: "Jalan Blok C Rusak",
    description:
      "Ada lubang besar di jalan depan rumah no 45-47, sudah seminggu dan membahayakan",
    location: "Blok C, Jalan Utama",
    photo: "https://via.placeholder.com/300?text=Jalan+Rusak",
    status: "Sedang Dikerjakan",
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
    photo: "https://via.placeholder.com/300?text=Lampu+Mati",
    status: "Diterima",
    reportedBy: "Ibu Siti (Rumah B-12)",
    createdAt: "2026-08-03T16:45:00",
    updatedAt: "2026-08-03T16:45:00",
  },
  {
    id: 3,
    title: "Pintu Gerbang Rusak",
    description:
      "Engsel pintu gerbang utama sudah kendur, suara bising setiap dibuka tutup",
    location: "Gerbang Utama",
    photo: "https://via.placeholder.com/300?text=Gerbang+Rusak",
    status: "Selesai",
    reportedBy: "Pak Ahmad (Security)",
    createdAt: "2026-07-30T08:00:00",
    updatedAt: "2026-08-02T11:30:00",
  },
  {
    id: 4,
    title: "Saluran Air Tersumbat",
    description:
      "Saluran air di blok D menyebabkan banjir saat hujan, perlu dibersihkan segera",
    location: "Blok D, Saluran Utama",
    photo: "https://via.placeholder.com/300?text=Saluran+Tersumbat",
    status: "Diperiksa",
    reportedBy: "Pak Rudi (Rumah D-8)",
    createdAt: "2026-08-02T13:20:00",
    updatedAt: "2026-08-04T09:15:00",
  },
];

const STATUS_OPTIONS = [
  "Diterima",
  "Diperiksa",
  "Sedang Dikerjakan",
  "Selesai",
];

// ============================================
// HELPER COMPONENTS
// ============================================
function FilterButton({ active, onClick, label, count }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-3 py-2 rounded-lg transition-all font-medium ${
        active
          ? "bg-indigo-600 text-white"
          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      }`}
    >
      {label} ({count})
    </button>
  );
}

function StatusBadge({ status }) {
  const statusStyles = {
    Diterima: "bg-yellow-200 text-yellow-800",
    Diperiksa: "bg-blue-200 text-blue-800",
    "Sedang Dikerjakan": "bg-orange-200 text-orange-800",
    Selesai: "bg-green-200 text-green-800",
  };

  return (
    <span
      className={`text-xs font-bold px-2 py-1 rounded ${statusStyles[status] || "bg-gray-200 text-gray-800"}`}
    >
      {status}
    </span>
  );
}

function EditModal({ issue, onClose, onSave }) {
  const [formData, setFormData] = useState(issue);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-96 overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-2xl font-bold text-gray-800">Edit Pengaduan</h3>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ✕
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Judul
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleChange("title", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Deskripsi
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleChange("description", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                rows="3"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Lokasi
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => handleChange("location", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Pelapor
              </label>
              <input
                type="text"
                value={formData.reportedBy}
                onChange={(e) => handleChange("reportedBy", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => onSave(formData)}
                className="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700"
              >
                Simpan
              </button>
              <button
                onClick={onClose}
                className="flex-1 bg-gray-300 text-gray-800 py-2 rounded-lg font-semibold hover:bg-gray-400"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// MAIN ADMIN COMPONENT
// ============================================
export default function Admin() {
  const [issues, setIssues] = useState(INITIAL_ISSUES);
  const [filter, setFilter] = useState("all");
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [editingIssue, setEditingIssue] = useState(null);

  const filteredIssues =
    filter === "all" ? issues : issues.filter((i) => i.status === filter);

  const handleStatusUpdate = (issueId, newStatus) => {
    setIssues(
      issues.map((issue) =>
        issue.id === issueId
          ? { ...issue, status: newStatus, updatedAt: new Date().toISOString() }
          : issue,
      ),
    );

    if (selectedIssue?.id === issueId) {
      setSelectedIssue((prev) => ({
        ...prev,
        status: newStatus,
        updatedAt: new Date().toISOString(),
      }));
    }
  };

  const handleDeleteIssue = (issueId) => {
    if (window.confirm("Yakin ingin menghapus pengaduan ini?")) {
      setIssues(issues.filter((issue) => issue.id !== issueId));
      if (selectedIssue?.id === issueId) {
        setSelectedIssue(null);
      }
    }
  };

  const handleEditSave = (updatedData) => {
    setIssues(
      issues.map((issue) =>
        issue.id === updatedData.id
          ? { ...updatedData, updatedAt: new Date().toISOString() }
          : issue,
      ),
    );

    if (selectedIssue?.id === updatedData.id) {
      setSelectedIssue({ ...updatedData, updatedAt: new Date().toISOString() });
    }

    setEditingIssue(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <h2 className="text-3xl font-bold text-gray-800">Admin Dashboard</h2>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Filter Sidebar */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-bold text-gray-800 mb-4">Filter</h3>
            <div className="space-y-2">
              <FilterButton
                active={filter === "all"}
                onClick={() => setFilter("all")}
                label="Semua"
                count={issues.length}
              />
              {STATUS_OPTIONS.map((status) => (
                <FilterButton
                  key={status}
                  active={filter === status}
                  onClick={() => setFilter(status)}
                  label={status}
                  count={issues.filter((i) => i.status === status).length}
                />
              ))}
            </div>
          </div>

          {/* Issues List */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-bold text-gray-800 mb-4">Daftar Pengaduan</h3>
              {filteredIssues.length === 0 ? (
                <p className="text-center text-gray-600 py-8">
                  Tidak ada pengaduan dengan filter ini
                </p>
              ) : (
                <div className="grid gap-3 max-h-96 overflow-y-auto pr-2">
                  {filteredIssues.map((issue) => (
                    <div
                      key={issue.id}
                      className={`p-4 rounded-lg cursor-pointer transition-all border-l-4 ${
                        selectedIssue?.id === issue.id
                          ? "bg-indigo-50 border-l-indigo-600"
                          : "bg-gray-50 hover:bg-gray-100 border-l-gray-300"
                      }`}
                      onClick={() => setSelectedIssue(issue)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-gray-800 flex-1">
                          {issue.title}
                        </h4>
                        <StatusBadge status={issue.status} />
                      </div>
                      <p className="text-sm text-gray-600">
                        Lokasi: {issue.location}
                      </p>
                      <p className="text-sm text-gray-600">
                        Pelapor: {issue.reportedBy}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Issue Detail */}
        {selectedIssue && (
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-800">
                  {selectedIssue.title}
                </h3>
                <StatusBadge status={selectedIssue.status} />
              </div>
              <button
                onClick={() => setSelectedIssue(null)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="md:col-span-2">
                <img
                  src={selectedIssue.photo}
                  alt="issue"
                  className="w-full rounded-lg mb-4 object-cover h-64"
                />
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">
                      <strong>Lokasi:</strong> {selectedIssue.location}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">
                      <strong>Pelapor:</strong> {selectedIssue.reportedBy}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">
                      <strong>Tanggal Lapor:</strong>{" "}
                      {new Date(selectedIssue.createdAt).toLocaleString(
                        "id-ID",
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">
                      <strong>Update Terakhir:</strong>{" "}
                      {new Date(selectedIssue.updatedAt).toLocaleString(
                        "id-ID",
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">
                      Deskripsi:
                    </p>
                    <p className="text-gray-700">{selectedIssue.description}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg space-y-4">
                <div>
                  <h4 className="font-bold text-gray-800 mb-3">
                    Update Status
                  </h4>
                  <div className="space-y-2">
                    {STATUS_OPTIONS.map((status) => (
                      <button
                        key={status}
                        onClick={() =>
                          handleStatusUpdate(selectedIssue.id, status)
                        }
                        className={`w-full px-3 py-2 rounded-lg transition-all font-medium ${
                          selectedIssue.status === status
                            ? "bg-indigo-600 text-white"
                            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-bold text-gray-800 mb-3">Moderasi</h4>
                  <div className="space-y-2">
                    <button
                      onClick={() => setEditingIssue(selectedIssue)}
                      className="w-full bg-blue-600 text-white px-3 py-2 rounded-lg font-medium hover:bg-blue-700 transition-all"
                    >
                      Edit Pengaduan
                    </button>
                    <button
                      onClick={() => handleDeleteIssue(selectedIssue.id)}
                      className="w-full bg-red-600 text-white px-3 py-2 rounded-lg font-medium hover:bg-red-700 transition-all"
                    >
                      Hapus Pengaduan
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Edit Modal */}
        {editingIssue && (
          <EditModal
            issue={editingIssue}
            onClose={() => setEditingIssue(null)}
            onSave={handleEditSave}
          />
        )}
      </div>
    </div>
  );
}

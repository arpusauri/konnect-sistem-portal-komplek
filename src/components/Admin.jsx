import { useState } from "react";

const INITIAL_ISSUES = [
  {
    id: 1,
    title: "Jalan Blok C Rusak",
    description:
      "Ada lubang besar di jalan depan rumah no 45-47, sudah seminggu dan membahayakan",
    location: "Blok C, Jalan Utama",
    photo: "https://via.placeholder.com/300?text=Jalan+Rusak",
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
    photo: "https://via.placeholder.com/300?text=Lampu+Mati",
    status: "reported",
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
    status: "completed",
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
    status: "assigned",
    reportedBy: "Pak Rudi (Rumah D-8)",
    createdAt: "2026-08-02T13:20:00",
    updatedAt: "2026-08-04T09:15:00",
  },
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

function StatusButton({ status, label, isActive, onClick }) {
  const bgColor = isActive
    ? "bg-indigo-600 text-white"
    : "bg-gray-200 text-gray-700";

  return (
    <button
      onClick={onClick}
      className={`w-full px-3 py-2 rounded-lg transition-all font-medium ${bgColor}`}
    >
      {label}
    </button>
  );
}

// ============================================
// MAIN ADMIN COMPONENT
// ============================================
export default function Admin() {
  // State ditaruh di dalam komponen Admin untuk prototype mandiri
  const [issues, setIssues] = useState(INITIAL_ISSUES);
  const [filter, setFilter] = useState("all");
  const [selectedIssue, setSelectedIssue] = useState(null);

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

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <h2 className="text-3xl font-bold text-gray-800">📊 Admin Dashboard</h2>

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
              <FilterButton
                active={filter === "reported"}
                onClick={() => setFilter("reported")}
                label="Dilaporkan"
                count={issues.filter((i) => i.status === "reported").length}
              />
              <FilterButton
                active={filter === "assigned"}
                onClick={() => setFilter("assigned")}
                label="Di-assign"
                count={issues.filter((i) => i.status === "assigned").length}
              />
              <FilterButton
                active={filter === "in-progress"}
                onClick={() => setFilter("in-progress")}
                label="Sedang Dikerjakan"
                count={issues.filter((i) => i.status === "in-progress").length}
              />
              <FilterButton
                active={filter === "completed"}
                onClick={() => setFilter("completed")}
                label="Selesai"
                count={issues.filter((i) => i.status === "completed").length}
              />
            </div>
          </div>

          {/* Issues List */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-bold text-gray-800 mb-4">Daftar Issue</h3>
              {filteredIssues.length === 0 ? (
                <p className="text-center text-gray-600 py-8">
                  Tidak ada issue dengan filter ini
                </p>
              ) : (
                <div className="grid gap-3 max-h-96 overflow-y-auto pr-2">
                  {filteredIssues.map((issue) => (
                    <div
                      key={issue.id}
                      onClick={() => setSelectedIssue(issue)}
                      className={`p-4 rounded-lg cursor-pointer transition-all border-l-4 ${
                        selectedIssue?.id === issue.id
                          ? "bg-indigo-50"
                          : "bg-gray-50 hover:bg-gray-100"
                      } ${
                        issue.status === "reported"
                          ? "border-yellow-500"
                          : issue.status === "assigned"
                            ? "border-blue-500"
                            : issue.status === "in-progress"
                              ? "border-orange-500"
                              : "border-green-500"
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-gray-800">
                          {issue.title}
                        </h4>
                        <span
                          className={`text-xs font-bold px-2 py-1 rounded ${
                            issue.status === "reported"
                              ? "bg-yellow-200 text-yellow-800"
                              : issue.status === "assigned"
                                ? "bg-blue-200 text-blue-800"
                                : issue.status === "in-progress"
                                  ? "bg-orange-200 text-orange-800"
                                  : "bg-green-200 text-green-800"
                          }`}
                        >
                          {issue.status === "in-progress"
                            ? "Dikerjakan"
                            : issue.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        📍 {issue.location}
                      </p>
                      <p className="text-sm text-gray-600">
                        👤 {issue.reportedBy}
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
              <h3 className="text-2xl font-bold text-gray-800">
                {selectedIssue.title}
              </h3>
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

              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-bold text-gray-800 mb-4">Update Status</h4>
                <div className="space-y-2">
                  <StatusButton
                    status="reported"
                    label="Dilaporkan"
                    isActive={selectedIssue.status === "reported"}
                    onClick={() =>
                      handleStatusUpdate(selectedIssue.id, "reported")
                    }
                  />
                  <StatusButton
                    status="assigned"
                    label="Di-assign"
                    isActive={selectedIssue.status === "assigned"}
                    onClick={() =>
                      handleStatusUpdate(selectedIssue.id, "assigned")
                    }
                  />
                  <StatusButton
                    status="in-progress"
                    label="Sedang Dikerjakan"
                    isActive={selectedIssue.status === "in-progress"}
                    onClick={() =>
                      handleStatusUpdate(selectedIssue.id, "in-progress")
                    }
                  />
                  <StatusButton
                    status="completed"
                    label="Selesai"
                    isActive={selectedIssue.status === "completed"}
                    onClick={() =>
                      handleStatusUpdate(selectedIssue.id, "completed")
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

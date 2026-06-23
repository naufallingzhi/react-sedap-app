import { notesAPI } from "../services/notesAPI";
import { useState, useEffect } from "react";
import AlertBox from "../components/AlertBox";
import EmptyState from "../components/EmptyState";
import LoadingSpinner from "../components/LoadingSpinner";
import GenericTable from "../components/GenericTable";

export default function Notes() {
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const [success, setSuccess] = useState("");
const [notes, setNotes] = useState([]);

const [dataForm, setDataForm] = useState({
title: "",
content: "",
status: "",
});

// Handle perubahan nilai input form
const handleChange = (evt) => {
const { name, value } = evt.target;

setDataForm({
  ...dataForm,
  [name]: value,
});

};

// Ambil data notes dari API
const loadNotes = async () => {
try {
setLoading(true);
setError("");

  const data = await notesAPI.fetchNotes();

  setNotes(data);
} catch (err) {
  setError("Gagal memuat catatan");
  console.error(err);
} finally {
  setLoading(false);
}

};

useEffect(() => {
loadNotes();
}, []);

// Handle submit form
const handleSubmit = async (e) => {
e.preventDefault();

try {
  setLoading(true);
  setError("");
  setSuccess("");

  await notesAPI.createNote(dataForm);

  setSuccess("Catatan berhasil ditambahkan!");

  await loadNotes();

  setDataForm({
    title: "",
    content: "",
    status: "",
  });

  setTimeout(() => {
    setSuccess("");
  }, 3000);
} catch (err) {
  setError(`Terjadi kesalahan: ${err.message}`);
} finally {
  setLoading(false);
}

};

// Handle hapus catatan
const handleDelete = async (id) => {
const konfirmasi = confirm(
"Yakin ingin menghapus catatan ini?"
);

if (!konfirmasi) return;

try {
  setLoading(true);
  setError("");
  setSuccess("");

  await notesAPI.deleteNote(id);

  setSuccess("Catatan berhasil dihapus!");

  await loadNotes();

  setTimeout(() => {
    setSuccess("");
  }, 3000);
} catch (err) {
  setError(`Terjadi kesalahan: ${err.message}`);
} finally {
  setLoading(false);
}

};

return (
<div className="max-w-2xl mx-auto p-6">
<div className="mb-6">
<h2 className="text-3xl font-bold text-gray-800 mb-2">
Notes App
</h2>
</div>

  {error && (
    <AlertBox type="error">
      {error}
    </AlertBox>
  )}

  {success && (
    <AlertBox type="success">
      {success}
    </AlertBox>
  )}

  <div className="bg-white rounded-2xl shadow-lg p-6">
    <h3 className="text-lg font-semibold text-gray-800 mb-4">
      Tambah Catatan Baru
    </h3>

    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        name="title"
        value={dataForm.title}
        placeholder="Judul catatan"
        onChange={handleChange}
        disabled={loading}
        required
        className="w-full p-3 bg-gray-50 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
      />

      <textarea
        name="content"
        value={dataForm.content}
        placeholder="Isi catatan"
        onChange={handleChange}
        disabled={loading}
        required
        rows="2"
        className="w-full p-3 bg-gray-50 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 resize-none"
      />

      <button
        type="submit"
        disabled={loading}
        className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg"
      >
        {loading ? "Mohon Tunggu..." : "Tambah Catatan"}
      </button>
    </form>
  </div>

  <div className="bg-white rounded-2xl shadow-lg overflow-hidden mt-8">
    <div className="px-6 py-4 border-b">
      <h3 className="text-lg font-semibold">
        Daftar Catatan ({notes.length})
      </h3>
    </div>

    {loading && (
      <LoadingSpinner text="Memuat catatan..." />
    )}

    {!loading && notes.length === 0 && !error && (
      <EmptyState text="Belum ada catatan. Tambah catatan pertama!" />
    )}

    {!loading && notes.length > 0 && (
      <GenericTable
        columns={["#", "Judul", "Isi Catatan", "Aksi"]}
        data={notes}
        renderRow={(note, index) => (
          <>
            <td className="px-6 py-4 text-center w-16">
              {index + 1}
            </td>

            <td className="px-6 py-4 text-center w-48">
              <span className="font-semibold text-emerald-600">
                {note.title}
              </span>
            </td>

            <td className="px-6 py-4 text-center">
              {note.content}
            </td>

            <td className="px-6 py-4 text-center">
              <button
                onClick={() => handleDelete(note.id)}
                disabled={loading}
                className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
              >
                Hapus
              </button>
            </td>
          </>
        )}
      />
    )}
  </div>
</div>

);
}
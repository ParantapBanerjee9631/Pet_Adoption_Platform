import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/client";
import AdminLayout from "../layouts/AdminLayout.jsx";

export default function AdminPetMedical() {
  const { id } = useParams(); // petId

  const [records, setRecords] = useState([]);

  // form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [vetName, setVetName] = useState("");
  const [date, setDate] = useState("");

  // edit state
  const [editingId, setEditingId] = useState(null);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setVetName("");
    setDate("");
    setEditingId(null);
  };

  const loadRecords = async () => {
    try {
      const res = await api.get(`/medical/pet/${id}`);
      setRecords(res.data);
    } catch (err) {
      console.error("LOAD MEDICAL ERROR:", err);
    }
  };

  useEffect(() => {
    loadRecords();
  }, []);

  // ADD or UPDATE
  const handleSubmit = async () => {
    if (!title || !date) return alert("Title & Date required");

    try {
      if (editingId) {
        // UPDATE
        await api.put(`/medical/${editingId}`, {
          title,
          description,
          vetName,
          date
        });
      } else {
        // CREATE
        await api.post("/medical", {
          petId: id,
          title,
          description,
          vetName,
          date
        });
      }

      resetForm();
      loadRecords();
    } catch (err) {
      alert("Save failed");
    }
  };

  const handleEdit = (record) => {
    setEditingId(record._id);
    setTitle(record.title);
    setDescription(record.description || "");
    setVetName(record.vetName || "");
    setDate(record.date?.slice(0, 10));
  };

  const handleDelete = async (rid) => {
    if (!confirm("Delete medical record?")) return;

    try {
      await api.delete(`/medical/${rid}`);
      loadRecords();
    } catch {
      alert("Delete failed");
    }
  };

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-6">Medical Records</h1>

      {/* FORM */}
      <div className="bg-white p-6 shadow rounded mb-8">
        <h2 className="text-xl font-semibold mb-4">
          {editingId ? "Edit Record" : "Add Record"}
        </h2>

        <input
          className="border p-2 w-full mb-3"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-3"
          placeholder="Vet Name"
          value={vetName}
          onChange={(e) => setVetName(e.target.value)}
        />

        <input
          type="date"
          className="border p-2 w-full mb-3"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <textarea
          className="border p-2 w-full mb-3"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="flex gap-3">
          <button
            onClick={handleSubmit}
            className="bg-green-600 text-white px-6 py-2 rounded"
          >
            {editingId ? "Update Record" : "Add Record"}
          </button>

          {editingId && (
            <button
              onClick={resetForm}
              className="bg-gray-400 text-white px-6 py-2 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* LIST */}
      <div className="bg-white shadow rounded">
        {records.length === 0 ? (
          <p className="p-6 text-gray-500">No medical records</p>
        ) : (
          records.map((r) => (
            <div key={r._id} className="border-b p-6">
              <h3 className="text-lg font-bold">{r.title}</h3>
              <p className="text-gray-600">{r.description}</p>
              <p className="text-sm text-gray-500">
                Vet: {r.vetName || "N/A"} •{" "}
                {new Date(r.date).toDateString()}
              </p>

              <div className="flex gap-3 mt-3">
                <button
                  onClick={() => handleEdit(r)}
                  className="bg-blue-600 text-white px-4 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(r._id)}
                  className="bg-red-600 text-white px-4 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </AdminLayout>
  );
}

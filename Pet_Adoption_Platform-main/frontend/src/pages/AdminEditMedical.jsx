import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/client";
import AdminLayout from "../layouts/AdminLayout";

export default function AdminEditMedical() {
  const { id } = useParams(); // medical record id
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    vetName: "",
    date: ""
  });

  useEffect(() => {
    api.get(`/medical/${id}`)
      .then(res => {
        const r = res.data;
        setForm({
          title: r.title,
          description: r.description,
          vetName: r.vetName,
          date: r.date?.substring(0, 10)
        });
      })
      .catch(() => alert("Failed to load medical record"));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/medical/${id}`, form);
      alert("Medical record updated");
      navigate(-1);
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold mb-6">Edit Medical Record</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          className="border p-2 w-full rounded"
        />

        <input
          name="vetName"
          value={form.vetName}
          onChange={handleChange}
          placeholder="Vet Name"
          className="border p-2 w-full rounded"
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          className="border p-2 w-full rounded"
        />

        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-2 rounded"
        >
          Update Record
        </button>
      </form>
    </AdminLayout>
  );
}

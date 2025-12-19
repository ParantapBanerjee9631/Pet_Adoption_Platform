import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/client";
import AdminLayout from "../layouts/AdminLayout.jsx";

export default function AdminAddMedical() {
  const { petId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    vetName: "",
    date: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.post("/medical", {
      petId,
      ...form
    });

    navigate(`/admin/pets`);
  };

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold mb-6">Add Medical Record</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
        <input
          name="title"
          placeholder="Title"
          onChange={handleChange}
          className="border p-3 w-full"
          required
        />

        <input
          name="vetName"
          placeholder="Vet Name"
          onChange={handleChange}
          className="border p-3 w-full"
        />

        <input
          type="date"
          name="date"
          onChange={handleChange}
          className="border p-3 w-full"
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
          className="border p-3 w-full"
        />

        <button className="bg-blue-600 text-white px-6 py-2 rounded">
          Save Record
        </button>
      </form>
    </AdminLayout>
  );
}

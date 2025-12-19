import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/client";
import AdminLayout from "../layouts/AdminLayout";

export default function AdminEditPet() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    type: "",
    age: "",
    description: "",
    adopted: false,
  });

  const [image, setImage] = useState(null);

  // Load pet data
  useEffect(() => {
    api.get(`/pets/${id}`).then(res => {
      const { name, type, age, description, adopted } = res.data;
      setForm({ name, type, age, description, adopted });
    });
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(form).forEach(key => data.append(key, form[key]));
    if (image) data.append("image", image);

    await api.put(`/pets/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    navigate("/admin/pets");
  };

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-6">Edit Pet</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Pet Name"
          className="border p-2 w-full rounded"
          required
        />

        <input
          name="type"
          value={form.type}
          onChange={handleChange}
          placeholder="Type"
          className="border p-2 w-full rounded"
          required
        />

        <input
          name="age"
          type="number"
          value={form.age}
          onChange={handleChange}
          placeholder="Age"
          className="border p-2 w-full rounded"
          required
        />

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          className="border p-2 w-full rounded"
        />

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="adopted"
            checked={form.adopted}
            onChange={handleChange}
          />
          Adopted
        </label>

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          Update Pet
        </button>

      </form>
    </AdminLayout>
  );
}

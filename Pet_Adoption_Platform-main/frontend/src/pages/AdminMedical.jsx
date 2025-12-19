import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/client";
import AdminLayout from "../layouts/AdminLayout";

export default function AdminMedical() {
  const { petId } = useParams();
  const [records, setRecords] = useState([]);

  useEffect(() => {
    api.get(`/medical/${petId}`)
      .then(res => setRecords(res.data))
      .catch(err => console.log(err));
  }, [petId]);

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-6">Medical History</h1>

      {records.length === 0 ? (
        <p>No medical records found.</p>
      ) : (
        <div className="space-y-4">
          {records.map(r => (
            <div key={r._id} className="bg-white p-4 shadow rounded">
              <h2 className="font-semibold text-lg">{r.title}</h2>
              <p>{r.description}</p>
              <p className="text-sm text-gray-500">
                Vet: {r.vetName} | Date: {new Date(r.date).toDateString()}
              </p>
            </div>
          ))}

          
        </div>
      )}
    </AdminLayout>
  );
}

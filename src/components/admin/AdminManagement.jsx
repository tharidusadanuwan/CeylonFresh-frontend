import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminManagement = () => {
  const [admins, setAdmins] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const API = "http://localhost:5000/api/admin/manage";

  // -----------------------------
  // Fetch admins
  // -----------------------------
  const fetchAdmins = async () => {
    try {
      const res = await axios.get(API);
      setAdmins(res.data);
    } catch (error) {
      console.error("Failed to load admins", error);
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  // -----------------------------
  // Edit admin
  // -----------------------------
  const startEdit = (admin) => {
    setEditingId(admin._id);
    setUsername(admin.username);
    setPassword("");
  };

  // -----------------------------
  // Update admin
  // -----------------------------
  const updateAdmin = async () => {
    try {
      await axios.put(`${API}/${editingId}`, {
        username,
        password,
      });

      setEditingId(null);
      fetchAdmins();
    } catch (error) {
      alert("Update failed");
    }
  };

  // -----------------------------
  // Delete admin
  // -----------------------------
  const deleteAdmin = async (id) => {
    if (!window.confirm("Delete this admin?")) return;

    try {
      await axios.delete(`${API}/${id}`);
      fetchAdmins();
    } catch (error) {
      alert("Delete failed");
    }
  };

  // -----------------------------
  return (
    <div className="p-5">
      <h2 className="text-2xl font-semibold mb-4">Admin Management</h2>

      {/* Admin Table */}
      <table className="w-full border mb-5">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Username</th>
            <th className="border p-2">Role</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {admins.map((admin) => (
            <tr key={admin._id} className="text-center">
              <td className="border p-2">{admin.username}</td>
              <td className="border p-2">{admin.role}</td>
              <td className="border p-2 space-x-2">
                <button
                  onClick={() => startEdit(admin)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteAdmin(admin._id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Edit Form */}
      {editingId && (
        <div className="border p-4 rounded bg-gray-50 max-w-md">
          <h3 className="font-semibold mb-3">Edit Admin</h3>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border p-2 w-full mb-2 rounded"
          />

          <input
            type="password"
            placeholder="New Password (optional)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-2 w-full mb-2 rounded"
          />

          <div className="flex gap-2">
            <button
              onClick={updateAdmin}
              className="bg-primary text-white px-4 py-2 rounded"
            >
              Update
            </button>

            <button
              onClick={() => setEditingId(null)}
              className="bg-gray-400 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminManagement;


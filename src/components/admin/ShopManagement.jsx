import React, { useState, useEffect } from "react";

const Shop = () => {
  const [shops, setShops] = useState([]);
  const [city, setCity] = useState("");
  const [editId, setEditId] = useState(null);

  const API_URL = "http://localhost:5000/api/shops";

  useEffect(() => {
    fetchShops();
  }, []);

  const fetchShops = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setShops(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddOrUpdate = async () => {
    if (!city) return alert("City is required");

    try {
      let res;
      if (editId) {
        // Update shop
        res = await fetch(`${API_URL}/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ city }),
        });
      } else {
        // Add new shop
        res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ city }),
        });
      }

      const data = await res.json();
      if (!res.ok) return alert(data.message || "Error");

      setCity("");
      setEditId(null);
      fetchShops();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (shop) => {
    setCity(shop.city);
    setEditId(shop._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete?")) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) return alert(data.message || "Error");
      fetchShops();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Shop Management</h2>

      {/* Add / Edit Shop */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border border-gray-300 p-2 rounded w-64"
        />
        <button
          onClick={handleAddOrUpdate}
          className="bg-primary text-white px-4 py-2 rounded"
        >
          {editId ? "Update" : "Add"}
        </button>
        {editId && (
          <button
            onClick={() => {
              setEditId(null);
              setCity("");
            }}
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
        )}
      </div>

      {/* Shop List with Scroll */}
<div className="max-h-[720px] overflow-y-auto border border-gray-300 rounded">
  <table className="w-full border-collapse">
    <thead className="sticky top-0 bg-gray-200">
      <tr>
        <th className="border p-2">City</th>
        <th className="border p-2">Actions</th>
      </tr>
    </thead>

    <tbody>
      {shops.map((shop) => (
        <tr key={shop._id}>
          <td className="border p-2">{shop.city}</td>
          <td className="border p-2 flex gap-2">
            <button
              onClick={() => handleEdit(shop)}
              className="bg-yellow-500 text-white px-2 py-1 rounded"
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(shop._id)}
              className="bg-red-500 text-white px-2 py-1 rounded"
            >
              Delete
            </button>
          </td>
        </tr>
      ))}

      {shops.length === 0 && (
        <tr>
          <td colSpan={2} className="text-center p-4">
            No shops found.
          </td>
        </tr>
      )}
    </tbody>
  </table>
</div>

    </div>
  );
};

export default Shop;



import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/categories";

const CategoryManagement = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState(null);

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const res = await axios.get(API_URL);
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Add or Update category
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("name", name);
      if (imageFile) formData.append("image", imageFile);

      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setEditingId(null);
      } else {
        await axios.post(API_URL, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      setName("");
      setImageFile(null);
      fetchCategories();
    } catch (err) {
      console.error(err);
    }
  };

  // Edit category
  const handleEdit = (category) => {
    setEditingId(category._id);
    setName(category.name);
    setImageFile(null);
  };

  // Delete category
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchCategories();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Category Management</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-4">
        <input
          type="text"
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <input
          type="file"
          onChange={(e) => setImageFile(e.target.files[0])}
          className="border p-2 rounded"
          accept="image/*"
        />
        <button className="bg-primary text-white py-2 px-4 rounded hover:bg-primary-dull">
          {editingId ? "Update Category" : "Add Category"}
        </button>
      </form>

      {/* Category Table */}
<div className="border rounded overflow-hidden">
  <div className="max-h-[620px] overflow-y-auto"> {/* Scroll container */}
    <table className="w-full border-collapse">
      <thead className="sticky top-0 bg-gray-200 z-10">
        <tr className="border-b">
          <th className="p-2 text-left">Name</th>
          <th className="p-2 text-left">Image</th>
          <th className="p-2">Actions</th>
        </tr>
      </thead>

      <tbody>
        {categories.map((cat) => (
          <tr key={cat._id} className="border-b hover:bg-gray-100">
            <td className="p-2">{cat.name}</td>

            {/* Image */}
            <td className="p-2">
              {cat.image && (
                <img
                  src={`http://localhost:5000${cat.image}`}
                  alt={cat.name}
                  className="w-14 h-14 object-cover rounded border"
                />
              )}
            </td>

            {/* Actions */}
            <td className="p-2">
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(cat)}
                  className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(cat._id)}
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>

    </div>
  );
};

export default CategoryManagement;

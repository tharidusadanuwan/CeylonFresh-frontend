import React, { useEffect, useState } from "react";
import axios from "axios";

const OrdersManagement = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState("");

  // Get admin info from localStorage (if needed)
  const admin = JSON.parse(localStorage.getItem("admin"));

  const API = "http://localhost:5000/api/orders";

  // -----------------------------
  // Fetch all orders
  // -----------------------------
  const fetchOrders = async () => {
    try {
      const res = await axios.get(API); // admin API
      setOrders(res.data || []);
      setFilteredOrders(res.data || []);
    } catch (error) {
      console.error("Failed to fetch orders", error);
      alert("Failed to load orders");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // -----------------------------
  // Filter by order status
  // -----------------------------
  useEffect(() => {
    if (!selectedStatus) {
      setFilteredOrders(orders);
    } else {
      setFilteredOrders(
        orders.filter((o) => o.status.toLowerCase() === selectedStatus.toLowerCase())
      );
    }
  }, [selectedStatus, orders]);

  // -----------------------------
  // Update order status
  // -----------------------------
  const updateStatus = async (orderId, status) => {
    try {
      await axios.put(`${API}/${orderId}`, { status });
      fetchOrders();
    } catch (error) {
      console.error("Update failed", error);
      alert("Failed to update order");
    }
  };

  // -----------------------------
// Delete cancelled order (Admin)
// -----------------------------
const deleteOrder = async (orderId) => {
  if (!window.confirm("Are you sure you want to delete this cancelled order?")) {
    return;
  }

  try {
    await axios.delete(`${API}/${orderId}`);
    fetchOrders();
  } catch (error) {
    console.error("Delete failed", error);
    alert("Failed to delete order");
  }
};


  // -----------------------------
  return (
    <div className="p-5">
      <h2 className="text-2xl font-semibold mb-4">Orders Management</h2>

      {/* Filter by Status */}
      <div className="mb-4">
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="">All Status</option>
          <option value="Processing">Processing</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {/* Orders Table */}
<div className="border rounded overflow-hidden">
  <div className="max-h-[720px] overflow-y-auto"> {/* Scroll container */}
    <table className="w-full border-collapse">
      <thead className="sticky top-0 bg-gray-200 z-10">
        <tr>
          <th className="border p-2">Order ID</th>
          <th className="border p-2">User</th>
          <th className="border p-2">Shop City</th>
          <th className="border p-2">Total</th>
          <th className="border p-2">Status</th>
          <th className="border p-2">Update</th>
          <th className="border p-2">Delete</th>
        </tr>
      </thead>

      <tbody>
        {filteredOrders.length === 0 && (
          <tr>
            <td colSpan="6" className="text-center p-4 text-gray-400">
              No orders found
            </td>
          </tr>
        )}

        {filteredOrders.map((order) => (
          <tr key={order._id} className="text-center">
            <td className="border p-2">{order._id}</td>
            <td className="border p-2">{order.user?.name || "N/A"}</td>
            <td className="border p-2">{order.shop?.city || "N/A"}</td>
            <td className="border p-2">Rs. {order.totalPrice}</td>
            <td className="border p-2 capitalize">{order.status}</td>
            <td className="border p-2">
              <select
                value={order.status}
                onChange={(e) => updateStatus(order._id, e.target.value)}
                className="border px-2 py-1 rounded"
              >
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </td>
            <td className="border p-2">
  {order.status === "Cancelled" && (
    <button
      onClick={() => deleteOrder(order._id)}
      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
    >
      Delete
    </button>
  )}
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

export default OrdersManagement;

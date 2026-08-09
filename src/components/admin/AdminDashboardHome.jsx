import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboardHome = () => {
  const [data, setData] = useState(null);
  const API = "http://localhost:5000/api/admin/dashboard/summary";

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await axios.get(API);
      setData(res.data);
    } catch (err) {
      console.error("Dashboard load failed", err);
    }
  };

  if (!data)
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <p className="text-lg text-gray-500 animate-pulse">
          Loading dashboard...
        </p>
      </div>
    );

  return (
    <div className="space-y-8">

      {/* ===== PAGE TITLE ===== */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Admin Dashboard
        </h1>
        <p className="text-gray-500 mt-1">
          Overview of your supermarket system
        </p>
      </div>

      {/* ===== TOP CARDS ===== */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

        <Card title="Shops" value={data.totalShops} />
        <Card title="Categories" value={data.totalCategories} />
        <Card title="Products" value={data.totalProducts} />
        <Card title="Users" value={data.totalUsers} />
        <Card title="Orders" value={data.totalOrders} />
        <Card title="Income" value={`Rs. ${data.totalIncome}`} highlight />

      </div>

      {/* ===== Processing Orders ===== */}
      <div className="bg-white rounded-xl shadow-sm border p-5">

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            Processing Orders
          </h2>
          <span className="text-sm text-gray-500">
            Live order activity
          </span>
        </div>

        <div className="border rounded-lg overflow-hidden">
          <div className="max-h-[620px] overflow-y-auto">

            <table className="w-full border-collapse text-sm">
              <thead className="sticky top-0 bg-gray-100 z-10">
                <tr>
                  <th className="border p-3 font-semibold text-gray-700">
                    Order ID
                  </th>
                  <th className="border p-3 font-semibold text-gray-700">
                    Customer
                  </th>
                  <th className="border p-3 font-semibold text-gray-700">
                    Total
                  </th>
                  <th className="border p-3 font-semibold text-gray-700">
                    Payment
                  </th>
                  <th className="border p-3 font-semibold text-gray-700">
                    Date
                  </th>
                </tr>
              </thead>

              <tbody>
                {data.processingOrders.map((order) => (
                  <tr
                    key={order._id}
                    className="text-center hover:bg-gray-50 transition"
                  >
                    <td className="border p-3 font-mono text-gray-600">
                      #{order._id.slice(-6)}
                    </td>
                    <td className="border p-3">
                      {order.user?.firstName} {order.user?.lastName}
                    </td>
                    <td className="border p-3 font-semibold text-green-600">
                      Rs. {order.totalPrice}
                    </td>
                    <td className="border p-3">
                      <span className="px-2 py-1 rounded-full bg-blue-100 text-blue-700 text-xs">
                        {order.paymentMethod}
                      </span>
                    </td>
                    <td className="border p-3 text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        </div>
      </div>

    </div>
  );
};

const Card = ({ title, value, highlight }) => (
  <div
    className={`rounded-xl shadow-sm border p-5 text-center transition hover:shadow-md ${
      highlight ? "bg-green-50 border-green-200" : "bg-white"
    }`}
  >
    <h3 className="text-sm text-gray-500 uppercase tracking-wide">
      {title}
    </h3>
    <p
      className={`text-2xl font-bold mt-2 ${
        highlight ? "text-green-700" : "text-gray-800"
      }`}
    >
      {value}
    </p>
  </div>
);

export default AdminDashboardHome;

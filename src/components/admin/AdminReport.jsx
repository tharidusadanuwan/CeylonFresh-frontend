import React, { useState } from "react";
import axios from "axios";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const AdminReport = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchReport = async () => {
    if (!startDate || !endDate) {
      alert("Please select both start and end date");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:5000/api/admin/report/income`,
        { params: { startDate, endDate } }
      );
      setReport(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch report");
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Prepare chart data
  const chartData = report.map((r) => ({
    month: `${r._id.month}/${r._id.year}`,
    totalIncome: r.totalIncome,
  }));

  return (
    <div className="p-5">
      <h2 className="text-2xl font-semibold mb-4">Monthly Income Report</h2>

      {/* Date Selection */}
      <div className="flex gap-4 mb-4">
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="border px-3 py-2 rounded"
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="border px-3 py-2 rounded"
        />
        <button
          onClick={fetchReport}
          className="bg-primary text-white px-4 py-2 rounded"
        >
          Generate Report
        </button>
        {report.length > 0 && (
          <button
            onClick={handlePrint}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Print Report
          </button>
        )}
      </div>

      {/* Loading */}
      {loading && <p>Loading...</p>}

      {/* Chart */}
      {report.length > 0 && (
        <div className="w-full h-64 mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `Rs. ${value}`} />
              <Bar dataKey="totalIncome" fill="#2563EB" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Report Table */}
{report.length > 0 && (
  <div className="border rounded overflow-hidden mt-4">
    <div className="max-h-[420px] overflow-y-auto"> {/* Scroll container */}
      <table className="w-full border-collapse">
        <thead className="sticky top-0 bg-gray-200 z-10">
          <tr>
            <th className="border p-2">Month</th>
            <th className="border p-2">Year</th>
            <th className="border p-2">Total Income</th>
            <th className="border p-2">Order Count</th>
          </tr>
        </thead>

        <tbody>
          {report.map((r, idx) => (
            <tr key={idx} className="text-center">
              <td className="border p-2">{r._id.month}</td>
              <td className="border p-2">{r._id.year}</td>
              <td className="border p-2">Rs. {r.totalIncome}</td>
              <td className="border p-2">{r.orderCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)}


      {report.length === 0 && !loading && <p>No data to show</p>}
    </div>
  );
};

export default AdminReport;

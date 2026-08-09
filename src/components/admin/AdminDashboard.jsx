import React, { useState, useEffect } from "react";
import { FaTachometerAlt } from "react-icons/fa";
import {
  FaStore,
  FaTags,
  FaBox,
  FaShoppingCart,
  FaChartLine,
  FaUsers,
  FaUserShield,
  FaSignOutAlt,
} from "react-icons/fa";
import ShopManagement from "./ShopManagement";
import CategoryManagement from "./CategoryManagement"; 
import ProductManagement from "./ProductManagement";
import OrdersManagement from "./OrdersManagement";
import AdminReport from "./AdminReport";
import UserManagement from "./UserManagement";
import AdminManagement from "./AdminManagement";
import AdminDashboardHome from "./AdminDashboardHome";

// You can later import other components like CategoryManagement, ProductManagement, etc.

const AdminDashboard = () => {
  const [active, setActive] = useState("dashboard");
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    const storedAdmin = localStorage.getItem("admin");
    if (!storedAdmin) {
      // Redirect to login if not logged in
      window.location.href = "/admin/login";
      return;
    }
    setAdmin(JSON.parse(storedAdmin));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("admin");
    window.location.href = "/admin/login";
  };

  // Render main content based on active tab
  const renderContent = () => {
  switch (active) {
    case "dashboard":
  return <AdminDashboardHome />;
    case "shop":
      return <ShopManagement />;
    case "category":
      return <CategoryManagement />;
    case "product":
      return <ProductManagement />;
    case "order":
      return <OrdersManagement />;   
    case "report":
      return <AdminReport />;   
    case "user":
    return <UserManagement />;
    case "admin":
  return <AdminManagement />;
    default:
      return <h2 className="text-xl font-semibold">Dashboard</h2>;
  }
};



  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800 text-white flex flex-col">
        <div className="p-4 text-2xl font-bold text-center border-b border-gray-700">
          Admin Dashboard
        </div>

        <div className="flex-1 p-2 space-y-2">
          <SidebarItem
  icon={<FaTachometerAlt />}
  label="Dashboard"
  active={active === "dashboard"}
  onClick={() => setActive("dashboard")}
/>

          <SidebarItem
            icon={<FaStore />}
            label="Shop"
            active={active === "shop"}
            onClick={() => setActive("shop")}
          />
          <SidebarItem
            icon={<FaTags />}
            label="Category"
            active={active === "category"}
            onClick={() => setActive("category")}
          />
          <SidebarItem
            icon={<FaBox />}
            label="Product"
            active={active === "product"}
            onClick={() => setActive("product")}
          />
          <SidebarItem
            icon={<FaShoppingCart />}
            label="Order"
            active={active === "order"}
            onClick={() => setActive("order")}
          />
          <SidebarItem
            icon={<FaChartLine />}
            label="Report"
            active={active === "report"}
            onClick={() => setActive("report")}
          />
          <SidebarItem
            icon={<FaUsers />}
            label="User"
            active={active === "user"}
            onClick={() => setActive("user")}
          />
          <SidebarItem
            icon={<FaUserShield />}
            label="Admin"
            active={active === "admin"}
            onClick={() => setActive("admin")}
          />
        </div>

        <div
          className="p-4 border-t border-gray-700 cursor-pointer flex items-center gap-2 hover:bg-gray-700"
          onClick={handleLogout}
        >
          <FaSignOutAlt /> Logout
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 bg-gray-100 overflow-auto">
        <h1 className="text-2xl font-bold mb-4">Welcome, {admin?.username}</h1>
        {renderContent()}
      </div>
    </div>
  );
};

// Sidebar item component
const SidebarItem = ({ icon, label, active, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-2 p-3 rounded cursor-pointer hover:bg-gray-700 ${
        active ? "bg-gray-700" : ""
      }`}
    >
      {icon}
      <span>{label}</span>
    </div>
  );
};

export default AdminDashboard;

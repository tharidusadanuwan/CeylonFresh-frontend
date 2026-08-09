import React from "react";
import Navbar from "./components/Navbar";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./components/Login"; 
import Footer from "./components/Footer";
import { useAppcontext } from "./context/Appcontext";
import { Toaster } from "react-hot-toast";
import AllProducts from "./pages/AllProducts";
import ProductCategory from "./pages/ProductCategory";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import AddAddress from "./pages/AddAddress";
import MyOrders from "./pages/MyOrders";
import SellerLogin from "./components/seller/SellerLogin";
import SellerLayout from "./pages/seller/SellerLayout";
import AddProdust from "./pages/seller/AddProdust";
import ProductList from "./pages/seller/ProductList";
import Orders from "./pages/seller/Orders";
import AdminLogin from "./components/admin/AdminLogin";
import AdminDashboard from "./components/admin/AdminDashboard";

function App() {
  const location = useLocation();
  const isSellerPath = location.pathname.includes("seller");
  const isAdminPath = location.pathname.includes("admin");   
  const { showUserLogin, isSeller } = useAppcontext(); 

  return (
    <div className="text-default min-h-screen text-gray-700 bg-white">
      
      {/* Navbar only for USER */}
      {!isSellerPath && !isAdminPath && <Navbar />}

      {showUserLogin && <Login />}
      <Toaster />

      <div className={`${isSellerPath || isAdminPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}>
        <Routes>
          
          {/* USER SIDE */}
          <Route path="/" element={<Home />} />
          <Route path="Products" element={<AllProducts />} />
          <Route path="Products/:category" element={<ProductCategory />} />
          <Route path="/Products/:category/:id" element={<ProductDetails />} />
          <Route path="/Cart" element={<Cart />} />
          <Route path="/add-address" element={<AddAddress />} />
          <Route path="/my-orders" element={<MyOrders />} />

          {/* SELLER */}
          <Route path="/seller" element={isSeller ? <SellerLayout /> : <SellerLogin />}>
            <Route index element={isSeller ? <AddProdust/> : null}/>
            <Route path="product-list" element={<ProductList/>}/>
            <Route path="orders" element={<Orders/>}/>
          </Route>

          {/* ADMIN */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

        </Routes>
      </div>

      {/* Footer only for USER */}
      {!isSellerPath && !isAdminPath && <Footer />}
    </div>
  );
}

export default App;


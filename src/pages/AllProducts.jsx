
import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import axios from "axios";

const PRODUCTS_PER_PAGE = 30;

const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  // --------------------------------------------------
  // Render Backend API URL
  // --------------------------------------------------
  const API_BASE =
    import.meta.env.VITE_API_URL ||
    "https://ceylonfresh-server.onrender.com";

  // --------------------------------------------------
  // Fetch products from Render backend
  // --------------------------------------------------
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const res = await axios.get(
          `${API_BASE}/api/products`
        );

        const productsData = Array.isArray(res.data)
          ? res.data
          : [];

        setProducts(productsData);
      } catch (err) {
        console.error(
          "Failed to load products:",
          err
        );

        console.error(
          "Server response:",
          err.response?.data
        );

        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // --------------------------------------------------
  // Filter products by search query
  // --------------------------------------------------
  const filteredProducts = products.filter((product) =>
    product?.name
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  // --------------------------------------------------
  // Pagination calculations
  // --------------------------------------------------
  const totalPages = Math.ceil(
    filteredProducts.length / PRODUCTS_PER_PAGE
  );

  const startIndex =
    (currentPage - 1) * PRODUCTS_PER_PAGE;

  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );

  // --------------------------------------------------
  // Go to page
  // --------------------------------------------------
  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // --------------------------------------------------
  // Loading state
  // --------------------------------------------------
  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <p className="text-gray-500 text-lg">
          Loading products...
        </p>
      </div>
    );
  }

  // --------------------------------------------------
  // Main UI
  // --------------------------------------------------
  return (
    <div className="mt-16 pb-16">
      {/* -------------------------------------------- */}
      {/* Header + Search */}
      {/* -------------------------------------------- */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-700">
          All Products
        </h1>

        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full md:w-72 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* -------------------------------------------- */}
      {/* Products Grid */}
      {/* -------------------------------------------- */}

      {currentProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-5">
          {currentProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center h-[40vh]">
          <p className="text-2xl font-medium text-primary">
            No products found.
          </p>
        </div>
      )}

      {/* -------------------------------------------- */}
      {/* Pagination */}
      {/* -------------------------------------------- */}

      {totalPages > 1 && (
        <div className="flex justify-center items-center mt-8 gap-2 flex-wrap">
          {/* Previous */}
          <button
            type="button"
            onClick={() =>
              goToPage(currentPage - 1)
            }
            disabled={currentPage === 1}
            className="px-3 py-1 border rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition"
          >
            Prev
          </button>

          {/* Page Numbers */}
          {Array.from(
            { length: totalPages },
            (_, i) => i + 1
          ).map((page) => (
            <button
              type="button"
              key={page}
              onClick={() => goToPage(page)}
              className={`px-3 py-1 border rounded transition ${
                page === currentPage
                  ? "bg-primary text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              {page}
            </button>
          ))}

          {/* Next */}
          <button
            type="button"
            onClick={() =>
              goToPage(currentPage + 1)
            }
            disabled={
              currentPage === totalPages
            }
            className="px-3 py-1 border rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AllProducts;


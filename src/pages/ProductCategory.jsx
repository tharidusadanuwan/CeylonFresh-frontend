
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";

const ProductCategory = () => {
  const { category } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // --------------------------------------------------
  // Render Backend API URL
  // --------------------------------------------------
  const API_BASE =
    import.meta.env.VITE_API_URL ||
    "https://ceylonfresh-server.onrender.com";

  // --------------------------------------------------
  // Fetch products by category
  // --------------------------------------------------
  useEffect(() => {
    const fetchCategoryProducts = async () => {
      if (!category) {
        setProducts([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        const response = await fetch(
          `${API_BASE}/api/products/category/${encodeURIComponent(
            category
          )}`
        );

        if (!response.ok) {
          throw new Error(
            `Failed to fetch products: ${response.status}`
          );
        }

        const data = await response.json();

        setProducts(
          Array.isArray(data) ? data : []
        );
      } catch (err) {
        console.error(
          "Failed to fetch category products:",
          err
        );

        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryProducts();
  }, [category]);

  // --------------------------------------------------
  // Loading
  // --------------------------------------------------
  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <p className="text-gray-500 text-lg">
          Loading...
        </p>
      </div>
    );
  }

  // --------------------------------------------------
  // Main UI
  // --------------------------------------------------
  return (
    <div className="mt-16 pb-16">
      {/* Category Title */}
      <h1 className="text-2xl md:text-3xl font-semibold text-gray-700">
        {category
          ? category.toUpperCase()
          : "PRODUCTS"}
      </h1>

      {/* Products */}
      {products.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-5 mt-6">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center h-[60vh]">
          <p className="text-2xl font-medium text-primary text-center">
            No products found in this category.
          </p>
        </div>
      )}
    </div>
  );
};

export default ProductCategory;


import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAppcontext } from "../context/Appcontext";

const BASE_URL = import.meta.env.VITE_API_URL;
const API_URL = `${BASE_URL}/api/categories`;

const fallbackColors = [
  "#ecfeff",
  "#fef3c7",
  "#fce7f3",
  "#ede9fe",
  "#dcfce7",
  "#fff7ed",
  "#f1f5f9",
];

const Categories = () => {
  const { navigate } = useAppcontext();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get(API_URL);
      setCategories(res.data);
    } catch (error) {
      console.error("Failed to load categories", error);
    }
  };

  return (
    <div className="mt-16">
      <p className="text-2xl md:text-3xl font-medium mb-6">
        Categories
      </p>

      {/* Scroll Container */}
      <div className="overflow-x-auto">
        <div
          className="grid gap-6"
          style={{
            gridAutoFlow: "column",
            gridAutoColumns: "minmax(140px, 1fr)",
          }}
        >
          {categories.map((category, index) => (
            <div
              key={category._id}
              className="group cursor-pointer py-5 px-3 rounded-lg flex flex-col justify-center items-center min-w-[140px]"
              style={{
                backgroundColor:
                  category.bgColor ||
                  fallbackColors[index % fallbackColors.length],
              }}
              onClick={() => {
                navigate(`/products/${category.name.toLowerCase()}`);
                window.scrollTo(0, 0);
              }}
            >
              <img
                src={`${BASE_URL}${category.image}`}
                alt={category.name}
                className="group-hover:scale-110 transition max-w-24 h-24 object-contain"
              />
              <p className="text-sm font-medium mt-2 text-center">
                {category.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Hint */}
      <p className="text-sm text-gray-500 mt-2">
        👉 Scroll horizontally to see more categories
      </p>
    </div>
  );
};

export default Categories;






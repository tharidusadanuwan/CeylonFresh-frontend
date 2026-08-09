import React from "react";
import { assets } from "../assets/assets";
import { useAppcontext } from "../context/Appcontext";

const ProductCard = ({ product }) => {
  const { currency, addToCart, removeFromCart, cartItems, navigate } =
    useAppcontext();

  if (!product) return null;

  const BASE_URL = import.meta.env.VITE_API_URL;

  // ✅ Safe image handling
  const imageUrl =
    product.images?.length > 0
      ? `${BASE_URL}${product.images[0]}`
      : assets.placeholder_image; // optional fallback image

  // ✅ Category name
  const categoryName = product.category?.name || "general";

  // ✅ Calculate rating from feedbacks
  const ratingCount = product.feedbacks?.length || 0;
  const averageRating =
    ratingCount > 0
      ? Math.round(
          product.feedbacks.reduce((sum, f) => sum + (f.rating || 0), 0) /
            ratingCount
        )
      : 0;

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        navigate(`/products/${categoryName.toLowerCase()}/${product._id}`);
        window.scrollTo(0, 0);
      }}
      className="border border-gray-500/20 rounded-md md:px-4 px-3 py-3 bg-white min-w-56 max-w-56 w-full flex flex-col"
    >
      {/* Image */}
      <div className="group cursor-pointer flex items-center justify-center px-2 h-[160px]">
        <img
          className="group-hover:scale-105 transition max-h-[140px] w-auto object-contain"
          src={imageUrl}
          alt={product.name}
        />
      </div>

      {/* Info */}
      <div className="text-gray-500/60 text-sm flex flex-col flex-1">
        <p>{categoryName}</p>

        <p className="text-gray-700 font-medium text-lg truncate w-full min-h-[28px]">
          {product.name}
        </p>

        {/* ⭐ Rating */}
        <div className="flex items-center gap-0.5 min-h-[20px]">
          {Array(5)
            .fill("")
            .map((_, i) => (
              <img
                key={i}
                className="md:w-3.5 w-3"
                src={
                  i < averageRating
                    ? assets.star_icon
                    : assets.star_dull_icon
                }
                alt="star"
              />
            ))}
          <p>({ratingCount})</p>
        </div>

        <div className="flex-1" />

        {/* Price + Cart */}
        <div className="flex items-end justify-between mt-3">
          <p className="md:text-xl text-base font-medium text-primary">
            {currency}
            {product.price}
          </p>

          <div className="text-primary">
            {!cartItems[product._id] ? (
              <button
                className="flex items-center justify-center gap-1 bg-primary/10 border border-primary/40 md:w-[80px] w-[64px] h-[34px] rounded cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product._id);
                }}
              >
                <img src={assets.cart_icon} alt="cart_icon" />
                Add
              </button>
            ) : (
              <div
                className="flex items-center justify-center gap-2 md:w-20 w-16 h-[34px] bg-primary/25 rounded select-none"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => removeFromCart(product._id)}
                  className="cursor-pointer text-md px-2 h-full"
                >
                  -
                </button>

                <span className="w-5 text-center">
                  {cartItems[product._id]}
                </span>

                <button
                  onClick={() => addToCart(product._id)}
                  className="cursor-pointer text-md px-2 h-full"
                >
                  +
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

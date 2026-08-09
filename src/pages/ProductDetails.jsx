
import { useEffect, useState } from "react";
import { useAppcontext } from "../context/Appcontext";
import { useParams, Link } from "react-router-dom";
import { assets } from "../assets/assets";
import ProductCard from "../components/ProductCard";
import axios from "axios";

const ProductDetails = () => {
  const {
    navigate,
    currency,
    addToCart,
    user,
  } = useAppcontext();

  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] =
    useState([]);
  const [thumbnail, setThumbnail] = useState(null);
  const [loading, setLoading] = useState(true);

  const [feedbackText, setFeedbackText] =
    useState("");
  const [feedbackRating, setFeedbackRating] =
    useState(5);
  const [submittingFeedback, setSubmittingFeedback] =
    useState(false);

  // --------------------------------------------------
  // Render Backend API URL
  // --------------------------------------------------
  const API_BASE =
    import.meta.env.VITE_API_URL ||
    "https://ceylonfresh-server.onrender.com";

  // --------------------------------------------------
  // Image URL helper
  // --------------------------------------------------
  const getImageUrl = (image) => {
    if (!image) {
      return "/placeholder.png";
    }

    // Already a complete URL
    if (
      image.startsWith("http://") ||
      image.startsWith("https://")
    ) {
      return image;
    }

    // Backend relative image path
    return `${API_BASE}${
      image.startsWith("/") ? image : `/${image}`
    }`;
  };

  // ==================================================
  // FETCH PRODUCT DETAILS
  // ==================================================
  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) {
        setProduct(null);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        // ----------------------------------------------
        // Fetch selected product
        // ----------------------------------------------
        const res = await axios.get(
          `${API_BASE}/api/products/${id}`
        );

        const productData = res.data;

        // Convert image paths to full Render URLs
        const updatedProduct = {
          ...productData,
          images: Array.isArray(productData.images)
            ? productData.images.map((image) =>
                getImageUrl(image)
              )
            : [],
        };

        setProduct(updatedProduct);

        setThumbnail(
          updatedProduct.images?.[0] || null
        );

        // ----------------------------------------------
        // Fetch related products
        // ----------------------------------------------
        if (productData.category?.name) {
          const relatedRes = await axios.get(
            `${API_BASE}/api/products/category/${encodeURIComponent(
              productData.category.name
            )}`
          );

          const relatedData = Array.isArray(
            relatedRes.data
          )
            ? relatedRes.data
            : [];

          const filteredRelatedProducts =
            relatedData
              .filter(
                (p) =>
                  p._id !== productData._id
              )
              .slice(0, 5)
              .map((relatedProduct) => ({
                ...relatedProduct,
                images: Array.isArray(
                  relatedProduct.images
                )
                  ? relatedProduct.images.map(
                      (image) =>
                        getImageUrl(image)
                    )
                  : [],
              }));

          setRelatedProducts(
            filteredRelatedProducts
          );
        } else {
          setRelatedProducts([]);
        }
      } catch (err) {
        console.error(
          "Failed to load product:",
          err
        );

        console.error(
          "Server response:",
          err.response?.data
        );

        setProduct(null);
        setRelatedProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // ==================================================
  // SUBMIT FEEDBACK
  // ==================================================
  const submitFeedback = async () => {
    if (!user) {
      alert(
        "Please login to submit feedback"
      );
      return;
    }

    if (!feedbackText.trim()) {
      alert(
        "Feedback cannot be empty"
      );
      return;
    }

    try {
      setSubmittingFeedback(true);

      const res = await axios.post(
        `${API_BASE}/api/products/${id}/feedback`,
        {
          comment: feedbackText.trim(),
          rating: feedbackRating,
          userId: user._id,
        }
      );

      setProduct((prev) => ({
        ...prev,
        feedbacks: [
          ...(prev.feedbacks || []),
          res.data,
        ],
      }));

      setFeedbackText("");
      setFeedbackRating(5);

      alert(
        "Feedback submitted successfully ✅"
      );
    } catch (err) {
      console.error(
        "Failed to submit feedback:",
        err
      );

      console.error(
        "Server response:",
        err.response?.data
      );

      alert(
        err?.response?.data?.message ||
          "Failed to submit feedback"
      );
    } finally {
      setSubmittingFeedback(false);
    }
  };

  // ==================================================
  // LOADING
  // ==================================================
  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <p className="text-gray-500 text-lg">
          Loading...
        </p>
      </div>
    );
  }

  // ==================================================
  // PRODUCT NOT FOUND
  // ==================================================
  if (!product) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <p className="text-2xl font-medium text-primary">
          Product not found
        </p>
      </div>
    );
  }

  // ==================================================
  // AVERAGE RATING
  // ==================================================
  const ratingCount =
    product.feedbacks?.length || 0;

  const averageRating =
    ratingCount > 0
      ? product.feedbacks.reduce(
          (sum, feedback) =>
            sum + (feedback.rating || 0),
          0
        ) / ratingCount
      : 0;

  return (
    <div className="mt-8 pb-16">
      {/* ==================================================
          BREADCRUMB
      ================================================== */}

      <div className="text-sm text-gray-500 mb-5">
        <Link
          to="/"
          className="hover:text-primary"
        >
          Home
        </Link>

        <span className="mx-2">/</span>

        <Link
          to="/products"
          className="hover:text-primary"
        >
          Products
        </Link>

        <span className="mx-2">/</span>

        <Link
          to={`/products/${
            product.category?.name?.toLowerCase() ||
            ""
          }`}
          className="hover:text-primary"
        >
          {product.category?.name ||
            "Category"}
        </Link>

        <span className="mx-2">/</span>

        <span className="text-gray-700">
          {product.name}
        </span>
      </div>

      {/* ==================================================
          MAIN PRODUCT SECTION
      ================================================== */}

      <div className="flex flex-col md:flex-row gap-16 mt-6">
        {/* ==================================================
            PRODUCT IMAGES
        ================================================== */}

        <div className="flex gap-3">
          {/* Thumbnail Images */}
          <div className="flex flex-col gap-3">
            {product.images?.map(
              (image, index) => (
                <div
                  key={index}
                  onClick={() =>
                    setThumbnail(image)
                  }
                  className={`border max-w-24 border-gray-300 rounded overflow-hidden cursor-pointer ${
                    thumbnail === image
                      ? "border-primary"
                      : ""
                  }`}
                >
                  <img
                    src={getImageUrl(image)}
                    alt={`Thumbnail ${
                      index + 1
                    }`}
                    className="w-full h-full object-cover"
                  />
                </div>
              )
            )}
          </div>

          {/* Main Image */}
          <div className="border border-gray-300 max-w-100 rounded overflow-hidden">
            <img
              src={getImageUrl(thumbnail)}
              alt="Selected product"
              className="w-full h-full object-contain max-h-[400px]"
            />
          </div>
        </div>

        {/* ==================================================
            PRODUCT DETAILS
        ================================================== */}

        <div className="text-sm w-full md:w-1/2">
          {/* Product Name */}
          <h1 className="text-3xl font-medium">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-2">
            {Array(5)
              .fill("")
              .map((_, index) => (
                <img
                  key={index}
                  src={
                    index <
                    Math.round(
                      averageRating
                    )
                      ? assets.star_icon
                      : assets.star_dull_icon
                  }
                  alt="star"
                  className="w-4"
                />
              ))}

            <p className="text-base ml-2">
              ({ratingCount})
            </p>
          </div>

          {/* Price */}
          <div className="mt-6">
            <p className="text-gray-500 line-through">
              MRP: {currency}
              {product.price}
            </p>

            <p className="text-2xl font-semibold text-primary">
              Offer: {currency}
              {product.offerPrice ??
                product.price}
            </p>

            <span className="text-gray-500 text-sm">
              (inclusive of all taxes)
            </span>
          </div>

          {/* Description */}
          <p className="text-base font-medium mt-6">
            About Product
          </p>

          <ul className="list-disc ml-5 text-gray-700/70">
            {Array.isArray(
              product.description
            ) ? (
              product.description.map(
                (description, index) => (
                  <li key={index}>
                    {description}
                  </li>
                )
              )
            ) : (
              <li>
                {product.description ||
                  "No description available."}
              </li>
            )}
          </ul>

          {/* ==================================================
              ADD TO CART
          ================================================== */}

          <div className="flex items-center mt-10 gap-4 text-base">
            <button
              type="button"
              onClick={() =>
                addToCart(product._id)
              }
              className="w-full py-3.5 cursor-pointer font-medium bg-gray-100 text-gray-800 hover:bg-gray-200 transition"
            >
              Add to Cart
            </button>

            <button
              type="button"
              onClick={() => {
                addToCart(product._id);
                navigate("/cart");
              }}
              className="w-full py-3.5 cursor-pointer font-medium bg-primary text-white hover:bg-primary-dull transition"
            >
              Buy now
            </button>
          </div>
        </div>
      </div>

      {/* ==================================================
          FEEDBACK SECTION
      ================================================== */}

      <div className="mt-16">
        <p className="text-2xl font-medium mb-4">
          Customer Feedback
        </p>

        {/* Existing Feedback */}
        {product.feedbacks?.length > 0 ? (
          <div className="flex flex-col gap-4">
            {product.feedbacks.map(
              (feedback, index) => (
                <div
                  key={
                    feedback._id ||
                    index
                  }
                  className="border p-3 rounded"
                >
                  <div className="flex items-center gap-2">
                    {Array(5)
                      .fill("")
                      .map((_, starIndex) => (
                        <img
                          key={starIndex}
                          src={
                            starIndex <
                            feedback.rating
                              ? assets.star_icon
                              : assets.star_dull_icon
                          }
                          alt="star"
                          className="w-4"
                        />
                      ))}

                    <span className="ml-2 font-medium">
                      {feedback.userName ||
                        "Anonymous"}
                    </span>
                  </div>

                  <p className="text-gray-700 mt-1">
                    {feedback.comment}
                  </p>
                </div>
              )
            )}
          </div>
        ) : (
          <p className="text-gray-500">
            No feedback yet
          </p>
        )}

        {/* ==================================================
            ADD FEEDBACK
        ================================================== */}

        <div className="mt-6 flex flex-col gap-3">
          <p className="font-medium">
            Add your feedback:
          </p>

          <textarea
            value={feedbackText}
            onChange={(e) =>
              setFeedbackText(
                e.target.value
              )
            }
            className="border border-gray-300 rounded p-2 w-full"
            rows={3}
            placeholder="Write your feedback here"
          />

          <div className="flex items-center gap-2">
            <label>
              Rating:
            </label>

            <select
              value={feedbackRating}
              onChange={(e) =>
                setFeedbackRating(
                  Number(e.target.value)
                )
              }
              className="border border-gray-300 rounded p-1"
            >
              {[5, 4, 3, 2, 1].map(
                (rating) => (
                  <option
                    key={rating}
                    value={rating}
                  >
                    {rating} Star
                    {rating > 1
                      ? "s"
                      : ""}
                  </option>
                )
              )}
            </select>

            <button
              type="button"
              onClick={submitFeedback}
              disabled={
                submittingFeedback
              }
              className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dull transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submittingFeedback
                ? "Submitting..."
                : "Submit"}
            </button>
          </div>
        </div>
      </div>

      {/* ==================================================
          RELATED PRODUCTS
      ================================================== */}

      <div className="flex flex-col items-center mt-20">
        <div className="flex flex-col items-center w-max">
          <p className="text-3xl font-medium">
            Related Products
          </p>

          <div className="w-20 h-0.5 bg-primary rounded-full mt-2"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-5 mt-6 w-full">
          {relatedProducts.map(
            (relatedProduct) => (
              <ProductCard
                key={relatedProduct._id}
                product={
                  relatedProduct
                }
              />
            )
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            navigate("/products");
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          }}
          className="mx-auto cursor-pointer px-12 my-16 py-2.5 border rounded text-primary hover:bg-primary/10 transition"
        >
          See more
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;


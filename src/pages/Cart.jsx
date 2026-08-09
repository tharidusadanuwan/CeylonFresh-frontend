
import axios from "axios";
import { useEffect, useState } from "react";
import { useAppcontext } from "../context/Appcontext";
import { assets } from "../assets/assets";

const Cart = () => {
  const { currency, navigate, user } = useAppcontext();

  const [cartArray, setCartArray] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentOption, setPaymentOption] = useState("COD");

  // --------------------------------------------------
  // Render Backend API URL
  // --------------------------------------------------
  const API_BASE =
    import.meta.env.VITE_API_URL ||
    "https://ceylonfresh-server.onrender.com";

  // --------------------------------------------------
  // Get full image URL
  // --------------------------------------------------
  const getImageUrl = (img) => {
    if (!img) return "/placeholder.png";

    // Already a complete URL
    if (img.startsWith("http://") || img.startsWith("https://")) {
      return img;
    }

    // Convert relative backend image path
    return `${API_BASE}${img.startsWith("/") ? img : `/${img}`}`;
  };

  // --------------------------------------------------
  // Fetch user address
  // --------------------------------------------------
  const fetchUserAddress = async () => {
    if (!user?._id) return;

    try {
      const res = await axios.get(
        `${API_BASE}/api/users/${user._id}`
      );

      const data = res.data;

      if (data?.street || data?.city) {
        setSelectedAddress({
          street: data.street || "",
          city: data.city || "",
          state: data.state || "",
          country: "Sri Lanka",
          zipCode: data.zipCode || "",
        });
      } else {
        setSelectedAddress(null);
      }
    } catch (err) {
      console.error("Failed to fetch address:", err);
      setSelectedAddress(null);
    }
  };

  // --------------------------------------------------
  // Fetch cart from Render backend
  // --------------------------------------------------
  const fetchCart = async () => {
    if (!user?._id) {
      setCartArray([]);
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get(
        `${API_BASE}/api/cart/${user._id}`
      );

      const items = res.data?.items || [];

      const mappedItems = items
        .filter((item) => item.product)
        .map((item) => ({
          _id: item.product._id,
          name: item.product.name,

          // Backend may return images or image
          image: Array.isArray(item.product.images)
            ? item.product.images[0]
            : item.product.image,

          category: item.product.category,

          offerPrice:
            item.product.offerPrice ??
            item.product.price ??
            item.price ??
            0,

          width: item.product.width,

          quantity: item.quantity,
        }));

      setCartArray(mappedItems);
    } catch (err) {
      console.error("Cart fetch failed:", err);
      console.error("Cart response:", err.response?.data);

      setCartArray([]);
    } finally {
      setLoading(false);
    }
  };

  // --------------------------------------------------
  // Load cart + address when user changes
  // --------------------------------------------------
  useEffect(() => {
    if (!user?._id) {
      setCartArray([]);
      setSelectedAddress(null);
      setLoading(false);
      return;
    }

    setLoading(true);

    fetchCart();
    fetchUserAddress();
  }, [user]);

  // --------------------------------------------------
  // Update quantity
  // --------------------------------------------------
  const updateQuantity = async (productId, quantity) => {
    if (!user?._id) {
      alert("Please login first.");
      return;
    }

    if (quantity < 1) return;

    try {
      await axios.post(
        `${API_BASE}/api/cart/update`,
        {
          userId: user._id,
          productId,
          quantity,
        }
      );

      await fetchCart();
    } catch (err) {
      console.error("Update quantity failed:", err);
      console.error("Update response:", err.response?.data);

      alert(
        err.response?.data?.message ||
          "Failed to update cart quantity."
      );
    }
  };

  // --------------------------------------------------
  // Remove item from cart
  // --------------------------------------------------
  const removeItem = async (productId) => {
    if (!user?._id) {
      alert("Please login first.");
      return;
    }

    try {
      await axios.post(
        `${API_BASE}/api/cart/remove`,
        {
          userId: user._id,
          productId,
        }
      );

      await fetchCart();
    } catch (err) {
      console.error("Remove item failed:", err);
      console.error("Remove response:", err.response?.data);

      alert(
        err.response?.data?.message ||
          "Failed to remove item from cart."
      );
    }
  };

  // --------------------------------------------------
  // Cart total
  // --------------------------------------------------
  const getCartAmount = () => {
    return cartArray.reduce(
      (sum, item) =>
        sum +
        Number(item.offerPrice || 0) *
          Number(item.quantity || 0),
      0
    );
  };

  // --------------------------------------------------
  // Place order
  // --------------------------------------------------
  const placeOrder = async () => {
    if (!user?._id) {
      alert("Please login first.");
      return;
    }

    if (!cartArray.length) {
      alert("Your cart is empty.");
      return;
    }

    if (!selectedAddress) {
      alert("Please add delivery address first!");
      return;
    }

    try {
      const subtotal = getCartAmount();
      const tax = (subtotal * 2) / 100;
      const totalPrice = subtotal + tax;

      const orderPayload = {
        user: user._id,

        items: cartArray.map((item) => ({
          product: item._id,
          quantity: item.quantity,
          price: item.offerPrice,
        })),

        shippingAddress: {
          street: selectedAddress.street,
          city: selectedAddress.city,
          state: selectedAddress.state || "",
          zipCode: selectedAddress.zipCode || "",
        },

        paymentMethod:
          paymentOption === "COD"
            ? "Cash"
            : paymentOption,

        totalPrice,
      };

      const res = await axios.post(
        `${API_BASE}/api/orders`,
        orderPayload
      );

      console.log("Order response:", res.data);

      alert("✅ Order placed successfully!");

      setCartArray([]);

      navigate("/my-orders");
    } catch (err) {
      console.error("Order failed:", err);
      console.error("Order response:", err.response?.data);

      const errorMsg =
        err?.response?.data?.message ||
        "Failed to place order ❌";

      alert(`⚠ ${errorMsg}`);
    }
  };

  // --------------------------------------------------
  // Loading user
  // --------------------------------------------------
  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-gray-500">Loading user...</p>
      </div>
    );
  }

  // --------------------------------------------------
  // Loading cart
  // --------------------------------------------------
  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-gray-500">Loading cart...</p>
      </div>
    );
  }

  // --------------------------------------------------
  // Empty cart
  // --------------------------------------------------
  if (!cartArray.length) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <p className="text-xl text-gray-500">
          Cart is empty 🛒{" "}
          <span
            onClick={() => navigate("/products")}
            className="text-primary cursor-pointer underline"
          >
            Shop Now
          </span>
        </p>
      </div>
    );
  }

  // --------------------------------------------------
  // Main Cart UI
  // --------------------------------------------------
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 grid lg:grid-cols-[2fr_1fr] gap-10">
      {/* LEFT: Cart Items */}
      <div>
        <h1 className="text-2xl md:text-3xl font-semibold mb-8">
          Shopping Cart{" "}
          <span className="text-gray-500 text-base font-normal">
            {cartArray.length} Items
          </span>
        </h1>

        <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
          <p>Product Details</p>
          <p className="text-center">Subtotal</p>
          <p className="text-center">Action</p>
        </div>

        {cartArray.map((product, index) => {
          const imagePath = Array.isArray(product.image)
            ? product.image[0]
            : product.image;

          return (
            <div
              key={`${product._id}-${index}`}
              className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium pt-3"
            >
              {/* Product */}
              <div className="flex items-center md:gap-6 gap-3">
                <div className="cursor-pointer w-24 h-24 flex items-center justify-center border rounded overflow-hidden bg-white">
                  <img
                    className="max-w-full h-full object-cover"
                    src={getImageUrl(imagePath)}
                    alt={product.name}
                    onError={(e) => {
                      e.currentTarget.src =
                        "/placeholder.png";
                    }}
                  />
                </div>

                <div>
                  <p className="hidden md:block font-semibold text-gray-700">
                    {product.name}
                  </p>

                  <p>
                    Weight: {product.width || "N/A"}
                  </p>

                  <div className="flex items-center">
                    <p>Qty:</p>

                    <select
                      className="outline-none ml-1 bg-transparent cursor-pointer"
                      value={product.quantity}
                      onChange={(e) =>
                        updateQuantity(
                          product._id,
                          parseInt(e.target.value, 10)
                        )
                      }
                    >
                      {Array.from(
                        { length: 9 },
                        (_, i) => (
                          <option
                            key={i}
                            value={i + 1}
                          >
                            {i + 1}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>
              </div>

              {/* Subtotal */}
              <p className="text-center">
                {currency}
                {(
                  Number(product.offerPrice || 0) *
                  Number(product.quantity || 0)
                ).toFixed(2)}
              </p>

              {/* Remove */}
              <button
                type="button"
                onClick={() =>
                  removeItem(product._id)
                }
                className="mx-auto cursor-pointer"
                aria-label={`Remove ${product.name}`}
              >
                <img
                  src={assets.remove_icon}
                  className="w-6 h-6"
                  alt="Remove"
                />
              </button>
            </div>
          );
        })}

        {/* Continue Shopping */}
        <button
          type="button"
          onClick={() => {
            navigate("/products");
            window.scrollTo(0, 0);
          }}
          className="group cursor-pointer flex items-center mt-8 gap-2 text-primary font-medium"
        >
          <img
            className="group-hover:-translate-x-1 transition"
            src={assets.arrow_right_icon_colored}
            alt="arrow"
          />

          Continue Shopping
        </button>
      </div>

      {/* RIGHT: Order Summary */}
      <div className="max-w-[360px] w-full bg-gray-100/40 p-5 max-lg:mt-8 border border-gray-300/70">
        <h2 className="text-xl md:text-xl font-medium">
          Order Summary
        </h2>

        <hr className="border-gray-300 my-5" />

        <div className="mb-6">
          {/* Delivery Address */}
          <p className="text-sm font-medium uppercase">
            Delivery Address
          </p>

          <div className="relative flex justify-between items-start mt-2 gap-4">
            <p className="text-gray-500">
              {selectedAddress
                ? `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state}, ${selectedAddress.country}`
                : "No address found"}
            </p>

            <button
              type="button"
              onClick={() =>
                navigate("/add-address")
              }
              className="text-primary hover:underline cursor-pointer whitespace-nowrap"
            >
              Change
            </button>
          </div>

          {/* Payment Method */}
          <p className="text-sm font-medium uppercase mt-6">
            Payment Method
          </p>

          <select
            onChange={(e) =>
              setPaymentOption(e.target.value)
            }
            className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 outline-none"
            value={paymentOption}
          >
            <option value="COD">
              Cash On Delivery
            </option>

            <option value="Online">
              Online Payment
            </option>
          </select>
        </div>

        <hr className="border-gray-300" />

        {/* Price Summary */}
        <div className="text-gray-500 mt-4 space-y-2">
          <p className="flex justify-between">
            <span>Price</span>

            <span>
              {currency}
              {getCartAmount().toFixed(2)}
            </span>
          </p>

          <p className="flex justify-between">
            <span>Shipping Fee</span>

            <span className="text-green-600">
              Free
            </span>
          </p>

          <p className="flex justify-between">
            <span>Tax (2%)</span>

            <span>
              {currency}
              {((getCartAmount() * 2) / 100).toFixed(2)}
            </span>
          </p>

          <p className="flex justify-between text-lg font-medium mt-3">
            <span>Total Amount:</span>

            <span>
              {currency}
              {(
                getCartAmount() +
                (getCartAmount() * 2) / 100
              ).toFixed(2)}
            </span>
          </p>
        </div>

        {/* Place Order */}
        <button
          type="button"
          onClick={placeOrder}
          className="w-full py-3 mt-6 cursor-pointer bg-primary text-white font-medium hover:bg-primary-dull transition"
        >
          {paymentOption === "COD"
            ? "Place Order"
            : "Proceed to Checkout"}
        </button>
      </div>
    </div>
  );
};

export default Cart;


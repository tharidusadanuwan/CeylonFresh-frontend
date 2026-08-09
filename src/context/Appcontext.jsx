
import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import axios from "axios";

export const Appcontext = createContext();

export const AppcontextProvider = ({ children }) => {
  const currency = import.meta.env.VITE_CURRENCY || "$";
  const API_BASE =
    import.meta.env.VITE_API_URL || "https://ceylonfresh-server.onrender.com";

  const navigate = useNavigate();

  // ---------------- IMAGE URL HELPER ----------------

  const getImageUrl = (image) => {
    if (!image) return "";

    // Already a complete URL
    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    // Convert relative backend path to Render backend URL
    return `${API_BASE}${image.startsWith("/") ? image : `/${image}`}`;
  };

  // ---------------- LOAD USER SAFELY ----------------

  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");

      if (
        !savedUser ||
        savedUser === "undefined" ||
        savedUser === "null"
      ) {
        return null;
      }

      return JSON.parse(savedUser);
    } catch (error) {
      console.error("Invalid user data in localStorage:", error);
      localStorage.removeItem("user");
      return null;
    }
  });

  const [isSeller, setIsSeller] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [Products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [searchQuery, setSearchQuery] = useState("");

  // ---------------- SAVE USER AUTOMATICALLY ----------------

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
      } else {
        localStorage.removeItem("user");
      }
    } catch (error) {
      console.error("Failed to save user:", error);
    }
  }, [user]);

  // ---------------- PRODUCTS ----------------

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/products`);

      const products = Array.isArray(res.data) ? res.data : [];

      // Convert product image paths to complete backend URLs
      const updatedProducts = products.map((product) => ({
        ...product,
        images: Array.isArray(product.images)
          ? product.images.map((image) => getImageUrl(image))
          : [],
      }));

      setProducts(updatedProducts);
    } catch (err) {
      console.error("Failed to fetch products:", err);
      toast.error("Failed to load products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ---------------- CART BACKEND SYNC ----------------

  const loadCart = async () => {
    if (!user?._id) {
      setCartItems({});
      return;
    }

    try {
      const res = await axios.get(
        `${API_BASE}/api/cart/${user._id}`
      );

      const backendItems = res.data?.items || [];
      const mappedCart = {};

      backendItems.forEach((item) => {
        if (item.product?._id) {
          mappedCart[item.product._id] = item.quantity;
        }
      });

      setCartItems(mappedCart);
    } catch (err) {
      console.error("Load cart failed:", err);
    }
  };

  // ---------------- AUTO LOAD CART ----------------

  useEffect(() => {
    if (user?._id) {
      loadCart();
    } else {
      setCartItems({});
    }
  }, [user]);

  // ---------------- CART ACTIONS ----------------

  const addToCart = async (productId) => {
    if (!user?._id) {
      toast.error("Please login first");
      setShowUserLogin(true);
      return;
    }

    try {
      await axios.post(`${API_BASE}/api/cart/add`, {
        userId: user._id,
        productId,
      });

      toast.success("Added to cart");
      await loadCart();
    } catch (err) {
      console.error("Add cart error:", err);
      toast.error(
        err.response?.data?.message || "Failed to add to cart"
      );
    }
  };

  const updateCartItem = async (productId, quantity) => {
    if (!user?._id) return;

    try {
      await axios.post(`${API_BASE}/api/cart/update`, {
        userId: user._id,
        productId,
        quantity,
      });

      await loadCart();
    } catch (err) {
      console.error("Update cart error:", err);
      toast.error("Failed to update cart");
    }
  };

  const removeFromCart = async (productId) => {
    if (!user?._id) return;

    try {
      await axios.post(`${API_BASE}/api/cart/remove`, {
        userId: user._id,
        productId,
      });

      await loadCart();
      toast.success("Removed from cart");
    } catch (err) {
      console.error("Remove cart error:", err);
      toast.error("Failed to remove cart");
    }
  };

  // ---------------- CART HELPERS ----------------

  const getCartCount = () => {
    return Object.values(cartItems).reduce(
      (sum, quantity) => sum + quantity,
      0
    );
  };

  const getCartAmount = () => {
    let total = 0;

    for (const productId in cartItems) {
      const product = Products.find(
        (p) => p._id === productId
      );

      if (product) {
        const price =
          product.offerPrice ??
          product.price ??
          0;

        total += price * cartItems[productId];
      }
    }

    return total;
  };

  // ---------------- LOGOUT ----------------

  const logout = () => {
    setUser(null);
    setCartItems({});
    localStorage.removeItem("user");
    toast.success("Logged out");
    navigate("/");
  };

  // ---------------- CONTEXT VALUE ----------------

  const value = {
    navigate,

    user,
    setUser,
    logout,

    isSeller,
    setIsSeller,

    showUserLogin,
    setShowUserLogin,

    Products,
    setProducts,

    currency,

    cartItems,
    addToCart,
    updateCartItem,
    removeFromCart,
    getCartCount,
    getCartAmount,

    searchQuery,
    setSearchQuery,

    API_BASE,
    getImageUrl,
  };

  return (
    <Appcontext.Provider value={value}>
      {children}
    </Appcontext.Provider>
  );
};

export const useAppcontext = () => useContext(Appcontext);



import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAppcontext } from "../context/Appcontext";

const MyOrders = () => {
  const [myOrders, setMyOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const { currency, user } = useAppcontext();

  // --------------------------------------------------
  // Render Backend API URL
  // --------------------------------------------------
  const API_BASE =
    import.meta.env.VITE_API_URL ||
    "https://ceylonfresh-server.onrender.com";

  // ==================================================
  // FETCH USER ORDERS
  // ==================================================
  const fetchMyOrders = async () => {
    if (!user?._id) {
      setMyOrders([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const res = await axios.get(
        `${API_BASE}/api/orders/user/${user._id}`
      );

      setMyOrders(
        Array.isArray(res.data)
          ? res.data
          : []
      );
    } catch (error) {
      console.error(
        "Load orders failed:",
        error
      );

      console.error(
        "Server response:",
        error.response?.data
      );

      setMyOrders([]);
    } finally {
      setLoading(false);
    }
  };

  // ==================================================
  // LOAD ORDERS WHEN USER CHANGES
  // ==================================================
  useEffect(() => {
    fetchMyOrders();
  }, [user]);

  // ==================================================
  // CANCEL ORDER
  // ==================================================
  const cancelOrder = async (orderId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmed) return;

    try {
      await axios.put(
        `${API_BASE}/api/orders/${orderId}/cancel`
      );

      alert("Order cancelled successfully ✅");

      // Refresh orders after cancellation
      await fetchMyOrders();

      // Update selected order if modal is open
      setSelectedOrder((currentOrder) => {
        if (
          currentOrder &&
          currentOrder._id === orderId
        ) {
          return {
            ...currentOrder,
            status: "Cancelled",
          };
        }

        return currentOrder;
      });
    } catch (error) {
      console.error(
        "Cancel order failed:",
        error
      );

      console.error(
        "Server response:",
        error.response?.data
      );

      alert(
        error?.response?.data?.message ||
          "Failed to cancel order"
      );
    }
  };

  // ==================================================
  // LOADING
  // ==================================================
  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <p className="text-gray-500 text-lg">
          Loading orders...
        </p>
      </div>
    );
  }

  // ==================================================
  // NO USER
  // ==================================================
  if (!user) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <p className="text-gray-500 text-lg">
          Please login to view your orders.
        </p>
      </div>
    );
  }

  // ==================================================
  // NO ORDERS
  // ==================================================
  if (!myOrders.length) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <p className="text-gray-500 text-lg">
          No orders found 📦
        </p>
      </div>
    );
  }

  // ==================================================
  // ONGOING ORDERS
  // Processing + Shipped
  // ==================================================
  const ongoingOrders = myOrders.filter(
    (order) =>
      order.status === "Processing" ||
      order.status === "Shipped"
  );

  // ==================================================
  // DELIVERED ORDERS
  // Delivered + Cancelled
  // ==================================================
  const deliveredOrders = myOrders.filter(
    (order) =>
      order.status === "Delivered" ||
      order.status === "Cancelled"
  );

  return (
    <div className="mt-16 pb-16 space-y-12">
      {/* ============================================ */}
      {/* ONGOING ORDERS */}
      {/* ============================================ */}

      <section>
        <h2 className="text-2xl font-semibold mb-4">
          🟡 Ongoing Orders
        </h2>

        {ongoingOrders.length === 0 && (
          <p className="text-gray-500">
            No ongoing orders.
          </p>
        )}

        <div className="space-y-4">
          {ongoingOrders.map((order) => (
            <OrderCard
              key={order._id}
              order={order}
              currency={currency}
              onClick={() =>
                setSelectedOrder(order)
              }
              onCancel={cancelOrder}
            />
          ))}
        </div>
      </section>

      {/* ============================================ */}
      {/* DELIVERED ORDERS */}
      {/* ============================================ */}

      <section>
        <h2 className="text-2xl font-semibold mb-4">
          🟢 Delivered Orders
        </h2>

        {deliveredOrders.length === 0 && (
          <p className="text-gray-500">
            No delivered orders.
          </p>
        )}

        <div className="space-y-4">
          {deliveredOrders.map((order) => (
            <OrderCard
              key={order._id}
              order={order}
              currency={currency}
              onClick={() =>
                setSelectedOrder(order)
              }
            />
          ))}
        </div>
      </section>

      {/* ============================================ */}
      {/* ORDER MODAL */}
      {/* ============================================ */}

      {selectedOrder && (
        <OrderModal
          order={selectedOrder}
          currency={currency}
          onClose={() =>
            setSelectedOrder(null)
          }
        />
      )}
    </div>
  );
};

// ==================================================
// ORDER CARD
// ==================================================

const OrderCard = ({
  order,
  currency,
  onClick,
  onCancel,
}) => {
  return (
    <div
      onClick={onClick}
      className="border border-gray-200 rounded-lg p-5 bg-white shadow-sm hover:shadow-md transition cursor-pointer"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <p className="font-medium text-gray-700">
            Order ID:{" "}
            <span className="text-gray-500">
              {order._id}
            </span>
          </p>

          <p className="mt-2">
            Status:{" "}
            <span
              className={
                order.status === "Cancelled"
                  ? "text-red-500 font-medium"
                  : order.status === "Delivered"
                  ? "text-green-600 font-medium"
                  : "text-yellow-600 font-medium"
              }
            >
              {order.status}
            </span>
          </p>

          <p className="mt-2">
            Total:{" "}
            <span className="font-medium">
              {currency}
              {order.totalPrice}
            </span>
          </p>

          <p className="text-sm text-gray-400 mt-1">
            Date:{" "}
            {new Date(
              order.createdAt
            ).toLocaleDateString()}
          </p>
        </div>

        {/* ========================================== */}
        {/* CANCEL BUTTON */}
        {/* ONLY PROCESSING ORDERS */}
        {/* ========================================== */}

        {order.status === "Processing" &&
          onCancel && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onCancel(order._id);
              }}
              className="mt-3 md:mt-0 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
            >
              Cancel Order
            </button>
          )}
      </div>
    </div>
  );
};

// ==================================================
// ORDER MODAL
// ==================================================

const OrderModal = ({
  order,
  currency,
  onClose,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6"
        onClick={(e) =>
          e.stopPropagation()
        }
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 text-xl font-bold text-gray-500 hover:text-black"
        >
          ✖
        </button>

        {/* Modal Title */}
        <h2 className="text-xl font-semibold mb-4">
          Order Details
        </h2>

        {/* Order Information */}
        <p>
          <b>Order ID:</b>{" "}
          {order._id}
        </p>

        <p className="mt-2">
          <b>Status:</b>{" "}
          {order.status}
        </p>

        <p className="mt-2">
          <b>Payment:</b>{" "}
          {order.paymentMethod}
        </p>

        <p className="mb-4 mt-2">
          <b>Total:</b>{" "}
          {currency}
          {order.totalPrice}
        </p>

        <hr className="my-3" />

        {/* Items */}
        <h3 className="font-medium mb-2">
          Items
        </h3>

        <div className="space-y-2 max-h-64 overflow-auto">
          {order.items?.map(
            (item, index) => (
              <div
                key={
                  item._id || index
                }
                className="flex justify-between border-b pb-2 text-gray-600"
              >
                <div>
                  <p>
                    Product:{" "}
                    {item.product?.name ||
                      "Product unavailable"}
                  </p>

                  <p>
                    Quantity:{" "}
                    {item.quantity}
                  </p>
                </div>

                <p>
                  {currency}
                  {(
                    (item.price || 0) *
                    (item.quantity || 0)
                  ).toFixed(2)}
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default MyOrders;


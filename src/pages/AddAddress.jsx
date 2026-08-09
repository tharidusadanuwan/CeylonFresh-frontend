
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAppcontext } from "../context/Appcontext";
import { assets } from "../assets/assets";

// Input field Component
const InputField = ({
  type,
  placeholder,
  name,
  handleChange,
  address,
}) => (
  <input
    className="w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-500 focus:border-primary transition"
    type={type}
    placeholder={placeholder}
    onChange={handleChange}
    name={name}
    value={address[name] || ""}
    required
  />
);

const AddAddress = () => {
  const { user } = useAppcontext();

  // --------------------------------------------------
  // Render Backend API URL
  // --------------------------------------------------
  const API_BASE =
    import.meta.env.VITE_API_URL ||
    "https://ceylonfresh-server.onrender.com";

  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    phoneNumber: "",
  });

  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);

  // --------------------------------------------------
  // Load shops + user address
  // --------------------------------------------------
  useEffect(() => {
    const loadData = async () => {
      try {
        // ----------------------------------------------
        // Load shops from Render backend
        // ----------------------------------------------
        const shopRes = await axios.get(
          `${API_BASE}/api/shops`
        );

        setShops(shopRes.data || []);

        // ----------------------------------------------
        // Load user address from Render backend
        // ----------------------------------------------
        if (user?._id) {
          const userRes = await axios.get(
            `${API_BASE}/api/users/${user._id}`
          );

          if (userRes.data) {
            setAddress({
              firstName: userRes.data.firstName || "",
              lastName: userRes.data.lastName || "",
              email: userRes.data.email || "",
              street: userRes.data.street || "",
              city: userRes.data.city || "",
              state: userRes.data.state || "",
              zipCode: userRes.data.zipCode || "",
              phoneNumber: userRes.data.phoneNumber || "",
            });
          }
        }
      } catch (error) {
        console.error(
          "Load address data failed:",
          error
        );

        console.error(
          "Server response:",
          error.response?.data
        );
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user]);

  // --------------------------------------------------
  // Handle input
  // --------------------------------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;

    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // --------------------------------------------------
  // Save address to Render backend
  // --------------------------------------------------
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!user?._id) {
      alert("Please login first.");
      return;
    }

    try {
      await axios.put(
        `${API_BASE}/api/users/${user._id}`,
        address
      );

      alert("Address updated successfully ✅");
    } catch (err) {
      console.error(
        "Update address failed:",
        err
      );

      console.error(
        "Server response:",
        err.response?.data
      );

      alert(
        err.response?.data?.message ||
          "Failed to update address ❌"
      );
    }
  };

  // --------------------------------------------------
  // Loading
  // --------------------------------------------------
  if (loading) {
    return (
      <p className="mt-20 text-center">
        Loading...
      </p>
    );
  }

  // --------------------------------------------------
  // UI
  // --------------------------------------------------
  return (
    <div className="mt-16 pb-16">
      <p className="text-2xl md:text-3xl text-gray-500">
        Add Shipping{" "}
        <span className="font-semibold text-primary">
          Address
        </span>
      </p>

      <div className="flex flex-col-reverse md:flex-row justify-between mt-10">
        {/* ------------------------------------------ */}
        {/* ADDRESS FORM */}
        {/* ------------------------------------------ */}

        <div className="flex-1 max-w-md">
          <form
            onSubmit={onSubmitHandler}
            className="space-y-3 mt-6 text-sm"
          >
            {/* First Name + Last Name */}
            <div className="grid grid-cols-2 gap-4">
              <InputField
                handleChange={handleChange}
                address={address}
                name="firstName"
                type="text"
                placeholder="First Name"
              />

              <InputField
                handleChange={handleChange}
                address={address}
                name="lastName"
                type="text"
                placeholder="Last Name"
              />
            </div>

            {/* Email */}
            <InputField
              handleChange={handleChange}
              address={address}
              name="email"
              type="email"
              placeholder="Email address"
            />

            {/* Street */}
            <InputField
              handleChange={handleChange}
              address={address}
              name="street"
              type="text"
              placeholder="Street"
            />

            {/* City + State */}
            <div className="grid grid-cols-2 gap-4">
              <select
                name="city"
                value={address.city}
                onChange={handleChange}
                required
                className="w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-500 focus:border-primary transition"
              >
                <option value="">
                  Select City
                </option>

                {shops.map((shop) => (
                  <option
                    key={shop._id}
                    value={shop.city}
                  >
                    {shop.city}
                  </option>
                ))}
              </select>

              <InputField
                handleChange={handleChange}
                address={address}
                name="state"
                type="text"
                placeholder="State"
              />
            </div>

            {/* Zip Code */}
            <InputField
              handleChange={handleChange}
              address={address}
              name="zipCode"
              type="text"
              placeholder="Zip Code"
            />

            {/* Phone */}
            <InputField
              handleChange={handleChange}
              address={address}
              name="phoneNumber"
              type="text"
              placeholder="Phone"
            />

            {/* Save Button */}
            <button
              type="submit"
              className="w-full mt-6 bg-primary text-white py-3 hover:bg-primary-dull transition cursor-pointer uppercase"
            >
              Save Address
            </button>
          </form>
        </div>

        {/* ------------------------------------------ */}
        {/* ADDRESS IMAGE */}
        {/* ------------------------------------------ */}

        <img
          className="md:mr-16 mb-16 md:mt-0"
          src={assets.add_address_iamge}
          alt="Add Address"
        />
      </div>
    </div>
  );
};

export default AddAddress;


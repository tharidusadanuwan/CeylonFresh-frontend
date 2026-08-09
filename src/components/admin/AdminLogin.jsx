import React, { useState } from "react";

const AdminLogin = () => {
  const [state, setState] = useState("login"); // login | register
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const API_URL = "http://localhost:5000/api/admin";

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const url =
        state === "login" ? `${API_URL}/login` : `${API_URL}/register`;

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      // Inside onSubmitHandler
      if (!res.ok) {
      setError(data.message || "Something went wrong");
      return;
    }

      // Save admin to localStorage
    localStorage.setItem("admin", JSON.stringify(data));

    // Redirect to dashboard
    window.location.href = "/admin/dashboard";

    } catch (err) {
      console.error(err);
      setError("Server error. Try again later.");
    }
  };

  return (
    <div className="fixed top-0 bottom-0 left-0 right-0 z-30 flex items-center text-sm text-gray-600 bg-black/50">
      <form
        onSubmit={onSubmitHandler}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-[352px] rounded-lg shadow-xl border border-gray-200 bg-white"
      >
        <p className="text-2xl font-medium m-auto">
          <span className="text-primary">Admin</span>{" "}
          {state === "login" ? "Login" : "Register"}
        </p>

        {/* Username */}
        <div className="w-full">
          <p>Username</p>
          <input
            onChange={(e) => setUsername(e.target.value)}
            value={username}
            placeholder="Enter username"
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary"
            type="text"
            required
          />
        </div>

        {/* Password */}
        <div className="w-full">
          <p>Password</p>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            placeholder="Enter password"
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary"
            type="password"
            required
          />
        </div>

        {/* Error */}
        {error && <p className="text-red-500">{error}</p>}

        {/* Switch */}
        {state === "register" ? (
          <p>
            Already have an admin account?{" "}
            <span
              onClick={() => setState("login")}
              className="text-primary cursor-pointer"
            >
              Login
            </span>
          </p>
        ) : (
          <p>
            Create admin account?{" "}
            <span
              onClick={() => setState("register")}
              className="text-primary cursor-pointer"
            >
              Register
            </span>
          </p>
        )}

        {/* Button */}
        <button className="bg-primary hover:bg-primary-dull transition-all text-white w-full py-2 rounded-md cursor-pointer">
          {state === "register" ? "Create Admin" : "Login"}
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;

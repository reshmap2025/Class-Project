
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function formsubmit(e) {
    e.preventDefault();

    try {
      const response = await API.post("/api/auth/login", {
        email,
        password
      });

      if (response.data.success === true) {
        const user = response.data.data;

        if (user.role !== "admin") {
          alert("This login is only for Admin");
          return;
        }

        alert("Admin Login Successful!");
        navigate("/project");

      } else {
        alert(response.data.message);
      }

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Login failed"
      );
    }
  }

  return (
    <div className="min-h-screen bg-[#FFF6F8] flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">

        <div className="text-center mb-8">
          <span className="bg-[#F4C9D5] text-[#60434F] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            Task Management System
          </span>

          <h2 className="text-3xl font-extrabold text-[#29242A] mt-4">
            ADMIN LOGIN
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Sign in to access your account
          </p>
        </div>

        <form onSubmit={formsubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-[#60434F] mb-1.5">
              Email ID
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 px-4 py-3 rounded-xl"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#60434F] mb-1.5">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-gray-300 px-4 py-3 rounded-xl"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#60434F] hover:bg-[#29242A] text-white font-bold py-3 rounded-xl"
          >
            Admin Login
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => navigate("/register")}
            className="text-sm font-semibold text-[#60434F] underline"
          >
            New Admin? Register here
          </button>
        </div>

      </div>
    </div>
  );
}

export default Login;

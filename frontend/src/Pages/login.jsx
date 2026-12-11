import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import API from '../components/api';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  async function formsubmit(e) {
    e.preventDefault();

    try {
      const response = await API.post("/api/auth/login", {
        email,
        password
      });

      if (response.data.success === true) {
        localStorage.setItem("token", response.data.token);
        const decoded = jwtDecode(response.data.token);

        localStorage.setItem("userId", decoded.id);
        localStorage.setItem("role", decoded.role || "user");
        localStorage.setItem("userName", response.data.data?.name || "");

        navigate("/user/dashboard");
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
        
        <div className="text-center mb-8">
          <span className="bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            Task Management System
          </span>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-3">
            ADMIN LOGIN
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Sign in to access your task dashboard
          </p>
        </div>

        <form onSubmit={formsubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Email ID
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 px-4 py-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-gray-300 px-4 py-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-indigo-500/30 transition duration-300"
          >
            Login to User Dashboard
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-gray-100 text-center">
          <button
            type="button"
            onClick={() => navigate("/admin/dashboard")}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 underline"
          >
            Go to Admin Task Allocation →
          </button>
        </div>

      </div>
    </div>
  );
}

export default Login;

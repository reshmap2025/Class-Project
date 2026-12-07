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

        console.log(decoded);

        
        if (decoded.role === "admin") {
          navigate("/admin/dashboard");
        } else {
          navigate("/userdetails");
        }

      } else {
        alert(response.data.message);
      }

    } catch (error) {

      console.log("Login Error:", error);
      console.log("Server Response:", error.response?.data);
      console.log("Status:", error.response?.status);

      alert(error.response?.data?.message || error.message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="w-full max-w-sm bg-white p-8 rounded-lg shadow-md">

        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Login
        </h2>

        <form onSubmit={formsubmit}>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">
              Email ID
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 p-2 rounded-md outline-none focus:border-blue-500"
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="block text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-gray-300 p-2 rounded-md outline-none focus:border-blue-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-red-600 text-white p-2 rounded-md hover:bg-red-700"
          >
            Submit
          </button>

        </form>

      </div>
    </div>
  );
}

export default Login;
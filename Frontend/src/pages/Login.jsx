import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login({
        username: formData.username.trim(),
        password: formData.password,
      });

      navigate("/dashboard");
    } catch (error) {
      setError(error.response?.data?.message || "Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-[100dvh] min-h-screen lg:min-h-0 lg:overflow-hidden flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-200 p-2 sm:p-3">
      {/* Main Container */}
      <div className="w-full max-w-7xl h-full min-h-0 bg-white rounded-none shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT SECTION */}
        <div className="relative hidden lg:flex flex-col justify-evenly overflow-hidden bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 p-6 xl:p-8 text-white">
          {/* Background Decorations */}
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-400/20" />

          <div className="absolute -bottom-40 -left-20 w-[500px] h-[500px] rounded-full bg-blue-300/20" />

          <div className="absolute top-40 right-[-100px] w-80 h-80 rounded-full bg-white/10" />

          {/* Branding */}
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 xl:w-14 xl:h-14 flex items-center justify-center rounded-2xl bg-white/15 border border-white/30 text-3xl">
                🎓
              </div>

              <div>
                <h1 className="text-xl xl:text-2xl font-bold">Student</h1>

                <h1 className="text-xl xl:text-2xl font-bold">
                  Management System
                </h1>
              </div>
            </div>

            <p className="mt-3 text-blue-100 text-sm xl:text-base">
              Manage Students • Track Progress • Build a Better Future
            </p>
          </div>

          {/* Education Illustration */}
          <div className="relative z-10 flex flex-col items-center justify-center py-2">
            <div className="w-44 h-44 xl:w-52 xl:h-52 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shadow-xl">
              <div className="text-center">
                <div className="text-6xl mb-2">📚</div>
                <div className="text-5xl">🎓</div>
              </div>
            </div>

            <h2 className="text-lg xl:text-xl font-semibold mt-4">
              Smart Student Management
            </h2>

            <p className="text-blue-100 mt-2 text-center max-w-sm text-xs xl:text-sm">
              A simple and efficient platform to manage student information and
              academic records.
            </p>
          </div>

          {/* Features */}
          <div className="relative z-10 grid grid-cols-3 gap-3 border-t border-white/20 pt-4">
            <div className="text-center">
              <div className="text-2xl mb-1">👥</div>
              <p className="font-semibold text-xs">Easy Management</p>
            </div>

            <div className="text-center">
              <div className="text-2xl mb-1">📊</div>
              <p className="font-semibold text-xs">Better Analytics</p>
            </div>

            <div className="text-center">
              <div className="text-2xl mb-1">🔒</div>
              <p className="font-semibold text-xs">Secure Access</p>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center justify-center px-5 py-5 sm:px-10 lg:px-8 lg:py-3 overflow-y-auto">
          <div className="w-full max-w-md">
            {/* Logo */}
            <div className="flex justify-center mb-3">
              <div className="w-14 h-14 xl:w-16 xl:h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-800 flex items-center justify-center shadow-lg shadow-blue-200">
                <span className="text-3xl">🎓</span>
              </div>
            </div>

            {/* Heading */}
            <div className="text-center mb-5">
              <h2 className="text-2xl xl:text-3xl font-bold text-slate-900">
                Welcome Back!
              </h2>

              <p className="text-slate-500 mt-1 text-sm xl:text-base">
                Login to your account
              </p>

              <div className="flex items-center gap-4 mt-3">
                <div className="flex-1 h-px bg-blue-200" />
                <span className="text-blue-600">✦</span>
                <div className="flex-1 h-px bg-blue-200" />
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-5">
              {/* Username */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Username
                </label>

                <div className="flex h-11 xl:h-12 items-center border-2 border-slate-200 rounded-xl overflow-hidden focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100 transition">
                  <div className="px-3 text-blue-600 text-lg bg-blue-50 h-full flex items-center">
                    👤
                  </div>

                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter your username"
                    required
                    autoComplete="username"
                    className="min-w-0 flex-1 h-full px-3 outline-none text-slate-800 placeholder:text-slate-400 bg-transparent"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Password
                </label>

                <div className="flex h-11 xl:h-12 items-center border-2 border-slate-200 rounded-xl overflow-hidden focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100 transition">
                  <div className="px-3 text-blue-600 text-lg bg-blue-50 h-full flex items-center">
                    🔒
                  </div>

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    autoComplete="current-password"
                    className="min-w-0 flex-1 h-full px-3 outline-none text-slate-800 placeholder:text-slate-400 bg-transparent"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="h-full px-3 text-slate-500 hover:text-blue-600"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
                  {error}
                </div>
              )}

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 xl:h-12 rounded-xl bg-gradient-to-r from-blue-600 to-blue-800 text-white font-bold shadow-lg shadow-blue-200 hover:from-blue-700 hover:to-blue-900 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Logging in..." : "→  Login"}
              </button>
            </form>

            {/* Register Section */}
            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-slate-200" />

              <span className="text-slate-400 text-xs">NEW HERE?</span>

              <div className="flex-1 h-px bg-slate-200" />
            </div>

            <p className="text-center text-sm text-slate-600">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-blue-600 font-bold hover:text-blue-800 hover:underline"
              >
                Register Now
              </Link>
            </p>

            {/* Footer */}
            <p className="text-center text-xs text-slate-400 mt-5">
              © 2026 Student Management System. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;

import { useState } from "react";
import { loginUser } from "../../../api/authApi.js";
import { useNavigate, Navigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await loginUser(formData);

      localStorage.setItem("token", response.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      navigate("/dashboard");
    } catch (error) {
      setError(
        error.response?.data?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const token = localStorage.getItem("token");

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-[#F7F7F4] p-4 md:p-6">
      <div className="mx-auto grid min-h-[calc(100vh-48px)] max-w-7xl overflow-hidden rounded-2xl border border-[#E8E7E1] bg-white md:grid-cols-2">

        {/* Left Branding Section */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-[#111827] p-12 text-white md:flex">

          <div className="relative z-10">
            <h2 className="text-2xl font-bold tracking-tight">
              Work<span className="text-blue-400">Sphere.</span>
            </h2>
          </div>

          <div className="relative z-10 max-w-md">
            <p className="mb-5 text-sm font-medium uppercase tracking-[3px] text-blue-400">
              Work better. Together.
            </p>

            <h1 className="text-5xl font-semibold leading-tight tracking-tight">
              Great work starts with
              <span className="text-blue-400"> better teamwork.</span>
            </h1>

            <p className="mt-6 max-w-sm text-base leading-7 text-slate-400">
              Bring your projects, people and progress together in one place.
            </p>
          </div>

          <div className="relative z-10 mt-12">
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-blue-400" />
              <p className="text-sm text-slate-400">
                Your workspace, all in one place.
              </p>
            </div>
          </div>

          <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full border border-blue-400/20" />
          <div className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full border border-blue-400/20" />
        </div>

        {/* Right Login Section */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-20">

          <div className="w-full max-w-md">

            <div className="mb-10 md:hidden">
              <h2 className="text-2xl font-bold text-slate-900">
                Work<span className="text-blue-600">Sphere.</span>
              </h2>
            </div>

            {/* Register / Login Tabs */}
            <div className="mb-8 grid grid-cols-2 rounded-lg bg-slate-100 p-1">

              <button
                type="button"
                onClick={() => navigate("/register")}
                className="rounded-md py-3 text-sm font-semibold text-slate-600 transition hover:bg-white"
              >
                Register
              </button>

              <button
                type="button"
                onClick={() => navigate("/login")}
                className="rounded-md bg-white py-3 text-sm font-semibold text-blue-600 shadow"
              >
                Login
              </button>

            </div>

            <p className="mb-3 text-sm font-medium text-blue-600">
              WELCOME BACK
            </p>

            <h1 className="text-3xl font-semibold tracking-tight text-[#172033]">
              Sign in to your account
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Pick up where you left off. Your workspace is waiting.
            </p>

            {error && (
              <div className="mt-6 border-l-4 border-red-500 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-9 space-y-6">

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Email address
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1749D1] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#123BAF] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign in to WorkSphere"}
              </button>

            </form>

            <p className="mt-8 text-center text-sm text-slate-500">
              Secure access to your workspace.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
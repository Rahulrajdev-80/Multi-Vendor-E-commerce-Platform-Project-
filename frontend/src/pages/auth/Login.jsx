import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/login", form);

      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      const role = res.data.user.role;

      if (role === "admin") {
        navigate("/admin/dashboard");
      } else if (role === "vendor") {
        navigate("/vendor/dashboard");
      } else {
        navigate("/customer/dashboard");
      }
    } catch (err) {
      alert(err.response?.data?.detail || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-700 flex items-center justify-center px-6 py-8">

      <div className="max-w-6xl w-full grid lg:grid-cols-2 rounded-[35px] overflow-hidden shadow-2xl">

        {/* Left Side */}

        <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-violet-900 via-purple-700 to-fuchsia-600 p-16 text-white">

          <h1 className="text-6xl font-black leading-tight">
            Welcome
            <br />
            Back
          </h1>

          <p className="mt-6 text-lg text-violet-100 leading-8">
            Login to your account and continue shopping from
            hundreds of trusted vendors.
          </p>

          <div className="grid grid-cols-2 gap-5 mt-12">

            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6">
              <div className="text-5xl">🛍️</div>

              <h3 className="text-xl font-bold mt-4">
                Shopping
              </h3>

              <p className="text-sm mt-2">
                Thousands of premium products.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6">
              <div className="text-5xl">🚚</div>

              <h3 className="text-xl font-bold mt-4">
                Fast Delivery
              </h3>

              <p className="text-sm mt-2">
                Secure and quick shipping.
              </p>
            </div>

          </div>

        </div>

        {/* Right Side */}

        <div className="bg-white p-10 md:p-14">

          <div className="text-center mb-10">

            <Link
              to="/"
              className="text-4xl font-black text-violet-700"
            >
              MarketHub
            </Link>

            <h2 className="text-3xl font-bold text-gray-800 mt-6">
              Sign In
            </h2>

            <p className="text-gray-500 mt-2">
              Welcome back! Please login to continue.
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            <label className="font-semibold text-gray-700">
              Email Address
            </label>
            <input
  type="email"
  placeholder="Enter your email"
  value={form.email}
  onChange={(e) =>
    setForm({ ...form, email: e.target.value })
  }
  required
  className="w-full mt-2 mb-6 px-5 py-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-600 transition"
/>

<label className="font-semibold text-gray-700">
  Password
</label>

<input
  type="password"
  placeholder="Enter your password"
  value={form.password}
  onChange={(e) =>
    setForm({ ...form, password: e.target.value })
  }
  required
  className="w-full mt-2 mb-8 px-5 py-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-600 transition"
/>

<div className="flex items-center justify-between mb-8">

  <label className="flex items-center gap-2 text-gray-600 text-sm">

    <input
      type="checkbox"
      className="accent-violet-600"
    />

    Remember Me

  </label>

  <button
    type="button"
    className="text-violet-700 font-semibold hover:underline"
  >
    Forgot Password?
  </button>

</div>

<button
  type="submit"
  disabled={loading}
  className="w-full py-4 rounded-xl bg-gradient-to-r from-violet-700 to-purple-600 hover:from-violet-800 hover:to-purple-700 text-white text-lg font-bold shadow-xl transition disabled:opacity-60"
>
  {loading ? "Signing In..." : "Login"}
</button>

<div className="flex items-center my-8">

  <div className="flex-1 border-t border-gray-300"></div>

  <span className="px-4 text-gray-500 text-sm">
    OR
  </span>

  <div className="flex-1 border-t border-gray-300"></div>

</div>

<p className="text-center text-gray-600">
  Don't have an account?
</p>

<Link
  to="/register"
  className="block mt-4 w-full py-4 rounded-xl border-2 border-violet-600 text-center font-bold text-violet-700 hover:bg-violet-600 hover:text-white transition"
>
  Create Account
</Link>
          </form>

        </div>

      </div>

    </div>
  );
}

export default Login;
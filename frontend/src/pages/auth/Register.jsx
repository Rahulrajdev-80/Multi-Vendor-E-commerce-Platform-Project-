import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";

function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });

  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (form.password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setLoading(true);

    try {

      await api.post("/auth/register", form);

      alert("Registration Successful");

      navigate("/login");

    } catch (err) {

      alert(err.response?.data?.detail || "Registration Failed");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-700 flex items-center justify-center px-6 py-8">

      <div className="max-w-7xl w-full grid lg:grid-cols-2 rounded-[35px] overflow-hidden shadow-2xl">

        {/* Left */}

        <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-violet-900 via-purple-700 to-fuchsia-600 p-16 text-white">

          <h1 className="text-6xl font-black leading-tight">

            Create

            <br />

            Account

          </h1>

          <p className="mt-6 text-lg text-violet-100 leading-8">

            Join thousands of customers and vendors on
            the smartest multi-vendor marketplace.

          </p>

          <div className="grid grid-cols-2 gap-5 mt-12">

            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6">

              <div className="text-5xl">
                🛍️
              </div>

              <h3 className="text-xl font-bold mt-4">
                Customer
              </h3>

              <p className="text-sm mt-2">
                Buy products from trusted vendors.
              </p>

            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6">

              <div className="text-5xl">
                🏪
              </div>

              <h3 className="text-xl font-bold mt-4">
                Vendor
              </h3>

              <p className="text-sm mt-2">
                Sell products and grow your business.
              </p>

            </div>

          </div>

        </div>

        {/* Right */}

        <div className="bg-white p-10 md:p-14 overflow-y-auto">

          <div className="text-center mb-8">

            <Link
              to="/"
              className="text-4xl font-black text-violet-700"
            >
              MarketHub
            </Link>

            <h2 className="text-3xl font-bold text-gray-800 mt-6">
              Create Account
            </h2>

            <p className="text-gray-500 mt-2">
              Join our marketplace today.
            </p>

          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-5">

  <div>

    <label className="font-semibold text-gray-700">
      Full Name
    </label>

    <input
      type="text"
      placeholder="Enter your full name"
      value={form.name}
      onChange={(e) =>
        setForm({ ...form, name: e.target.value })
      }
      required
      className="w-full mt-2 px-5 py-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-600 transition"
    />

  </div>

  <div>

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
      className="w-full mt-2 px-5 py-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-600 transition"
    />

  </div>

  <div>

    <label className="font-semibold text-gray-700">
      Password
    </label>

    <input
      type="password"
      placeholder="Create password"
      value={form.password}
      onChange={(e) =>
        setForm({ ...form, password: e.target.value })
      }
      required
      className="w-full mt-2 px-5 py-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-600 transition"
    />

  </div>

  <div>

    <label className="font-semibold text-gray-700">
      Confirm Password
    </label>

    <input
      type="password"
      placeholder="Confirm password"
      value={confirmPassword}
      onChange={(e) =>
        setConfirmPassword(e.target.value)
      }
      required
      className="w-full mt-2 px-5 py-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-600 transition"
    />

  </div>

</div>

<div className="mt-8">

  <label className="font-semibold text-gray-700">
    Select Account Type
  </label>

  <div className="grid md:grid-cols-2 gap-5 mt-4">

    <button
      type="button"
      onClick={() =>
        setForm({ ...form, role: "customer" })
      }
      className={`rounded-2xl border-2 p-6 text-left transition ${
        form.role === "customer"
          ? "border-violet-600 bg-violet-50"
          : "border-gray-300 hover:border-violet-400"
      }`}
    >

      <div className="text-5xl">
        🛍️
      </div>

      <h3 className="font-bold text-xl mt-4">
        Customer
      </h3>

      <p className="text-sm text-gray-500 mt-2">
        Shop products from trusted vendors.
      </p>

    </button>

    <button
      type="button"
      onClick={() =>
        setForm({ ...form, role: "vendor" })
      }
      className={`rounded-2xl border-2 p-6 text-left transition ${
        form.role === "vendor"
          ? "border-violet-600 bg-violet-50"
          : "border-gray-300 hover:border-violet-400"
      }`}
    >

      <div className="text-5xl">
        🏪
      </div>

      <h3 className="font-bold text-xl mt-4">
        Vendor
      </h3>

      <p className="text-sm text-gray-500 mt-2">
        Sell products and manage your store.
      </p>

    </button>

  </div>

</div>
<button
  type="submit"
  disabled={loading}
  className="w-full mt-8 py-4 rounded-xl bg-gradient-to-r from-violet-700 to-purple-600 hover:from-violet-800 hover:to-purple-700 text-white text-lg font-bold shadow-xl transition duration-300 disabled:opacity-60"
>
  {loading ? "Creating Account..." : "Create Account"}
</button>

<div className="flex items-center my-8">

  <div className="flex-1 border-t border-gray-300"></div>

  <span className="px-4 text-gray-500 text-sm">
    OR
  </span>

  <div className="flex-1 border-t border-gray-300"></div>

</div>

<p className="text-center text-gray-600">
  Already have an account?
</p>

<Link
  to="/login"
  className="block w-full mt-4 py-4 rounded-xl border-2 border-violet-600 text-center font-bold text-violet-700 hover:bg-violet-600 hover:text-white transition"
>
  Login Now
</Link>

</form>

</div>

</div>

</div>

);
}

export default Register;
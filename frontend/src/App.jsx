import { Routes, Route, Link } from "react-router-dom";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ProtectedRoute from "./routes/ProtectedRoute";
import Profile from "./pages/Profile";

import CustomerDashboard from "./pages/customer/CustomerDashboard";
import Products from "./pages/customer/Products";
import Wishlist from "./pages/customer/Wishlist";
import Cart from "./pages/customer/Cart";
import Orders from "./pages/customer/Orders";
import ProductDetails from "./pages/customer/ProductDetails";
import ReviewProduct from "./pages/customer/ReviewProduct";

import VendorDashboard from "./pages/vendor/VendorDashboard";
import MyProducts from "./pages/vendor/MyProducts";
import AddProduct from "./pages/vendor/AddProduct";
import EditProduct from "./pages/vendor/EditProduct";
import VendorOrders from "./pages/vendor/VendorOrders";

import AdminDashboard from "./pages/admin/AdminDashboard";
import Vendors from "./pages/admin/Vendors";
import Users from "./pages/admin/Users";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminOrders from "./pages/admin/AdminOrders";
import Coupons from "./pages/admin/Coupons";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-700 text-white overflow-hidden">

      {/* Navbar */}

      <nav className="flex items-center justify-between px-8 md:px-16 py-6 backdrop-blur-md bg-white/5 border-b border-white/10">

        <h1 className="text-3xl font-black tracking-wide">
          Market<span className="text-violet-300">Hub</span>
        </h1>

        <div className="flex items-center gap-4">

          <Link
            to="/login"
            className="px-6 py-3 rounded-xl border border-white/40 hover:bg-white hover:text-violet-700 transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 shadow-xl transition"
          >
            Register
          </Link>

        </div>
        <div className="absolute top-20 left-10 w-28 h-28 border-4 border-violet-300 rounded-full opacity-20 animate-pulse"></div>

<div className="absolute bottom-16 right-24 w-40 h-40 bg-pink-400 rounded-full blur-3xl opacity-20"></div>

<div className="absolute top-1/2 right-12 rotate-45 border border-violet-300 w-20 h-20 opacity-30"></div>

      </nav>

      {/* Hero */}

      <section className="max-w-7xl mx-auto px-8 md:px-16 py-20 grid lg:grid-cols-2 gap-14 items-center">

        {/* Left */}

        <div>

          <span className="uppercase tracking-[5px] text-violet-200 font-semibold">
            Premium Multi Vendor Marketplace
          </span>

          <h1 className="text-6xl md:text-7xl font-black leading-tight mt-6">

            Discover

            <br />

            Amazing Products

          </h1>

          <p className="text-violet-100 text-xl mt-8 leading-9 max-w-xl">

            Shop electronics, fashion, groceries,
            beauty products and much more from trusted
            vendors across one powerful marketplace.

          </p>

          <div className="flex flex-wrap gap-5 mt-12">

            <Link
              to="/register"
              className="bg-white text-violet-700 px-8 py-4 rounded-xl font-bold hover:scale-105 transition"
            >
              Shop Now →
            </Link>

            <Link
              to="/login"
              className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-violet-700 transition"
            >
              Become Vendor
            </Link>

          </div>

          <div className="grid grid-cols-3 gap-10 mt-16">

            <div>

              <h2 className="text-4xl font-black">
                500+
              </h2>

              <p className="text-violet-100">
                Products
              </p>

            </div>

            <div>

              <h2 className="text-4xl font-black">
                120+
              </h2>

              <p className="text-violet-100">
                Vendors
              </p>

            </div>

            <div>

              <h2 className="text-4xl font-black">
                15K+
              </h2>

              <p className="text-violet-100">
                Customers
              </p>

            </div>

          </div>

        </div>
                {/* Right Side */}

        <div className="relative">

          <div className="absolute -top-10 -left-10 h-72 w-72 bg-violet-500/20 blur-3xl rounded-full"></div>

          <div className="absolute bottom-0 right-0 h-64 w-64 bg-fuchsia-500/20 blur-3xl rounded-full"></div>

          <div className="relative bg-white/10 backdrop-blur-2xl rounded-[40px] border border-white/20 p-8 shadow-2xl">

            <div className="grid grid-cols-2 gap-6">

              <div className="bg-white rounded-3xl p-6 text-gray-800 hover:scale-105 transition">

                <div className="text-5xl mb-4">
                  🛍️
                </div>

                <h3 className="text-xl font-bold">
                  Customers
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Buy products from trusted vendors.
                </p>

              </div>

              <div className="bg-violet-600 rounded-3xl p-6 hover:scale-105 transition">

                <div className="text-5xl mb-4">
                  🏪
                </div>

                <h3 className="text-xl font-bold">
                  Vendors
                </h3>

                <p className="text-sm text-violet-100 mt-2">
                  Sell products and manage your store.
                </p>

              </div>

              <div className="bg-indigo-600 rounded-3xl p-6 hover:scale-105 transition">

                <div className="text-5xl mb-4">
                  📦
                </div>

                <h3 className="text-xl font-bold">
                  Orders
                </h3>

                <p className="text-sm text-indigo-100 mt-2">
                  Fast delivery and order tracking.
                </p>

              </div>

              <div className="bg-white rounded-3xl p-6 text-gray-800 hover:scale-105 transition">

                <div className="text-5xl mb-4">
                  ⭐
                </div>

                <h3 className="text-xl font-bold">
                  Reviews
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Genuine ratings from real customers.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/customer/dashboard"
        element={
          <ProtectedRoute allowedRoles={["customer"]}>
            <CustomerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/customer/products"
        element={
          <ProtectedRoute allowedRoles={["customer"]}>
            <Products />
          </ProtectedRoute>
        }
      />

      {/* Continue with ALL of your remaining routes exactly as they were */}
    </Routes>
  );
}

export default App;
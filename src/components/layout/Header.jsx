import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Heart,
  ShoppingCart,
  User,
  Search,
  Menu,
  X,
  LogIn,
  UserPlus,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useShop } from "../../context/ShopContext";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const { user, logout } = useAuth(); 
  const { cart, wishlist } = useShop();
  const navigate= useNavigate();

  const isLoggedIn = !!user;

  const handleSearch = () => {
    if (!search.trim()) return;
    navigate(`/search?q=${search}`);
    setSearch("");
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-soft">
      {/* 🔝 TOP BAR */}
      <div className="bg-gray-light text-xs md:text-sm px-3 md:px-6 py-2 flex justify-between items-center">
        <span>🚚 Free Shipping on Orders Over ₹499</span>

        <div className="hidden md:flex gap-6 text-light">
          <span className="hover:text-primary cursor-pointer transition-fast">
            📱 Download App
          </span>
          <span className="hover:text-primary cursor-pointer transition-fast">
            📦 Track Order
          </span>
          <span className="hover:text-primary cursor-pointer transition-fast">
            ❓ Help & Support
          </span>
        </div>
      </div>

      {/* 🔥 MAIN HEADER */}
      <div className="border-b bg-white">
        <div className="max-w-7xl mx-auto flex items-center gap-3 md:gap-5 px-3 md:px-4 py-3">
          {/* Mobile Menu */}
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* 🔥 LOGO */}
          <Link to="/" className="flex items-center gap-2 select-none">
            {/* ICON */}
            <img
              src="/logo2.png"
              alt="logo"
              className="h-8 md:h-10 object-contain drop-shadow-sm hover:scale-105 transition"
              draggable="false"
            />

            {/* TEXT */}
            <div className="flex flex-col leading-tight">
              {/* Brand Name */}
              <span
                className="text-lg md:text-xl font-bold tracking-wide"
                style={{
                  background:
                    "linear-gradient(90deg, #4C1D95, #7C3AED, #FF6B00)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Anika<span style={{ color: "#FF6B00" }}>Cart</span>
              </span>

              {/* Tagline */}
              <span className="text-[10px] md:text-xs text-light hidden sm:block tracking-wide">
                Sab kuch, ek jagah
              </span>
            </div>
          </Link>

          {/* All Categories */}
          <select className="hidden md:block border border-default px-3 py-2 rounded-md text-sm focus:ring-2 focus:ring-primary outline-none">
            <option>All Categories</option>
            <option>Fashion</option>
            <option>Electronics</option>
            <option>Home</option>
          </select>

          {/* 🔍 SEARCH */}
          <div className="flex-1 flex shadow-soft rounded-md overflow-hidden">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for products, brands and more..."
              className="w-full px-3 md:px-4 py-2 text-sm outline-none"
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />

            <button
              onClick={handleSearch}
              className="px-4 text-white flex items-center justify-center"
              style={{
                background: "linear-gradient(90deg, #FF6B00, #6D28D9)",
              }}
            >
              <Search size={18} />
            </button>
          </div>

          {/* 🔥 RIGHT ICONS */}
          <div className="hidden md:flex items-center gap-6 text-sm">
            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative flex items-center gap-1 cursor-pointer group"
            >
              <Heart
                size={20}
                className="text-light group-hover:text-primary transition-all duration-200 group-hover:scale-110"
              />
              <span className="group-hover:text-primary transition-fast">
                Wishlist
              </span>

              <span className="absolute -top-2 -right-3 badge">{wishlist.length}</span>
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative flex items-center gap-1 cursor-pointer group"
            >
              <ShoppingCart
                size={20}
                className="text-light group-hover:text-primary transition-all duration-200 group-hover:scale-110"
              />
              <span className="group-hover:text-primary transition-fast">
                Cart
              </span>

              <span className="absolute -top-2 -right-3 badge">{cart.length}</span>
            </Link>

            {!isLoggedIn ? (
              <Link
                to="/auth/login"
                className="flex items-center gap-1 hover:text-primary"
              >
                <LogIn size={18} /> Login
              </Link>
            ) : (
              <div
                  onClick={logout}
                className="flex items-center gap-1 cursor-pointer group"
              >
                <User
                  size={20}
                  className="text-light group-hover:text-primary transition-all duration-200 group-hover:scale-110"
                />
                <span className="group-hover:text-primary transition-fast">
      Logout
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 🔻 CATEGORY BAR */}
      <div className="border-b bg-white hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center gap-6 px-4 py-2">
          {/* Categories Button */}
          <button
            className="text-white px-4 py-2 rounded-md text-sm flex items-center gap-2 shadow-soft"
            style={{
              background: "linear-gradient(90deg, #FF6B00, #6D28D9)",
            }}
          >
            ☰ Categories
          </button>

          {/* Menu */}
          <div className="flex gap-6 text-sm text-light">
            <span className="hover:text-primary cursor-pointer transition-fast">
              Fashion
            </span>
            <span className="hover:text-primary cursor-pointer transition-fast">
              Beauty
            </span>
            <span className="hover:text-primary cursor-pointer transition-fast">
              Electronics
            </span>
            <span className="hover:text-primary cursor-pointer transition-fast">
              Home & Living
            </span>
            <span className="hover:text-primary cursor-pointer transition-fast">
              Lifestyle
            </span>
            <span className="hover:text-primary cursor-pointer transition-fast">
              More
            </span>
          </div>

          {/* Right Side */}
          <div className="ml-auto text-primary font-medium text-sm flex items-center gap-1">
            🔥 Deals of the Day
          </div>
        </div>
      </div>
      {/* ================= MOBILE MENU ================= */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 flex flex-col gap-4 text-sm shadow-soft">
          {/* USER SECTION */}
          <div className="flex flex-col gap-2 pb-3 border-b border-border">
            {!isLoggedIn ? (
              <>
                <Link
                  to="/auth/login"
                  onClick={() => setMobileOpen(false)}
                  className="hover:text-primary transition-fast"
                >
                  🔐 Login
                </Link>

                <Link
                  to="/auth/register"
                  onClick={() => setMobileOpen(false)}
                  className="hover:text-primary transition-fast"
                >
                  📝 Register
                </Link>
              </>
            ) : (
              <Link
                to="/account"
                onClick={() => setMobileOpen(false)}
                className="hover:text-primary transition-fast"
              >
                👤 My Account
              </Link>
            )}
          </div>

          {/* QUICK ACTIONS */}
          <div className="flex flex-col gap-2 pb-3 border-b border-border">
            <Link
              to="/wishlist"
              onClick={() => setMobileOpen(false)}
              className="hover:text-primary transition-fast"
            >
              ❤️ Wishlist
            </Link>

            <Link
              to="/cart"
              onClick={() => setMobileOpen(false)}
              className="hover:text-primary transition-fast"
            >
              🛒 Cart
            </Link>

            {isLoggedIn && (
              <Link
                to="/account"
                onClick={() => setMobileOpen(false)}
                className="hover:text-primary transition-fast"
              >
                👤 My Account
              </Link>
            )}
          </div>

          {/* CATEGORIES */}
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-secondary mb-1">
              Categories
            </span>

            <Link
              to="/fashion"
              onClick={() => setMobileOpen(false)}
              className="hover:text-primary transition-fast"
            >
              Fashion
            </Link>

            <Link
              to="/beauty"
              onClick={() => setMobileOpen(false)}
              className="hover:text-primary transition-fast"
            >
              Beauty
            </Link>

            <Link
              to="/electronics"
              onClick={() => setMobileOpen(false)}
              className="hover:text-primary transition-fast"
            >
              Electronics
            </Link>

            <Link
              to="/home"
              onClick={() => setMobileOpen(false)}
              className="hover:text-primary transition-fast"
            >
              Home & Living
            </Link>

            <Link
              to="/lifestyle"
              onClick={() => setMobileOpen(false)}
              className="hover:text-primary transition-fast"
            >
              Lifestyle
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

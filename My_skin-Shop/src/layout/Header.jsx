import React, { useEffect, useState, useRef } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getSettings } from "../api/settingApi";
import {
  Search,
  ChevronDown,
  ShoppingCart,
  Menu,
  X,
  User,
  LogIn,
  UserPlus,
  PhoneCall,
  Heart,
  UserCircle,
  LogOut,
} from "lucide-react";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [mobileProductOpen, setMobileProductOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const searchInputRef = useRef(null);

  const [wishlistCount, setWishlistCount] = useState(0);

  // 👈 បន្ថែម State សម្រាប់ចំនួនទំនិញក្នុង Cart
  const [cartCount, setCartCount] = useState(0);

  const [dynamicSubmenus, setDynamicSubmenus] = useState([]);

  const API_URL = "http://localhost/my_skincare/Web_skincare/my_skincare_api";
  const BASE_URL = "http://localhost";

  const [settings, setSettings] = useState({
    shop_name: "Beauty Shop",
    shop_logo: null,
  });

  // ១. ទាញយក Settings
  useEffect(() => {
    const fetchSettings = async () => {
      const data = await getSettings();
      if (data) setSettings(data);
    };
    fetchSettings();
  }, []);

  // ២. ទាញយក Categories ពី API សម្រាប់ Dropdown
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${API_URL}/get_categories.php`);
        const data = await res.json();
        if (Array.isArray(data)) setDynamicSubmenus(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  // ៣. ទាញយកចំនួន Wishlist
  const fetchWishlistCount = async () => {
    if (!user || !user.id) {
      setWishlistCount(0);
      return;
    }
    try {
      const res = await fetch(
        `${API_URL}/get_wishlist_count.php?user_id=${user.id}`,
      );
      const data = await res.json();
      if (data && data.count !== undefined) setWishlistCount(data.count);
    } catch (error) {
      console.error("Error fetching wishlist count:", error);
    }
  };

  useEffect(() => {
    fetchWishlistCount();
  }, [location.pathname, user]);

  useEffect(() => {
    window.addEventListener("wishlistUpdated", fetchWishlistCount);
    return () =>
      window.removeEventListener("wishlistUpdated", fetchWishlistCount);
  }, [user]);

  // ៤. 👈 ទាញយកចំនួនទំនិញពី Local Storage
  const fetchCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    // គណនាផលបូកនៃចំនួនទំនិញទាំងអស់ (quantity)
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    setCartCount(totalItems);
  };

  useEffect(() => {
    fetchCartCount(); // ទាញយកពេលបើកទំព័រដំបូង
    window.addEventListener("cartUpdated", fetchCartCount); // ស្តាប់ពេលមានការផ្លាស់ប្តូរ
    return () => window.removeEventListener("cartUpdated", fetchCartCount);
  }, []);

  // បិទ Menu នានាពេលផ្លាស់ទំព័រ
  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileProductOpen(false);
    setProductOpen(false);
    setUserOpen(false);
    setSearchOpen(false);
    fetchCartCount(); // Update ចំនួនទំនិញពេលផ្លាស់ទំព័រ
  }, [location.pathname]);

  // បិទ Dropdown ពេលចុចខាងក្រៅ
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".product-dropdown")) setProductOpen(false);
      if (!event.target.closest(".user-dropdown")) setUserOpen(false);
      if (!event.target.closest(".search-popup")) setSearchOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Focus លើ Input ពេលបើក Search
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const isProductActive = dynamicSubmenus.some((submenu) =>
    location.pathname.startsWith(submenu.path),
  );

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchValue.trim()) return;
    navigate(`/product?search=${encodeURIComponent(searchValue.trim())}`);
    setSearchOpen(false);
    setSearchValue("");
  };

  const getUserInitials = () => {
    if (user?.name) {
      const names = user.name.split(" ");
      if (names.length >= 2)
        return `${names[0][0]}${names[1][0]}`.toUpperCase();
      return user.name.substring(0, 2).toUpperCase();
    }
    return user?.email?.substring(0, 2).toUpperCase() || "U";
  };

  const plainIcon =
    "relative flex items-center justify-center p-1 text-gray-700 hover:text-purple-700 hover:scale-110 transition-all duration-300";

  const menus = [
    { id: 1, name: "Home", path: "/" },
    { id: 2, name: "New Arrivals", path: "/new-arrivals" },
    { id: 3, name: "Best Sellers", path: "/best-sellers" },
    {
      id: 4,
      name: "Product",
      dropdown: true,
      submenus: dynamicSubmenus,
    },
    { id: 5, name: "Promotion", path: "/promotion" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white shadow-sm pt-5 pb-4 mt-[-3%]">
        <nav className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6 xl:gap-10 h-20">
          {/* LOGO */}
          <NavLink to="/" className="flex items-center gap-3 flex-shrink-0">
            {settings.shop_logo && settings.shop_logo.trim() !== "" ? (
              <img
                src={
                  settings.shop_logo.startsWith("http")
                    ? settings.shop_logo
                    : `${BASE_URL}${settings.shop_logo}`
                }
                alt={settings.shop_name}
                className="h-14 sm:h-16 w-auto object-contain rounded-full"
              />
            ) : (
              <div className="h-14 w-14 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {settings.shop_name ? settings.shop_name.charAt(0) : "B"}
              </div>
            )}
            <span className="text-2xl font-bold text-purple-700 hidden sm:block">
              {settings.shop_name}
            </span>
          </NavLink>

          {/* DESKTOP MENU */}
          <ul className="hidden lg:flex items-center gap-6 xl:gap-12 text-[17px] font-medium">
            {menus.map((menu) => (
              <li
                key={menu.id}
                className={`relative ${menu.dropdown ? "product-dropdown" : ""}`}
              >
                {!menu.dropdown && (
                  <NavLink
                    to={menu.path}
                    className={({ isActive }) =>
                      `relative flex items-center pb-2 transition-all duration-300
                      after:absolute after:left-0 after:bottom-0 after:h-[2px] after:rounded-full
                      after:bg-gradient-to-r after:from-purple-300 after:to-purple-500
                      after:transition-all after:duration-300
                      ${isActive ? "text-purple-500 after:w-full" : "text-gray-700 hover:text-purple-500 after:w-0 hover:after:w-full"}`
                    }
                  >
                    {menu.name}
                  </NavLink>
                )}

                {menu.dropdown && (
                  <>
                    <button
                      type="button"
                      onClick={() => setProductOpen((prev) => !prev)}
                      className={`relative flex items-center gap-1 pb-2 transition-all duration-300
                        after:absolute after:left-0 after:bottom-0 after:h-[2px] after:rounded-full
                        after:bg-gradient-to-r after:from-purple-300 after:to-purple-500
                        after:transition-all after:duration-300
                        ${isProductActive || productOpen ? "text-purple-500 after:w-full" : "text-gray-700 hover:text-purple-500 after:w-0 hover:after:w-full"}`}
                    >
                      {menu.name}
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-300 ${productOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    <div
                      className={`absolute left-0 top-full mt-3 w-[450px] rounded-2xl bg-white shadow-xl border border-gray-100 py-2 overflow-hidden transition-all duration-300 origin-top z-50
                        ${productOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"}`}
                    >
                      <div className="px-5 py-3 border-b border-gray-100">
                        <p className="text-lg font-semibold text-gray-900">
                          Shop By Category
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          Choose your favorite products
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-x-2 gap-y-1 p-3 max-h-[350px] overflow-y-auto custom-scrollbar">
                        {menu.submenus.map((submenu) => (
                          <NavLink
                            key={submenu.id || submenu.name}
                            to={submenu.path}
                            onClick={() => setProductOpen(false)}
                            className={({ isActive }) =>
                              `flex items-center px-4 py-2.5 text-[16px] rounded-lg transition-all duration-200
                              ${isActive ? "bg-purple-50 text-purple-600 font-semibold" : "text-gray-600 hover:bg-purple-50 hover:text-purple-600"}`
                            }
                          >
                            {submenu.name}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>

          {/* RIGHT ICONS (DESKTOP) */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-9">
            {/* Search Pop-up Desktop */}
            <div className="relative search-popup">
              <button
                onClick={() => setSearchOpen((prev) => !prev)}
                className={plainIcon}
                aria-label="Search"
              >
                <Search size={24} strokeWidth={1.8} />
              </button>

              <div
                className={`absolute right-0 top-full mt-3 w-72 bg-white shadow-xl border border-gray-100 p-3 rounded-xl transition-all duration-300 origin-top-right z-50
                  ${searchOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"}`}
              >
                <form onSubmit={handleSearchSubmit} className="relative">
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder="Search products..."
                    className="w-full h-11 pl-4 pr-12 rounded-lg border border-gray-200 bg-gray-50 text-gray-700 outline-none focus:border-purple-700 focus:bg-white transition-all"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1/2 -translate-y-1/2 p-2 text-purple-700 hover:text-purple-900 transition"
                    aria-label="Submit search"
                  >
                    <Search size={18} />
                  </button>
                </form>
              </div>
            </div>

            {/* User Dropdown */}
            <div className="relative user-dropdown">
              <button
                type="button"
                onClick={() => setUserOpen((prev) => !prev)}
                className="flex items-center gap-2 p-2 rounded-full hover:bg-pink-50 text-gray-700 hover:text-pink-600 transition-all duration-300"
                aria-label="User"
              >
                {user ? (
                  <>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold shadow-sm">
                      {getUserInitials()}
                    </div>
                    <span className="text-sm font-medium text-gray-700 hidden xl:block">
                      {user.name || user.email}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-300 ${userOpen ? "rotate-180" : ""}`}
                    />
                  </>
                ) : (
                  <User size={24} strokeWidth={1.8} />
                )}
              </button>

              <div
                className={`absolute right-0 top-full mt-3 w-52 rounded-2xl bg-white shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 origin-top-right z-50
                ${userOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"}`}
              >
                <div className="px-5 py-4 border-b border-gray-100">
                  <p className="font-semibold text-gray-900 text-sm">
                    {user ? `Welcome, ${user.name || "User"}` : "My Account"}
                  </p>
                  <p className="text-xs text-gray-400 mt-1 truncate">
                    {user ? user.email : "Login to manage your account"}
                  </p>
                </div>

                {user ? (
                  <>
                    <NavLink
                      to="/userProfile"
                      onClick={() => setUserOpen(false)}
                      className="flex items-center gap-3 px-5 py-3 text-gray-700 hover:bg-pink-50 hover:text-pink-600 transition-colors text-sm"
                    >
                      <UserCircle size={18} />
                      My Profile
                    </NavLink>
                    <button
                      onClick={() => {
                        logout();
                        setUserOpen(false);
                      }}
                      className="flex items-center gap-3 px-5 py-3 text-gray-700 hover:bg-pink-50 hover:text-pink-600 transition-colors w-full text-sm"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <NavLink
                      to="/login"
                      onClick={() => setUserOpen(false)}
                      className="flex items-center gap-3 px-5 py-3 text-gray-700 hover:bg-pink-50 hover:text-pink-600 transition-colors text-sm"
                    >
                      <LogIn size={18} />
                      Login
                    </NavLink>
                    <NavLink
                      to="/register"
                      onClick={() => setUserOpen(false)}
                      className="flex items-center gap-3 px-5 py-3 text-gray-700 hover:bg-pink-50 hover:text-pink-600 transition-colors text-sm"
                    >
                      <UserPlus size={18} />
                      Register
                    </NavLink>
                  </>
                )}
              </div>
            </div>

            {/* Favorites (Wishlist) */}
            <NavLink
              to="/wishlist"
              className={plainIcon}
              aria-label="Favorites"
            >
              <Heart size={24} strokeWidth={1.8} />
              <span className="absolute -top-1 -right-2 flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-pink-600 text-white text-[10px] font-semibold">
                {wishlistCount}
              </span>
            </NavLink>

            {/* Cart */}
            <NavLink
              to="/cart"
              className={plainIcon}
              aria-label="Shopping cart"
            >
              <ShoppingCart size={24} strokeWidth={1.8} />
              {/* 👈 បង្ហាញចំនួនទំនិញពី State cartCount */}
              <span className="absolute -top-1 -right-2 flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-pink-600 text-white text-[10px] font-semibold">
                {cartCount}
              </span>
            </NavLink>
          </div>

          {/* MOBILE BUTTONS */}
          <div className="flex lg:hidden items-center gap-2">
            {/* Search Pop-up សម្រាប់ Mobile */}
            <div className="relative search-popup">
              <button
                onClick={() => setSearchOpen((prev) => !prev)}
                className="p-2 text-purple-700"
                aria-label="Search"
              >
                <Search size={24} />
              </button>

              <div
                className={`absolute right-0 top-full mt-3 w-64 bg-white shadow-xl border border-gray-100 p-3 rounded-xl transition-all duration-300 origin-top-right z-50
                  ${searchOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"}`}
              >
                <form onSubmit={handleSearchSubmit} className="relative">
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder="Search..."
                    className="w-full h-10 pl-3 pr-10 rounded-lg border border-gray-200 bg-gray-50 text-gray-700 outline-none focus:border-purple-700 focus:bg-white transition-all text-sm"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1/2 -translate-y-1/2 p-2 text-purple-700 transition"
                    aria-label="Submit search"
                  >
                    <Search size={16} />
                  </button>
                </form>
              </div>
            </div>

            {/* Wishlist Icon (Mobile) */}
            <NavLink
              to="/wishlist"
              className="relative p-2 text-purple-700"
              aria-label="Favorites"
            >
              <Heart size={24} />
              <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-pink-600 text-white text-[9px]">
                {wishlistCount}
              </span>
            </NavLink>

            {/* Cart Icon (Mobile) */}
            <NavLink
              to="/cart"
              className="relative p-2 text-purple-700"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={24} />
              {/* 👈 បង្ហាញចំនួនទំនិញពី State cartCount */}
              <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-pink-600 text-white text-[9px]">
                {cartCount}
              </span>
            </NavLink>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 text-gray-700 hover:text-purple-500 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </nav>

        {/* MOBILE MENU */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 border-t border-gray-100 ${mobileMenuOpen ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"}`}
        >
          <div className="bg-white px-5 py-5 space-y-2">
            {menus.map((menu) => (
              <div key={menu.id}>
                {!menu.dropdown && (
                  <NavLink
                    to={menu.path}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-xl transition-all ${isActive ? "bg-purple-50 text-purple-500 font-medium" : "text-gray-700 hover:bg-purple-50 hover:text-purple-500"}`
                    }
                  >
                    {menu.name}
                  </NavLink>
                )}

                {menu.dropdown && (
                  <>
                    <button
                      type="button"
                      onClick={() => setMobileProductOpen((prev) => !prev)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${isProductActive ? "bg-purple-50 text-purple-500" : "text-gray-700 hover:bg-purple-50 hover:text-purple-500"}`}
                    >
                      <span>{menu.name}</span>
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${mobileProductOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    <div
                      className={`ml-4 overflow-hidden transition-all duration-300 ${mobileProductOpen ? "max-h-60 mt-1" : "max-h-0"}`}
                    >
                      {menu.submenus.map((submenu) => (
                        <NavLink
                          key={submenu.id || submenu.name}
                          to={submenu.path}
                          className={({ isActive }) =>
                            `block px-4 py-2.5 text-sm rounded-lg transition-colors ${isActive ? "text-purple-500 bg-purple-50" : "text-gray-600 hover:text-purple-500 hover:bg-purple-50"}`
                          }
                        >
                          {submenu.name}
                        </NavLink>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ))}

            <div className="pt-3 mt-3 border-t border-gray-100">
              <NavLink
                to="/contact"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-purple-50 hover:text-purple-500"
              >
                <PhoneCall size={19} /> Contact
              </NavLink>

              {user ? (
                <>
                  <NavLink
                    to="/userProfile"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-purple-50 hover:text-purple-500"
                  >
                    <UserCircle size={19} /> My Profile
                  </NavLink>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-purple-50 hover:text-purple-500"
                  >
                    <LogOut size={19} /> Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink
                    to="/login"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-purple-50 hover:text-purple-500"
                  >
                    <LogIn size={19} /> Login
                  </NavLink>
                  <NavLink
                    to="/register"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-purple-50 hover:text-purple-500"
                  >
                    <UserPlus size={19} /> Register
                  </NavLink>
                </>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;

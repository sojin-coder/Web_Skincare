import React, { useState, useEffect, useMemo } from "react";
import { Heart, ShoppingCart, Star, Sparkles, CheckCircle } from "lucide-react"; // 👈 បន្ថែម CheckCircle
import { useNavigate } from "react-router-dom";
import { getProducts } from "../api/productApi";
import { getBanners } from "../api/bannerApi";
import { useAuth } from "../context/AuthContext";

const BestSellers = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [products, setProducts] = useState([]);
  const [banner, setBanner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]); // 👈 បន្ថែម State សម្រាប់ Cart

  // =========================
  // ១. FETCH DATA (Products + Banner)
  // =========================
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsData, bannersData] = await Promise.all([
          getProducts(),
          getBanners(),
        ]);

        const bestSellers = productsData.filter(
          (item) => item.isBestSeller === true,
        );
        setProducts(bestSellers);

        if (bannersData && bannersData.length > 0) {
          setBanner(bannersData[0]);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // =========================
  // ១.១ ទាញយក Cart ពី Local Storage
  // =========================
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  // =========================
  // ២. ទាញយក Wishlist ID
  // =========================
  useEffect(() => {
    const fetchWishlistIds = async () => {
      if (!user || !user.id) {
        setWishlist([]);
        return;
      }
      try {
        const res = await fetch(
          `http://localhost/my_skincare/Web_skincare/my_skincare_api/get_wishlist_ids.php?user_id=${user.id}`,
        );
        const data = await res.json();
        if (Array.isArray(data)) setWishlist(data);
      } catch (error) {
        console.error("Error fetching wishlist IDs:", error);
      }
    };
    fetchWishlistIds();
  }, [user]);

  // =========================
  // ៣. មុខងារចុចបេះដូង (Add to Wishlist)
  // =========================
  const toggleWishlist = async (productId) => {
    if (!user || !user.id) {
      alert("Please login to add to your wishlist!");
      navigate("/login");
      return;
    }

    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );

    try {
      const formData = new FormData();
      formData.append("product_id", productId);
      formData.append("user_id", user.id);

      const res = await fetch(
        "http://localhost/my_skincare/Web_skincare/my_skincare_api/add_wishlist.php",
        { method: "POST", body: formData },
      );
      const data = await res.json();

      if (data.status === "success") {
        window.dispatchEvent(new Event("wishlistUpdated"));
      } else {
        alert(data.message);
        setWishlist((prev) => prev.filter((id) => id !== productId));
      }
    } catch (error) {
      console.error("Error adding to wishlist:", error);
      setWishlist((prev) => prev.filter((id) => id !== productId));
    }
  };

  // =========================
  // ៤. មុខងារ Add to Cart (ថ្មី)
  // =========================
  const addToCart = (product) => {
    let savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingItem = savedCart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      savedCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(savedCart));
    setCart(savedCart);
    window.dispatchEvent(new Event("cartUpdated"));
  };

  // =========================
  // CATEGORIES & FILTER
  // =========================
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(products.map((p) => p.category))];
    return ["All", ...uniqueCategories];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f3befa] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-800"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white overflow-x-hidden mt-[-4%]">
      {/* ================= HERO BANNER ================= */}
      <section className="relative w-full h-[280px] sm:h-[360px] md:h-[460px] overflow-hidden">
        {banner ? (
          <>
            <img
              src={`http://localhost/skicare_dashboard/assets/uploads/${banner.image}`}
              alt={banner.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2d0a3d]/80 via-[#2d0a3d]/40 to-transparent" />
            <div className="relative h-full max-w-[1320px] mx-auto px-6 sm:px-10 md:px-16 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={16} className="text-pink-300" />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.25em] text-pink-200">
                  {banner.subtitle || "Best Sellers"}
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-[1.1] max-w-2xl">
                {banner.title}
              </h1>
              <p className="text-sm sm:text-base text-white/70 mt-4 max-w-md leading-relaxed">
                {banner.description}
              </p>
              <div className="flex items-center gap-3 mt-6">
                {banner.button_text && (
                  <a
                    href={banner.button_link || "#"}
                    className="px-6 py-2.5 rounded-full bg-white text-purple-800 text-sm font-bold hover:bg-pink-100 transition-colors cursor-pointer"
                  >
                    {banner.button_text}
                  </a>
                )}
                <span className="text-white/60 text-xs">
                  {products.length}+ products
                </span>
              </div>
            </div>
          </>
        ) : (
          <>
            <img
              src="https://i.pinimg.com/736x/5c/b7/2a/5cb72aa8fd80acd7378d9444c6d86701.jpg"
              alt="Best Sellers"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2d0a3d]/80 via-[#2d0a3d]/40 to-transparent" />
            <div className="relative h-full max-w-[1320px] mx-auto px-6 flex flex-col justify-center">
              <h1 className="text-3xl font-bold text-white">No Banner Found</h1>
            </div>
          </>
        )}
      </section>

      {/* ================= CONTENT ================= */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 py-12">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-purple-900">
              Shop by Category
            </h2>
            <p className="text-sm text-purple-700/70 mt-1">
              {filteredProducts.length} products found
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  selectedCategory === category
                    ? "bg-purple-800 text-white shadow-md"
                    : "bg-white/70 text-purple-800 hover:bg-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlist.includes(product.id);
            const cartItem = cart.find((item) => item.id === product.id); // 👈 ឆែកមើលថាតើមានក្នុង Cart ឬអត់

            return (
              <div
                key={product.id}
                className="group bg-white rounded-2xl border border-[#f893f1c4] overflow-hidden shadow-sm hover:shadow-xl shadow-[#9f0e95] transition-all duration-300 flex flex-col"
              >
                {/* Image */}
                <div className="relative aspect-square bg-[#fbf9fb] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.style.visibility = "hidden";
                    }}
                  />
                  <span className="absolute top-3 left-3 bg-purple-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    Best Seller
                  </span>

                  {/* 👈 ប៊ូតុងបេះដូង */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className={`absolute top-3 right-3 w-8 h-8 rounded-full backdrop-blur flex items-center justify-center transition-colors cursor-pointer ${
                      isWishlisted
                        ? "bg-purple-700 text-white"
                        : "bg-white/90 text-purple-700 hover:bg-purple-700 hover:text-white"
                    }`}
                    aria-label="Add to favorites"
                  >
                    <Heart
                      size={15}
                      fill={isWishlisted ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                {/* Info */}
                <div className="p-4 flex flex-col flex-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-purple-500 mb-1">
                    {product.category}
                  </span>
                  <h3 className="text-sm font-bold text-gray-900 leading-snug line-clamp-2 mb-2">
                    {product.title}
                  </h3>
                  <div className="flex items-center gap-1 mb-3">
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    <span className="text-xs font-bold text-gray-700">4.8</span>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
                    <span className="text-lg font-black text-purple-800">
                      ${product.price.toFixed(2)}
                    </span>

                    {/* 👈 កែប៊ូតុង Add to Cart ឱ្យដំណើរការ */}
                    <button
                      onClick={() => addToCart(product)}
                      className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                        cartItem
                          ? "bg-green-600 text-white"
                          : "bg-purple-100 text-purple-700 hover:bg-purple-700 hover:text-white"
                      }`}
                      aria-label="Add to cart"
                    >
                      {cartItem ? (
                        <CheckCircle size={16} />
                      ) : (
                        <ShoppingCart size={16} />
                      )}

                      {/* បង្ហាញចំនួនលើប៊ូតុងបើមានក្នុង Cart */}
                      {cartItem && (
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                          {cartItem.quantity}
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty state */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-lg font-semibold text-purple-900">
              No best sellers found for this category.
            </p>
            <button
              onClick={() => setSelectedCategory("All")}
              className="mt-4 px-6 py-2 rounded-full bg-purple-800 text-white text-sm font-bold hover:bg-purple-700 transition-colors cursor-pointer"
            >
              View all products
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default BestSellers;

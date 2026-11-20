import React, { useMemo, useState, useEffect } from "react";
import {
  ArrowRight,
  ShoppingCart,
  Star,
  CheckCircle,
  Users,
  Award,
  FlaskConical,
  Sparkles,
  Search,
  Heart,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getProducts } from "../api/productApi";
import { getBanners } from "../api/bannerApi";
import { useAuth } from "../context/AuthContext";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const NewArrivals = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  // =========================
  // STATE
  // =========================
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [heroBanners, setHeroBanners] = useState([]);

  const [activeCategory, setActiveCategory] = useState("All Product");
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);

  // =========================
  // ១. FETCH BANNER
  // =========================
  useEffect(() => {
    const fetchBanner = async () => {
      const banners = await getBanners("new-arrivals", "hero");
      setHeroBanners(banners || []);
    };
    fetchBanner();
  }, []);

  // =========================
  // ២. FETCH PRODUCTS
  // =========================
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const newProducts = data.filter((item) => {
          const createdDate = new Date(item.created_at);
          return createdDate >= thirtyDaysAgo || !item.created_at;
        });

        setProducts(newProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // =========================
  // ២.១ ទាញយក Cart ពី Local Storage (ថ្មី)
  // =========================
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  // =========================
  // ៣. ទាញយក Wishlist ID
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
  // ៤. មុខងារចុចបេះដូង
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
  // CATEGORIES & SEARCH
  // =========================
  const categories = [
    "All Product",
    ...new Set(products.map((p) => p.category)),
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All Product" || product.category === activeCategory;
      const search = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !search ||
        product.title.toLowerCase().includes(search) ||
        (product.description &&
          product.description.toLowerCase().includes(search));
      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, searchQuery]);

  // =========================
  // ៥. CART (កែឱ្យដំណើរការដូច Home)
  // =========================
  const addToCart = (product) => {
    let savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingItem = savedCart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      savedCart.push({ ...product, quantity: 1 });
    }

    // រក្សាទុកចូល Local Storage
    localStorage.setItem("cart", JSON.stringify(savedCart));
    setCart(savedCart); // Update State ក្នុងទំព័រនេះ

    // 👈 បញ្ជូន Event ទៅ Header ឱ្យ Update លេខ
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const openProductDetail = (product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // ... (Test Results & Trust Badges រក្សាដដែល)
  const testResults = [
    {
      percentage: "99%",
      description:
        "Peel the skin is maintained and smooth intensely after use.",
      icon: <Sparkles className="w-6 h-6 text-[#782372]" />,
    },
    {
      percentage: "92%",
      description: "Observed a beautiful neckline in real models and acne.",
      icon: <Users className="w-6 h-6 text-[#782372]" />,
    },
    {
      percentage: "85%",
      description: "Would recommend this New Arrival product to a friend.",
      icon: <CheckCircle className="w-6 h-6 text-[#782372]" />,
    },
  ];

  const trustBadges = [
    {
      icon: <Award className="w-8 h-8 text-[#782372]" />,
      title: "100% natural ingredients",
      description: "Highly safe, free from artificial colours",
    },
    {
      icon: <FlaskConical className="w-8 h-8 text-[#782372]" />,
      title: "Tested By 100%",
      description: "Proven to be clinically tested",
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-[#782372]" />,
      title: "Recognized by chemistry experts",
      description: "Trophology of authentic analysis by Cosmetics",
    },
  ];

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#782372]"></div>
      </div>
    );
  }

  return (
    <div className="w-full font-sans antialiased bg-white mt-[-6%]">
      {/* ========================= HERO SECTION (SWIPER) ========================= */}
      <section className="relative overflow-hidden text-white min-h-[560px] flex items-center">
        <Swiper
          modules={[Pagination, Autoplay, EffectFade]}
          spaceBetween={0}
          slidesPerView={1}
          effect="fade"
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          className="w-full h-[560px]"
        >
          {heroBanners.length > 0 ? (
            heroBanners.map((banner, index) => (
              <SwiperSlide key={banner.id || index}>
                <div className="relative w-full h-full flex items-center py-24 px-4">
                  <img
                    src={banner.image_url}
                    alt={banner.title || "New Arrivals"}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#6B4BB1]/60 to-[#8B6BC1]/40" />
                  <div className="absolute inset-0 bg-black/20" />

                  <div className="relative z-10 max-w-7xl mx-auto w-full">
                    <div className="text-center">
                      <div className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-4 py-1 rounded-full mb-4 tracking-wider">
                        NEW ARRIVALS
                      </div>

                      <h1 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg whitespace-pre-line">
                        {banner.title}
                      </h1>

                      <p className="text-white max-w-2xl mx-auto text-sm md:text-base leading-relaxed drop-shadow line-clamp-3">
                        {banner.description}
                      </p>

                      <button
                        onClick={() => {
                          if (banner.button_link) {
                            navigate(banner.button_link);
                          } else {
                            document
                              .getElementById("products")
                              ?.scrollIntoView({ behavior: "smooth" });
                          }
                        }}
                        className="mt-6 bg-white text-[#782372] hover:bg-purple-100 px-8 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 mx-auto"
                      >
                        {banner.button_text || "Shop New"}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))
          ) : (
            <SwiperSlide>
              <div className="relative w-full h-full flex items-center py-24 px-4">
                <img
                  src="https://i.pinimg.com/736x/e4/41/60/e44160c8d70d32a97c6d901eb6c3f78a.jpg"
                  alt="New Arrivals"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#6B4BB1]/55 to-[#8B6BC1]/40" />
                <div className="absolute inset-0 bg-black/20" />
                <div className="relative z-10 max-w-7xl mx-auto w-full text-center">
                  <div className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-4 py-1 rounded-full mb-4 tracking-wider">
                    NEW ARRIVALS
                  </div>
                  <h1 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">
                    Discover our latest <br />
                    <span className="text-yellow-300">
                      skincare collection.
                    </span>
                  </h1>
                  <p className="text-white max-w-2xl mx-auto text-sm md:text-base leading-relaxed drop-shadow">
                    Discover a new generation of skincare products exclusively
                    crafted for MySkin, focusing on natural ingredients and
                    scientifically-backed formulas.
                  </p>
                  <button
                    onClick={() =>
                      document
                        .getElementById("products")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="mt-6 bg-white text-[#782372] hover:bg-purple-100 px-8 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 mx-auto"
                  >
                    Shop New <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </SwiperSlide>
          )}
        </Swiper>
      </section>

      {/* ... (Test Results, Products, Trust Badges រក្សាដដែល) ... */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 inline-block relative">
              Tester Results
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-sm">
              We provide sample products to 500 volunteers for 14-day period.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testResults.map((result, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex justify-center mb-2">{result.icon}</div>
                <div className="text-4xl md:text-5xl font-bold text-[#782372] mb-2">
                  {result.percentage}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {result.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
            <div>
              <p className="text-[#782372] text-sm font-semibold uppercase tracking-wider">
                Explore Collection
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                New Arrivals
              </h2>
              <p className="text-gray-500 text-sm mt-2">
                Find the perfect products for your skin.
              </p>
            </div>
            <div className="w-full lg:w-80">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full bg-white border border-gray-200 rounded-full pl-12 pr-10 py-3 text-sm outline-none focus:border-[#782372] focus:ring-2 focus:ring-[#782372]/10 transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category ? "bg-[#782372] text-white shadow-lg shadow-purple-200" : "bg-white text-gray-700 hover:bg-[#782372] hover:text-white shadow-sm"}`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between mb-5">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold text-gray-800">
                {filteredProducts.length}
              </span>{" "}
              products
            </p>
            {(searchQuery || activeCategory !== "All Product") && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All Product");
                }}
                className="text-sm text-[#782372] font-medium hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product) => {
                const isWishlisted = wishlist.includes(product.id);
                const cartItem = cart.find((item) => item.id === product.id);

                return (
                  <div
                    key={product.id}
                    className="group bg-white rounded-3xl p-6 border border-[#f893f1c4] shadow-sm hover:shadow-xl shadow-[#9f0e95] transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-64 bg-purple-50/50 rounded-2xl overflow-hidden mb-5">
                        <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
                          <span className="bg-[#782372] text-white text-[11px] font-semibold px-3 py-1 rounded-full shadow-sm">
                            NEW
                          </span>
                          {product.isBestSeller && (
                            <span className="bg-yellow-400 text-gray-900 text-[11px] font-semibold px-3 py-1 rounded-full shadow-sm">
                              BEST SELLER
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => toggleWishlist(product.id)}
                          className={`absolute top-3 right-3 z-20 w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition-all ${isWishlisted ? "bg-[#782372] text-white" : "bg-white text-gray-500 hover:text-[#782372]"}`}
                        >
                          <Heart
                            className="w-4 h-4"
                            fill={isWishlisted ? "currentColor" : "none"}
                          />
                        </button>
                        <img
                          src={product.image}
                          alt={product.title}
                          onError={(e) => {
                            e.currentTarget.style.visibility = "hidden";
                          }}
                          className="w-full h-full object-cover p-3 group-hover:scale-105 transition-transform duration-500 rounded-2xl"
                        />
                      </div>
                      <div className="px-1">
                        <p className="text-xs text-[#782372] font-bold uppercase tracking-wider">
                          {product.category}
                        </p>
                        <button
                          onClick={() => openProductDetail(product)}
                          className="text-left w-full mt-1.5"
                        >
                          <h3 className="font-bold text-gray-900 text-base line-clamp-2 min-h-[48px] hover:text-[#782372] transition-colors">
                            {product.title}
                          </h3>
                        </button>
                        <div className="flex items-center gap-1.5 mt-2.5">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-bold text-gray-800">
                            4.8
                          </span>
                          <span className="text-sm text-gray-400">(42)</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 pt-4 border-t border-gray-100 px-1 flex items-center justify-between">
                      <div>
                        <p className="text-xs text-gray-400">Price</p>
                        <span className="text-xl font-bold text-gray-900">
                          ${product.price.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openProductDetail(product)}
                          className="px-4 py-2 rounded-full border border-[#782372] text-[#782372] hover:bg-purple-50 text-sm font-medium transition-colors"
                        >
                          View
                        </button>
                        <button
                          onClick={() => addToCart(product)}
                          className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${cartItem ? "bg-green-600 text-white" : "border border-gray-200 text-gray-700 hover:border-[#782372] hover:text-[#782372]"}`}
                        >
                          {cartItem ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : (
                            <ShoppingCart className="w-4 h-4" />
                          )}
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
          ) : (
            <div className="bg-white rounded-2xl py-20 text-center">
              <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800">
                No products found
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                Try another search or category.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All Product");
                }}
                className="mt-5 bg-[#782372] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#621d5d] transition-colors"
              >
                Show All Products
              </button>
            </div>
          )}

          {cartCount > 0 && (
            <div className="mt-10 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-[#782372]/10 text-[#782372] rounded-full flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">
                    {cartCount} item{cartCount > 1 ? "s" : ""} in your cart
                  </p>
                  <p className="text-sm text-gray-500">Ready to checkout?</p>
                </div>
              </div>
              <button
                onClick={() => navigate("/cart")}
                className="bg-[#782372] hover:bg-[#621d5d] text-white px-6 py-3 rounded-full font-medium flex items-center gap-2 transition-all"
              >
                View Cart <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#f3befa] py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trustBadges.map((badge, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 text-center"
              >
                <div className="flex justify-center mb-3">
                  <div className="bg-pink-50 p-3 rounded-full">
                    {badge.icon}
                  </div>
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-1">
                  {badge.title}
                </h3>
                <p className="text-gray-500 text-xs">{badge.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewArrivals;

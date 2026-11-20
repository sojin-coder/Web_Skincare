import React, { useState, useEffect } from "react";
import { getProducts } from "../api/productApi";
import { getBanners } from "../api/bannerApi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link, useNavigate } from "react-router-dom";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { useAuth } from "../context/AuthContext";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { getCategories } from "../api/categoryApi";

import {
  Truck,
  ShieldCheck,
  Headphones,
  RotateCcw,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Heart,
  Star,
} from "lucide-react";

import ProductModal from "./ProductModal";

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Banners State
  const [heroBanners, setHeroBanners] = useState([]);
  const [promoBanners, setPromoBanners] = useState([]);

  const [liked, setLiked] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [categories, setCategories] = useState([]);

  // ១. ទាញយក Banners ពី API
  useEffect(() => {
    const fetchBanners = async () => {
      const heroes = await getBanners("home", "hero");
      setHeroBanners(heroes);

      const promos = await getBanners("home", "middle");
      setPromoBanners(promos);
    };
    fetchBanners();
  }, []);

  // ២. ទាញយក Product ពី API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Fetch products error:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // ៣. ទាញយក Wishlist IDs
  useEffect(() => {
    const fetchWishlistIds = async () => {
      if (!user || !user.id) {
        setLiked([]);
        return;
      }
      try {
        const res = await fetch(
          `http://localhost/my_skincare/Web_skincare/my_skincare_api/get_wishlist_ids.php?user_id=${user.id}`,
        );
        const data = await res.json();
        if (Array.isArray(data)) {
          setLiked(data);
        }
      } catch (error) {
        console.error("Error fetching wishlist IDs:", error);
      }
    };
    fetchWishlistIds();
  }, [user]);

  // ៤. ទាញយក Categories ពី API
  useEffect(() => {
    const fetchCategories = async () => {
      const data = await getCategories();
      setCategories(data);
    };
    fetchCategories();
  }, []);

  const toggleLike = async (productId) => {
    if (!user || !user.id) {
      alert("Please login to add to your wishlist!");
      navigate("/login");
      return;
    }
    setLiked((prev) =>
      prev.includes(productId)
        ? prev.filter((x) => x !== productId)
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
        setLiked((prev) => prev.filter((x) => x !== productId));
      }
    } catch (error) {
      console.error("Error adding to wishlist:", error);
      setLiked((prev) => prev.filter((x) => x !== productId));
    }
  };

  const handleOpenModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const handleAddToCart = (item) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = cart.find((cartItem) => cartItem.id === item.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
    alert(`add ${item.title} add to cart!`);
  };

  const features = [
    {
      icon: <Truck className="w-8 h-8 text-black mb-2" />,
      title: "Swift Shipping Guaranteed",
      description: "Free and fast delivery right to your doorstep, every time.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-black mb-2" />,
      title: "Premium Product Quality",
      description: "Top-notch materials used for long lasting performance.",
    },
    {
      icon: <Headphones className="w-8 h-8 text-black mb-2" />,
      title: "Support Always Available",
      description: "Get 24/7 customer support whenever you need any help.",
    },
    {
      icon: <RotateCcw className="w-8 h-8 text-black mb-2" />,
      title: "Hassle-Free Returns",
      description: "Quick and easy returns with zero complications.",
    },
  ];

  

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#7d3278] mx-auto mb-4"></div>
          <p className="text-gray-600 font-semibold">Data Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-white">
        <div className="text-center p-6 border border-red-200 rounded-lg bg-red-50">
          <p className="text-red-500 text-lg mb-2 font-bold">
            There was an issue retrieving the data!
          </p>
          <p className="text-gray-600 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full font-sans antialiased mt-[-11%]">
      {/* ================= HERO SECTION ================= */}
      <section className="bg-[#6B4BB1] text-white flex items-center overflow-hidden mt-[5%]">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          className="w-full h-[510px]"
        >
          {heroBanners.length > 0 ? (
            heroBanners.map((slide, index) => (
              <SwiperSlide key={slide.id || index}>
                <div
                  className="relative mx-auto w-full h-[510px] px-6 lg:px-12 flex items-center justify-center bg-cover bg-center overflow-hidden"
                  style={{ backgroundImage: `url(${slide.image_url})` }}
                >
                  <div className="absolute inset-0 bg-black/30"></div>
                  <div className="relative z-10 max-w-xl mx-auto space-y-3 py-4 text-center">
                    {slide.subtitle && (
                      <span className="text-[20px] uppercase tracking-widest font-semibold text-purple-200">
                        {slide.subtitle}
                      </span>
                    )}
                    <h1 className="text-3xl md:text-4xl font-bold leading-tight text-white">
                      {slide.title}
                    </h1>
                    {slide.description && (
                      <p className="text-purple-100 text-sm leading-relaxed">
                        {slide.description}
                      </p>
                    )}
                    {slide.button_text && slide.button_link && (
                      <Link
                        to={slide.button_link}
                        className="inline-block mt-4 px-6 py-2 bg-white text-[#8200DC] font-bold rounded-full hover:bg-gray-100 transition"
                      >
                        {slide.button_text}
                      </Link>
                    )}
                  </div>
                </div>
              </SwiperSlide>
            ))
          ) : (
            <SwiperSlide>
              <div className="w-full h-[510px] bg-gray-200 flex items-center justify-center text-gray-500">
                No Hero Banner Available
              </div>
            </SwiperSlide>
          )}
        </Swiper>
      </section>

      {/* Features Section */}
      <section className="bg-[#9f0e95] py-8 px-8">
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ml-[10%] mr-[10%]">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-4 text-center flex flex-col items-center justify-center shadow-md transition-transform hover:-translate-y-1"
            >
              {feature.icon}
              <h3 className="text-black font-bold text-lg mb-1">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-[180px]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-white py-16 px-6 mt-[40px]">
        <div className="w-[90%] mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl  md:text-3xl font-bold text-black">
              Shop by Category
            </h2>
            <br /><br />
          </div>
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={2}
            navigation
            
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
            className="pb-12"
          >
            {categories.map((category, index) => (
              <SwiperSlide key={category.id || index}>
                <div className="flex flex-col items-center group cursor-pointer">
                  <div className="w-full h-[350px] rounded-2xl overflow-hidden mb-3 bg-white shadow-lg">
                    <img
                      src={category.image_url}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          "https://placehold.co/300x300/f3f4f6/a1a1aa?text=No+Image";
                      }}
                    />
                  </div>
                  <h4 className="text-black font-semibold text-sm capitalize">
                    {category.name}
                  </h4>
                  <Link
                    to={`/product/${category.name.toLowerCase().replace(/\s+/g, "_")}`}
                    className="text-gray-600 text-lg mt-1 flex items-center hover:text-black transition-colors"
                  >
                    <span>Shop Now</span>
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Link>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Best Seller Section */}
      <section className="bg-white px-6 py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black tracking-tight inline-block relative">
            Best Seller
          </h2>
          <br /><br /><br />
        </div>
        <div className="w-[90%] mx-auto relative mb-23">
          <button
            type="button"
            aria-label="Previous"
            className="bs-prev absolute left-[-15px] md:left-[-22px] top-[32%] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white text-black shadow-lg flex items-center justify-center hover:scale-105 transition"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={3} />
          </button>
          <button
            type="button"
            aria-label="Next"
            className="bs-next absolute right-[-15px] md:right-[-22px] top-[32%] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white text-black shadow-lg flex items-center justify-center hover:scale-105 transition"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={3} />
          </button>

          <Swiper
            modules={[Navigation]}
            spaceBetween={16}
            slidesPerView={1}
            slidesPerGroup={1}
            loop={false}
            navigation={{ prevEl: ".bs-prev", nextEl: ".bs-next" }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 16 },
              768: { slidesPerView: 3, spaceBetween: 18 },
              1024: { slidesPerView: 4, spaceBetween: 20 },
            }}
            className="pb-6"
          >
            {products
              .filter((item) => item.isBestSeller)
              .map((item) => (
                <SwiperSlide key={item.id}>
                  <div className="bg-white rounded-2xl p-3 border border-[#f893f1c4] shadow-md hover:shadow-lg shadow-[#9f0e95] transition-shadow duration-200 flex flex-col justify-between relative group h-[520px]">
                    <button
                      onClick={() => toggleLike(item.id)}
                      aria-label="Add to wishlist"
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white shadow flex items-center justify-center hover:scale-105 transition z-10"
                    >
                      <Heart
                        className={`w-4 h-4 ${liked.includes(item.id) ? "text-rose-500 fill-rose-500" : "text-gray-500"}`}
                      />
                    </button>
                    <div className="h-[320px] w-full mb-3 flex items-center justify-center overflow-hidden rounded-lg bg-[#faf7fb] p-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-200"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src =
                            "https://placehold.co/300x300/f3f4f6/a1a1aa?text=No+Image";
                        }}
                      />
                    </div>
                    <div className="flex flex-col justify-between flex-1">
                      <div>
                        <span className="text-xs font-bold uppercase text-[#6b21a8]">
                          {item.category}
                        </span>
                        <h3 className="font-semibold text-sm md:text-base text-gray-900 truncate">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                          {item.description}
                        </p>
                        <div className="mt-2">
                          <span className="inline-block text-[11px] text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full">
                            Stock: {item.stock}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-end justify-between mt-2 pt-2 border-t border-gray-100">
                        <div className="flex flex-col">
                          <span className="text-xs text-gray-400">Price</span>
                          <span className="font-bold text-xl text-gray-900">
                            ${item.price.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleOpenModal(item)}
                            className="px-3 py-1.5 text-xs font-bold text-[#7d3278] border border-[#7d3278] rounded-full hover:bg-[#7d3278] hover:text-white transition-colors"
                          >
                            View
                          </button>
                          <button
                            onClick={() => handleAddToCart(item)}
                            aria-label="Add to cart"
                            disabled={item.stock <= 0}
                            className="bg-white text-[#7d3278] border border-[#7d3278] hover:bg-[#7d3278] hover:text-white p-2.5 rounded-full transition-colors flex items-center justify-center active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            <ShoppingCart className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
          </Swiper>
        </div>
      </section>

      {/* ================= PROMO BANNER SECTION ================= */}
      <section className="bg-[#833b81] w-full mb-23">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          loop={promoBanners.length > 1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          className="w-full h-[400px] md:h-[500px]"
        >
          {promoBanners.length > 0 ? (
            promoBanners.map((banner, index) => (
              <SwiperSlide key={banner.id || index}>
                <img
                  src={banner.image_url}
                  alt={banner.title}
                  className="w-full h-full object-cover"
                />
              </SwiperSlide>
            ))
          ) : (
            <SwiperSlide>
              <div className="w-full h-full bg-gray-300 flex items-center justify-center text-gray-600">
                No Promo Banner Available
              </div>
            </SwiperSlide>
          )}
        </Swiper>
      </section>

      {/* Monthly Best Selling Section */}
      <section className="bg-white px-6 py-12 pb-25">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black tracking-tight inline-block relative">
            Monthly Best Selling
          </h2>
          <br /><br /><br /><br />
        </div>
        <div className="w-[90%] mx-auto relative">
          <button
            type="button"
            aria-label="Previous"
            className="ms-prev absolute left-[-15px] md:left-[-22px] top-[32%] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white text-black shadow-lg flex items-center justify-center hover:scale-105 transition"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={3} />
          </button>
          <button
            type="button"
            aria-label="Next"
            className="ms-next absolute right-[-15px] md:right-[-22px] top-[32%] -translate-y-1/2 z-20 w-11 h-11 rounded-full border-solid border-2 border-[#fabef7] bg-white text-black shadow-lg flex items-center justify-center hover:scale-105 transition"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={3} />
          </button>

          <Swiper
            modules={[Navigation]}
            spaceBetween={16}
            slidesPerView={1}
            slidesPerGroup={1}
            loop={false}
            navigation={{ prevEl: ".ms-prev", nextEl: ".ms-next" }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 16 },
              768: { slidesPerView: 3, spaceBetween: 18 },
              1024: { slidesPerView: 4, spaceBetween: 20 },
            }}
            className="pb-6"
          >
            {products
              .filter((product) => product.isMonthlyBest)
              .map((product) => (
                <SwiperSlide key={`monthly-${product.id}`}>
                  <div className="bg-white rounded-2xl p-3 border border-[#f893f1c4] shadow-md hover:shadow-lg shadow-[#9f0e95] transition-shadow duration-200 flex flex-col justify-between relative group h-[520px]">
                    <button
                      onClick={() => toggleLike(product.id)}
                      aria-label="Add to wishlist"
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white shadow flex items-center justify-center hover:scale-105 transition z-10"
                    >
                      <Heart
                        className={`w-4 h-4 ${liked.includes(product.id) ? "text-rose-500 fill-rose-500" : "text-gray-500"}`}
                      />
                    </button>
                    <div className="h-[320px] w-full mb-3 flex items-center justify-center overflow-hidden rounded-lg bg-[#faf7fb] p-4">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-200"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src =
                            "https://placehold.co/300x300/f3f4f6/a1a1aa?text=No+Image";
                        }}
                      />
                    </div>
                    <div className="flex flex-col justify-between flex-1">
                      <div>
                        <h3 className="font-semibold text-sm md:text-base text-gray-900 truncate">
                          {product.title}
                        </h3>
                        <div className="flex items-center gap-1 my-1">
                          <div className="flex text-amber-400">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-current" />
                            ))}
                          </div>
                          <span className="text-sm text-gray-700 font-medium">
                            (90)
                          </span>
                        </div>
                        <div className="mt-1">
                          <span className="inline-block text-[11px] text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full">
                            {product.category}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-end justify-between mt-2 pt-2 border-t border-gray-100">
                        <div className="flex flex-col">
                          <span className="text-sm text-gray-400 line-through">
                            ${(product.price * 1.2).toFixed(2)}
                          </span>
                          <span className="font-bold text-xl text-gray-900">
                            ${product.price.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleOpenModal(product)}
                            className="px-3 py-1.5 text-xs font-bold text-[#7d3278] border border-[#7d3278] rounded-full hover:bg-[#7d3278] hover:text-white transition-colors"
                          >
                            View
                          </button>
                          <button
                            onClick={() => handleAddToCart(product)}
                            aria-label="Add to cart"
                            className="bg-white text-[#7d3278] border border-[#7d3278] hover:bg-[#7d3278] hover:text-white p-2.5 rounded-full transition-colors flex items-center justify-center active:scale-95"
                          >
                            <ShoppingCart className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
          </Swiper>
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
};

export default Home;

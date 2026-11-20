import React, { useState, useEffect } from "react";
import { getPromotions } from "../../api/promotionApi";
import { CheckCircle, ShoppingCart } from "lucide-react";

function Promotion() {
  const [promotions, setPromotions] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);

  // =========================
  // ១. ទាញយកទិន្នន័យ Promotion
  // =========================
  useEffect(() => {
    const fetchData = async () => {
      const data = await getPromotions();
      setPromotions(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  // =========================
  // ២. ទាញយក Cart ពី Local Storage
  // =========================
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  // =========================
  // ៣. ការរាប់ថយក្រោយ (Slider)
  // =========================
  useEffect(() => {
    if (promotions.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % promotions.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [promotions]);

  // ── Helpers ──
  const getCartItem = (productId) => cart.find((item) => item.id === productId);

  // =========================
  // ៤. មុខងារ Add to Cart (កែថ្មីដើម្បីគិតតម្លៃបញ្ចុះ)
  // =========================
  const addToCart = (product, promo) => {
    // ១. គណនាតម្លៃដែលបានបញ្ចុះជាមុនសិន
    const discountedPrice = getDiscountedPrice(product, promo);

    // ២. បង្កើត Object ថ្មីដែលមានតម្លៃបញ្ចុះ (ដើម្បីរក្សាទុកក្នុង Cart)
    const productToAdd = {
      ...product,
      title: product.name, // 👈 បំប្លែង name ទៅជា title ដើម្បីឱ្យ Cart អានបាន
      // 👈 បំប្លែង image_url ទៅជា Link ពេញលេញដើម្បីឱ្យ Cart បង្ហាញរូបបាន
      image: product.image
        ? `http://localhost/skicare_dashboard/assets/uploads/${product.image}`
        : "https://placehold.co/300x300/f3f4f6/a1a1aa?text=No+Image",
      price: discountedPrice, // 👈 នេះជាចំណុចសំខាន់! រក្សាទុកតម្លៃដែលបញ្ចុះរួច
      original_price: parseFloat(product.price), // រក្សាទុកតម្លៃដើមទុកបង្ហាញ (ក្រោយមក)
    };

    let savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingItem = savedCart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      savedCart.push({ ...productToAdd, quantity: 1 });
    }

    // រក្សាទុកចូល Local Storage
    localStorage.setItem("cart", JSON.stringify(savedCart));
    setCart(savedCart);

    // បញ្ជូន Event ទៅ Header ឱ្យ Update លេខ
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const openProductDetail = (product) => {
    console.log("Open product detail:", product);
  };

  const getDiscountedPrice = (product, promo) => {
    const price = parseFloat(product.price) || 0;
    if (!promo) return price;

    const value = parseFloat(promo.discount_value) || 0;
    let finalPrice = price;

    if (promo.discount_type === "percentage") {
      finalPrice = price - (price * value) / 100;
    } else {
      finalPrice = price - value;
    }

    if (finalPrice <= 0) {
      return price;
    }

    return finalPrice;
  };

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-[#f3befa]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-700"></div>
      </div>
    );
  }

  if (promotions.length === 0) {
    return (
      <div className="w-full min-h-screen bg-[#f3befa] overflow-x-hidden mt-[-4%]">
        <div className="w-full relative overflow-hidden bg-[#f3befa] h-[220px] sm:h-[300px] md:h-[520px]">
          <img
            src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=1920"
            alt="Default Banner"
            className="w-full h-full object-cover brightness-75"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <h2 className="text-white text-3xl font-bold bg-black/50 px-6 py-3 rounded-xl">
              No Promotions Available
            </h2>
          </div>
        </div>
      </div>
    );
  }

  const activePromo = promotions[currentSlide];

  return (
    <div className="w-full min-h-screen bg-white overflow-x-hidden mt-[-4%]">
      {/* ================= HERO BANNER ================= */}
      <div className="w-full relative overflow-hidden bg-[#f3befa] h-[220px] sm:h-[300px] md:h-[520px]">
        {promotions.map((promo, index) => (
          <div
            key={promo.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=1920"
              alt={promo.name}
              className="w-full h-full object-cover brightness-50"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <span className="bg-purple-600 text-white px-4 py-1 rounded-full text-sm font-bold mb-4 tracking-wider uppercase shadow-lg">
                {promo.discount_type === "percentage"
                  ? `Save ${parseFloat(promo.discount_value)}%`
                  : `Save $${parseFloat(promo.discount_value).toFixed(2)}`}
              </span>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white drop-shadow-lg mb-4 max-w-3xl uppercase">
                {promo.name}
              </h1>
              <div className="bg-white/20 backdrop-blur-md border border-white/30 p-4 rounded-xl inline-block shadow-lg">
                <p className="text-white text-sm mb-1 uppercase tracking-widest">
                  Use Code
                </p>
                <p className="text-yellow-300 text-2xl md:text-4xl font-mono font-bold tracking-widest">
                  {promo.code}
                </p>
              </div>
            </div>
          </div>
        ))}

        {promotions.length > 1 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
            {promotions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer w-3.5 h-3.5 shadow-md ${
                  currentSlide === index
                    ? "bg-purple-500 scale-125"
                    : "bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* ================= PRODUCTS UNDER PROMOTION ================= */}
      <div className="w-full max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-center mb-8 text-gray-800 uppercase tracking-wide">
          Products in{" "}
          <span className="text-purple-700">{activePromo.name}</span>
        </h2>

        {activePromo.products && activePromo.products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {activePromo.products.map((product) => {
              const cartItem = getCartItem(product.id);
              const originalPrice = parseFloat(product.price);
              const finalPrice = getDiscountedPrice(product, activePromo);
              const hasDiscount = finalPrice < originalPrice;
              const discountLabel =
                activePromo.discount_type === "percentage"
                  ? `-${parseFloat(activePromo.discount_value)}%`
                  : `-$${parseFloat(activePromo.discount_value).toFixed(2)}`;

              return (
                <div
                  key={product.id}
                  className="relative bg-white border border-[#f893f1c4] rounded-xl shadow-sm hover:shadow-lg shadow-[#9f0e95] transition p-4"
                >
                  {hasDiscount && (
                    <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
                      {discountLabel}
                    </span>
                  )}

                  <div className="aspect-square overflow-hidden rounded-lg mb-4 bg-gray-100">
                    <img
                      src={
                        product.image
                          ? `http://localhost/skicare_dashboard/assets/uploads/${product.image}`
                          : "/placeholder.jpg"
                      }
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <h3 className="font-semibold text-gray-900 truncate">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500 line-clamp-2 h-10">
                    {product.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-gray-100 px-1 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-400">Price</p>
                      <span className="text-xl font-bold text-gray-900">
                        ${finalPrice.toFixed(2)}
                      </span>
                      {hasDiscount && (
                        <span className="ml-2 text-sm text-gray-400 line-through">
                          ${originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openProductDetail(product)}
                        className="px-4 py-2 rounded-full border border-[#782372] text-[#782372] hover:bg-purple-50 text-sm font-medium transition-colors"
                      >
                        View
                      </button>
                      <button
                        onClick={() => addToCart(product, activePromo)} // 👈 បញ្ជូន activePromo ទៅជាមួយ
                        className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                          cartItem
                            ? "bg-green-600 text-white"
                            : "border border-gray-200 text-gray-700 hover:border-[#782372] hover:text-[#782372]"
                        }`}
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
          <p className="text-center text-gray-500">
            The promotion has ended; please stay tuned for the next one.
          </p>
        )}
      </div>
    </div>
  );
}

export default Promotion;

import React, { useState, useRef, useEffect } from "react";
import { Star, Heart, X, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { SlBasket } from "react-icons/sl";
import { useCart } from "./Context";

const categories = [
  {
    id: 1,
    name: "Hair Care Essentials Set",
    category: "HAIR SET",
    price: "$25.00",
    image: "/image/hair1.jpg",
    rating: 4.8,
    reviews: 54,
    tags: ["All Hair Types"],
  },
  {
    id: 2,
    name: "Deep Clean Shampoo",
    category: "SHAMPOO",
    price: "$14.00",
    image: "/image/hair2.jpg",
    rating: 4.9,
    reviews: 38,
    tags: ["Deep Cleansing"],
  },
  {
    id: 3,
    name: "LUSETA Macadamia & Argan Oil Shampoo",
    category: "SHAMPOO",
    price: "$16.00",
    image: "/image/hair3.jpg",
    rating: 5.0,
    reviews: 120,
    tags: ["Moisturizing", "Frizz Control"],
  },
  {
    id: 4,
    name: "Nourishing Hair Shampoo",
    category: "SHAMPOO",
    price: "$18.00",
    image: "/image/hair4.jpg",
    rating: 4.8,
    reviews: 89,
    tags: ["Dry Hair"],
  },
  {
    id: 5,
    name: "Kitsch Coconut Oil Deep Conditioning Hair Mask",
    category: "HAIR MASK",
    price: "$18.00",
    image: "/image/hair5.jpg",
    rating: 4.7,
    reviews: 42,
    tags: ["Deep Conditioning"],
  },
  {
    id: 6,
    name: "OLAPLEX Rich Hydration Hair Mask",
    category: "HAIR MASK",
    price: "$30.00",
    image: "/image/hair6.jpg",
    rating: 4.7,
    reviews: 42,
    tags: ["Hydration"],
  },
  {
    id: 7,
    name: "MIELLE Rosemary Mint Strengthening Hair Masque",
    category: "HAIR MASK",
    price: "$15.00",
    image: "/image/hair7.jpg",
    rating: 4.7,
    reviews: 42,
    tags: ["Strengthening"],
  },
  {
    id: 8,
    name: "L'Oréal Paris Extraordinary Hair Oil",
    category: "HAIR OIL",
    price: "$14.00",
    image: "/image/hair8.jpg",
    rating: 4.7,
    reviews: 42,
    tags: ["Shine"],
  },
  {
    id: 9,
    name: "Styling Fixer Hair Spray",
    category: "HAIR SPRAY",
    price: "$12.00",
    image: "/image/hair9.jpg",
    rating: 4.7,
    reviews: 42,
    tags: ["Styling"],
  },
  {
    id: 10,
    name: "DAZZLE ME Get a Grip Setting Spray",
    category: "HAIR SPRAY",
    price: "$10.00",
    image: "/image/hair10.jpg",
    rating: 4.7,
    reviews: 42,
    tags: ["Strong Hold"],
  },
];

const CleansingandCondition = [
  {
    id: 1,
    name: "SIMU Ginger Hair Loss Therapy Shampoo",
    category: "SHAMPOO",
    price: "$20.00",
    image: "/image/hair11.jpg",
    rating: 5.0,
    reviews: 128,
    tags: ["Hair Loss Care"],
  },
  {
    id: 2,
    name: "Dove Nutritive Solutions Daily Moisture 2-in-1",
    category: "SHAMPOO",
    price: "$8.00",
    image: "/image/hair12.jpg",
    rating: 4.8,
    reviews: 94,
    tags: ["Daily Moisture"],
  },
  {
    id: 3,
    name: "ash:ba Botanics Hydrating Shampoo",
    category: "SHAMPOO",
    price: "$18.00",
    image: "/image/hair13.jpg",
    rating: 4.9,
    reviews: 86,
    tags: ["Hydrating"],
  },
  {
    id: 4,
    name: "Ginger Volume Shampoo",
    category: "SHAMPOO",
    price: "$12.00",
    image: "/image/hair14.jpg",
    rating: 4.8,
    reviews: 210,
    tags: ["Volume"],
  },
];

const HairTreatmentandMask = [
  {
    id: 1,
    name: "Karseell Maca Collagen Hair Mask",
    category: "HAIR MASK",
    price: "$16.00",
    image: "/image/hair15.jpg",
    rating: 5.0,
    reviews: 128,
    tags: ["Smoothing"],
  },
  {
    id: 2,
    name: "MARÉE Curl Repair Hair Mask",
    category: "HAIR MASK",
    price: "$18.00",
    image: "/image/hair16.jpg",
    rating: 4.8,
    reviews: 94,
    tags: ["Curl Repair", "Curly Hair"],
  },
  {
    id: 3,
    name: "Kitsch Deep Conditioning Hair Mask",
    category: "HAIR MASK",
    price: "$18.00",
    image: "/image/hair17.jpg",
    rating: 4.9,
    reviews: 86,
    tags: ["Deep Conditioning"],
  },
  {
    id: 4,
    name: "PANTENE Miracle Rescue Bond Repair Mask",
    category: "HAIR MASK",
    price: "$15.00",
    image: "/image/hair18.jpg",
    rating: 4.8,
    reviews: 210,
    tags: ["Bond Repair"],
  },
];

const HairOilsandSerums = [
  {
    id: 1,
    name: "Hair Growth Oil with Wooden Comb & Brush",
    category: "HAIR OIL",
    price: "$22.00",
    image: "/image/hair22.jpg",
    rating: 5.0,
    reviews: 128,
    tags: ["Hair Growth"],
  },
  {
    id: 2,
    name: "Hair Strengthening Serum Dropper",
    category: "HAIR SERUM",
    price: "$16.00",
    image: "/image/hair23.jpg",
    rating: 4.8,
    reviews: 94,
    tags: ["Strengthening"],
  },
  {
    id: 3,
    name: "OLAPLEX No.7 Bonding Oil",
    category: "HAIR OIL",
    price: "$30.00",
    image: "/image/hair25.jpg",
    rating: 4.9,
    reviews: 86,
    tags: ["Bonding", "Shine"],
  },
  {
    id: 4,
    name: "KÉRASTASE Genesis Bain Hydra-Fortifiant Shampoo",
    category: "SHAMPOO",
    price: "$35.00",
    image: "/image/hair29.jpg",
    rating: 4.8,
    reviews: 210,
    tags: ["Hydrating"],
  },
];

const SprayforHair = [
  {
    id: 1,
    name: "Two-Phase Leave-In Hair Spray",
    category: "HAIR SPRAY",
    price: "$14.00",
    image: "/image/hair28.jpg",
    rating: 5.0,
    reviews: 128,
    tags: ["Leave-In"],
  },
  {
    id: 2,
    name: "Tea Tree Hair Spray",
    category: "HAIR SPRAY",
    price: "$12.00",
    image: "/image/hair26.jpg",
    rating: 4.8,
    reviews: 94,
    tags: ["Scalp Care"],
  },
  {
    id: 3,
    name: "Natural Hair Holding Spray",
    category: "HAIR SPRAY",
    price: "$10.00",
    image: "/image/hair30.jpg",
    rating: 4.9,
    reviews: 86,
    tags: ["Strong Hold"],
  },
  {
    id: 4,
    name: "Nourishing Hair Oil Spray",
    category: "HAIR OIL",
    price: "$20.00",
    image: "/image/hair27.jpg",
    rating: 4.8,
    reviews: 210,
    tags: ["Nourishing"],
  },
];

const ToolsandAccessories = [
  {
    id: 1,
    name: "Hair Brush & Claw Clip Set",
    category: "ACCESSORIES",
    price: "$18.00",
    image: "/image/hair31.jpg",
    rating: 5.0,
    reviews: 128,
    tags: ["Hair Tools"],
  },
  {
    id: 2,
    name: "Scrunchie & Hair Clip Set",
    category: "ACCESSORIES",
    price: "$8.00",
    image: "/image/hair32.jpg",
    rating: 4.8,
    reviews: 94,
    tags: ["Gentle on Hair"],
  },
  {
    id: 3,
    name: "Spiral Hair Ties (Black)",
    category: "ACCESSORIES",
    price: "$4.00",
    image: "/image/hair34.jpg",
    rating: 4.9,
    reviews: 86,
    tags: ["No-Crease"],
  },
  {
    id: 4,
    name: "ghd Hair Straightener",
    category: "STYLING TOOL",
    price: "$120.00",
    image: "/image/hair33.jpg",
    rating: 4.8,
    reviews: 210,
    tags: ["Heat Styling"],
  },
];

// 3 slides for the promo banner
const promoSlides = [
  {
    id: 1,
    title: "Spring Beauty Sale",
    subtitle: "Up to 30% Off",
    image: "/image/banner27.jpg",
  },
  {
    id: 2,
    title: "Summer Glow Collection",
    subtitle: "New Arrivals",
    image: "/image/banner28.jpg",
  },
  {
    id: 3,
    title: "Luxury Skincare",
    subtitle: "Premium Selection",
    image: "/image/banner29.jpg",
  },
];

const categoryInfo = {
  "HAIR SET": {
    description:
      "A complete hair care collection with everything you need to cleanse, nourish and style your hair at home.",
    benefits: [
      "Complete hair care routine",
      "Suitable for all hair types",
      "Great as a gift set",
    ],
  },
  SHAMPOO: {
    description:
      "A gentle shampoo that cleanses your scalp and hair while leaving it soft, fresh and manageable.",
    benefits: [
      "Cleanses scalp and hair",
      "Leaves hair soft and fresh",
      "Suitable for daily use",
    ],
  },
  "HAIR MASK": {
    description:
      "An intensive treatment mask that deeply nourishes and repairs dry, damaged hair for a smooth, healthy look.",
    benefits: [
      "Deep conditioning and repair",
      "Reduces dryness and frizz",
      "Use once or twice a week",
    ],
  },
  "HAIR OIL": {
    description:
      "A lightweight oil that smooths frizz, adds shine and helps protect hair from damage.",
    benefits: [
      "Adds shine and smoothness",
      "Helps control frizz",
      "Non-greasy, easy to apply",
    ],
  },
  "HAIR SERUM": {
    description:
      "A concentrated serum that nourishes the scalp and strengthens hair from root to tip.",
    benefits: [
      "Nourishes scalp and roots",
      "Strengthens hair",
      "Fast-absorbing formula",
    ],
  },
  "HAIR SPRAY": {
    description:
      "A convenient spray that helps style, hold and care for your hair throughout the day.",
    benefits: [
      "Easy to spray and style",
      "Lightweight, non-sticky feel",
      "Helps keep your style in place",
    ],
  },
  ACCESSORIES: {
    description:
      "Stylish hair accessories that keep your hair neatly in place while looking great every day.",
    benefits: [
      "Secure, comfortable hold",
      "Gentle on hair",
      "Perfect for everyday styling",
    ],
  },
  "STYLING TOOL": {
    description:
      "A professional styling tool that helps you create smooth, sleek and shiny styles at home.",
    benefits: ["Smooth, sleek results", "Fast heat-up", "Easy to use at home"],
  },
};
const defaultInfo = {
  description: "A hair care favorite chosen for quality and everyday results.",
  benefits: [
    "Quality ingredients",
    "Suitable for daily use",
    "Customer favorite",
  ],
};

function Product() {
  const { addToCart } = useCart();

  const [selectedProduct, setSelectedProduct] = useState(null);

  const [addedKey, setAddedKey] = useState(null);
  const handleAdd = (item, key) => {
    addToCart(item);
    setAddedKey(key);
    setTimeout(() => setAddedKey((k) => (k === key ? null : k)), 1500);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedProduct(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const [promoIndex, setPromoIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPromoIndex((i) => (i + 1) % promoSlides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [promoIndex]);

  const categoryRef = useRef(null);
  const bestSellerRef = useRef(null);
  const bestSeller1Ref = useRef(null);
  const bestSeller2Ref = useRef(null);
  const bestSeller3Ref = useRef(null);
  const bestSeller4Ref = useRef(null);

  const sliderState = useRef(new WeakMap());

  useEffect(() => {
    const sliders = [
      [categoryRef, categories.length],
      [bestSellerRef, CleansingandCondition.length],
      [bestSeller1Ref, HairTreatmentandMask.length],
      [bestSeller2Ref, HairOilsandSerums.length],
      [bestSeller3Ref, SprayforHair.length],
      [bestSeller4Ref, ToolsandAccessories.length],
    ];

    sliders.forEach(([ref, count]) => {
      const el = ref.current;
      if (!el || !count) return;
      const cards = el.children;
      if (cards.length < count * 3) return;
      el.scrollTo({
        left: cards[count].offsetLeft - cards[0].offsetLeft,
        behavior: "instant",
      });
      sliderState.current.set(el, {
        index: count,
        count,
        busy: false,
        timer: null,
      });
    });
    return () => {
      sliders.forEach(([ref]) => {
        const el = ref.current;
        const state = el && sliderState.current.get(el);
        if (state?.timer) clearTimeout(state.timer);
      });
    };
  }, []);

  const scroll = (ref, direction) => {
    const el = ref.current;
    const state = el && sliderState.current.get(el);
    if (!state || state.busy) return;

    const cards = el.children;
    const nextIndex = state.index + (direction === "right" ? 1 : -1);
    state.busy = true;
    state.index = nextIndex;
    el.scrollTo({
      left: cards[nextIndex].offsetLeft - cards[0].offsetLeft,
      behavior: "smooth",
    });

    state.timer = setTimeout(() => {
      if (state.index >= state.count * 2) state.index -= state.count;
      else if (state.index < state.count) state.index += state.count;

      el.scrollTo({
        left: cards[state.index].offsetLeft - cards[0].offsetLeft,
        behavior: "instant",
      });
      state.busy = false;
    }, 800);
  };

  const renderProductCarousel = (
    title,
    subtitle,
    data,
    ref,
    isBest = false,
  ) => (
    <div className="mt-20 mb-20 relative w-full max-w-[1320px] mx-auto px-4">
      <div className="mb-8 text-left">
        <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-purple-500 block mb-1">
          {subtitle}
        </span>
        <h2 className="text-2xl sm:text-2xl md:text-xl font-black text-gray-900 tracking-tight">
          {title}
        </h2>
      </div>

      <div className="relative group/carousel">
        {!isBest && (
          <>
            <button
              onClick={() => scroll(ref, "left")}
              className="absolute -left-4 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#f3befa] text-gray-900 shadow-md border border-gray-100/80 flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronLeft size={20} strokeWidth={3} />
            </button>

            <button
              onClick={() => scroll(ref, "right")}
              className="absolute -right-4 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#f3befa] text-gray-900 shadow-md border border-gray-100/80 flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronRight size={20} strokeWidth={3} />
            </button>
          </>
        )}

        <div
          ref={ref}
          className={`grid grid-flow-col auto-cols-[100%] sm:auto-cols-[calc(50%-12px)] lg:auto-cols-[calc(25%-18px)] gap-6 ${isBest ? "overflow-x-auto" : "overflow-x-hidden"} scrollbar-hide pb-6`}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {(isBest ? data : [...data, ...data, ...data]).map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="group relative bg-[#f3befa] rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden p-3 w-full"
            >
              <div
                className={`relative w-full ${isBest ? "h-72 sm:h-80 p-2" : "h-56 sm:h-64 p-4"} bg-[#fbf9fb] rounded-xl flex items-center justify-center overflow-hidden mb-3`}
              >
                <span className="absolute top-2.5 left-2.5 bg-[#6b21a8] text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider z-10">
                  NEW
                </span>
                <button className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-[#f3befa] hover:bg-[#e9a8f0] text-gray-400 hover:text-[#6b21a8] shadow-sm transition-all duration-200 z-10 cursor-pointer">
                  <Heart size={14} />
                </button>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="flex flex-col flex-grow justify-between px-1">
                <div>
                  <span className="text-[10px] font-bold text-[#6b21a8] uppercase tracking-wider block mb-1">
                    {item.category}
                  </span>
                  <h3
                    className={`text-xs sm:text-sm font-bold text-gray-900 mb-1.5 group-hover:text-[#6b21a8] transition-colors line-clamp-2 leading-snug`}
                  >
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-1 mb-2">
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    <span className="text-[11px] font-bold text-gray-800">
                      {item.rating}
                    </span>
                    <span className="text-[11px] font-medium text-gray-400">
                      ({item.reviews})
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {item.tags?.map((tag, idx) => (
                      <span
                        key={idx}
                        className="bg-[#f3f4f6] text-gray-500 text-[9px] font-medium px-2 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2.5 border-t border-gray-100 mt-1">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-medium text-gray-400">
                      Price
                    </span>
                    <span className="text-base font-black text-gray-900">
                      {item.price}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedProduct(item)}
                      className="px-4 h-8 rounded-full border border-[#6b21a8] text-[#6b21a8] hover:bg-[#6b21a8] hover:text-white text-xs font-bold transition-all duration-200 active:scale-95 cursor-pointer"
                    >
                      View
                    </button>
                    <button
                      onClick={() =>
                        handleAdd(item, `${title}-${item.id}-${index}`)
                      }
                      className={`w-8 h-8 rounded-full border border-[#6b21a8] flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer ${
                        addedKey === `${title}-${item.id}-${index}`
                          ? "bg-[#6b21a8] text-white"
                          : "bg-[#f3befa] text-[#6b21a8] hover:bg-[#6b21a8] hover:text-white"
                      }`}
                    >
                      <SlBasket size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f3befa] overflow-x-hidden mt-[-4%]">
      {/* ===== BANNER FULL WIDTH ===== */}
      <div className="w-full overflow-hidden shadow-sm bg-[#f3befa]">
        <div className="relative w-full h-[280px] md:h-[320px] lg:h-[510px]">
          <img
            src="/image/banner12.jpg"
            alt="Hair care product banner"
            className="w-full h-full object-cover block"
          />
        </div>
      </div>

      {/* ===== CONTENT មាន PADDING ===== */}
      <div className="px-6 sm:px-12 md:px-16 lg:px-25">
        {renderProductCarousel(
          "Shop By Categories",
          "Explore Collections",
          categories,
          categoryRef,
        )}

        {/* ===== PROMO SLIDER FULL WIDTH ===== */}
        <div className="w-full my-16 mb-20 overflow-hidden">
          <div className="relative h-[850px] md:h-[250px] lg:h-[420px] bg-[#f3befa] text-white overflow-hidden">
            {/* Slides */}
            <div
              className="flex h-full transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${promoIndex * 100}%)` }}
            >
              {promoSlides.map((slide) => (
                <div
                  key={slide.id}
                  className="w-full h-full shrink-0 flex items-center justify-center"
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover block"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Dots */}
            <div className="absolute bottom-[20px] left-1/2 -translate-x-1/2 flex gap-3 z-20">
              {promoSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPromoIndex(i)}
                  className={`w-3 h-3 rounded-full transition-colors duration-300 cursor-pointer ${
                    promoIndex === i ? "bg-[#0a6cff]" : "bg-[#f3befa]/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {renderProductCarousel(
          "Cleansing and Conditioning",
          "Most Popular",
          CleansingandCondition,
          bestSellerRef,
          true,
        )}
        {renderProductCarousel(
          "Hair Treatment and Masks",
          "Trending Now",
          HairTreatmentandMask,
          bestSeller1Ref,
          true,
        )}
        {renderProductCarousel(
          "Hair Oils and Serums",
          "Featured Picks",
          HairOilsandSerums,
          bestSeller2Ref,
          true,
        )}
        {renderProductCarousel(
          "Spray for Hair",
          "Special Selection",
          SprayforHair,
          bestSeller3Ref,
          true,
        )}
        {renderProductCarousel(
          "Tools and Accessories",
          "Exclusive Deals",
          ToolsandAccessories,
          bestSeller4Ref,
          true,
        )}
      </div>

      {/* Product details popup */}
      {selectedProduct &&
        (() => {
          const info = categoryInfo[selectedProduct.category] || defaultInfo;
          const description = selectedProduct.description || info.description;
          const benefits = selectedProduct.benefits || info.benefits;
          return (
            <div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-md p-4"
              onClick={() => setSelectedProduct(null)}
            >
              <div
                className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#f3befa] rounded-[28px] shadow-2xl grid grid-cols-1 md:grid-cols-2"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#f3befa]/90 shadow-md border border-gray-100 flex items-center justify-center text-gray-500 hover:text-[#6b21a8] hover:rotate-90 transition-all duration-300 cursor-pointer"
                >
                  <X size={18} />
                </button>

                {/* Image side */}
                <div className="relative bg-gradient-to-br from-[#f3e8ff] via-[#faf5ff] to-[#fdf2f8] p-5 flex items-center justify-center min-h-[220px] md:min-h-[380px]">
                  <span className="absolute top-5 left-5 bg-[#f3befa]/80 backdrop-blur text-[#6b21a8] text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {selectedProduct.category}
                  </span>
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-52 md:h-[290px] object-contain mix-blend-multiply drop-shadow-xl"
                  />
                </div>

                {/* Details side */}
                <div className="p-5 md:p-6 flex flex-col">
                  <span className="text-[11px] font-bold text-pink-500 uppercase tracking-widest mb-2">
                    New Arrival
                  </span>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 leading-snug pr-8 mb-2">
                    {selectedProduct.name}
                  </h3>

                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-2.5 py-1 rounded-full">
                      <Star
                        size={14}
                        className="fill-amber-400 text-amber-400"
                      />
                      <span className="text-xs font-bold">
                        {selectedProduct.rating}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-gray-400">
                      {selectedProduct.reviews} reviews
                    </span>
                  </div>

                  <div className="mb-3">
                    <span className="text-2xl font-extrabold text-[#6b21a8]">
                      {selectedProduct.price}
                    </span>
                  </div>

                  <div className="h-px bg-gray-100 mb-3" />

                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">
                    About this product
                  </h4>
                  <p className="text-xs md:text-[13px] text-gray-600 leading-relaxed mb-3">
                    {description}
                  </p>

                  <ul className="space-y-1.5 mb-3">
                    {benefits.map((b, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-xs md:text-[13px] text-gray-700"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#f3e8ff] text-[#6b21a8] flex items-center justify-center shrink-0">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {selectedProduct.tags?.map((tag, idx) => (
                      <span
                        key={idx}
                        className="bg-[#f3f4f6] text-gray-600 text-xs font-medium px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      addToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="mt-auto flex items-center justify-center gap-2 h-11 rounded-full bg-gradient-to-r from-[#6b21a8] to-[#843d85] hover:from-[#581c87] hover:to-[#70246f] text-white text-sm font-bold shadow-lg shadow-purple-300/50 transition-all duration-200 active:scale-95 cursor-pointer"
                  >
                    <SlBasket size={16} />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
    </div>
  );
}

export default Product;

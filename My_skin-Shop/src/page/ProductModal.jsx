import React, { useState, useEffect, useRef, useCallback } from "react";
import { Star, X, ShoppingCart, Check } from "lucide-react";
import { useAuth } from "../context/AuthContext";

/* ------------------------------------------------------------------
   Product copy & helpers
------------------------------------------------------------------- */
const PRODUCT_COPY = [
  // ... (រក្សា Array ដើមរបស់អ្នកនៅទីនេះ)
];

const GENERIC_COPY = {
  description:
    "A skincare essential made to fit easily into your daily routine and keep skin looking healthy.",
  benefits: [
    "Easy to use daily",
    "Gentle on skin",
    "Suitable for most skin types",
  ],
  tags: [],
};

const getCopy = (product) => {
  const name = `${product.title || ""} ${product.name || ""} ${product.category || ""}`;
  const found = PRODUCT_COPY.find((c) => c.match.test(name)) || GENERIC_COPY;
  return {
    description: product.description || found.description,
    benefits: product.benefits?.length ? product.benefits : found.benefits,
    tags: product.tags?.length ? product.tags : found.tags,
  };
};

const TYPE_LABELS = [
  [/serum|ampoule|essence/i, "Serum"],
  [/cream|moisturi[sz]er|lotion|balm/i, "Cream"],
  [/cleanser|foam|wash|oil/i, "Cleanser"],
  [/toner|mist|pad/i, "Toner"],
  [/sun|spf/i, "Sunscreen"],
  [/mask/i, "Mask"],
];

const getTypeLabel = (product) => {
  if (product.type) return product.type;
  const name = `${product.title || ""} ${product.name || ""}`;
  const hit = TYPE_LABELS.find(([re]) => re.test(name));
  return hit ? hit[1] : product.category;
};

const ANIM_MS = 220;

/* ------------------------------------------------------------------
   Component
------------------------------------------------------------------- */
const ProductModal = ({ product, isOpen, onClose, onAddToCart }) => {
  const { user } = useAuth();
  const [quantity] = useState(1);
  const [visible, setVisible] = useState(false);
  const closeTimer = useRef(null);

  // States សម្រាប់ Reviews
  const [reviewsList, setReviewsList] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newMessage, setNewMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Animation
  useEffect(() => {
    if (!isOpen) {
      setVisible(false);
      return;
    }
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, [isOpen]);

  const handleClose = useCallback(() => {
    if (closeTimer.current) return;
    setVisible(false);
    closeTimer.current = setTimeout(() => {
      closeTimer.current = null;
      onClose();
    }, ANIM_MS);
  }, [onClose]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && handleClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, handleClose]);

  // ទាញយក Reviews
  const fetchReviews = async () => {
    if (!product) return;
    setLoadingReviews(true);
    try {
      const res = await fetch(
        `http://localhost/my_skincare/Web_skincare/my_skincare_api/get_product_reviews.php?product_id=${product.id}`,
      );
      const data = await res.json();
      if (Array.isArray(data)) setReviewsList(data);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    } finally {
      setLoadingReviews(false);
    }
  };

  useEffect(() => {
    if (isOpen && product) {
      fetchReviews();
      setNewRating(5);
      setNewMessage("");
      setSubmitSuccess(false);
    }
  }, [isOpen, product]);

  // Submit Review
  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user || !user.id) {
      alert("Please login to write a review!");
      return;
    }
    if (!newMessage.trim()) {
      alert("Please write your review message.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(
        "http://localhost/my_skincare/Web_skincare/my_skincare_api/add_review.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            customer_id: user.id,
            product_id: product.id,
            rating: newRating,
            message: newMessage,
            subject: "Product Review",
          }),
        },
      );
      const data = await res.json();

      if (data.status === "success") {
        setSubmitSuccess(true);
        setNewMessage("");
        fetchReviews();
      } else {
        alert("Failed to submit review: " + data.message);
      }
    } catch (error) {
      console.error("Review error:", error);
      alert("Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen || !product) return null;

  const title = product.title || product.name;
  const copy = getCopy(product);
  const ratingValue = typeof product.rating === "number" ? product.rating : 4.8;
  const reviewsCount = product.reviews ?? 90;
  const typeLabel = getTypeLabel(product);

  const handleAddToCart = () => {
    onAddToCart({ ...product, quantity });
    handleClose();
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 transition-opacity duration-200 ease-out ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className={`bg-white rounded-[28px] shadow-2xl w-full max-w-[720px] max-h-[90vh] overflow-y-auto md:overflow-hidden relative flex flex-col md:flex-row transition-all duration-200 ease-out ${
          visible
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 translate-y-4"
        }`}
      >
        {/* Close */}
        <button
          onClick={handleClose}
          className="group absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white hover:bg-gray-50 text-slate-500 flex items-center justify-center transition-all duration-200 shadow-md hover:shadow-lg active:scale-90"
        >
          <X className="w-4 h-4 transition-transform duration-300 group-hover:rotate-90" />
        </button>

        {/* Left: Image */}
        <div className="md:w-1/2 relative flex items-center justify-center p-6 min-h-[260px] bg-gradient-to-br from-[#efe6ff] via-[#f8f4ff] to-[#fdf0f6]">
          {typeLabel && (
            <span className="absolute top-4 left-4 bg-white text-[#6b21a8] text-[11px] font-extrabold uppercase tracking-wide px-3 py-1 rounded-full shadow-md">
              {typeLabel}
            </span>
          )}
          <img
            src={product.image}
            alt={title}
            className="max-h-[280px] w-auto max-w-full object-contain shadow-[0_18px_40px_-12px_rgba(107,33,168,0.35)]"
          />
        </div>

        {/* Right: Details & Reviews */}
        <div className="md:w-1/2 p-6 pt-8 flex flex-col">
          {product.isNew && (
            <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#ec3fa0] mb-1.5">
              New Arrival
            </span>
          )}

          <h2 className="text-[22px] font-extrabold text-slate-900 leading-tight pr-8 mb-2.5">
            {title}
          </h2>

          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-600 text-xs font-bold px-2.5 py-0.5 rounded-full">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              {ratingValue.toFixed(1)}
            </span>
            <span className="text-xs text-slate-400 font-semibold">
              {reviewsCount} reviews
            </span>
          </div>

          <div className="text-[28px] font-extrabold text-[#6b21a8] mb-3">
            {typeof product.price === "number"
              ? `$${product.price.toFixed(2)}`
              : product.price}
          </div>

          <div className="border-t border-gray-100 pt-3 mb-2.5">
            <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wide mb-1.5">
              About this product
            </h4>
            <p className="text-slate-500 text-[13px] leading-relaxed">
              {copy.description}
            </p>
          </div>

          <ul className="space-y-2 mb-3">
            {copy.benefits.map((b) => (
              <li
                key={b}
                className="flex items-center gap-2.5 text-[13px] text-slate-600"
              >
                <span className="w-5 h-5 shrink-0 rounded-full bg-[#f1e6ff] flex items-center justify-center">
                  <Check className="w-3 h-3 text-[#6b21a8]" strokeWidth={3} />
                </span>
                {b}
              </li>
            ))}
          </ul>

          {copy.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {copy.tags.map((t) => (
                <span
                  key={t}
                  className="text-xs bg-gray-100 text-slate-600 px-3 py-1 rounded-full font-semibold"
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          <button
            onClick={handleAddToCart}
            className="mt-auto w-full bg-gradient-to-r from-[#6b21a8] to-[#86368a] hover:brightness-110 text-white py-3 px-6 rounded-full font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-200 text-sm active:scale-95"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>

          {/* ================= REVIEWS SECTION ================= */}
          <div className="mt-6 border-t pt-4">
            <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wide mb-3">
              Customer Reviews ({reviewsList.length})
            </h4>

            {loadingReviews ? (
              <p className="text-xs text-gray-400">Loading reviews...</p>
            ) : reviewsList.length > 0 ? (
              <div className="space-y-3 max-h-40 overflow-y-auto pr-1">
                {reviewsList.map((review) => (
                  <div key={review.id} className="bg-gray-50 p-3 rounded-xl">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-gray-800 text-xs">
                        {review.user_name || "Customer"}
                      </span>
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={10}
                            className={
                              i < review.rating
                                ? "fill-current"
                                : "text-gray-300"
                            }
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600 text-xs">{review.message}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-400 italic mb-2">
                No reviews yet. Be the first to review this product!
              </p>
            )}

            {/* Form សរសេរ Review ថ្មី */}
            <div className="mt-5 pt-4 border-t border-gray-100">
              {submitSuccess ? (
                <div className="bg-green-50 text-green-700 text-xs p-3 rounded-lg text-center">
                  Thank you! Your review has been submitted.
                </div>
              ) : (
                <form onSubmit={handleSubmitReview}>
                  <p className="text-xs font-semibold text-gray-700 mb-2">
                    Write a Review
                  </p>

                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewRating(star)}
                        className="focus:outline-none transition-transform hover:scale-110"
                      >
                        <Star
                          size={18}
                          className={
                            newRating >= star
                              ? "text-amber-400 fill-current"
                              : "text-gray-300"
                          }
                        />
                      </button>
                    ))}
                  </div>

                  <textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Share your thoughts about this product..."
                    className="w-full border border-gray-200 rounded-lg p-2 text-xs mb-2 focus:outline-none focus:border-purple-500"
                    rows="2"
                    required
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-purple-100 text-purple-800 hover:bg-purple-200 text-xs font-bold py-2 rounded-lg transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Review"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;

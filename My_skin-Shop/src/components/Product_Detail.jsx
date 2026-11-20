import React, { useState, useEffect } from "react";
import { Star, ShoppingCart, X, Check } from "lucide-react";

const ProductDetail = ({ product, isOpen, onClose, onAddToCart }) => {
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(false);

  // ទាញយក Review នៅពេល Modal បើក និងមាន product
  useEffect(() => {
    if (isOpen && product) {
      const fetchReviews = async () => {
        setLoadingReviews(true);
        try {
          const res = await fetch(
            `http://localhost/my_skincare/Web_skincare/my_skincare_api/get_product_reviews.php?product_id=${product.id}`,
          );
          const data = await res.json();
          if (Array.isArray(data)) {
            setReviews(data);
          }
        } catch (error) {
          console.error("Error fetching reviews:", error);
        } finally {
          setLoadingReviews(false);
        }
      };
      fetchReviews();
    }
  }, [isOpen, product]);

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full p-6 relative my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition"
        >
          <X size={20} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* ផ្នែករូបភាព និងព័ត៌មាន */}
          <div>{/* ... (កូដរូបភាព និងព័ត៌មានដើមរបស់អ្នក) ... */}</div>

          {/* ផ្នែកព័ត៌មាន និងប៊ូតុង Add to Cart */}
          <div>
            {/* ... (កូដដើម) ... */}

            {/* ប៊ូតុង Add to Cart */}
            <button
              onClick={() => onAddToCart(product)}
              className="w-full mt-6 bg-[#7d3278] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-purple-800 transition"
            >
              <ShoppingCart size={18} /> Add to Cart
            </button>
          </div>
        </div>

        {/* ========================================== */}
        {/* 👈 ផ្នែក Customer Reviews ថ្មី */}
        {/* ========================================== */}
        <div className="mt-10 border-t pt-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Customer Reviews ({reviews.length})
          </h3>

          {loadingReviews ? (
            <p className="text-gray-500 text-sm">Loading reviews...</p>
          ) : reviews.length > 0 ? (
            <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
              {reviews.map((review) => (
                <div key={review.id} className="bg-gray-50 p-4 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-purple-200 text-purple-700 rounded-full flex items-center justify-center font-bold text-sm">
                        {review.user_name ? review.user_name.charAt(0) : "U"}
                      </div>
                      <span className="font-semibold text-gray-800 text-sm">
                        {review.user_name || "Customer"}
                      </span>
                    </div>
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className={
                            i < review.rating ? "fill-current" : "text-gray-300"
                          }
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">{review.message}</p>
                  <p className="text-xs text-gray-400 mt-2">
                    {new Date(review.created_at).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm italic">
              No reviews yet. Be the first to review this product!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

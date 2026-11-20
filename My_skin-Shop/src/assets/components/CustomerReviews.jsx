import React, { useState, useEffect } from "react";
import { Star } from "lucide-react";

const CustomerReviews = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch(
          "http://localhost/my_skincare/Web_skincare/my_skincare_api/get_reviews.php",
        );
        const data = await res.json();
        if (Array.isArray(data)) setReviews(data);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    };
    fetchReviews();
  }, []);

  if (reviews.length === 0) return null; // បើគ្មានមតិ មិនបង្ហាញអ្វីទេ

  return (
    <section className="bg-white py-12 px-6">
      <div className="w-[90%] mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-10">
          What Our Customers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-[#faf7fb] p-6 rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="flex text-amber-400 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 italic mb-4">"{review.message}"</p>
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 bg-purple-200 rounded-full flex items-center justify-center text-purple-700 font-bold">
                  {review.user_name ? review.user_name.charAt(0) : "U"}
                </div>
                <div>
                  <p className="font-semibold text-gray-800">
                    {review.user_name || "Customer"}
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(review.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;

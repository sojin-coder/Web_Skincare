import React, { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Star, CheckCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Feedback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const orderId = searchParams.get("order_id");

  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user || !user.id) {
      alert("Please login to submit a review.");
      return;
    }

    try {
      const res = await fetch(
        "http://localhost/my_skincare/Web_skincare/my_skincare_api/add_review.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            customer_id: user.id,
            order_id: orderId,
            rating: rating,
            message: message,
            subject: "Post-Purchase Review",
          }),
        },
      );
      const data = await res.json();
      if (data.status === "success") {
        setSubmitted(true);
      } else {
        alert("Failed to submit review: " + data.message);
      }
    } catch (error) {
      console.error("Review error:", error);
      alert("Something went wrong.");
    }
  };

  // ប្រសិនបើ Submit រួចហើយ បង្ហាញសារអបអរសាទរ
  if (submitted) {
    return (
      <div className="w-full min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-lg p-10 text-center border border-gray-100">
          <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6 animate-bounce" />
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Thank You!</h1>
          <p className="text-gray-600 mb-8">
            Your feedback has been submitted successfully.
          </p>
          <button
            onClick={() => navigate("/")}
            className="w-full bg-[#7d3278] text-white py-3 rounded-xl font-bold hover:bg-purple-800 transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // ប្រសិនបើមិនទាន់ Submit បង្ហាញ Form
  return (
    <div className="w-full min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-lg p-10 border border-gray-100 relative">
        {/* 👈 ប៊ូតុង Skip នៅជ្រុងខាងស្តាំខាងលើ */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-700 text-sm font-medium underline"
        >
          Skip
        </button>

        <h1 className="text-2xl font-bold text-gray-800 mb-2 text-center mt-4">
          How was your experience?
        </h1>
        <p className="text-gray-500 text-center mb-6 text-sm">
          Your feedback helps us improve our service.
        </p>

        <form onSubmit={handleSubmitReview}>
          {/* ផ្កាយ ៥ សម្រាប់ Rating */}
          <div className="flex gap-2 mb-6 justify-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className="focus:outline-none transition-transform hover:scale-110"
              >
                <Star
                  className={`w-9 h-9 ${rating >= star ? "text-amber-400 fill-current" : "text-gray-300"}`}
                />
              </button>
            ))}
          </div>

          <textarea
            placeholder="Write your review here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full border border-gray-300 rounded-xl p-4 text-sm mb-6 outline-none focus:border-purple-500 bg-gray-50"
            rows="4"
            required
          />

          <button
            type="submit"
            className="w-full bg-[#7d3278] text-white py-3 rounded-xl font-bold hover:bg-purple-800 transition"
          >
            Submit Review
          </button>
        </form>
      </div>
    </div>
  );
};

export default Feedback;

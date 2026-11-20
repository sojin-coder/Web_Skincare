import React from "react";
import { Link } from "react-router-dom";
import { Heart, LogIn, UserPlus } from "lucide-react";

const GuestWishlist = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="bg-white p-10 rounded-3xl shadow-xl text-center max-w-md w-full border border-gray-100">
        <div className="w-24 h-24 bg-pink-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <Heart size={48} className="text-pink-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Your Wishlist is Waiting
        </h2>
        <p className="text-gray-500 mb-8">
          Please log in to view your saved favorite items. Don't miss out on
          your favorite beauty products!
        </p>

        <div className="flex flex-col gap-3">
          <Link
            to="/login"
            className="flex items-center justify-center gap-2 w-full py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 transition"
          >
            <LogIn size={20} /> Login to Your Account
          </Link>
          <Link
            to="/register"
            className="flex items-center justify-center gap-2 w-full py-3 bg-white text-purple-600 font-semibold border-2 border-purple-600 rounded-xl hover:bg-purple-50 transition"
          >
            <UserPlus size={20} /> Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default GuestWishlist;

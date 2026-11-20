import React from "react";
import { useAuth } from "../context/AuthContext";
import GuestWishlist from "./GuestWishlis"; // ត្រូវនឹងឈ្មោះ File របស់អ្នក
import UserWishlist from "./UserWishlist";

const WishlistPage = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="text-center py-20 text-lg font-semibold">Loading...</div>
    );
  }

  return (
    <div>
      {/* បើ user មានតម្លៃ (Login រួច) បង្ហាញ UserWishlist */}
      {user ? <UserWishlist /> : <GuestWishlist />}
    </div>
  );
};

export default WishlistPage;

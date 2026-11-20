import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart, Trash2, ShoppingCart, Eye } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function UserWishlist() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchWishlist = async () => {
      if (!user || !user.id) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(
          `http://localhost/my_skincare/Web_skincare/my_skincare_api/get_wishlist.php?user_id=${user.id}`,
        );
        const data = await res.json();

        if (Array.isArray(data)) {
          setItems(data);
          // 👈 ប្រាប់ Header ឱ្យ Update លេខនៅលើ Icon
          window.dispatchEvent(new Event("wishlistUpdated"));
        } else {
          setItems([]);
        }
      } catch (error) {
        console.error("Error fetching wishlist:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchWishlist();
  }, [user]);

  const handleRemove = async (itemId) => {
    if (window.confirm("Remove this item?")) {
      try {
        const formData = new FormData();
        formData.append("wishlist_item_id", itemId);
        formData.append("user_id", user.id);

        await fetch(
          "http://localhost/my_skincare/Web_skincare/my_skincare_api/remove_wishlist.php",
          {
            method: "POST",
            body: formData,
          },
        );

        setItems(items.filter((item) => item.id !== itemId));
        window.dispatchEvent(new Event("wishlistUpdated"));
      } catch (error) {
        console.error(error);
      }
    }
  };

  if (loading)
    return <div className="text-center py-20 text-xl">Loading Wishlist...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <Heart className="text-pink-500" /> My Wishlist ({items.length})
      </h1>
      {items.length === 0 ? (
        <div className="text-center py-10 bg-white rounded-xl shadow">
          Your wishlist is empty.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-xl shadow">
              
              <img
                src={`http://localhost/skicare_dashboard/assets/uploads/${item.product_image}`}
                alt={item.product_name}
                className="w-full h-40 object-contain mb-2"
              />
              <h3 className="font-semibold truncate">{item.product_name}</h3>
              <p className="text-purple-600 font-bold">${item.price}</p>
              <button
                onClick={() => handleRemove(item.id)}
                className="mt-2 text-red-500 text-sm"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

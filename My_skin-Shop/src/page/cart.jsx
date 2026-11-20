import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Cart = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [cartItems, setCartItems] = useState([]);
  const [shippingAddress, setShippingAddress] = useState("");
  const [promotions, setPromotions] = useState([]); // 👈 បន្ថែម State សម្រាប់ Promotions

  // ១. ទាញយក Cart ពី Local Storage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);
    if (user && user.address) setShippingAddress(user.address);
  }, [user]);

  // ២. ទាញយក Promotions ពី API
  useEffect(() => {
    const fetchPromotions = async () => {
      try {
       
        const res = await fetch(
          "http://localhost/my_skincare/Web_skincare/my_skincare_api/get_active_promotions.php",
        );
        const data = await res.json();
        if (Array.isArray(data)) setPromotions(data);
      } catch (error) {
        console.error("Error fetching promotions:", error);
      }
    };
    fetchPromotions();
  }, []);

  const updateCart = (newCart) => {
    setCartItems(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const handleIncrease = (id) => {
    const newCart = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
    );
    updateCart(newCart);
  };

  const handleDecrease = (id) => {
    const newCart = cartItems.map((item) =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item,
    );
    updateCart(newCart);
  };

  const handleRemove = (id) => {
    const newCart = cartItems.filter((item) => item.id !== id);
    updateCart(newCart);
  };

  // ==========================================
  // គណនាតម្លៃសរុប និងបញ្ចុះតម្លៃ (ផ្អែកលើ Promotions ពី API)
  // ==========================================

  // គណនាតម្លៃសរុបដើម
  const totalAmount = cartItems.reduce(
    (acc, item) => acc + Number(item.price) * item.quantity,
    0,
  );

  // គណនាបញ្ចុះតម្លៃ
  const discountAmount = cartItems.reduce((acc, item) => {
    // រកមើលថាតើទំនិញនេះមានក្នុង Promotion ណាមួយដែរឬទេ
    const promo = promotions.find((p) =>
      p.products.some((prod) => prod.id === item.id),
    );

    if (promo) {
      // ប្រសិនបើមាន Promotion គណនាបញ្ចុះតម្លៃ
      const originalPrice = Number(item.original_price || item.price);
      const discountValue = Number(promo.discount_value);

      let priceAfterDiscount = originalPrice;
      if (promo.discount_type === "percentage") {
        priceAfterDiscount =
          originalPrice - (originalPrice * discountValue) / 100;
      } else {
        priceAfterDiscount = originalPrice - discountValue;
      }

      // បញ្ចុះតម្លៃក្នុងមួយឯកតា
      const discountPerItem = originalPrice - priceAfterDiscount;
      return acc + discountPerItem * item.quantity;
    }

    return acc;
  }, 0);

  const finalAmount = totalAmount - discountAmount;

  const handleCheckout = async () => {
    if (!user || !user.id) {
      alert("Please login to checkout!");
      navigate("/login");
      return;
    }

    if (!shippingAddress.trim()) {
      alert("Please enter your shipping address.");
      return;
    }

    const orderData = {
      customer_id: user.id,
      total_amount: totalAmount,
      discount_amount: discountAmount,
      final_amount: finalAmount,
      shipping_address: shippingAddress,
      items: cartItems,
    };

    try {
      const res = await fetch(
        "http://localhost/my_skincare/Web_skincare/my_skincare_api/checkout.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderData),
        },
      );

      const data = await res.json();

      if (data.status === "success") {
        alert("Order placed successfully! 🎉");

        const orderInvoiceData = {
          final_amount: finalAmount,
          discount_amount: discountAmount, // បញ្ជូនទៅ Invoice ដែរ
          shipping_address: shippingAddress,
          items: cartItems,
        };

        localStorage.removeItem("cart");
        window.dispatchEvent(new Event("cartUpdated"));

        navigate("/invoice", {
          state: { orderId: data.order_id, orderData: orderInvoiceData },
        });
      } else {
        alert("Error: " + data.message);
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="w-full h-[60vh] flex flex-col items-center justify-center bg-gray-50 mt-10">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">
          Your Cart is Empty
        </h2>
        <Link
          to="/"
          className="bg-[#7d3278] text-white px-6 py-3 rounded-full hover:bg-purple-800 transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full bg-gray-50 py-12 mt-10">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* ផ្នែកខាងឆ្វេង៖ បញ្ជីទំនិញ */}
          <div className="w-full lg:w-2/3 bg-white rounded-2xl shadow-sm p-6">
            <div className="hidden md:grid grid-cols-12 gap-4 border-b pb-4 mb-4 text-sm font-semibold text-gray-500">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            {cartItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center border-b py-4"
              >
                <div className="col-span-1 md:col-span-6 flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-contain bg-[#faf7fb] rounded-lg p-2"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://placehold.co/300x300/f3f4f6/a1a1aa?text=No+Image";
                    }}
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500">{item.category}</p>
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="text-red-500 text-sm mt-2 flex items-center gap-1 hover:text-red-700"
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>

                <div className="col-span-1 md:col-span-2 text-center font-medium text-gray-700">
                  ${parseFloat(item.price).toFixed(2)}
                </div>

                <div className="col-span-1 md:col-span-2 flex justify-center">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => handleDecrease(item.id)}
                      className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="px-4 py-1 font-semibold text-gray-800">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => handleIncrease(item.id)}
                      className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div className="col-span-1 md:col-span-2 text-right font-bold text-[#7d3278]">
                  ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          {/* ផ្នែកខាងស្តាំ៖ សេចក្តីសង្ខេប និង Shipping Address */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Order Summary
              </h2>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <MapPin size={16} className="text-[#7d3278]" /> Shipping
                  Address
                </label>
                <textarea
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="Enter your full address (Street, City, Province...)"
                  className="w-full border border-gray-300 rounded-xl p-3 text-sm focus:outline-none focus:border-[#7d3278] focus:ring-1 focus:ring-[#7d3278]"
                  rows="3"
                />
              </div>

              <div className="space-y-3 text-gray-600 border-t pt-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium">${totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Discount</span>
                  <span className="font-medium text-green-600">
                    -${discountAmount.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Fee</span>
                  <span className="font-medium">Free</span>
                </div>
                <div className="border-t pt-3 mt-3 flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span className="text-[#7d3278]">
                    ${finalAmount.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full mt-6 bg-[#7d3278] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-purple-800 transition"
              >
                Proceed to Checkout <ArrowRight size={18} />
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
                <ShieldCheck size={16} /> Secure Checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

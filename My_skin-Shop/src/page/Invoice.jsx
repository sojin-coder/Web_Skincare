import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import QRCode from "react-qr-code";
import { CheckCircle, Clock } from "lucide-react";

const Invoice = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // ទទួលទិន្នន័យពីទំព័រ Cart
  const { orderId, orderData } = location.state || {};

  const [timeLeft, setTimeLeft] = useState(60);
  const [isPaid, setIsPaid] = useState(false);

  // ប្រសិនបើគ្មានទិន្នន័យ Order ទេ ឱ្យវាត្រឡប់ទៅ Home វិញ
  useEffect(() => {
    if (!orderId) {
      navigate("/");
    }
  }, [orderId, navigate]);

  // ការរាប់ថយក្រោយ (Countdown)
  useEffect(() => {
    if (timeLeft > 0 && !isPaid) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isPaid) {
      // នៅពេលអស់ពេល ១ នាទី ធ្វើឱ្យវាទៅជា Paid ស្វ័យប្រវត្តិ (ក្លែងធ្វើ)
      handleMockPaymentSuccess();
    }
  }, [timeLeft, isPaid]);

  const handleMockPaymentSuccess = async () => {
    try {
      const res = await fetch(
        "http://localhost/my_skincare/Web_skincare/my_skincare_api/update_payment.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ order_id: orderId, status: "paid" }),
        },
      );
      const data = await res.json();
      if (data.status === "success") {
        setIsPaid(true);
      }
    } catch (error) {
      console.error("Payment update error:", error);
    }
  };

  if (!orderData) return null;

  return (
    <div className="w-full min-h-screen bg-gray-50 py-12 flex justify-center">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
        {/* ប្រសិនបើទូទាត់រួចរាល់ (ឬអស់ពេល) */}
        {isPaid ? (
          <div className="text-center py-20 animate-fade-in">
            <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6 animate-bounce" />
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Payment Successful!
            </h2>
            <p className="text-gray-500 mb-8">
              Thank you for your purchase. Your order #{orderId} has been
              confirmed.
            </p>
            {/* 👈 ប៊ូតុងទៅកាន់ Feedback */}
            <button
              onClick={() => navigate(`/feedback?order_id=${orderId}`)}
              className="bg-[#7d3278] text-white px-8 py-3 rounded-full font-bold hover:bg-purple-800 transition shadow-md"
            >
              Leave a Feedback
            </button>
          </div>
        ) : (
          // ប្រសិនបើកំពុងរង់ចាំការទូទាត់
          <>
            <div className="flex justify-between items-center border-b pb-6 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Invoice</h1>
                <p className="text-gray-500 text-sm mt-1">
                  Order ID: #{orderId}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Total Amount</p>
                <p className="text-2xl font-bold text-[#7d3278]">
                  ${orderData.final_amount.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="text-center bg-purple-50 rounded-2xl p-8 mb-6">
              <h3 className="font-semibold text-gray-800 mb-4">Scan to Pay</h3>

              <div className="bg-white p-4 inline-block rounded-xl shadow-sm mb-4">
                {/* 👈 QR Code នេះបង្ហាញអក្សរធម្មតា ដើម្បីកុំឱ្យវាលោតចេញពី Website */}
                <QRCode
                  value={`Thank you for paying for Order #${orderId}! Total: $${orderData.final_amount}`}
                  size={200}
                />
              </div>

              <div className="flex items-center justify-center gap-2 text-orange-500 font-medium">
                <Clock size={18} />
                <span>Waiting for payment... ({timeLeft}s)</span>
              </div>

              {/* 👈 ប៊ូតុងសម្រាប់ឱ្យអតិថិជនចុចបញ្ជាក់ការទូទាត់ដោយខ្លួនឯង */}
              <button
                onClick={() => {
                  setIsPaid(true);
                  handleMockPaymentSuccess();
                }}
                className="mt-4 text-sm font-semibold text-[#7d3278] underline hover:text-purple-900"
              >
                I have completed the payment
              </button>
            </div>

            <div className="text-sm text-gray-500 space-y-2">
              <div className="flex justify-between border-b pb-2">
                <span>Customer Name:</span>
                <span className="font-medium text-gray-800">Customer</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span>Shipping Address:</span>
                <span className="font-medium text-gray-800">
                  {orderData.shipping_address}
                </span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span>Items:</span>
                <span className="font-medium text-gray-800">
                  {orderData.items.length} items
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Invoice;

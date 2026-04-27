import React from "react";
import { Link } from "react-router-dom";

function PaymentSuccess() {
  return (
    <div className="h-screen flex items-center justify-evenly bg-[#f0fdf4]">
      
     <div>
      <img src="https://cdni.iconscout.com/illustration/premium/thumb/payment-successful-illustration-download-in-svg-png-gif-file-formats--success-online-misc-pack-miscellaneous-illustrations-4993177.png" alt="" />
     </div>
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center w-[360px]
                      transform transition duration-500 scale-100 animate-fadeIn">

        {/* Icon */}
        <div className="text-6xl text-green-600 mb-4 animate-pulse">
          ✓
        </div>

        <h2 className="text-2xl font-semibold text-green-700 mb-2">
          Payment Successful
        </h2>

        <p className="text-green-600 mb-6">
          Your order has been placed successfully 
        </p>

        <Link
          to="/"
          className="bg-green-600 !text-white px-5 py-2 rounded-lg 
                     hover:bg-green-700 transition"
        >
          Go to Home
        </Link>
      </div>
    </div>
  );
}

export default PaymentSuccess;
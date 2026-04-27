import React from "react";
import { Link } from "react-router-dom";

function PaymentError() {
  return (
    <div className="h-screen flex items-center justify-evenly bg-[#f5efe6]">
      <div>
        <img src="https://www.shutterstock.com/shutterstock/videos/3730636807/thumb/4.jpg?ip=x480" alt="" />
      </div>
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center w-[350px]">
        
        <div className="text-6xl text-red-700 mb-4">✕</div>

        <h2 className="text-2xl font-semibold text-[#4b2e2e] mb-2">
          Payment Failed
        </h2>

        <p className="text-[#7a5c58] mb-6">
          Something went wrong. Please try again !
        </p>

        <Link
          to="/cart"
          className="bg-[#6b4226] !text-white px-5 py-2 rounded-lg hover:bg-[#4b2e2e] transition"
        >
          Try Again
        </Link>
      </div>
    </div>
  );
}

export default PaymentError;
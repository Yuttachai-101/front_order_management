import React from "react";
import { Link } from "react-router-dom";
import { Home, AlertCircle } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        {/* Icon & Error Code */}
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-red-100 rounded-full">
            <AlertCircle className="w-16 h-16 text-red-600" />
          </div>
        </div>

        <h1 className="text-9xl font-bold text-gray-800">404</h1>

        <h2 className="text-3xl font-semibold text-gray-700 mt-4">
          ไม่พบหน้านี้
        </h2>

        <p className="text-gray-500 mt-4 mb-8">
          ขออภัย เราไม่พบหน้าที่คุณกำลังมองหา อาจเป็นเพราะพิมพ์ URL ผิด
          หรือหน้านี้ถูกย้ายไปแล้ว
        </p>

        {/* Back to Home Button */}
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg"
        >
          <Home size={20} />
          กลับสู่หน้าหลัก
        </Link>
      </div>
    </div>
  );
};

export default NotFound;

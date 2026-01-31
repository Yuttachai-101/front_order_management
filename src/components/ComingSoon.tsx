import React from "react";
import { ArrowLeft, Construction } from "lucide-react";
import { Link } from "react-router-dom";

const ComingSoon = ({ progress }: { progress: string }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-8">
        {/* ส่วนไอคอนและแอนิเมชัน */}
        <div className="relative flex justify-center">
          <div className="absolute inset-0 bg-brand-100 rounded-full blur-3xl opacity-50 animate-pulse" />
          <div className="relative bg-white p-6 rounded-3xl shadow-xl border border-brand-50">
            <Construction className="w-16 h-16 text-brand-600 animate-bounce" />
          </div>
        </div>

        {/* ข้อความแจ้งเตือน */}
        <div className="space-y-4">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            กำลังพัฒนาหน้าเว็บ
          </h1>
          <p className="text-lg text-gray-600">
            ขออภัยในความไม่สะดวก!
            หน้านี้กำลังอยู่ระหว่างการปรับปรุงและติดตั้งฟีเจอร์ใหม่ๆ
            เพื่อให้คุณใช้งานได้ดียิ่งขึ้น
          </p>
        </div>

        {/* Progress Bar จำลอง */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm font-medium text-gray-500">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-brand-600 h-full rounded-full transition-all duration-1000"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* ปุ่มกลับหน้าหลัก */}
        <div className="pt-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3 bg-brand-600 text-white font-bold rounded-2xl hover:bg-brand-700 transition-all active:scale-95 shadow-lg shadow-brand-100"
          >
            <ArrowLeft size={20} />
            กลับสู่หน้าหลัก
          </Link>
        </div>

        {/* Footer เล็กๆ */}
        <p className="text-sm text-gray-400 font-light">
          คาดว่าจะเปิดใช้งานในเร็วๆ นี้ • ขอบคุณที่รอคอย
        </p>
      </div>
    </div>
  );
};

export default ComingSoon;

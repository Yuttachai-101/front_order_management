import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";

const AppLayout = () => {
  return (
    <div className="max-h-screen bg-slate-300 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-full gap-6 px-6 py-6">
        <Sidebar />
        <main className="flex-1 rounded-3xl bg-white/90 p-8 shadow-[0_20px_60px_-45px_rgba(15,23,42,0.6)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;

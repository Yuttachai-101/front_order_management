import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", to: "/dashboard" },
  { label: "Order", to: "/orders" },
  { label: "Customer", to: "/customer" },
];

const Sidebar = () => {
  return (
    <aside className="w-72 shrink-0 rounded-3xl bg-white/70 p-6 shadow-[0_16px_50px_-36px_rgba(15,23,42,0.55)] backdrop-blur">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-slate-900">
          Order Management
        </h1>
        <p className="text-sm text-slate-500">
          {/* Manage records, users, and permissions. */}
        </p>
      </div>
      <nav className="mt-8 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-brand-50 text-brand-700 shadow-sm "
                  : "text-slate-600 hover:bg-slate-100"
              }`
            }
          >
            <span>{item.label}</span>
            <span className="text-xs text-slate-400">→</span>
          </NavLink>
        ))}
      </nav>
      {/* <div className="mt-10 rounded-2xl bg-brand-50/70 p-4 text-xs text-slate-500">
        <p className="font-semibold text-brand-600">API Ready</p>
        <p className="mt-2">Auth & docs endpoints mapped from docs.go.</p>
      </div> */}
    </aside>
  );
};

export default Sidebar;

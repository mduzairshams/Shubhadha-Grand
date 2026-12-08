import React, { useState } from 'react';
import { Navigate, NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  ClipboardList,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Utensils,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const NAV_ITEMS = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/orders', label: 'Orders', icon: ClipboardList },
  { to: '/admin/menu', label: 'Menu Management', icon: Utensils },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export const AdminLayout: React.FC = () => {
  const { isAdminAuthenticated, logoutAdmin, orders, settings } = useApp();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isAdminAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const activeOrderCount = orders.filter(
    (o) => o.orderStatus !== 'Completed' && o.orderStatus !== 'Cancelled'
  ).length;

  const todayLabel = new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login', { replace: true });
  };

  const SidebarContent = (
    <div className="flex h-full flex-col bg-[#171717] text-white">
      <div className="flex h-18 items-center justify-between border-b border-white/10 px-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C49A52]/20 text-[#C49A52]">
            <UtensilsCrossed className="h-5 w-5" />
          </div>
          <div>
            <p className="font-serif text-lg font-bold leading-none text-white">
              {settings.restaurantName}
            </p>
            <p className="mt-1 text-[10px] tracking-widest text-[#C49A52] uppercase">
              Admin POS
            </p>
          </div>
        </div>
        <button
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-1.5 text-white/60 hover:bg-white/10 lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-[#C49A52] font-semibold text-[#171717]'
                  : 'text-white/75 hover:bg-white/8 hover:text-white'
              }`
            }
          >
            <span className="flex items-center gap-3">
              <item.icon className="h-4.5 w-4.5" />
              {item.label}
            </span>
            {item.to === '/admin/orders' && activeOrderCount > 0 && (
              <span className="rounded-full bg-[#651F2B] px-2 py-0.5 text-[11px] font-bold text-white">
                {activeOrderCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-2 border-t border-white/10 p-4">
        <Link
          to="/"
          className="flex items-center justify-center gap-2 rounded-xl border border-white/15 py-2.5 text-xs font-semibold text-white/85 transition hover:bg-white/10"
        >
          <ExternalLink className="h-3.5 w-3.5 text-[#C49A52]" />
          View Customer Website
        </Link>
        <button
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500/15 py-2.5 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/25"
        >
          <LogOut className="h-3.5 w-3.5" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F5F3EE] text-[#171717]">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:fixed lg:inset-y-0 lg:left-0 lg:block">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw]">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        {/* Top Admin Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#171717]/8 bg-white/95 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#171717]/10 text-[#171717] lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-xs font-medium text-[#6B6661]">{todayLabel}</p>
              <p className="text-sm font-bold text-[#171717]">
                Restaurant Operations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/admin/orders"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#171717]/10 bg-[#FAF7F0] text-[#171717] hover:border-[#C49A52]"
              aria-label="Active orders"
            >
              <Bell className="h-4.5 w-4.5" />
              {activeOrderCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[#651F2B] px-1 text-[10px] font-bold text-white">
                  {activeOrderCount}
                </span>
              )}
            </Link>

            <div className="flex items-center gap-2.5 rounded-xl border border-[#171717]/10 bg-[#FAF7F0] px-3 py-1.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#171717] text-xs font-bold text-[#C49A52]">
                SG
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-bold leading-none text-[#171717]">
                  Manager
                </p>
                <p className="mt-0.5 text-[10px] text-[#6B6661]">
                  admin@shubhadha.com
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

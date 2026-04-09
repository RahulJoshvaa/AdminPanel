import React from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';

const SidebarLink = ({ icon, label, to }) => {
  const location = useLocation();
  const active = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));

  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
        active 
          ? "bg-white/10 text-white" 
          : "text-white/80 hover:bg-white/5 hover:text-white"
      }`}
    >
      <span className="material-icons text-[20px]">{icon}</span>
      <span className="font-medium text-sm">{label}</span>
    </Link>
  );
};

const Layout = () => {
  const location = useLocation();
  const getPageTitle = () => {
    if (location.pathname === '/') return 'Dashboard';
    if (location.pathname.startsWith('/companies')) return 'Company Management';
    if (location.pathname.startsWith('/questions')) return 'Question Bank';
    if (location.pathname === '/feedback') return 'Feedback Monitor';
    return 'Admin';
  };

  return (
    <div className="flex min-h-screen bg-[#f6f7f8]">
      {/* Sidebar - FIXED POSITION */}
      <aside className="w-64 bg-[#0f53b8] text-white flex-shrink-0 flex flex-col fixed h-full z-50">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
            <span className="material-icons text-white">school</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">PlacementHub</h1>
        </div>
        <nav className="mt-6 flex-1 px-4 space-y-2">
          <SidebarLink icon="dashboard" label="Dashboard" to="/" />
          <SidebarLink icon="business" label="Company Management" to="/companies" />
          <SidebarLink icon="quiz" label="Question Bank" to="/questions" />
          <SidebarLink icon="rate_review" label="Feedback" to="/feedback" />
          <SidebarLink icon="analytics" label="Placement Data" to="/placement-data" />
        </nav>
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold">AR</div>
            <div>
              <p className="text-sm font-semibold">Alex Rivera</p>
              <p className="text-[10px] text-white/60">Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content - MARGIN LEFT IS KEY HERE */}
      <main className="pl-64 flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-40">
          <div className="text-sm text-slate-400">
            Admin / <span className="text-slate-900 font-bold">{getPageTitle()}</span>
          </div>

        </header>

        <div className="flex-1 overflow-x-hidden">
           <Outlet />
        </div>

        <footer className="p-8 border-t border-slate-200 text-center text-slate-400 text-xs">
          © 2026
        </footer>
      </main>
    </div>
  );
};

export default Layout;
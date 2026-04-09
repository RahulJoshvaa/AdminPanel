import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import CompanyManagement from './CompanyManagement';

// Reusable Sidebar Link using React Router's Link
const SidebarLink = ({ icon, label, to }) => {
  const location = useLocation();
  const active = location.pathname === to;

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

const StatsView = () => {
  const feedbackData = [
    { name: "Siddharth Kumar", initial: "SK", company: "Google India", rating: 4.5, status: "PENDING", color: "bg-blue-50 text-[#0f53b8]" },
    { name: "Ananya Rao", initial: "AR", company: "Amazon AWS", rating: 5, status: "REVIEWED", color: "bg-emerald-100 text-emerald-700" },
    { name: "John Mathews", initial: "JM", company: "Microsoft IDT", rating: 3, status: "PENDING", color: "bg-blue-50 text-[#0f53b8]" },
  ];

  return (
    <div className="p-8 space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Dashboard Overview</h2>
        <p className="text-slate-500 text-sm">Welcome back, here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon="business" label="Total Companies" value="124" trend="+12%" trendIcon="trending_up" colorClass="bg-blue-50 text-primary" />
        <StatCard icon="quiz" label="Total Questions" value="4,582" trend="+420" trendIcon="trending_up" colorClass="bg-indigo-50 text-indigo-600" />
        <StatCard icon="rate_review" label="Pending Feedback" value="14" actionRequired colorClass="bg-amber-50 text-amber-600" />
        <StatCard icon="assignment_turned_in" label="Active Mock Tests" value="28" trend="Live Now" colorClass="bg-emerald-50 text-emerald-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Table Section */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-lg text-slate-900">Recent Feedback Monitor</h3>
            <button className="text-primary text-sm font-semibold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4 font-semibold">Student Name</th>
                  <th className="px-6 py-4 font-semibold">Company</th>
                  <th className="px-6 py-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {feedbackData.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${item.color}`}>
                          {item.initial}
                        </div>
                        <span className="font-medium text-sm text-slate-700">{item.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{item.company}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-primary transition-colors">
                        <span className="material-icons text-[20px]">more_vert</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm self-start">
          <h3 className="font-bold text-lg mb-4 text-slate-900">Quick Links</h3>
          <div className="space-y-3">
            {["Manage Amazon Qs", "Top Rated Companies", "New Test Templates"].map((link) => (
              <button key={link} className="w-full flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-blue-50 transition-colors group text-left">
                <span className="text-sm font-medium text-slate-700 group-hover:text-primary">{link}</span>
                <span className="material-icons text-[18px] text-slate-400 group-hover:text-primary">arrow_forward</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const AppContainer = () => {
  const location = useLocation();
  const pathName = location.pathname === '/' ? 'Dashboard' : 'Company Management';

  return (
    <div className="flex min-h-screen bg-background-light">
      {/* Sidebar - Fixed */}
      <aside className="w-64 bg-primary text-white flex-shrink-0 flex flex-col fixed h-full z-50">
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
        </nav>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-40">
          <div className="text-sm text-slate-400">
            Admin / <span className="text-slate-900 font-bold">{pathName}</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
              <span className="material-icons text-[18px]">add</span>
              <span>Create</span>
            </button>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<StatsView />} />
          <Route path="/companies" element={<CompanyManagement />} />
        </Routes>

        <footer className="p-8 border-t border-slate-200 text-center text-slate-500 text-sm mt-auto">
          © 2026 PlacementHub Admin.
        </footer>
      </main>
    </div>
  );
};

export default function Dashboard() {
  return (
    <BrowserRouter>
      <AppContainer />
    </BrowserRouter>
  );
}
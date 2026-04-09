import React from 'react';

const StatCard = ({ icon, label, value, trend, trendIcon, colorClass, actionRequired }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-2 ${colorClass} rounded-lg`}>
        <span className="material-icons">{icon}</span>
      </div>
      {trend && (
        <span className="text-green-500 text-xs font-bold flex items-center">
          {trend} <span className="material-icons text-[14px]">{trendIcon}</span>
        </span>
      )}
      {actionRequired && (
        <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
          Action Required
        </span>
      )}
    </div>
    <p className="text-slate-500 text-sm font-medium">{label}</p>
    <h3 className="text-2xl font-bold mt-1 text-slate-900">{value}</h3>
  </div>
);

const StatsView = () => {
  const feedbackData = [
    { name: "Siddharth Kumar", initial: "SK", company: "Google India", status: "PENDING", color: "bg-blue-50 text-primary" },
    { name: "Ananya Rao", initial: "AR", company: "Amazon AWS", status: "REVIEWED", color: "bg-emerald-100 text-emerald-700" },
    { name: "John Mathews", initial: "JM", company: "Microsoft IDT", status: "PENDING", color: "bg-blue-50 text-primary" },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Dashboard Overview</h2>
        <p className="text-slate-500">Welcome back, here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon="business" label="Total Companies" value="124" trend="+12%" trendIcon="trending_up" colorClass="bg-blue-50 text-primary" />
        <StatCard icon="quiz" label="Total Questions" value="4,582" trend="+420" trendIcon="trending_up" colorClass="bg-indigo-50 text-indigo-600" />
        <StatCard icon="rate_review" label="Pending Feedback" value="14" actionRequired colorClass="bg-amber-50 text-amber-600" />
        <StatCard icon="assignment_turned_in" label="Active Mock Tests" value="28" trend="Live Now" colorClass="bg-emerald-50 text-emerald-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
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

export default StatsView;
import React, { useState } from 'react';

const PlacementData = () => {
  const [activeTab, setActiveTab] = useState('manual');
  const [filterYear, setFilterYear] = useState('2025-2026');

  // 10 Mock Records
  const mockRecords = [
    { id: 1, name: "Kumar", company: "CTS", package: "4.5 LPA", year: "2025-2026", type: "On-Campus" },
    { id: 2, name: "Siddharth Kumar", company: "Google", package: "24.0 LPA", year: "2025-2026", type: "Off-Campus" },
    { id: 3, name: "Ananya Rao", company: "Amazon", package: "18.2 LPA", year: "2024-2025", type: "On-Campus" },
    { id: 4, name: "Sneha Patil", company: "TCS", package: "3.5 LPA", year: "2025-2026", type: "On-Campus" },
    { id: 5, name: "Arjun Mehta", company: "Microsoft", package: "21.0 LPA", year: "2024-2025", type: "Off-Campus" },
    { id: 6, name: "Priya Sharma", company: "Adobe", package: "15.5 LPA", year: "2025-2026", type: "On-Campus" },
    { id: 7, name: "Rohan Gupta", company: "Goldman Sachs", package: "16.0 LPA", year: "2024-2025", type: "On-Campus" },
    { id: 8, name: "John Mathews", company: "Salesforce", package: "14.2 LPA", year: "2025-2026", type: "Off-Campus" },
    { id: 9, name: "Kalaanithie S.", company: "Zoho", package: "7.0 LPA", year: "2025-2026", type: "On-Campus" },
    { id: 10, name: "Vikram Singh", company: "Infosys", package: "4.0 LPA", year: "2024-2025", type: "On-Campus" },
  ];

  const filteredRecords = mockRecords.filter(r => r.year === filterYear);

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      {/* Standardized Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <span>Admin</span>
            <span className="material-icons text-[12px]">chevron_right</span>
            <span className="text-primary font-bold">Placement Records</span>
          </nav>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Placement Data Management</h2>
          <p className="text-slate-500 mt-1 text-sm">Update student placement records, CTC details, and campus drive types.</p>
        </div>
      </div>

      {/* Primary Navigation Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
        <button 
          onClick={() => setActiveTab('manual')}
          className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === 'manual' ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
        >
          Individual Entry
        </button>
        <button 
          onClick={() => setActiveTab('bulk')}
          className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === 'bulk' ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
        >
          Bulk Excel Upload
        </button>
        <button 
          onClick={() => setActiveTab('view')}
          className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === 'view' ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
        >
          See Records
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {activeTab === 'manual' && (
          <>
            <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="material-icons text-primary">person_add</span>
                Record Individual Placement
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 block">Academic Year</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20">
                    <option>2025-2026</option>
                    <option>2024-2025</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 block">Student Name / ID</label>
                  <input type="text" placeholder="Enter name or register number" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 block">Company Name</label>
                  <input type="text" placeholder="e.g. Microsoft" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 block">Package (LPA)</label>
                  <input type="number" placeholder="e.g. 12.5" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 block">Drive Type</label>
                  <div className="flex gap-4 mt-2">
                    <label className="flex items-center gap-2 text-sm text-slate-600">
                      <input type="radio" name="drive" className="text-primary focus:ring-primary" /> On-Campus
                    </label>
                    <label className="flex items-center gap-2 text-sm text-slate-600">
                      <input type="radio" name="drive" className="text-primary focus:ring-primary" /> Off-Campus
                    </label>
                  </div>
                </div>
              </div>
              <div className="pt-4">
                <button className="bg-primary text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:shadow-primary/30 transition-all transform active:scale-95">
                  Save Record
                </button>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-900 mb-4">Quick Stats (2025-26)</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="text-xs font-bold text-slate-500 uppercase">Total Placed</span>
                    <span className="text-lg font-black text-primary">482</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-lg">
                    <span className="text-xs font-bold text-slate-500 uppercase">Avg. Package</span>
                    <span className="text-lg font-black text-emerald-600">8.4 LPA</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'bulk' && (
          <div className="xl:col-span-3 bg-white rounded-2xl border-2 border-dashed border-slate-200 p-16 text-center space-y-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <span className="material-icons text-primary text-4xl">table_view</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">Upload Excel Spreadsheet</h3>
              <p className="text-slate-500 text-sm max-w-md mx-auto mt-2">Upload historical data via template.</p>
            </div>
            <div className="flex justify-center gap-4">
              <button className="flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl text-sm transition-colors">
                <span className="material-icons text-sm">download</span> Download Template
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold rounded-xl shadow-lg text-sm transition-colors">
                <span className="material-icons text-sm">file_upload</span> Select Excel File
              </button>
            </div>
          </div>
        )}

        {activeTab === 'view' && (
          <div className="xl:col-span-3 space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            {/* Filter Row */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Filter Academic Year:</span>
                <select 
                  value={filterYear}
                  onChange={(e) => setFilterYear(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm font-bold text-primary outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="2025-2026">2025-2026</option>
                  <option value="2024-2025">2024-2025</option>
                </select>
              </div>
              <button className="flex items-center gap-2 text-primary text-sm font-bold hover:underline">
                <span className="material-icons text-sm">print</span> Export to PDF
              </button>
            </div>

            {/* Records Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <tr>
                    <th className="px-8 py-5">Student Name</th>
                    <th className="px-8 py-5">Company</th>
                    <th className="px-8 py-5">Package</th>
                    <th className="px-8 py-5">Type</th>
                    <th className="px-8 py-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredRecords.map((record) => (
                    <tr key={record.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-4">
                        <div className="font-bold text-slate-700 text-sm">{record.name}</div>
                        <div className="text-[10px] text-slate-400">{record.year}</div>
                      </td>
                      <td className="px-8 py-4">
                        <span className="font-medium text-slate-600 text-sm">{record.company}</span>
                      </td>
                      <td className="px-8 py-4 font-black text-emerald-600 text-sm">{record.package}</td>
                      <td className="px-8 py-4">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold ${record.type === 'On-Campus' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'}`}>
                          {record.type}
                        </span>
                      </td>
                      <td className="px-8 py-4 text-right">
                        <button className="text-slate-400 hover:text-red-500 transition-colors">
                          <span className="material-icons text-lg">delete_outline</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredRecords.length === 0 && (
                <div className="p-12 text-center text-slate-400 italic text-sm">
                  No records found for the selected year.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlacementData;
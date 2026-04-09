import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const QuestionBank = () => {
  const { companyName } = useParams();
  const [selectedTab, setSelectedTab] = useState('mcq');
  const [targetCompany, setTargetCompany] = useState(companyName || 'All Companies');
  
  const companies = ["Google", "Amazon", "Microsoft", "TCS", "McKinsey", "Adobe", "Goldman Sachs", "Salesforce"];

  // Reset dropdown if URL parameter changes
  useEffect(() => {
    setTargetCompany(companyName || 'All Companies');
  }, [companyName]);

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            {companyName && (
              <Link to="/companies" className="text-slate-400 hover:text-primary transition-colors">
                <span className="material-icons text-lg">arrow_back</span>
              </Link>
            )}
            <h2 className="text-2xl font-bold text-slate-900">
              {companyName ? `${companyName} Prep Material` : "Master Question Bank"}
            </h2>
          </div>
          <p className="text-slate-500 text-sm">
            {companyName ? `Viewing specialized resources for ${companyName} recruitment.` : "Global repository for all interview and test questions."}
          </p>
        </div>
        
        <div className="flex items-center gap-3">
            <button className="bg-white border border-slate-200 text-slate-700 font-bold py-2 px-4 rounded-lg flex items-center gap-2 text-xs">
                <span className="material-icons text-sm">upload_file</span>
                Bulk Upload
            </button>
            <button className="bg-primary text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 shadow-md text-xs">
                <span className="material-icons text-sm">add</span>
                Add New Question
            </button>
        </div>
      </div>

      {/* Control Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap gap-6 items-center">
        <div className="flex-1 min-w-[200px]">
            <label className="text-[10px] uppercase font-bold text-slate-400 mb-1 block tracking-widest">Filter By Company</label>
            <select 
              value={targetCompany}
              onChange={(e) => setTargetCompany(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20"
            >
                <option value="All Companies">Show All Companies</option>
                {companies.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
        </div>

        <div className="flex-1 min-w-[200px]">
            <label className="text-[10px] uppercase font-bold text-slate-400 mb-1 block tracking-widest">Material Category</label>
            <div className="flex bg-slate-100 p-1 rounded-lg">
                {['mcq', 'coding', 'docs'].map(tab => (
                  <button 
                    key={tab}
                    onClick={() => setSelectedTab(tab)}
                    className={`flex-1 py-1.5 rounded-md text-[10px] font-bold uppercase transition-all ${
                      selectedTab === tab ? "bg-white shadow-sm text-primary" : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    {tab === 'mcq' ? 'MCQs' : tab === 'coding' ? 'Coding' : 'Materials'}
                  </button>
                ))}
            </div>
        </div>
      </div>

      {/* Content Table/Grid */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden min-h-[400px]">
        {selectedTab === 'mcq' ? (
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-bold">
              <tr>
                <th className="px-6 py-4">Question Content</th>
                <th className="px-6 py-4">Company Tag</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[1, 2, 3, 4].map(i => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-5">
                    <p className="text-sm font-medium text-slate-700">Explain the CAP theorem and its relevance in Distributed Systems.</p>
                    <div className="flex gap-2 mt-1">
                       <span className="text-[10px] text-slate-400">Difficulty: Hard</span>
                       <span className="text-[10px] text-slate-400">•</span>
                       <span className="text-[10px] text-slate-400">Topic: Architecture</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="bg-blue-50 text-primary text-[10px] font-bold px-2 py-1 rounded">
                      {targetCompany === 'All Companies' ? 'Mixed' : targetCompany}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="text-slate-400 hover:text-primary"><span className="material-icons text-sm">edit</span></button>
                      <button className="text-slate-400 hover:text-red-500"><span className="material-icons text-sm">delete</span></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-20 text-center space-y-4">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
              <span className="material-icons text-3xl">{selectedTab === 'coding' ? 'code' : 'cloud_upload'}</span>
            </div>
            <h3 className="font-bold text-slate-800">No content uploaded for {selectedTab}</h3>
            <p className="text-sm text-slate-400 max-w-xs mx-auto">Start by uploading your first technical document or coding challenge for {targetCompany}.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionBank;
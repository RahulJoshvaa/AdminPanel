import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const CompanyManagement = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Mock Data
  const companies = [
    { name: "Google", sector: "Technology", description: "DSA and System Design focused prep.", initial: "G" },
    { name: "McKinsey", sector: "Consulting", description: "Case studies and business analytics.", initial: "Mc" },
    { name: "Amazon", sector: "Technology", description: "Leadership principles and SDE rounds.", initial: "A" },
    { name: "Goldman Sachs", sector: "Finance", description: "Quant and FinTech interview tracks.", initial: "GS" },
    { name: "Microsoft", sector: "Technology", description: "Azure and Cloud Engineering basics.", initial: "MS" },
    { name: "TCS", sector: "IT Services", description: "NQT and Digital track materials.", initial: "TCS" },
    { name: "Adobe", sector: "Creative Tech", description: "Creative Cloud engineering prep.", initial: "Ad" },
    { name: "Salesforce", sector: "CRM Tech", description: "SaaS and Cloud architect focus.", initial: "Sf" },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 relative">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <span>Admin</span>
            <span className="material-icons text-[12px]">chevron_right</span>
            <span className="text-primary font-medium font-bold">Companies</span>
          </nav>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Company Management</h1>
          <p className="text-slate-500 mt-1 text-sm">Manage corporate profiles and their recruitment preparation materials.</p>
        </div>
        <button 
          onClick={() => setIsDrawerOpen(true)}
          className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 shadow-lg transition-all transform active:scale-95"
        >
          <span className="material-icons">add</span>
          <span>Add New Company</span>
        </button>
      </div>

      {/* Grid Section - 5 Columns on XL Screens */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {companies.map((c, i) => (
          <div key={i} className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-primary/50 transition-all hover:shadow-xl flex flex-col">
            <div className="p-4 flex-1">
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center font-bold text-primary text-xl uppercase">
                    {c.initial}
                </div>
                <button className="text-slate-300 hover:text-primary transition-colors">
                  <span className="material-icons text-sm">more_vert</span>
                </button>
              </div>
              <h3 className="font-bold text-slate-900 truncate text-sm">{c.name}</h3>
              <p className="text-[10px] font-bold text-primary uppercase mt-1 tracking-wider">{c.sector}</p>
              <p className="mt-3 text-slate-500 text-[11px] leading-relaxed line-clamp-2">{c.description}</p>
            </div>
            <div className="p-3 border-t border-slate-50 bg-slate-50/30">
              <Link 
                to={`/questions/${c.name}`} 
                className="block w-full bg-white border border-slate-200 py-1.5 rounded-lg text-[11px] font-bold text-center text-slate-700 hover:bg-primary hover:text-white transition-all"
              >
                View Material
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* ADD COMPANY SLIDE-OVER DRAWER */}
      {/* Overlay Backdrop */}
      <div 
        className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60] transition-opacity duration-300 ${isDrawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsDrawerOpen(false)}
      ></div>

      {/* Drawer Panel */}
      <div className={`fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-[70] transition-transform duration-500 ease-in-out transform ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="h-full flex flex-col">
          {/* Drawer Header */}
          <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Add New Company</h2>
              <p className="text-xs text-slate-500 mt-1">Enter details to create a recruiter profile.</p>
            </div>
            <button 
              onClick={() => setIsDrawerOpen(false)}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white text-slate-400 transition-colors shadow-sm"
            >
              <span className="material-icons">close</span>
            </button>
          </div>

          {/* Drawer Form Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {/* Logo Upload Dropzone */}
            <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50 hover:bg-slate-50 hover:border-primary/30 transition-all group cursor-pointer">
              <input type="file" id="logo-upload" className="hidden" accept="image/*" />
              <label htmlFor="logo-upload" className="cursor-pointer flex flex-col items-center">
                <div className="w-16 h-16 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <span className="material-icons text-slate-300 text-3xl group-hover:text-primary">add_photo_alternate</span>
                </div>
                <p className="text-xs font-bold text-slate-600">Upload Company Logo</p>
                <p className="text-[10px] text-slate-400 mt-1">PNG, JPG up to 2MB</p>
              </label>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">Company Name</label>
                <input type="text" placeholder="e.g. Google India" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none" />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">Industry / Sector</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20">
                  <option>Technology</option>
                  <option>Finance</option>
                  <option>Consulting</option>
                  <option>IT Services</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">Brief Description</label>
                <textarea rows="4" placeholder="Focus: Software Engineering, Data Science..." className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none resize-none"></textarea>
              </div>
            </div>

            <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-xl flex gap-3">
              <span className="material-icons text-primary text-lg">info</span>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Once created, you can access this profile in the Question Bank to manage company-specific materials.
              </p>
            </div>
          </div>

          {/* Drawer Footer Actions */}
          <div className="p-6 border-t border-slate-100 flex gap-3">
            <button 
              onClick={() => setIsDrawerOpen(false)}
              className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button className="flex-1 px-4 py-3 bg-primary text-white rounded-xl font-bold shadow-lg hover:shadow-primary/30 transition-all transform active:scale-95">
              Create Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyManagement;
import React, { useState } from 'react';

const FeedbackCard = ({ item, onViewFull }) => (
  <div className={`bg-white rounded-xl border ${item.flagged ? 'border-l-4 border-l-amber-500 border-slate-200' : 'border-slate-200'} p-6 shadow-sm hover:border-primary/40 transition-all`}>
    <div className="flex flex-col xl:flex-row gap-6">
      <div className="flex items-start gap-4 xl:w-64 flex-shrink-0">
        <div className="w-12 h-12 rounded-full bg-blue-50 text-[#0f53b8] flex items-center justify-center font-bold text-lg">
          {item.user.split(' ').map(n => n[0]).join('')}
        </div>
        <div className="min-w-0">
          <h3 className="font-bold text-slate-900 truncate">{item.user}</h3>
          <p className="text-xs text-slate-500">{item.batch}</p>
          <div className="mt-2 flex items-center gap-1 text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded w-fit uppercase">
            <span className="material-icons text-[12px]">schedule</span> {item.time}
          </div>
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center flex-wrap gap-2 mb-3">
          <span className="px-2 py-1 rounded bg-slate-100 text-xs font-bold text-slate-600">{item.company}</span>
          <span className="text-slate-300">•</span>
          <span className="text-sm font-semibold text-slate-700">{item.role}</span>
        </div>
        <p className="text-sm text-slate-600 italic leading-relaxed mb-4 line-clamp-2">"{item.content}"</p>
      </div>

      <div className="xl:w-64 flex items-center justify-end gap-3 border-t xl:border-t-0 xl:border-l border-slate-100 pt-4 xl:pt-0 xl:pl-4">
        <button 
          onClick={() => onViewFull(item)}
          className="px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-lg text-sm font-semibold transition-colors"
        >
          View Full
        </button>
        <button className="bg-[#0f53b8] text-white px-5 py-2 rounded-lg text-sm font-bold shadow-sm">Approve</button>
      </div>
    </div>
  </div>
);

const FeedbackMonitor = () => {
  const [selectedFeedback, setSelectedFeedback] = useState(null);

  const feedbackData = [
    { 
      id: 1, 
      user: "Arjun Mehta", 
      batch: "B.Tech CS • 2024 Batch", 
      company: "Google", 
      role: "Software Engineer (L3)", 
      difficulty: "Hard", 
      time: "2 hrs ago", 
      tags: ["DP", "Graphs", "SystemDesign"], 
      content: "The interview consisted of 3 technical rounds focusing on DP and Graph algorithms. The interviewer was helpful during the system design round where we discussed scaling a notification service. Make sure to be very clear about your thought process as they value logic over the final answer." 
    },
    { 
      id: 2, 
      user: "Sneha Patil", 
      batch: "B.Tech IT • 2024 Batch", 
      company: "Atlassian", 
      role: "Product Intern", 
      difficulty: "Medium", 
      time: "5 hrs ago", 
      tags: ["ProductThinking", "Behavioral", "CultureFit"], 
      content: "Mainly focused on behavioral questions and product thinking. Asked about a feature I'd add to Jira. The culture fit round was very conversational. They want to see if you align with their 'Open Company, No Bullshit' value." 
    }
  ];

  return (
    <div className="p-8 max-w-[1400px] mx-auto space-y-8 relative">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">Feedback Moderation</h1>
      </div>

      <div className="space-y-4">
        {feedbackData.map(item => (
          <FeedbackCard key={item.id} item={item} onViewFull={setSelectedFeedback} />
        ))}
      </div>

      {/* DETAILED VIEW MODAL */}
      {selectedFeedback && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setSelectedFeedback(null)}
          ></div>
          
          {/* Modal Content */}
          <div className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-lg text-slate-900">Full Experience Report</h3>
              <button 
                onClick={() => setSelectedFeedback(null)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-400"
              >
                <span className="material-icons">close</span>
              </button>
            </div>
            
            <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-blue-50 text-primary flex items-center justify-center font-bold text-xl">
                    {selectedFeedback.user[0]}
                </div>
                <div>
                    <h4 className="font-bold text-xl text-slate-900">{selectedFeedback.user}</h4>
                    <p className="text-sm text-slate-500">{selectedFeedback.batch}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Company & Role</p>
                    <p className="font-bold text-slate-700">{selectedFeedback.company} • {selectedFeedback.role}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Interview Difficulty</p>
                    <p className="font-bold text-amber-600">{selectedFeedback.difficulty}</p>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Detailed Experience</p>
                <p className="text-slate-600 leading-relaxed bg-blue-50/30 p-4 rounded-xl border border-blue-50 italic">
                    "{selectedFeedback.content}"
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {selectedFeedback.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-medium text-slate-500">
                        #{tag}
                    </span>
                ))}
              </div>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-100 flex gap-3">
                <button 
                    onClick={() => setSelectedFeedback(null)}
                    className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                    Dismiss
                </button>
                <button className="flex-1 px-4 py-3 bg-primary text-white rounded-xl font-bold shadow-lg hover:opacity-90 transition-opacity">
                    Approve Submission
                </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeedbackMonitor;
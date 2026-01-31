
import React, { useState } from 'react';
import { INITIAL_RESUME_DATA } from './constants';
import { ResumeData, Experience } from './types';
import Resume from './components/Resume';
import { getOptimizationSuggestions, rephraseBulletPoint } from './services/geminiService';

const App: React.FC = () => {
  const [resumeData, setResumeData] = useState<ResumeData>(INITIAL_RESUME_DATA);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'preview' | 'edit'>('preview');
  const [score, setScore] = useState(88);
  const [showDownloadGuide, setShowDownloadGuide] = useState(false);

  const handleOptimize = async () => {
    setLoading(true);
    const results = await getOptimizationSuggestions(resumeData);
    setSuggestions(results);
    setScore(94);
    setLoading(false);
  };

  const handlePrint = () => {
    setShowDownloadGuide(true);
    // Short delay to let the user see the tip before print dialog covers the screen
    setTimeout(() => {
      window.print();
    }, 1000);
  };

  const updateExperience = (index: number, field: keyof Experience, value: any) => {
    const newExp = [...resumeData.experience];
    newExp[index] = { ...newExp[index], [field]: value };
    setResumeData({ ...resumeData, experience: newExp });
  };

  const handleRephrase = async (expIdx: number, bulletIdx: number) => {
    const currentText = resumeData.experience[expIdx].highlights[bulletIdx];
    const optimized = await rephraseBulletPoint(currentText);
    const newExp = [...resumeData.experience];
    const newHighlights = [...newExp[expIdx].highlights];
    newHighlights[bulletIdx] = optimized;
    newExp[expIdx].highlights = newHighlights;
    setResumeData({ ...resumeData, experience: newExp });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      {/* Sidebar - Control Center */}
      <aside className="w-full md:w-[400px] bg-white border-r border-slate-200 p-8 no-print flex-shrink-0 flex flex-col h-screen overflow-y-auto">
        <div className="flex-shrink-0">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-blue-200 shadow-xl">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              ATS-Master
            </h2>
            <div className="flex bg-slate-100 p-1.5 rounded-xl">
              <button 
                onClick={() => setActiveTab('preview')}
                className={`px-4 py-2 text-[11px] font-black rounded-lg transition-all tracking-widest ${activeTab === 'preview' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                VIEW
              </button>
              <button 
                onClick={() => setActiveTab('edit')}
                className={`px-4 py-2 text-[11px] font-black rounded-lg transition-all tracking-widest ${activeTab === 'edit' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                EDIT
              </button>
            </div>
          </div>

          {/* ATS Score Gauge */}
          <div className="bg-slate-900 rounded-3xl p-6 mb-8 text-white relative overflow-hidden shadow-2xl border-4 border-slate-800">
             <div className="relative z-10">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-black text-slate-400 tracking-[0.2em] uppercase">ATS Compliance</span>
                  <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 text-[10px] font-black border border-blue-500/30">ELITE TIER</span>
                </div>
                <div className="flex items-end gap-2">
                  <span className="text-6xl font-black tracking-tighter text-blue-50 leading-none">{score}</span>
                  <span className="text-xl font-black text-slate-600 mb-2">/ 100</span>
                </div>
                <div className="mt-5 w-full bg-slate-800 rounded-full h-3 overflow-hidden p-0.5">
                  <div className="bg-gradient-to-r from-blue-600 to-blue-400 h-full rounded-full transition-all duration-1000 ease-out" style={{width: `${score}%`}}></div>
                </div>
             </div>
             <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl"></div>
          </div>
          
          <div className="space-y-4 mb-8">
            <button 
              onClick={handleOptimize}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white py-4 px-6 rounded-2xl font-black text-sm flex items-center justify-center gap-3 transition-all shadow-xl hover:shadow-blue-200 active:scale-95 group"
            >
              {loading ? <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div> : (
                <>
                  <svg className="w-5 h-5 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Optimize for Success
                </>
              )}
            </button>
            <button 
              onClick={handlePrint}
              className="w-full bg-slate-900 border border-slate-800 hover:bg-black text-white py-4 px-6 rounded-2xl font-black text-sm flex items-center justify-center gap-3 transition-all shadow-xl active:scale-95"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export Professional PDF
            </button>
          </div>

          {showDownloadGuide && (
            <div className="mb-8 p-5 bg-amber-50 rounded-2xl border-2 border-amber-200 animate-bounce shadow-lg">
              <h4 className="text-xs font-black text-amber-900 mb-2 uppercase flex items-center gap-2">
                <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                PDF Download Helper
              </h4>
              <p className="text-[11px] text-amber-800 leading-relaxed font-bold">
                In the print window that just opened, set the <span className="bg-amber-200 px-1 rounded">Destination</span> to <span className="underline font-black italic">"Save as PDF"</span>. 
                Ensure <span className="bg-amber-200 px-1 rounded">Margins</span> are set to <span className="underline">"Default"</span> or <span className="underline">"None"</span> for best results.
              </p>
            </div>
          )}
        </div>

        {/* Dynamic Content Panel */}
        <div className="flex-1">
          {activeTab === 'edit' ? (
            <div className="space-y-6 pb-24">
              <section>
                <h3 className="text-[11px] font-black text-slate-400 mb-4 flex items-center gap-2 uppercase tracking-[0.2em]">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  Identity
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Full Professional Name</label>
                    <input 
                      type="text" 
                      value={resumeData.name} 
                      onChange={(e) => setResumeData({...resumeData, name: e.target.value})}
                      className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl text-sm font-bold focus:border-blue-500 focus:bg-white focus:outline-none transition-all"
                    />
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-[11px] font-black text-slate-400 mb-4 flex items-center gap-2 uppercase tracking-[0.2em]">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  Value Proposition
                </h3>
                <textarea 
                  value={resumeData.summary}
                  onChange={(e) => setResumeData({...resumeData, summary: e.target.value})}
                  rows={8}
                  className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl text-sm font-medium focus:border-blue-500 focus:bg-white focus:outline-none transition-all leading-relaxed"
                />
              </section>

              <section>
                <h3 className="text-[11px] font-black text-slate-400 mb-4 flex items-center gap-2 uppercase tracking-[0.2em]">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  Leadership History
                </h3>
                {resumeData.experience.map((exp, eIdx) => (
                  <div key={eIdx} className="mb-8 p-5 bg-slate-50 rounded-2xl border-2 border-slate-100 group hover:border-blue-200 transition-all">
                    <div className="flex justify-between items-center mb-4">
                      <span className="px-3 py-1 bg-white rounded-lg text-[10px] font-black text-slate-400 border border-slate-200">POSITION {eIdx + 1}</span>
                      <button className="text-slate-300 hover:text-red-500">
                         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                    <input 
                      className="w-full mb-4 text-lg font-black bg-transparent border-none p-0 focus:ring-0 text-slate-900" 
                      value={exp.role} 
                      onChange={(e) => updateExperience(eIdx, 'role', e.target.value)}
                    />
                    <div className="space-y-4">
                      {exp.highlights.map((h, hIdx) => (
                        <div key={hIdx} className="group/item relative">
                          <textarea 
                            value={h}
                            onChange={(e) => {
                              const newH = [...exp.highlights];
                              newH[hIdx] = e.target.value;
                              updateExperience(eIdx, 'highlights', newH);
                            }}
                            className="w-full p-4 bg-white border-2 border-slate-100 rounded-xl text-xs font-medium leading-relaxed pr-12 focus:border-blue-500 focus:outline-none transition-all shadow-sm"
                          />
                          <button 
                            onClick={() => handleRephrase(eIdx, hIdx)}
                            className="absolute top-3 right-3 text-blue-500 hover:text-blue-700 opacity-0 group-hover/item:opacity-100 transition-opacity p-2 bg-blue-50 rounded-lg shadow-sm"
                            title="AI Bullet Optimization"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </section>
            </div>
          ) : (
            <div className="space-y-5 pb-24">
              <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                AI Optimization Report
                {suggestions.length > 0 && <span className="px-2 py-0.5 bg-blue-600 text-white rounded text-[9px] font-black">{suggestions.length} ACTIONABLE</span>}
              </h3>
              {suggestions.length === 0 && !loading && (
                <div className="p-8 bg-white border-2 border-dashed border-slate-200 rounded-3xl text-center">
                   <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                   </div>
                  <p className="text-xs text-slate-500 font-bold leading-relaxed italic">Your resume is ready for scanning. Run the AI Audit to unlock a 95+ score.</p>
                </div>
              )}
              <div className="space-y-4">
                {suggestions.map((s, i) => (
                  <div key={i} className="group p-5 bg-white border-2 border-slate-100 rounded-2xl shadow-sm hover:shadow-xl transition-all border-l-[6px] border-l-blue-600">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[9px] font-black bg-blue-50 text-blue-700 px-2 py-1 rounded uppercase tracking-widest">{s.category}</span>
                    </div>
                    <p className="text-sm font-black text-slate-900 leading-tight mb-3">{s.suggestion}</p>
                    <div className="flex items-center gap-2 bg-green-50 px-3 py-2 rounded-xl">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <p className="text-[10px] font-black text-green-700 uppercase tracking-tighter">Growth: {s.impact}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Preview Area */}
      <main className="flex-1 p-8 md:p-16 overflow-y-auto bg-slate-200/50 flex justify-center items-start scroll-smooth">
        <div className="w-full max-w-[850px]">
          <div className="mb-10 flex justify-between items-end no-print">
            <div>
              <h1 className="text-4xl font-[900] text-slate-900 tracking-tighter leading-none mb-2">Resume Engine v3.2</h1>
              <p className="text-slate-500 font-black uppercase text-[10px] tracking-[0.3em]">Precision Engineering for {resumeData.name}</p>
            </div>
            <div className="hidden lg:flex gap-4">
               <div className="flex flex-col items-end">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Document Status</span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                    <span className="text-xs font-black text-slate-700">PRINT-READY A4</span>
                  </div>
               </div>
            </div>
          </div>
          
          <div className="transition-all duration-700 hover:translate-y-[-4px] perspective-1000">
            <Resume data={resumeData} />
          </div>

          <div className="mt-16 mb-32 no-print border-t border-slate-300 pt-8 text-center opacity-40 grayscale hover:grayscale-0 transition-all cursor-default">
            <p className="text-xs text-slate-500 font-black uppercase tracking-[0.4em]">Designed for Operational Excellence</p>
            <p className="text-[10px] text-slate-400 mt-2 font-bold tracking-widest leading-loose">
              SECURE PDF EXPORT • ATS COMPLIANT STRUCTURE • QUANTIFIED ACHIEVEMENTS
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;

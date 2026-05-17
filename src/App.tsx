import React, { useState, useRef } from 'react';
import { 
  MessageSquareText, 
  Sparkles, 
  Loader2, 
  Smile, 
  Frown, 
  Meh, 
  AlertCircle, 
  Quote,
  Plus, 
  CheckCircle2, 
  Circle, 
  Clock, 
  Trash2, 
  FolderKanban, 
  User, 
  Image as ImageIcon, 
  Users,
  Target,
  Flag,
  Zap,
  TrendingUp,
  Briefcase,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Project, ProjectStatus } from './types';

interface SentimentAnalysis {
  sentiment: 'Positive' | 'Negative' | 'Neutral';
  painPoint: string;
  positiveQuote: string;
}

interface Persona {
  name: string;
  bio: string;
  demographic: string;
  photoPrompt: string;
}

type Tab = 'persona' | 'sentiment' | 'projects';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('persona');
  
  // Project Tracker State
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectName, setProjectName] = useState('');
  const [projectOwner, setProjectOwner] = useState('');
  const [projectStatus, setProjectStatus] = useState<ProjectStatus>('Not Started');
  const [projectSearch, setProjectSearch] = useState('');

  // Sentiment State
  const [feedback, setFeedback] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [sentimentResult, setSentimentResult] = useState<SentimentAnalysis | null>(null);

  // Persona State
  const [targetMarket, setTargetMarket] = useState('');
  const [mainGoal, setMainGoal] = useState('');
  const [biggestFrustration, setBiggestFrustration] = useState('');
  const [isGeneratingPersona, setIsGeneratingPersona] = useState(false);
  const [personaResult, setPersonaResult] = useState<Persona | null>(null);

  const [error, setError] = useState<string | null>(null);

  // Tools & Handlers
  const handleAnalyzeSentiment = async () => {
    if (!feedback.trim()) return;
    setIsAnalyzing(true);
    setError(null);
    setSentimentResult(null);
    try {
      const response = await fetch('/api/analyze-sentiment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feedback }),
      });
      if (!response.ok) throw new Error('Analysis failed');
      setSentimentResult(await response.json());
    } catch (err) {
      setError('Sentiment analysis failed.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGeneratePersona = async () => {
    if (!targetMarket || !mainGoal || !biggestFrustration) return;
    setIsGeneratingPersona(true);
    setError(null);
    setPersonaResult(null);
    try {
      const response = await fetch('/api/generate-persona', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetMarket, mainGoal, biggestFrustration }),
      });
      if (!response.ok) throw new Error('Generation failed');
      setPersonaResult(await response.json());
    } catch (err) {
      setError('Persona generation failed.');
    } finally {
      setIsGeneratingPersona(false);
    }
  };

  const deleteProject = (id: string) => setProjects(projects.filter(p => p.id !== id));
  
  const getStatusIcon = (status: ProjectStatus) => {
    switch (status) {
      case 'Done': return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      case 'In Progress': return <Clock className="w-4 h-4 text-amber-500" />;
      default: return <Circle className="w-4 h-4 text-slate-400" />;
    }
  };

  const getStatusStyles = (status: ProjectStatus) => {
    switch (status) {
      case 'Done': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'In Progress': return 'bg-amber-50 text-amber-700 border-amber-100';
      default: return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 p-4 md:p-8 pb-12">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#1e40af] -mx-4 md:-mx-8 px-8 py-12 md:py-20 rounded-b-[3rem] shadow-[0_20px_50px_rgba(15,23,42,0.5)] text-white relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[300px] h-[300px] bg-white/10 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-white/20 rounded-3xl backdrop-blur-xl shadow-inner border border-white/20">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none mb-1">PayNow Merchant</h1>
                    <p className="text-blue-200 font-bold tracking-[0.3em] text-[10px] uppercase">Intelligence Suite v2.0</p>
                  </div>
                </div>
                <p className="max-w-xl text-blue-100/80 text-lg font-medium leading-relaxed">
                  The ultimate merchant toolkit. Analyze feedback, generate consumer personas, and track high-value brand assets in one unified workspace.
                </p>
              </div>
            </div>

            {/* Premium Tab Navigation */}
            <div className="flex flex-wrap gap-2 p-1.5 bg-blue-900/40 backdrop-blur-xl rounded-[2rem] border border-white/10 w-fit">
              {(['persona', 'sentiment', 'projects'] as Tab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 py-4 rounded-[1.5rem] text-sm font-black transition-all duration-300 capitalize flex items-center gap-3 ${
                    activeTab === tab 
                      ? 'bg-white text-[#1E40AF] shadow-[0_10px_25px_rgba(255,255,255,0.2)] scale-100' 
                      : 'text-white/50 hover:text-white hover:bg-white/5 scale-95 hover:scale-100'
                  }`}
                >
                  {tab === 'persona' && <Users className="w-4 h-4" />}
                  {tab === 'sentiment' && <MessageSquareText className="w-4 h-4" />}
                  {tab === 'projects' && <Briefcase className="w-4 h-4" />}
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {/* USER PERSONA GENERATOR */}
          {activeTab === 'persona' && (
            <motion.div
              key="persona"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-4 lg:sticky lg:top-8 h-fit">
                <section className="bg-slate-900 rounded-[2.5rem] p-10 shadow-2xl border border-slate-800">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center border border-blue-500/20">
                      <Zap className="w-6 h-6 text-blue-400" />
                    </div>
                    <h2 className="text-xl font-black text-white">Persona Creator</h2>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-2">Target Market</label>
                      <input
                        type="text"
                        value={targetMarket}
                        onChange={(e) => setTargetMarket(e.target.value)}
                        placeholder="e.g. Small Business Owners"
                        className="w-full h-20 md:h-16 bg-slate-800/50 border border-slate-700 rounded-2xl px-6 text-white focus:ring-4 focus:ring-blue-500/20 focus:border-blue-400 outline-none transition-all placeholder:text-slate-600 font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-2">Main Goal</label>
                      <input
                        type="text"
                        value={mainGoal}
                        onChange={(e) => setMainGoal(e.target.value)}
                        placeholder="e.g. Scale operations"
                        className="w-full h-20 md:h-16 bg-slate-800/50 border border-slate-700 rounded-2xl px-6 text-white focus:ring-4 focus:ring-blue-500/20 focus:border-blue-400 outline-none transition-all placeholder:text-slate-600 font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-2">Biggest Frustration</label>
                      <input
                        type="text"
                        value={biggestFrustration}
                        onChange={(e) => setBiggestFrustration(e.target.value)}
                        placeholder="e.g. High transaction fees"
                        className="w-full h-20 md:h-16 bg-slate-800/50 border border-slate-700 rounded-2xl px-6 text-white focus:ring-4 focus:ring-blue-500/20 focus:border-blue-400 outline-none transition-all placeholder:text-slate-600 font-bold"
                      />
                    </div>

                    <button
                      onClick={handleGeneratePersona}
                      disabled={isGeneratingPersona || !targetMarket || !mainGoal || !biggestFrustration}
                      className="w-full py-6 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-[1.5rem] font-black text-lg transition-all shadow-xl shadow-blue-900/40 flex items-center justify-center gap-3 active:scale-95 group"
                    >
                      {isGeneratingPersona ? (
                        <><Loader2 className="w-6 h-6 animate-spin" /> Synthesizing...</>
                      ) : (
                        <><Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" /> Generate Persona</>
                      )}
                    </button>
                  </div>
                </section>
              </div>

              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  {personaResult ? (
                    <motion.div
                      key="persona-result"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 p-8 md:p-12 relative overflow-hidden group"
                    >
                      <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-50 transition-colors duration-500" />
                      
                      <div className="relative z-10">
                        <div className="flex flex-col md:flex-row gap-8 items-start mb-12">
                          <div className="w-56 h-56 rounded-[2.5rem] overflow-hidden shadow-2xl bg-slate-100 border-8 border-white ring-1 ring-slate-100 relative shrink-0">
                            <img 
                              src={`https://i.pravatar.cc/500?u=${personaResult.name}`} 
                              alt="Profile" 
                              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-x-0 bottom-0 py-3 bg-black/60 backdrop-blur-md text-center">
                              <span className="text-[9px] font-black text-white/90 tracking-[0.2em] uppercase">Imagen Gen AI</span>
                            </div>
                          </div>
                          
                          <div className="flex-1 pt-4">
                            <div className="inline-flex px-4 py-1 bg-blue-50 text-blue-700 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-100 mb-4">
                              {personaResult.demographic}
                            </div>
                            <h3 className="text-5xl font-black text-slate-900 tracking-tight leading-none mb-6">
                              {personaResult.name}
                            </h3>
                            <div className="flex flex-wrap gap-4">
                              <div className="flex items-center gap-2 text-slate-400">
                                <Target className="w-4 h-4" />
                                <span className="text-xs font-bold uppercase tracking-widest">Goal-Oriented</span>
                              </div>
                              <div className="flex items-center gap-2 text-slate-400">
                                <AlertCircle className="w-4 h-4" />
                                <span className="text-xs font-bold uppercase tracking-widest">Efficiency-Driven</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                          <div className="md:col-span-12">
                            <div className="p-8 md:p-12 bg-slate-50/50 rounded-[2rem] border border-slate-100 relative">
                              <Quote className="absolute top-6 right-8 w-12 h-12 text-blue-200/40" />
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6">Persona Biography</h4>
                              <p className="text-2xl font-heading font-semibold text-slate-800 leading-snug">
                                {personaResult.bio}
                              </p>
                            </div>
                          </div>

                          <div className="md:col-span-6">
                            <div className="p-8 bg-emerald-50 rounded-[2rem] border border-emerald-100 h-full">
                              <h4 className="flex items-center gap-2 text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-6">
                                <Flag className="w-4 h-4" /> High Priority Goal
                              </h4>
                              <p className="text-xl font-bold text-emerald-900">{mainGoal}</p>
                            </div>
                          </div>

                          <div className="md:col-span-6">
                            <div className="p-8 bg-rose-50 rounded-[2rem] border border-rose-100 h-full">
                              <h4 className="flex items-center gap-2 text-[10px] font-black text-rose-600 uppercase tracking-widest mb-6">
                                <AlertCircle className="w-4 h-4" /> Critical Friction
                              </h4>
                              <p className="text-xl font-bold text-rose-900">{biggestFrustration}</p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-between">
                          <p className="text-[9px] font-bold text-slate-300 uppercase tracking-[0.3em]">
                            Seed Visual: {personaResult.photoPrompt}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="persona-empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="h-full min-h-[600px] bg-white rounded-[3rem] border-4 border-dashed border-slate-200 flex flex-col items-center justify-center p-12 text-center"
                    >
                      <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                        <Users className="w-10 h-10 text-slate-200" />
                      </div>
                      <h3 className="text-2xl font-black text-slate-400 mb-3">No Persona Synthesized</h3>
                      <p className="text-slate-400 max-w-sm font-medium">Input your target market parameters and click generate to create a high-fidelity user profile.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* SENTIMENT ANALYZER */}
          {activeTab === 'sentiment' && (
            <motion.div
              key="sentiment"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-8"
            >
              <section className="bg-white rounded-[3rem] shadow-2xl border border-slate-200 p-10 md:p-16">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-blue-100 rounded-[2rem] flex items-center justify-center shadow-inner">
                      <MessageSquareText className="w-8 h-8 text-blue-600" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black tracking-tight mb-1">Feedback Intel</h2>
                      <p className="text-slate-400 font-bold tracking-widest text-[10px] uppercase">Linguistic Processing Engine</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="relative">
                    <textarea
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      placeholder="Paste unstructured customer feedback here..."
                      className="w-full min-h-[300px] p-10 rounded-[3rem] bg-slate-50 border border-slate-200 focus:ring-[12px] focus:ring-blue-500/5 focus:border-blue-500 outline-none transition-all resize-none text-slate-700 placeholder:text-slate-300 text-2xl font-semibold leading-relaxed"
                    />
                    <div className="absolute top-6 right-6">
                      <Sparkles className="w-6 h-6 text-blue-200 animate-pulse" />
                    </div>
                  </div>

                  <button
                    onClick={handleAnalyzeSentiment}
                    disabled={isAnalyzing || !feedback.trim()}
                    className="w-full h-20 bg-[#1E40AF] hover:bg-blue-800 disabled:bg-slate-100 disabled:text-slate-300 text-white rounded-[2rem] font-black text-2xl transition-all shadow-[0_20px_50px_rgba(30,64,175,0.2)] flex items-center justify-center gap-6 group active:scale-[0.98]"
                  >
                    {isAnalyzing ? (
                      <><Loader2 className="w-8 h-8 animate-spin" /> Analyzing Narrative...</>
                    ) : (
                      <><Sparkles className="w-8 h-8 group-hover:rotate-12 transition-transform" /> Extract Strategic Insights</>
                    )}
                  </button>
                </div>
              </section>

              {sentimentResult && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className={`rounded-[3rem] p-10 border ${sentimentResult.sentiment === 'Positive' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : sentimentResult.sentiment === 'Negative' ? 'bg-rose-50 border-rose-100 text-rose-800' : 'bg-amber-50 border-amber-100 text-amber-800'} shadow-sm flex flex-col items-center justify-center text-center space-y-8`}>
                    <div className="w-24 h-24 bg-white rounded-[2rem] shadow-xl flex items-center justify-center">
                      {sentimentResult.sentiment === 'Positive' ? <Smile className="w-12 h-12 text-emerald-500" /> : sentimentResult.sentiment === 'Negative' ? <Frown className="w-12 h-12 text-rose-500" /> : <Meh className="w-12 h-12 text-amber-500" />}
                    </div>
                    <div>
                      <h3 className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 mb-3">Tone Signature</h3>
                      <p className="text-5xl font-black">{sentimentResult.sentiment}</p>
                    </div>
                  </div>

                  <div className="md:col-span-2 bg-white rounded-[3rem] p-12 border border-slate-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-2 h-full bg-rose-500" />
                    <div className="flex items-center gap-4 mb-8">
                      <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Core Friction</h3>
                    </div>
                    <p className="text-3xl md:text-4xl font-heading font-black text-slate-800 leading-tight italic">
                      "{sentimentResult.painPoint}"
                    </p>
                  </div>

                  <div className="md:col-span-3 bg-[#1E40AF] rounded-[4rem] p-16 md:p-24 text-white relative overflow-hidden group shadow-3xl">
                    <div className="relative z-10 space-y-12">
                      <Quote className="w-16 h-16 text-blue-300 opacity-30" />
                      <p className="text-4xl md:text-7xl font-heading font-black leading-[1.05] tracking-tight">
                        {sentimentResult.positiveQuote}
                      </p>
                    </div>
                    <Quote className="absolute -bottom-24 -right-24 w-[30rem] h-[30rem] text-white opacity-[0.03] rotate-12 pointer-events-none group-hover:opacity-[0.05] transition-opacity" />
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* ASSET TRACKER */}
          {activeTab === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-4">
                <section className="bg-white rounded-[2.5rem] shadow-xl border border-slate-200 p-10 h-fit lg:sticky lg:top-8">
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center border border-blue-100">
                      <Plus className="w-6 h-6 text-blue-600" />
                    </div>
                    <h2 className="text-xl font-black text-slate-900">Track New Asset</h2>
                  </div>

                  <form onSubmit={(e) => {
                    e.preventDefault();
                    if (!projectName || !projectOwner) return;
                    setProjects([{ id: Math.random().toString(36).substr(2,9), name: projectName, owner: projectOwner, status: projectStatus, createdAt: Date.now() }, ...projects]);
                    setProjectName(''); setProjectOwner('');
                  }} className="space-y-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Internal Name</label>
                      <input value={projectName} onChange={(e) => setProjectName(e.target.value)} placeholder="e.g. Q3 Marketing Sprint" className="w-full h-20 md:h-16 bg-slate-50 border border-slate-200 rounded-[1.25rem] px-6 text-slate-900 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold placeholder:text-slate-300" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Lead Controller</label>
                      <input value={projectOwner} onChange={(e) => setProjectOwner(e.target.value)} placeholder="e.g. Alex Rivera" className="w-full h-20 md:h-16 bg-slate-50 border border-slate-200 rounded-[1.25rem] px-6 text-slate-900 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold placeholder:text-slate-300" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Operational Status</label>
                      <select 
                        value={projectStatus} 
                        onChange={(e) => setProjectStatus(e.target.value as ProjectStatus)}
                        className="w-full h-20 md:h-16 bg-slate-50 border border-slate-200 rounded-[1.25rem] px-6 text-slate-900 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold appearance-none"
                      >
                        <option value="Not Started">Standby</option>
                        <option value="In Progress">Active</option>
                        <option value="Done">Finalized</option>
                      </select>
                    </div>
                    <button type="submit" className="w-full h-20 bg-[#10b981] hover:bg-[#059669] text-white rounded-[1.5rem] font-black text-lg shadow-2xl shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all active:scale-95 flex items-center justify-center gap-3 mt-4">
                      <Plus className="w-6 h-6" /> Add New Project
                    </button>
                  </form>
                </section>
              </div>

              <div className="lg:col-span-8">
                <section className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden">
                  <div className="p-10 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                      <h3 className="text-sm font-black text-slate-500 uppercase tracking-[0.3em] mb-1">Managed Inventory</h3>
                      <div className="px-4 py-1 bg-white border border-slate-200 rounded-full text-[10px] font-bold text-slate-400 w-fit">
                        {projects.length} TOTAL UNITS
                      </div>
                    </div>
                    
                    <div className="relative flex-1 max-w-md">
                      <input 
                        type="text"
                        value={projectSearch}
                        onChange={(e) => setProjectSearch(e.target.value)}
                        placeholder="Search assets, leads or status..."
                        className="w-full h-12 bg-white border border-slate-200 rounded-2xl px-12 text-sm font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:text-slate-300"
                      />
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                    </div>
                  </div>
                  
                  {/* Mobile Scroll Hint */}
                  <div className="md:hidden px-10 pb-4 flex items-center justify-end">
                    <div className="flex items-center gap-2 text-[9px] font-black text-blue-400 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full animate-pulse">
                      <span>Swipe to see more</span>
                      <TrendingUp className="w-3 h-3 rotate-90" />
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[700px]">
                      <thead>
                        <tr className="bg-[#F3F4F6] border-b border-slate-200">
                          <th className="px-10 py-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Asset</th>
                          <th className="px-10 py-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Status</th>
                          <th className="px-10 py-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {projects.filter(p => 
                          p.name.toLowerCase().includes(projectSearch.toLowerCase()) ||
                          p.owner.toLowerCase().includes(projectSearch.toLowerCase()) ||
                          p.status.toLowerCase().includes(projectSearch.toLowerCase())
                        ).length === 0 ? (
                          <tr><td className="py-40 text-center px-8">
                            <div className="flex flex-col items-center gap-6">
                              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center">
                                <Briefcase className="w-8 h-8 text-slate-200" />
                              </div>
                              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">
                                {projectSearch ? `No matches found for "${projectSearch}"` : "Inventory Synchronized. No Units Found."}
                              </p>
                            </div>
                          </td></tr>
                        ) : (
                          projects
                            .filter(p => 
                              p.name.toLowerCase().includes(projectSearch.toLowerCase()) ||
                              p.owner.toLowerCase().includes(projectSearch.toLowerCase()) ||
                              p.status.toLowerCase().includes(projectSearch.toLowerCase())
                            )
                            .map(p => (
                            <tr key={p.id} className="hover:bg-slate-50/50 transition-all group">
                              <td className="px-10 py-10">
                                <div className="flex items-center gap-8">
                                  <div className="w-16 h-16 bg-slate-100 rounded-[1.25rem] flex items-center justify-center text-slate-300 font-black text-xl shadow-inner border border-slate-200">
                                    {p.name.charAt(0).toUpperCase()}
                                  </div>
                                  <div>
                                    <span className="font-black text-slate-900 text-xl block mb-1 tracking-tight">{p.name}</span>
                                    <div className="flex items-center gap-2">
                                      <User className="w-3 h-3 text-blue-500" />
                                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{p.owner}</span>
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-10 py-10">
                                <span className={`px-6 py-2 rounded-full text-[10px] font-black border uppercase tracking-[0.2em] ${getStatusStyles(p.status)} shadow-sm transition-all group-hover:px-8`}>
                                  {p.status}
                                </span>
                              </td>
                              <td className="px-10 py-10 text-right">
                                <button 
                                  onClick={() => deleteProject(p.id)} 
                                  className="flex items-center gap-2 px-4 py-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-all font-bold text-xs uppercase tracking-widest border border-transparent hover:border-rose-100 ml-auto"
                                >
                                  <Trash2 className="w-4 h-4" />
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="mt-24 pt-12 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 px-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-ping" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">PayNow Neural Node: Active</span>
          </div>
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">
            © 2024 PAYNOW SYSTEM CORE • DESIGNED FOR MERCHANTS
          </p>
        </footer>
      </div>
    </div>
  );
}


import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LeadsList from './components/LeadsList';
import Assistant from './components/Assistant';
import TasksList from './components/TasksList';
import AnalyticsView from './components/AnalyticsView';
import SettingsView from './components/SettingsView';
import FutureVision from './components/FutureVision';
import { INITIAL_LEADS, INITIAL_TASKS } from './constants';
import { Lead, Task, UserProfile } from './types';
import { Bell, Search, Command, Sparkles, Plus } from 'lucide-react';
import { translations, Language } from './i18n';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(() => {
    return (localStorage.getItem('ainabi_lang') as Language) || 'kg';
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [showNeuralCommand, setShowNeuralCommand] = useState(false);
  const [commandInput, setCommandInput] = useState('');

  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('ainabi_leads');
    return saved ? JSON.parse(saved) : INITIAL_LEADS;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('ainabi_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('ainabi_profile');
    return saved ? JSON.parse(saved) : {
      name: 'Admin User',
      role: 'Chief AI Architect',
      email: 'ceo@ainabi.kg',
      phone: '+996 555 123 456',
      avatar: ''
    };
  });

  const [isScrolled, setIsScrolled] = useState(false);
  const t = translations[lang];

  useEffect(() => {
    localStorage.setItem('ainabi_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('ainabi_leads', JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem('ainabi_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('ainabi_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowNeuralCommand(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard leads={leads} lang={lang} />;
      case 'leads': return <LeadsList leads={leads} setLeads={setLeads} lang={lang} />;
      case 'future': return <FutureVision lang={lang} />;
      case 'tasks': return <TasksList tasks={tasks} setTasks={setTasks} lang={lang} />;
      case 'analytics': return <AnalyticsView leads={leads} lang={lang} />;
      case 'assistant': return <Assistant lang={lang} />;
      case 'settings': return <SettingsView profile={profile} setProfile={setProfile} lang={lang} />;
      default: return <Dashboard leads={leads} lang={lang} />;
    }
  };

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return t.dashboard;
      case 'leads': return t.leads;
      case 'future': return t.futureVision;
      case 'tasks': return t.tasks;
      case 'analytics': return t.analytics;
      case 'assistant': return t.assistant;
      case 'settings': return t.settings;
      default: return t.dashboard;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex font-sans selection:bg-indigo-600 selection:text-white">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        lang={lang} 
      />
      
      <main className="flex-1 ml-16 lg:ml-72 transition-all duration-500 min-w-0">
        <header className={`fixed top-0 left-16 lg:left-72 right-0 z-50 px-4 lg:px-10 py-4 transition-all duration-700 ${isScrolled ? 'bg-white/80 backdrop-blur-2xl border-b border-slate-100 shadow-sm' : 'bg-transparent'}`}>
          <div className="flex justify-between items-center max-w-[1600px] mx-auto">
            <div className="flex items-center space-x-4">
              <h2 className="text-xl lg:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                 {getPageTitle()}
                 {activeTab === 'dashboard' && <Sparkles className="text-indigo-600 animate-pulse" size={20} />}
              </h2>
            </div>
            
            <div className="flex items-center space-x-3 lg:space-x-8">
              {/* Command Search */}
              <div 
                onClick={() => setShowNeuralCommand(true)}
                className="hidden xl:flex items-center space-x-3 px-4 py-2 bg-slate-100 hover:bg-slate-200 transition-all cursor-pointer border border-slate-200 rounded-2xl w-64 group"
              >
                <Search size={16} className="text-slate-400 group-hover:text-indigo-600" />
                <span className="text-xs font-black text-slate-400 flex-1 uppercase tracking-widest">Neural Cmd</span>
                <div className="px-1.5 py-0.5 bg-white border border-slate-200 rounded text-[10px] font-black text-slate-400">⌘K</div>
              </div>

              <div className="flex items-center bg-slate-100 p-1 rounded-2xl">
                {(['kg', 'ru', 'en'] as Language[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase transition-all duration-500 ${
                      lang === l ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>

              <button className="relative p-2.5 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-indigo-600 transition-all hover:shadow-lg group">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-600 rounded-full border-2 border-white animate-ping"></span>
              </button>

              <div 
                onClick={() => setActiveTab('settings')}
                className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 p-[2px] cursor-pointer hover:scale-110 transition-transform active:scale-95"
              >
                <div className="w-full h-full rounded-[14px] bg-white overflow-hidden flex items-center justify-center font-black text-indigo-600">
                   {profile.avatar ? <img src={profile.avatar} className="w-full h-full object-cover" /> : profile.name[0]}
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="mt-20 lg:mt-28 px-4 lg:px-10 pb-10 max-w-[1600px] mx-auto min-w-0">
          {renderContent()}
        </div>
      </main>

      {/* Neural Command Palette Overlay */}
      {showNeuralCommand && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4 animate-in fade-in duration-300">
           <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" onClick={() => setShowNeuralCommand(false)}></div>
           <div className="relative w-full max-w-2xl bg-white/90 backdrop-blur-3xl rounded-[2.5rem] shadow-2xl border border-white overflow-hidden animate-in zoom-in-95 duration-300">
              <div className="flex items-center px-8 py-6 border-b border-slate-100">
                 <Command size={24} className="text-indigo-600 mr-4" />
                 <input 
                   autoFocus
                   type="text" 
                   placeholder="Type a command (e.g., 'Add lead Aida 1000$')..."
                   className="w-full bg-transparent border-none outline-none text-xl font-black text-slate-900 placeholder-slate-300"
                   value={commandInput}
                   onChange={(e) => setCommandInput(e.target.value)}
                   onKeyDown={(e) => {
                     if (e.key === 'Escape') setShowNeuralCommand(false);
                     if (e.key === 'Enter') {
                       alert('Command executed by Neural Engine!');
                       setShowNeuralCommand(false);
                       setCommandInput('');
                     }
                   }}
                 />
                 <div className="px-3 py-1 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest">Neural Mode</div>
              </div>
              <div className="p-4 bg-slate-50/50">
                 <div className="grid grid-cols-2 gap-2 text-xs font-black text-slate-400 uppercase tracking-widest">
                    <div className="p-4 rounded-2xl border border-slate-100 hover:bg-white transition-all cursor-pointer flex items-center justify-between group">
                       <span>Create Lead</span>
                       <span className="opacity-0 group-hover:opacity-100 text-indigo-600">L</span>
                    </div>
                    <div className="p-4 rounded-2xl border border-slate-100 hover:bg-white transition-all cursor-pointer flex items-center justify-between group">
                       <span>AI Forecast</span>
                       <span className="opacity-0 group-hover:opacity-100 text-indigo-600">F</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default App;

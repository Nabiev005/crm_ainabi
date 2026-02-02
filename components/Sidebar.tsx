
import React from 'react';
import { LayoutDashboard, Users, CheckSquare, BarChart3, Bot, Settings, LogOut, Zap, Eye } from 'lucide-react';
import { translations, Language } from '../i18n';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: Language;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, lang }) => {
  const t = translations[lang];
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: t.dashboard },
    { id: 'leads', icon: Users, label: t.leads },
    { id: 'future', icon: Eye, label: t.futureVision },
    { id: 'tasks', icon: CheckSquare, label: t.tasks },
    { id: 'analytics', icon: BarChart3, label: t.analytics },
    { id: 'assistant', icon: Bot, label: t.assistant },
  ];

  return (
    <div className="fixed inset-y-0 left-0 w-16 lg:w-72 bg-white/70 backdrop-blur-2xl border-r border-slate-100 flex flex-col z-[70] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]">
      {/* Brand Logo with Glow */}
      <div className="p-4 lg:p-8 flex items-center space-x-4 overflow-hidden">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative w-8 h-8 lg:w-12 lg:h-12 bg-indigo-600 rounded-xl flex-shrink-0 flex items-center justify-center font-black text-white shadow-xl text-sm lg:text-lg">
            AN
          </div>
        </div>
        <h1 className="text-2xl font-black tracking-tighter text-slate-900 hidden lg:block bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-500">
          AiNabi
        </h1>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 mt-6 px-2 lg:px-4 space-y-2 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center justify-center lg:justify-start lg:space-x-3 px-3 py-3.5 lg:px-5 lg:py-4 rounded-2xl transition-all duration-500 group relative overflow-hidden ${
              activeTab === item.id 
                ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-200' 
                : 'text-slate-400 hover:bg-slate-100/50 hover:text-slate-900'
            }`}
          >
            {activeTab === item.id && (
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-indigo-500 animate-gradient-x"></div>
            )}
            <item.icon size={22} className={`relative z-10 ${activeTab === item.id ? 'scale-110' : 'group-hover:scale-110 transition-transform'}`} />
            <span className="relative z-10 font-black tracking-tight hidden lg:block truncate">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Footer Actions */}
      <div className="p-3 lg:p-6 mt-auto border-t border-slate-50 space-y-2">
        <button 
          onClick={() => setActiveTab('settings')}
          className={`w-full flex items-center justify-center lg:justify-start lg:space-x-3 px-4 py-3 rounded-2xl transition-all ${
            activeTab === 'settings' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:bg-slate-50'
          }`}
        >
          <Settings size={20} className={activeTab === 'settings' ? 'rotate-90 duration-700' : ''} />
          <span className="font-bold hidden lg:block truncate">{t.settings}</span>
        </button>
        <div className="px-4 py-3 bg-slate-900 rounded-2xl hidden lg:flex items-center space-x-3">
           <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]"></div>
           <span className="text-[10px] font-black text-white uppercase tracking-widest">Neural Active</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

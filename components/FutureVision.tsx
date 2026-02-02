
import React, { useState } from 'react';
import { translations, Language } from '../i18n';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Sparkles, TrendingUp, Brain, Zap, Target, ArrowUpRight } from 'lucide-react';

interface FutureVisionProps {
  lang: Language;
}

const FutureVision: React.FC<FutureVisionProps> = ({ lang }) => {
  const t = translations[lang];
  const [isSimulating, setIsSimulating] = useState(false);

  const simulationData = [
    { month: 'Nov', revenue: 45000, ai: 48000 },
    { month: 'Dec', revenue: 52000, ai: 61000 },
    { month: 'Jan', revenue: 48000, ai: 72000 },
    { month: 'Feb', revenue: 61000, ai: 85000 },
    { month: 'Mar', revenue: 55000, ai: 98000 },
    { month: 'Apr', revenue: 70000, ai: 120000 },
  ];

  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-700">
      {/* Hero Prediction Section */}
      <div className="relative group overflow-hidden bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl shadow-indigo-200">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/20 rounded-full blur-[80px] -ml-32 -mb-32"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/10 mb-6">
              <Sparkles size={14} className="text-indigo-400" />
              <span className="text-[10px] font-black uppercase tracking-widest text-indigo-200">AiNabi Predictive Core</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black tracking-tighter leading-tight mb-4">
              {lang === 'kg' ? 'Келечекти бүгүн көрүңүз' : (lang === 'ru' ? 'Увидьте будущее сегодня' : 'See the Future Today')}
            </h2>
            <p className="text-slate-400 font-bold text-lg leading-relaxed">
              {lang === 'kg' ? 'AI алгоритмдери кийинки 6 айда кирешеңиздин 45% га өсүшүн болжолдоодо.' : 'AI предсказывает рост вашей выручки на 45% в ближайшие 6 месяцев.'}
            </p>
          </div>
          <div className="flex flex-col items-center">
             <div className="text-7xl font-black text-indigo-400 tracking-tighter mb-2">+45%</div>
             <div className="text-xs font-black uppercase tracking-widest text-slate-500">Growth Forecast</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Market Pulse */}
        <div className="lg:col-span-2 bg-white/50 backdrop-blur-xl border border-white p-8 rounded-[3rem] shadow-sm">
           <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-black tracking-tight text-slate-900 flex items-center gap-3">
                 <Brain className="text-indigo-600" /> Revenue Simulation v2.0
              </h3>
              <button 
                onClick={() => setIsSimulating(true)}
                className="px-6 py-2 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-xl shadow-indigo-100 hover:scale-105 transition-all"
              >
                {isSimulating ? 'Simulating...' : 'Run Simulation'}
              </button>
           </div>
           <div className="h-80 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={simulationData}>
                 <defs>
                   <linearGradient id="aiColor" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                 <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 900}} />
                 <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 900}} />
                 <Tooltip contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.1)' }} />
                 <Area type="monotone" dataKey="revenue" stroke="#cbd5e1" strokeWidth={3} fill="transparent" strokeDasharray="5 5" />
                 <Area type="monotone" dataKey="ai" stroke="#6366f1" strokeWidth={5} fill="url(#aiColor)" />
               </AreaChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Neural Tasks */}
        <div className="space-y-6">
           <div className="bg-indigo-600 p-8 rounded-[3rem] text-white shadow-2xl shadow-indigo-100">
              <Zap className="mb-4 text-indigo-200" />
              <h4 className="text-lg font-black mb-2">Neural Recommendation</h4>
              <p className="text-indigo-100 text-sm font-bold leading-relaxed mb-6">
                Skyline Tech компаниясына бүгүн кечки саат 18:00дө чалыңыз. Алардын бюджети жаңы эле бекитилди.
              </p>
              <button className="w-full py-3 bg-white text-indigo-600 rounded-2xl font-black text-xs uppercase tracking-widest">Execute Action</button>
           </div>
           
           <div className="bg-white p-8 rounded-[3rem] border border-slate-100">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Lead Readiness</h4>
              <div className="space-y-6">
                {[
                  { name: 'Asan A.', score: 98, trend: 'up' },
                  { name: 'Bermet S.', score: 72, trend: 'up' },
                  { name: 'Janar B.', score: 45, trend: 'down' }
                ].map((lead, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center font-black text-xs">{lead.name[0]}</div>
                      <span className="font-bold text-slate-800">{lead.name}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full ${lead.score > 80 ? 'bg-indigo-500' : 'bg-amber-500'} rounded-full`} style={{ width: `${lead.score}%` }}></div>
                      </div>
                      <span className="text-xs font-black text-slate-400">{lead.score}%</span>
                    </div>
                  </div>
                ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default FutureVision;

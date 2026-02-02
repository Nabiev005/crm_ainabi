
import React from 'react';
import { Lead } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, Users, DollarSign, Target } from 'lucide-react';
import { translations, Language } from '../i18n';

interface DashboardProps {
  leads: Lead[];
  lang: Language;
}

const StatCard = ({ title, value, icon: Icon, trend, color }: any) => (
  <div className="bg-white p-5 lg:p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300">
    <div className="flex justify-between items-center mb-4">
      <div className={`p-3 rounded-xl ${color} text-white shadow-sm`}>
        <Icon size={20} />
      </div>
      <span className={`text-[10px] font-black px-2 py-1 rounded-lg ${trend > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
        {trend > 0 ? '+' : ''}{trend}%
      </span>
    </div>
    <h3 className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{title}</h3>
    <p className="text-2xl font-black mt-1 text-slate-900 tracking-tight">{value}</p>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ leads, lang }) => {
  const t = translations[lang];
  const totalValue = leads.reduce((acc, curr) => acc + curr.value, 0);
  const chartData = [
    { name: '01', value: 4000 }, { name: '02', value: 3000 }, { name: '03', value: 5000 },
    { name: '04', value: 2780 }, { name: '05', value: 1890 }, { name: '06', value: 2390 },
    { name: '07', value: 3490 },
  ];

  return (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatCard title={t.totalLeads} value={leads.length} icon={Users} trend={12} color="bg-indigo-600" />
        <StatCard title={t.pipelineValue} value={`$${totalValue.toLocaleString()}`} icon={DollarSign} trend={8} color="bg-indigo-600" />
        <StatCard title={t.conversionRate} value="24%" icon={Target} trend={-2} color="bg-indigo-600" />
        <StatCard title={t.activeProjects} value="18" icon={TrendingUp} trend={15} color="bg-indigo-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <div className="bg-white p-6 lg:p-8 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-sm font-black mb-6 tracking-widest uppercase text-slate-400">Sales Trend</h3>
          <div className="h-64 lg:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px', fontWeight: 700 }}
                />
                <Area type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 lg:p-8 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-sm font-black mb-6 tracking-widest uppercase text-slate-400">Value by Client</h3>
          <div className="h-64 lg:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leads.map(l => ({ name: l.name.split(' ')[0], value: l.value }))}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px', fontWeight: 700 }}
                />
                <Bar dataKey="value" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

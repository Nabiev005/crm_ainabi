
import React from 'react';
import { Lead, LeadStatus } from '../types';
import { translations, Language } from '../i18n';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

interface AnalyticsViewProps {
  leads: Lead[];
  lang: Language;
}

const AnalyticsView: React.FC<AnalyticsViewProps> = ({ leads, lang }) => {
  const t = translations[lang];

  const sourceData = leads.reduce((acc: any[], lead) => {
    const existing = acc.find(i => i.name === lead.source);
    if (existing) existing.value += lead.value;
    else acc.push({ name: lead.source, value: lead.value });
    return acc;
  }, []);

  const statusData = [
    { name: t.newLead, value: leads.filter(l => l.status === LeadStatus.NEW).length },
    { name: t.qualified, value: leads.filter(l => l.status === LeadStatus.QUALIFIED).length },
    { name: t.won, value: leads.filter(l => l.status === LeadStatus.WON).length },
  ];

  const COLORS = ['#6366f1', '#8b5cf6', '#d946ef', '#ec4899', '#f43f5e'];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100">
          <h3 className="text-xl font-black mb-8 tracking-tight text-slate-800">{t.revenueBySource}</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', fontWeight: 700 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100">
          <h3 className="text-xl font-black mb-8 tracking-tight text-slate-800">Deal Velocity Radar</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={statusData}>
                <PolarGrid stroke="#f1f5f9" />
                <PolarAngleAxis dataKey="name" tick={{fill: '#94a3b8', fontWeight: 700, fontSize: 10}} />
                <PolarRadiusAxis />
                <Radar name="Leads" dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100">
        <h3 className="text-xl font-black mb-10 tracking-tight text-slate-800">{t.conversionFunnel}</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart layout="vertical" data={statusData} margin={{ left: 40, right: 40 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#6366f1', fontWeight: 900, fontSize: 12}} />
              <Tooltip 
                cursor={{fill: 'transparent'}}
                contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', fontWeight: 700 }}
              />
              <Bar dataKey="value" fill="#6366f1" radius={[0, 15, 15, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsView;


import React, { useState } from 'react';
import { Lead, LeadStatus } from '../types';
// Fixed: Added Target to the lucide-react import
import { Search, Plus, LayoutGrid, List, Sparkles, X, Trash2, ChevronRight, DollarSign, Globe, ExternalLink, Loader2, Target } from 'lucide-react';
import { analyzeLeadWithAI, researchCompanyWithSearch } from '../services/geminiService';
import { translations, Language } from '../i18n';

interface LeadsListProps {
  leads: Lead[];
  setLeads: React.Dispatch<React.SetStateAction<Lead[]>>;
  lang: Language;
}

const LeadsList: React.FC<LeadsListProps> = ({ leads, setLeads, lang }) => {
  const t = translations[lang];
  const [searchTerm, setSearchTerm] = useState('');
  const [viewType, setViewType] = useState<'list' | 'board'>('list');
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [marketIntel, setMarketIntel] = useState<any>(null);
  const [isResearching, setIsResearching] = useState(false);

  const [newLeadData, setNewLeadData] = useState({ name: '', company: '', value: 0, email: '', description: '' });

  const filteredLeads = leads.filter(lead => 
    lead.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    lead.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAIAnalysis = async (lead: Lead) => {
    setSelectedLead(lead);
    setMarketIntel(null);
    setIsAnalyzing(true);
    const result = await analyzeLeadWithAI(lead, lang);
    setAiAnalysis(result);
    setIsAnalyzing(false);
  };

  const handleMarketResearch = async (company: string) => {
    setIsResearching(true);
    const result = await researchCompanyWithSearch(company, lang);
    setMarketIntel(result);
    setIsResearching(false);
  };

  const handleAddLead = () => {
    if (!newLeadData.name) return;
    const newLead: Lead = {
      id: Math.random().toString(36).substr(2, 9),
      name: newLeadData.name,
      company: newLeadData.company,
      email: newLeadData.email,
      phone: '',
      value: Number(newLeadData.value),
      status: LeadStatus.NEW,
      description: newLeadData.description || 'New lead added manually.',
      createdAt: new Date().toISOString().split('T')[0],
      source: 'Manual'
    };
    setLeads([newLead, ...leads]);
    setIsAdding(false);
    setNewLeadData({ name: '', company: '', value: 0, email: '', description: '' });
  };

  const updateLeadStatus = (id: string, newStatus: LeadStatus) => {
    setLeads(leads.map(l => l.id === id ? { ...l, status: newStatus } : l));
  };

  const deleteLead = (id: string) => {
    setLeads(leads.filter(l => l.id !== id));
  };

  const statuses = [LeadStatus.NEW, LeadStatus.QUALIFIED, LeadStatus.WON];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="relative w-full lg:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder={t.searchLeads}
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 outline-none transition-all font-bold text-sm shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3 w-full lg:w-auto">
          <div className="bg-white border border-slate-200 p-1.5 rounded-2xl flex items-center shadow-sm">
            <button 
              onClick={() => setViewType('list')}
              className={`p-2 rounded-xl transition-all ${viewType === 'list' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <List size={20} />
            </button>
            <button 
              onClick={() => setViewType('board')}
              className={`p-2 rounded-xl transition-all ${viewType === 'board' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <LayoutGrid size={20} />
            </button>
          </div>
          <button 
            onClick={() => setIsAdding(true)}
            className="flex-1 lg:flex-none flex items-center justify-center space-x-2 px-8 py-3 bg-indigo-600 text-white rounded-2xl font-black shadow-2xl shadow-indigo-200 transition-all hover:scale-105 active:scale-95"
          >
            <Plus size={20} />
            <span className="text-sm uppercase tracking-widest">{t.addLead}</span>
          </button>
        </div>
      </div>

      {viewType === 'list' ? (
        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.fullName}</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest hidden md:table-cell">{t.status}</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.value}</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">{t.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex items-center space-x-4">
                        <div className="w-11 h-11 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 font-black text-lg group-hover:bg-indigo-600 group-hover:text-white transition-all">
                          {lead.name[0]}
                        </div>
                        <div>
                          <div className="font-black text-slate-900 text-base">{lead.name}</div>
                          <div className="text-xs text-slate-400 font-bold uppercase tracking-widest">{lead.company}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 hidden md:table-cell">
                      <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter ${
                        lead.status === LeadStatus.WON ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <div className="font-black text-slate-900 text-base">${lead.value.toLocaleString()}</div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button 
                          onClick={() => handleAIAnalysis(lead)} 
                          title="Neural Analysis"
                          className="p-2.5 text-indigo-600 bg-indigo-50 hover:bg-indigo-600 hover:text-white rounded-xl transition-all"
                        >
                          <Sparkles size={18} />
                        </button>
                        <button 
                          onClick={() => deleteLead(lead.id)} 
                          className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 overflow-x-auto pb-6">
          {statuses.map(status => (
            <div key={status} className="flex flex-col space-y-6 min-w-[320px]">
              <div className="flex justify-between items-center px-4">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">{status}</h4>
                <div className="w-8 h-8 flex items-center justify-center bg-white border border-slate-100 rounded-xl text-[10px] font-black text-slate-900 shadow-sm">
                  {filteredLeads.filter(l => l.status === status).length}
                </div>
              </div>
              <div className="space-y-4">
                {filteredLeads.filter(l => l.status === status).map(lead => (
                  <div key={lead.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-all group">
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 font-black text-xl group-hover:scale-110 transition-transform">
                        {lead.name[0]}
                      </div>
                      <div className="flex space-x-1">
                        <button onClick={() => handleAIAnalysis(lead)} className="p-2 text-slate-300 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                          <Sparkles size={18} />
                        </button>
                      </div>
                    </div>
                    <div className="font-black text-slate-900 text-lg mb-1">{lead.name}</div>
                    <div className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-6">{lead.company}</div>
                    <div className="flex justify-between items-center pt-6 border-t border-slate-50">
                      <div className="flex items-center text-indigo-600 font-black text-base">
                        <DollarSign size={16} /> {lead.value.toLocaleString()}
                      </div>
                      <div className="px-2 py-1 bg-slate-50 rounded-lg text-[10px] text-slate-400 font-black uppercase tracking-tighter">{lead.createdAt}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* AI Analysis & Market Intelligence Modal */}
      {selectedLead && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xl z-[100] flex items-center justify-center p-4 animate-in fade-in duration-500">
          <div className="bg-white rounded-[3rem] w-full max-w-3xl overflow-hidden shadow-2xl border border-white flex flex-col max-h-[90vh]">
            <div className="p-8 bg-slate-900 text-white flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-indigo-600 rounded-2xl shadow-xl shadow-indigo-600/30">
                  <Sparkles size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-black tracking-tight">{selectedLead.name}</h2>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">{selectedLead.company}</p>
                </div>
              </div>
              <button onClick={() => {setSelectedLead(null); setMarketIntel(null);}} className="p-3 hover:bg-white/10 rounded-2xl transition-all"><X size={24} /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
              {isAnalyzing ? (
                <div className="flex flex-col items-center justify-center py-20 space-y-6">
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin"></div>
                    <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-600" size={24} />
                  </div>
                  <p className="text-indigo-600 font-black uppercase tracking-widest text-sm animate-pulse">{t.aiThinking}</p>
                </div>
              ) : aiAnalysis ? (
                <div className="space-y-8 animate-in zoom-in-95 duration-500">
                  {/* Neural Scores */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col items-center text-center">
                      <div className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest">{t.winProb}</div>
                      <div className="text-5xl font-black text-indigo-600 tracking-tighter mb-2">{aiAnalysis.winProbability}%</div>
                      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-600" style={{ width: `${aiAnalysis.winProbability}%` }}></div>
                      </div>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col items-center text-center">
                      <div className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest">{t.suggestedTone}</div>
                      <div className="text-2xl font-black text-slate-900 tracking-tight flex-1 flex items-center">{aiAnalysis.suggestedTone}</div>
                    </div>
                    <div className="p-6 bg-indigo-600 rounded-3xl text-white flex flex-col items-center text-center shadow-xl shadow-indigo-200">
                      <div className="text-[10px] font-black text-indigo-200 uppercase mb-4 tracking-widest">Growth Index</div>
                      <div className="text-4xl font-black tracking-tighter flex-1 flex items-center">A++</div>
                    </div>
                  </div>

                  {/* Strategic Insight */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <Target size={14} className="text-indigo-600" /> Strategic Intelligence
                    </h3>
                    <div className="p-6 bg-indigo-50/50 rounded-3xl border border-indigo-100 font-bold text-slate-800 leading-relaxed italic">
                      "{aiAnalysis.strategicInsight}"
                    </div>
                  </div>

                  {/* Market Intelligence Feature */}
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <div className="flex justify-between items-center">
                      <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <Globe size={14} className="text-indigo-600" /> Market Intelligence (Live)
                      </h3>
                      {!marketIntel && !isResearching && (
                        <button 
                          onClick={() => handleMarketResearch(selectedLead.company)}
                          className="text-[10px] font-black uppercase text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-600 hover:text-white transition-all"
                        >
                          Perform Deep Research
                        </button>
                      )}
                    </div>

                    {isResearching ? (
                      <div className="flex items-center space-x-3 p-6 bg-slate-50 rounded-3xl">
                        <Loader2 className="animate-spin text-indigo-600" size={20} />
                        <span className="text-sm font-black text-slate-500 uppercase tracking-widest">Scanning global markets...</span>
                      </div>
                    ) : marketIntel ? (
                      <div className="space-y-6 animate-in slide-in-from-top-4 duration-500">
                        <div className="p-6 bg-white border-2 border-slate-100 rounded-3xl text-sm leading-relaxed font-medium text-slate-700">
                          {marketIntel.text}
                        </div>
                        {marketIntel.sources && marketIntel.sources.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                             {marketIntel.sources.map((chunk: any, i: number) => (
                               <a 
                                 key={i} 
                                 href={chunk.web?.uri} 
                                 target="_blank" 
                                 className="flex items-center space-x-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-[10px] font-bold text-slate-600 transition-all"
                               >
                                 <ExternalLink size={10} />
                                 <span className="truncate max-w-[150px]">{chunk.web?.title || 'Source'}</span>
                               </a>
                             ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="p-10 border-2 border-dashed border-slate-100 rounded-[3rem] text-center">
                         <Globe className="mx-auto text-slate-200 mb-4" size={32} />
                         <p className="text-xs font-black text-slate-300 uppercase tracking-widest">No market data loaded</p>
                      </div>
                    )}
                  </div>

                  {/* Next Action */}
                  <div className="pt-6 border-t border-slate-100">
                    <div className="text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">{t.nextAction}</div>
                    <div className="flex items-center justify-between p-6 bg-slate-900 rounded-3xl shadow-2xl">
                      <div className="text-white font-black text-lg">{aiAnalysis.nextAction}</div>
                      <button className="px-6 py-2 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-500 transition-all">Schedule</button>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}

      {/* Add Lead Modal preserved */}
      {isAdding && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] w-full max-w-lg overflow-hidden shadow-2xl border border-white">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">{t.addLead}</h2>
              <button onClick={() => setIsAdding(false)} className="p-3 hover:bg-slate-100 rounded-2xl transition-colors"><X size={24} className="text-slate-400" /></button>
            </div>
            <div className="p-8 space-y-6">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">{t.fullName}</label>
                <input type="text" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl mt-2 font-bold focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all" value={newLeadData.name} onChange={(e) => setNewLeadData({...newLeadData, name: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">{t.companyName}</label>
                  <input type="text" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl mt-2 font-bold focus:ring-4 focus:ring-indigo-500/10 outline-none" value={newLeadData.company} onChange={(e) => setNewLeadData({...newLeadData, company: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">{t.value} ($)</label>
                  <input type="number" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl mt-2 font-bold focus:ring-4 focus:ring-indigo-500/10 outline-none" value={newLeadData.value} onChange={(e) => setNewLeadData({...newLeadData, value: Number(e.target.value)})} />
                </div>
              </div>
              <button onClick={handleAddLead} className="w-full py-5 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 shadow-2xl shadow-indigo-200 mt-4 transition-all active:scale-95 uppercase tracking-widest text-sm">Create Lead Account</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeadsList;

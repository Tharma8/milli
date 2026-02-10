
import React, { useEffect, useState } from 'react';
import StatCard from '../components/StatCard';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { getMarketInsights } from '../services/geminiService';
import { AIInsight, Transaction } from '../types';
// Fixed: Added Shield and Database to the imports
import { Info, Sparkles, ExternalLink, Activity, ChevronRight, TrendingUp, Settings, Clock, CheckCircle2, XCircle, ShieldCheck, PieChart as PieIcon, MessageSquare, Download, BarChart3, ArrowUpRight, AlertCircle, ShieldAlert, User, Lock, Layers, Shield, Database } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PLATFORM_CONFIG } from '../config';

const CHART_DATA = [
  { time: '00:00', price: 63840 },
  { time: '04:00', price: 63200 },
  { time: '08:00', price: 64150 },
  { time: '12:00', price: 64800 },
  { time: '16:00', price: 64200 },
  { time: '20:00', price: 65100 },
  { time: '23:59', price: 64950 },
];

const Dashboard: React.FC = () => {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [loadingInsights, setLoadingInsights] = useState(true);
  const [userName, setUserName] = useState('Private Investor');
  const [btcPrice, setBtcPrice] = useState(64950.25);
  const [balance, setBalance] = useState(0);
  const [kycStatus, setKycStatus] = useState('Unverified');
  const navigate = useNavigate();

  useEffect(() => {
    const storedName = localStorage.getItem('mills_btc_user');
    const storedBalance = localStorage.getItem('mills_btc_balance');
    const storedKyc = localStorage.getItem('mills_btc_kyc');
    
    if (storedName) setUserName(storedName);
    if (storedBalance) setBalance(parseFloat(storedBalance));
    if (storedKyc) setKycStatus(storedKyc);

    const fetchInsights = async () => {
      setLoadingInsights(true);
      const dataStr = "Institutional inflows into BTC ETFs increasing. Resistance at 66k. Volume up 15%.";
      const aiResults = await getMarketInsights(dataStr);
      setInsights(aiResults);
      setLoadingInsights(false);
    };

    fetchInsights();

    const priceInterval = setInterval(() => {
      setBtcPrice(prev => prev + (Math.random() * 30 - 15));
    }, 5000);

    return () => clearInterval(priceInterval);
  }, []);

  return (
    <div className="bg-[#fcfdfd] min-h-screen pb-24">
      {/* Account Activation Banner */}
      {balance === 0 && (
        <div className="bg-slate-900 text-white px-6 py-4 flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0 text-xs font-black uppercase tracking-widest sticky top-16 z-40 border-b border-white/10 animate-in slide-in-from-top duration-700">
           <div className="flex items-center space-x-4">
              <ShieldAlert size={18} className="text-amber-500 animate-pulse" />
              <span className="opacity-90">Institutional Node Inactive: Activation deposit of ${PLATFORM_CONFIG.MIN_DEPOSIT_ACTIVATION}.00 required to unlock trade/withdrawal engine.</span>
           </div>
           <button onClick={() => navigate('/deposit')} className="bg-[#12633d] text-white px-6 py-2.5 rounded-xl hover:bg-[#0e4d2f] transition-all shadow-lg shadow-green-900/40">Activate Vault Now</button>
        </div>
      )}

      {/* Header Profile Info */}
      <div className="bg-white border-b border-slate-100 px-6 py-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center">
          <div className="space-y-2">
            <div className="flex items-center space-x-4">
              <h1 className="text-5xl font-black text-slate-900 font-serif-elegant tracking-tight">Portfolio of {userName}</h1>
              <div className={`px-4 py-1.5 rounded-full flex items-center border text-[10px] font-black uppercase tracking-[0.2em] ${
                kycStatus === 'Verified' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-slate-50 text-slate-400 border-slate-200'
              }`}>
                <ShieldCheck size={14} className="mr-2" /> Tier 1: {kycStatus}
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></div>
                <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Global Liquid Index: <span className="text-slate-900 ml-1">${btcPrice.toLocaleString(undefined, {minimumFractionDigits: 2})}</span></p>
              </div>
              <div className="flex items-center space-x-1 text-[11px] font-black text-emerald-600 uppercase">
                 <ArrowUpRight size={14} /> <span>+3.12% / 24h</span>
              </div>
              <div className="h-4 w-px bg-slate-200"></div>
              <span className="text-[10px] font-mono text-slate-400 font-bold">NODE_ID: MS-7724X-UK</span>
            </div>
          </div>
          <div className="mt-8 lg:mt-0 flex items-center gap-4">
             <button 
               onClick={() => navigate('/deposit')}
               className="bg-[#12633d] text-white px-8 py-5 rounded-[1.5rem] font-black uppercase tracking-widest text-xs hover:bg-[#0e4d2f] transition-all shadow-2xl shadow-green-900/10 flex items-center group"
             >
               Funding Center <ChevronRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
             </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-10 grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Statistics Grid */}
        <div className="lg:col-span-3 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StatCard 
              title="Global Asset Valuation" 
              value={`$${balance.toFixed(2)}`} 
              subtitle="Audited Portfolio" 
              type="balance" 
            />
            <StatCard 
              title="Accumulated Yield" 
              value="$0.00" 
              subtitle="Institutional Interest" 
              type="profit" 
              trend={0}
            />
            <StatCard 
              title="Node Bonus Credits" 
              value="$0.00" 
              subtitle="Activation Bonus" 
              type="bonus" 
            />
          </div>

          {/* Main Market Visualization */}
          <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h3 className="text-2xl font-black text-slate-900 font-serif-elegant">Market Sentiment Index</h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Real-time BTC institutional price action</p>
              </div>
              <div className="flex bg-slate-50 p-2 rounded-[1.25rem] border border-slate-100">
                {['1H', '4H', '1D', '1W'].map(t => (
                  <button key={t} className={`px-6 py-2.5 text-[10px] font-black rounded-xl transition-all ${
                    t === '1D' ? 'bg-white shadow-xl text-[#12633d] border border-slate-100' : 'text-slate-400 hover:text-slate-600'
                  }`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-[450px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={CHART_DATA}>
                  <defs>
                    <linearGradient id="colorBtc" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#12633d" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#12633d" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" strokeOpacity={0.5} />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fontSize: 9, fill: '#94a3b8', fontWeight: 'bold'}} dy={15} />
                  <YAxis hide domain={['dataMin - 500', 'dataMax + 500']} />
                  <Tooltip 
                    cursor={{ stroke: '#12633d', strokeWidth: 1, strokeDasharray: '4 4' }}
                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 30px 60px -15px rgb(0 0 0 / 0.15)', padding: '20px' }}
                  />
                  <Area type="monotone" dataKey="price" stroke="#12633d" strokeWidth={4} fillOpacity={1} fill="url(#colorBtc)" animationDuration={2000} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Allocation Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
             <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-10">
                   <h3 className="font-black text-lg flex items-center font-serif-elegant tracking-tight">
                      <PieIcon size={22} className="mr-3 text-[#12633d]" /> Portfolio Allocation
                   </h3>
                   <div className="w-10 h-10 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300"><Layers size={18} /></div>
                </div>
                <div className="space-y-6">
                   {[
                     { name: 'Bitcoin (BTC)', perc: 0, color: 'bg-amber-400' },
                     { name: 'Ethereum (ETH)', perc: 0, color: 'bg-indigo-500' },
                     { name: 'Stablecoins', perc: 100, color: 'bg-emerald-500' }
                   ].map(asset => (
                     <div key={asset.name} className="space-y-2">
                        <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-widest text-slate-400">
                           <span>{asset.name}</span>
                           <span className="text-slate-900">{asset.perc}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-50 rounded-full overflow-hidden">
                           <div className={`h-full ${asset.color}`} style={{ width: `${asset.perc}%` }}></div>
                        </div>
                     </div>
                   ))}
                </div>
                <div className="mt-12 p-6 bg-slate-50 rounded-[1.5rem] border border-slate-100 flex items-center justify-between">
                   <div className="flex items-center space-x-3">
                      <Activity size={18} className="text-[#12633d]" />
                      <span className="text-xs font-black uppercase tracking-widest text-slate-600">Risk Profile</span>
                   </div>
                   <span className="text-xs font-black text-emerald-600 uppercase">Conservatively Hedge</span>
                </div>
             </div>

             <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col justify-between">
                <div>
                  <h3 className="font-black text-lg mb-4 font-serif-elegant tracking-tight">Security Audit History</h3>
                  <p className="text-sm text-slate-400 font-medium leading-relaxed mb-8">Comprehensive ledger of account access and verification attempts.</p>
                </div>
                
                <div className="space-y-4">
                   <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center group cursor-pointer hover:bg-white transition-all">
                      <div className="flex items-center space-x-4">
                         <div className="p-2.5 bg-white rounded-xl shadow-sm"><Shield size={18} className="text-emerald-500" /></div>
                         <div><p className="text-xs font-black text-slate-900">Session Secure</p><p className="text-[10px] font-bold text-slate-400">London, UK • Node Primary</p></div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400">ACTIVE</span>
                   </div>
                   <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center group cursor-pointer hover:bg-white transition-all">
                      <div className="flex items-center space-x-4">
                         <div className="p-2.5 bg-white rounded-xl shadow-sm"><Lock size={18} className="text-amber-500" /></div>
                         <div><p className="text-xs font-black text-slate-900">Enrollment Auth</p><p className="text-[10px] font-bold text-slate-400">IP 192.168.1.1</p></div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400">COMPLETED</span>
                   </div>
                </div>
                <button className="w-full mt-10 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 border-t border-slate-100 pt-6 hover:text-[#12633d] transition-colors">Generate Full Audit Report PDF</button>
             </div>
          </div>
        </div>

        {/* Action Sidebar */}
        <div className="lg:col-span-1 space-y-10">
          {/* AI Sentinel Intelligence */}
          <div className="bg-[#12633d] text-white p-10 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-10">
                <div className="p-4 bg-white/20 rounded-[1.5rem] backdrop-blur-xl border border-white/20 shadow-xl">
                  <Sparkles size={28} className="text-green-300 animate-pulse" />
                </div>
                <div>
                   <h3 className="font-bold text-xl font-serif-elegant">Market Sentinel</h3>
                   <span className="text-[10px] font-black text-green-400/80 uppercase tracking-[0.3em]">AI Intelligence Feed</span>
                </div>
              </div>

              {loadingInsights ? (
                <div className="space-y-6 animate-pulse">
                  {[1, 2].map(i => <div key={i} className="h-32 bg-white/10 rounded-[2rem]"></div>)}
                </div>
              ) : (
                <div className="space-y-10">
                  {insights.map((insight, idx) => (
                    <div key={idx} className="group/item">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-green-300/60">{insight.topic}</span>
                        <div className="flex items-center space-x-2">
                           <div className={`w-1.5 h-1.5 rounded-full ${insight.riskLevel === 'Low' ? 'bg-emerald-400' : 'bg-amber-400'}`}></div>
                           <span className="text-[10px] font-bold text-white/50">{insight.riskLevel} Risk</span>
                        </div>
                      </div>
                      <p className="text-sm font-medium leading-relaxed mb-4 group-hover/item:text-green-100 transition-colors">{insight.summary}</p>
                      <button className="text-[10px] font-black uppercase tracking-[0.1em] text-[#12633d] bg-white px-5 py-3 rounded-2xl shadow-xl hover:scale-105 transition-transform flex items-center">
                        Execute: {insight.action} <ExternalLink size={12} className="ml-2" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-16 pt-10 border-t border-white/10">
                 <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest mb-4">
                    <span className="text-green-300/70">Liquidity Index Score</span>
                    <span className="text-white">78/100 Bullish</span>
                 </div>
                 <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-emerald-500 to-green-300" style={{ width: '78%' }}></div>
                 </div>
              </div>
            </div>
            {/* Design Accents */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-[100px] -mr-40 -mt-40"></div>
          </div>

          {/* Quick Hub Hub */}
          <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100">
            <h3 className="font-black mb-10 flex items-center text-lg font-serif-elegant tracking-tight">
              <Info size={22} className="mr-3 text-[#12633d]" /> Operation Control
            </h3>
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: 'Deposit', icon: <TrendingUp size={20} />, path: '/deposit', active: true, color: 'text-emerald-600 bg-emerald-50' },
                { label: 'Withdraw', icon: <ExternalLink size={20} />, path: '/withdraw', active: balance > 0, color: 'text-blue-600 bg-blue-50' },
                { label: 'Trade', icon: <Activity size={20} />, path: '/trade', active: balance > 0, color: 'text-rose-600 bg-rose-50' },
                { label: 'Support', icon: <MessageSquare size={20} />, path: '#', active: true, color: 'text-slate-600 bg-slate-50' }
              ].map(action => (
                <button 
                  key={action.label}
                  disabled={!action.active}
                  onClick={() => action.active && navigate(action.path)}
                  className={`flex flex-col items-center justify-center p-8 rounded-[2rem] border transition-all group relative overflow-hidden ${
                    action.active 
                      ? 'border-slate-100 hover:border-[#12633d] hover:shadow-2xl hover:shadow-[#12633d]/5 bg-white' 
                      : 'bg-slate-50 border-transparent opacity-40'
                  }`}
                >
                  <div className={`p-4 rounded-2xl mb-4 ${action.color} group-hover:scale-110 transition-transform`}>
                    {action.icon}
                  </div>
                  <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{action.label}</span>
                  {!action.active && (
                    <div className="absolute top-3 right-3 text-slate-400"><Lock size={12} /></div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Concierge Widget */}
          <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 flex items-center justify-between group cursor-pointer hover:border-[#12633d]/40 transition-all">
             <div className="flex items-center space-x-5">
                <div className="p-4 bg-emerald-50 rounded-[1.25rem] text-emerald-600 group-hover:bg-[#12633d] group-hover:text-white transition-all shadow-sm">
                   <MessageSquare size={24} />
                </div>
                <div>
                   <p className="text-sm font-black text-slate-900">Institutional Concierge</p>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Available 24/7 Premium</p>
                </div>
             </div>
             <div className="p-2.5 rounded-xl bg-slate-50 text-slate-400 group-hover:translate-x-1 transition-transform">
                <ChevronRight size={18} />
             </div>
          </div>

          {/* Node Infrastructure */}
          <div className="p-6 bg-slate-900 rounded-[2.5rem] flex items-center justify-between shadow-2xl relative overflow-hidden">
             <div className="flex flex-col relative z-10">
                <span className="text-[8px] font-black uppercase tracking-[0.4em] text-slate-500 mb-1">Blockchain Node Hub</span>
                <span className="text-[10px] font-mono text-emerald-400 font-bold truncate max-w-[120px]">{PLATFORM_CONFIG.MASTER_BTC_ADDRESS}</span>
             </div>
             <div className="flex items-center space-x-2 relative z-10">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></div>
                <span className="text-[9px] font-black text-white uppercase tracking-widest">Live Syncing</span>
             </div>
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <Database size={48} className="text-white" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

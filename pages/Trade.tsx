
import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { Search, ChevronDown, Lock, Info, AlertTriangle, TrendingUp, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Trade: React.FC = () => {
  const [selectedAsset, setSelectedAsset] = useState('BTC');
  const [balance, setBalance] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const storedBalance = localStorage.getItem('mills_btc_balance');
    if (storedBalance) setBalance(parseFloat(storedBalance));
  }, []);

  const isLocked = balance <= 0;

  return (
    <div className="bg-[#0f172a] min-h-screen text-slate-300 p-4 lg:p-8 relative">
      {/* Locked State Overlay */}
      {isLocked && (
        <div className="absolute inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-slate-900/40 p-6">
          <div className="max-w-md w-full bg-white rounded-[2rem] p-10 shadow-2xl text-center border border-slate-100 animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-amber-50 rounded-3xl flex items-center justify-center text-amber-600 mx-auto mb-8 shadow-inner">
               <AlertTriangle size={40} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 font-serif-elegant">Trade Engine Locked</h2>
            <p className="text-sm text-slate-500 mb-8 leading-relaxed">
              To prevent fraudulent institutional activity, the MILLS BTC trade engine remains locked until a minimum verification deposit of <span className="font-bold text-slate-800">$500.00</span> is processed.
            </p>
            <div className="space-y-4">
               <button 
                 onClick={() => navigate('/deposit')}
                 className="w-full bg-[#12633d] text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-[#0e4d2f] transition-all shadow-xl shadow-green-900/10"
               >
                 Authorize & Fund Vault
               </button>
               <button 
                 onClick={() => navigate('/dashboard')}
                 className="w-full text-slate-400 py-3 text-[10px] font-bold uppercase hover:text-slate-600 transition-colors"
               >
                 Return to Portfolio
               </button>
            </div>
            <p className="mt-8 text-[9px] text-slate-400 font-bold uppercase tracking-[0.2em] flex items-center justify-center">
               <Lock size={12} className="mr-2" /> Audited Security v2.1
            </p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        {/* Market List */}
        <div className="lg:w-1/4 space-y-6">
          <div className="bg-slate-800/50 rounded-3xl p-6 border border-slate-700/50">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-6 flex items-center">
               <TrendingUp size={14} className="mr-2" /> Global Markets
            </h3>
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full bg-slate-900/50 border border-slate-700 rounded-2xl py-3 pl-11 pr-4 text-xs focus:outline-none focus:ring-2 focus:ring-[#12633d]/50 transition-all"
              />
            </div>
            <div className="space-y-2 overflow-y-auto max-h-[600px] pr-2 custom-scrollbar">
              {[
                { s: 'BTC', n: 'Bitcoin', p: '64,120', c: '+2.4%' },
                { s: 'ETH', n: 'Ethereum', p: '3,450', c: '-1.1%' },
                { s: 'SOL', n: 'Solana', p: '145.8', c: '+8.2%' },
              ].map(asset => (
                <div 
                  key={asset.s} 
                  onClick={() => setSelectedAsset(asset.s)}
                  className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all border ${
                    selectedAsset === asset.s ? 'bg-[#12633d] border-green-400 shadow-lg text-white' : 'bg-slate-900/30 border-slate-800 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs ${selectedAsset === asset.s ? 'bg-white/10' : 'bg-slate-800'}`}>
                      {asset.s.charAt(0)}
                    </div>
                    <div>
                      <p className="font-black text-sm">{asset.s}</p>
                      <p className={`text-[10px] font-bold ${selectedAsset === asset.s ? 'text-green-100' : 'text-slate-500'}`}>{asset.n}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-xs">${asset.p}</p>
                    <p className={`text-[9px] font-bold ${asset.c.startsWith('+') ? 'text-green-400' : 'text-red-400'} ${selectedAsset === asset.s && 'text-white'}`}>
                      {asset.c}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trade Area */}
        <div className="lg:w-3/4 space-y-8">
           <div className="bg-slate-800/30 rounded-[2.5rem] p-8 border border-slate-700/50 flex flex-col h-[500px]">
              <div className="flex justify-between items-start mb-8">
                 <div className="flex items-center space-x-6">
                    <div>
                       <h2 className="text-3xl font-black flex items-center text-white">{selectedAsset}/USDT <ChevronDown size={24} className="ml-3 text-slate-500" /></h2>
                       <div className="flex items-center space-x-3 mt-2">
                          <span className="text-xs font-bold text-green-400 flex items-center"><TrendingUp size={14} className="mr-1" /> +2.45% Today</span>
                          <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-slate-400 font-bold uppercase">Institutional Index</span>
                       </div>
                    </div>
                 </div>
                 <div className="flex space-x-8 text-right">
                    <div><p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">24h High</p><p className="text-sm font-black text-white">$65,240.00</p></div>
                    <div><p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">24h Volume</p><p className="text-sm font-black text-white">42.8B</p></div>
                 </div>
              </div>
              <div className="flex-grow flex items-center justify-center bg-slate-900/50 rounded-[2rem] border border-slate-800 text-slate-700 italic font-serif-elegant text-xl">
                 Live Liquidity Visualization System Active
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-800/30 p-8 rounded-[2.5rem] border border-slate-700/50">
                 <div className="flex justify-between items-center mb-8">
                    <h3 className="font-black text-xs uppercase tracking-[0.2em] text-green-500">Acquisition Profile</h3>
                    <span className="text-[10px] text-slate-500 font-bold">Avail: 0.00 USDT</span>
                 </div>
                 <div className="space-y-4">
                    <div className="relative">
                       <input disabled className="w-full bg-slate-900 border border-slate-700 rounded-2xl py-4 px-5 text-sm font-black outline-none" defaultValue="64120.50" />
                       <span className="absolute right-5 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-500">USDT</span>
                    </div>
                    <button disabled className="w-full bg-[#12633d] text-white py-5 rounded-[1.5rem] font-black uppercase tracking-widest text-xs opacity-50">
                       Insufficient Liquid Reserves
                    </button>
                 </div>
              </div>

              <div className="bg-slate-800/30 p-8 rounded-[2.5rem] border border-slate-700/50">
                 <div className="flex justify-between items-center mb-8">
                    <h3 className="font-black text-xs uppercase tracking-[0.2em] text-red-500">Liquidation Profile</h3>
                    <span className="text-[10px] text-slate-500 font-bold">Avail: 0.00 {selectedAsset}</span>
                 </div>
                 <div className="space-y-4">
                    <div className="relative">
                       <input disabled className="w-full bg-slate-900 border border-slate-700 rounded-2xl py-4 px-5 text-sm font-black outline-none" defaultValue="64120.50" />
                       <span className="absolute right-5 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-500">USDT</span>
                    </div>
                    <button disabled className="w-full bg-slate-700 text-slate-400 py-5 rounded-[1.5rem] font-black uppercase tracking-widest text-xs">
                       Asset Node Deactivated
                    </button>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Trade;

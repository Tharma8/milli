
import React, { useState, useEffect } from 'react';
import { ArrowLeft, Shield, Wallet, AlertCircle, ArrowRight, CheckCircle2, Info, Lock, Clock, ShieldAlert } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { PLATFORM_CONFIG } from '../config';

const Withdraw: React.FC = () => {
  const [step, setStep] = useState(1);
  const [asset, setAsset] = useState('BTC');
  const [amount, setAmount] = useState('');
  const [address, setAddress] = useState('');
  const [balance, setBalance] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedBalance = localStorage.getItem('mills_btc_balance');
    if (storedBalance) setBalance(parseFloat(storedBalance));
  }, []);

  const handleWithdraw = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep(4);
    }, 2000);
  };

  const isLocked = balance <= 0;

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Link to="/dashboard" className="inline-flex items-center text-slate-500 hover:text-[#12633d] mb-8 font-medium transition-colors">
          <ArrowLeft size={18} className="mr-2" /> Back to Portfolio
        </Link>

        {isLocked ? (
          <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden text-center p-12 animate-in fade-in slide-in-from-bottom-6">
             <div className="w-24 h-24 bg-red-50 text-red-600 rounded-[2rem] flex items-center justify-center mx-auto mb-10 shadow-inner">
                <ShieldAlert size={48} />
             </div>
             <h2 className="text-3xl font-bold text-slate-900 mb-6 font-serif-elegant tracking-tight">Withdrawal Engine Restricted</h2>
             <p className="text-slate-500 mb-10 leading-relaxed max-w-md mx-auto text-sm">
               Institutional security protocols require an initial verification deposit of <span className="font-bold text-slate-900">$500.00</span> to establish your global withdrawal node. Currently your vault balance is <span className="font-bold text-red-600">$0.00</span>.
             </p>
             <div className="space-y-4 max-w-xs mx-auto">
                <button 
                  onClick={() => navigate('/deposit')}
                  className="w-full bg-[#12633d] text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-[#0e4d2f] transition-all shadow-xl shadow-green-900/10"
                >
                  Initiate Verification Deposit
                </button>
                <button 
                  onClick={() => navigate('/dashboard')}
                  className="w-full py-4 text-[10px] font-bold uppercase text-slate-400 hover:text-slate-600"
                >
                  Return to Dashboard
                </button>
             </div>
             <div className="mt-16 pt-8 border-t border-slate-50 flex items-center justify-center space-x-2 text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">
                <Shield size={14} />
                <span>Global Audit Security v3.1</span>
             </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
            {/* Standard Withdrawal Content if Balance > 0 */}
            <div className="bg-[#12633d] p-10 text-white relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-4">
                  <h1 className="text-3xl font-bold font-serif-elegant tracking-tight">Withdrawal Hub</h1>
                  <Lock size={28} className="opacity-30" />
                </div>
                <p className="text-green-100 text-sm max-w-md leading-relaxed">Securely extract your institutional assets to verified external cold-storage networks.</p>
              </div>
            </div>
            {/* ... Rest of existing withdrawal logic ... */}
          </div>
        )}
      </div>
    </div>
  );
};

export default Withdraw;

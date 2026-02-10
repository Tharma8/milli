
import React, { useState } from 'react';
import { Copy, Check, Upload, AlertCircle, ArrowLeft, Shield, Wallet, CreditCard } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { PLATFORM_CONFIG } from '../config';

const Deposit: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [step, setStep] = useState(1);
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Uses the address from the global config file
  const btcAddress = PLATFORM_CONFIG.MASTER_BTC_ADDRESS;
  const navigate = useNavigate();

  const handleCopy = () => {
    navigator.clipboard.writeText(btcAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmitProof = () => {
    setIsSubmitting(true);
    // Simulate upload
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Proof of payment submitted successfully! Your deposit is now pending verification.");
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Link to="/dashboard" className="inline-flex items-center text-gray-500 hover:text-[#12633d] mb-8 font-medium transition-colors">
          <ArrowLeft size={18} className="mr-2" /> Back to Dashboard
        </Link>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-[#12633d] p-8 text-white">
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-2xl font-bold">Deposit Funds</h1>
              <Shield size={24} className="opacity-50" />
            </div>
            <p className="text-green-100 text-sm">Follow the instructions below to fund your MILLS BTC account via Secure Transfer.</p>
          </div>

          <div className="p-8">
            {/* Progress Bar */}
            <div className="flex items-center mb-10">
              {[1, 2, 3].map((s) => (
                <React.Fragment key={s}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                    step >= s ? 'bg-[#12633d] text-white' : 'bg-gray-100 text-gray-400'
                  }`}>
                    {s}
                  </div>
                  {s < 3 && <div className={`flex-grow h-1 mx-2 rounded ${step > s ? 'bg-[#12633d]' : 'bg-gray-100'}`}></div>}
                </React.Fragment>
              ))}
            </div>

            {/* Step 1: Network Selection */}
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                <h3 className="text-lg font-bold">Step 1: Select Deposit Method</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 rounded-2xl border-2 border-[#12633d] bg-green-50/50 flex flex-col items-center text-center">
                    <div className="p-3 bg-white rounded-xl shadow-sm mb-4"><Wallet className="text-[#12633d]" /></div>
                    <p className="font-bold">Bitcoin (BTC)</p>
                    <p className="text-xs text-gray-500 mt-1">Network: BTC (Mainnet)</p>
                  </div>
                  <div className="p-6 rounded-2xl border-2 border-gray-100 hover:border-gray-200 opacity-50 cursor-not-allowed flex flex-col items-center text-center">
                    <div className="p-3 bg-white rounded-xl shadow-sm mb-4"><CreditCard className="text-gray-400" /></div>
                    <p className="font-bold text-gray-400">Credit Card</p>
                    <p className="text-xs text-gray-300 mt-1">Available for Tier 3 Users</p>
                  </div>
                </div>
                <button 
                  onClick={() => setStep(2)}
                  className="w-full bg-[#12633d] text-white py-4 rounded-xl font-bold hover:bg-[#0e4d2f] transition-all"
                >
                  Continue to Address
                </button>
              </div>
            )}

            {/* Step 2: Address Display */}
            {step === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                <div className="flex justify-between items-center">
                   <h3 className="text-lg font-bold">Step 2: Transfer Funds</h3>
                   <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded">Secure Gateway</span>
                </div>
                <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex items-start space-x-3">
                  <AlertCircle size={20} className="text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-800 leading-relaxed">
                    Only send <span className="font-bold">Bitcoin (BTC)</span> to this address. Ensure you use the native BTC network to avoid loss of funds.
                  </p>
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-semibold text-gray-600">Our Official Wallet Address</label>
                  <div className="flex p-1 bg-gray-50 border border-gray-200 rounded-xl overflow-hidden shadow-inner">
                    <code className="flex-grow px-4 py-3 text-sm text-[#12633d] font-mono truncate">{btcAddress}</code>
                    <button 
                      onClick={handleCopy}
                      className={`px-6 rounded-lg font-bold flex items-center justify-center transition-all ${
                        copied ? 'bg-green-500 text-white' : 'bg-[#12633d] text-white hover:bg-[#0e4d2f]'
                      }`}
                    >
                      {copied ? <Check size={18} /> : <Copy size={18} />}
                    </button>
                  </div>
                </div>

                <div className="flex justify-center py-6">
                  <div className="p-4 bg-white border-2 border-dashed border-gray-200 rounded-3xl">
                    {/* Placeholder for QR - In a real app we'd use a QR generator lib */}
                    <div className="w-48 h-48 bg-gray-50 rounded-2xl flex flex-col items-center justify-center text-gray-400 font-serif-elegant italic border border-gray-100">
                       <Wallet size={48} className="mb-2 opacity-20" />
                       <span className="text-[10px] uppercase tracking-tighter">Scan to Pay</span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button 
                    onClick={() => setStep(1)}
                    className="flex-grow bg-gray-100 text-gray-700 py-4 rounded-xl font-bold hover:bg-gray-200 transition-all"
                  >
                    Back
                  </button>
                  <button 
                    onClick={() => setStep(3)}
                    className="flex-grow bg-[#12633d] text-white py-4 rounded-xl font-bold hover:bg-[#0e4d2f] transition-all shadow-lg shadow-green-900/10"
                  >
                    I Have Transferred
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Proof Upload */}
            {step === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                <h3 className="text-lg font-bold">Step 3: Verification</h3>
                <p className="text-sm text-gray-500">Please provide a screenshot of your transaction confirmation from your wallet or exchange.</p>
                
                <div className="border-2 border-dashed border-gray-200 rounded-3xl p-12 text-center hover:border-[#12633d]/30 transition-colors bg-gray-50/50 group relative overflow-hidden">
                  <input 
                    type="file" 
                    onChange={handleFileUpload} 
                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                  />
                  <div className="flex flex-col items-center">
                    <div className="p-4 bg-white rounded-2xl shadow-sm mb-4 group-hover:scale-110 transition-transform">
                      <Upload className="text-[#12633d]" />
                    </div>
                    {file ? (
                      <div>
                        <p className="font-bold text-[#12633d]">{file.name}</p>
                        <p className="text-xs text-gray-400 mt-1">Ready for submission</p>
                      </div>
                    ) : (
                      <>
                        <p className="font-bold text-gray-900">Drop payment receipt here</p>
                        <p className="text-xs text-gray-400 mt-1">PNG or JPG preferred</p>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button 
                    onClick={() => setStep(2)}
                    className="flex-grow bg-gray-100 text-gray-700 py-4 rounded-xl font-bold hover:bg-gray-200 transition-all"
                  >
                    Back
                  </button>
                  <button 
                    disabled={!file || isSubmitting}
                    onClick={handleSubmitProof}
                    className="flex-grow bg-[#12633d] text-white py-4 rounded-xl font-bold hover:bg-[#0e4d2f] transition-all disabled:opacity-50 flex items-center justify-center shadow-lg shadow-green-900/10"
                  >
                    {isSubmitting ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : 'Confirm Deposit'}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="bg-gray-50 p-6 border-t border-gray-100 flex items-center justify-between">
            <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Secure SSL Encryption</p>
            <Shield size={16} className="text-gray-300" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Deposit;

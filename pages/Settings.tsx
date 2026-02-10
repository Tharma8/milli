
import React, { useState, useEffect } from 'react';
// Fixed: Added ShieldCheck and Settings as SettingsIcon to the imports
import { User, Mail, Shield, Bell, Globe, ArrowLeft, Check, AlertCircle, Lock, Smartphone, ChevronRight, FileCheck, Upload, ShieldCheck, Settings as SettingsIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PLATFORM_CONFIG } from '../config';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [kycStatus, setKycStatus] = useState('Unverified');

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    currency: 'USD',
    twoFactor: true,
  });

  useEffect(() => {
    const storedName = localStorage.getItem('mills_btc_user') || PLATFORM_CONFIG.DEFAULT_USER_NAME;
    const storedEmail = localStorage.getItem('mills_btc_email') || '';
    const storedKyc = localStorage.getItem('mills_btc_kyc') || 'Unverified';
    
    setFormData(prev => ({ ...prev, name: storedName, email: storedEmail }));
    setKycStatus(storedKyc);
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Save to local storage for persistence across the app
    localStorage.setItem('mills_btc_user', formData.name);
    localStorage.setItem('mills_btc_email', formData.email);

    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
      // Trigger a refresh event so the Layout component updates if needed
      window.dispatchEvent(new Event('storage'));
    }, 1500);
  };

  const handleVerify = () => {
    setIsSaving(true);
    setTimeout(() => {
      localStorage.setItem('mills_btc_kyc', 'Pending');
      setKycStatus('Pending');
      setIsSaving(false);
      alert("Documents submitted for institutional review. This process typically takes 12-24 hours.");
    }, 2000);
  };

  const tabs = [
    { id: 'profile', name: 'Profile Information', icon: <User size={18} /> },
    { id: 'security', name: 'Security & Verification', icon: <Shield size={18} /> },
    { id: 'preferences', name: 'Market Preferences', icon: <Globe size={18} /> },
    { id: 'notifications', name: 'Audit Notifications', icon: <Bell size={18} /> },
  ];

  return (
    <div className="bg-[#fcfdfd] min-h-screen py-12 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <Link to="/dashboard" className="inline-flex items-center text-slate-400 hover:text-[#12633d] mb-4 font-bold text-xs uppercase tracking-widest transition-colors">
              <ArrowLeft size={16} className="mr-2" /> Return to Portfolio
            </Link>
            <h1 className="text-5xl font-black text-slate-900 font-serif-elegant tracking-tight">Account Configuration</h1>
          </div>
          {showSuccess && (
            <div className="bg-emerald-50 border border-emerald-100 text-emerald-700 px-6 py-3 rounded-[1.25rem] flex items-center font-bold text-xs animate-in fade-in slide-in-from-top-2 shadow-xl shadow-emerald-900/5">
              <Check size={18} className="mr-2" /> Global node settings updated successfully
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Settings Navigation */}
          <div className="lg:col-span-1 space-y-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl transition-all font-black text-xs uppercase tracking-widest ${
                  activeTab === tab.id
                    ? 'bg-[#12633d] text-white shadow-2xl shadow-green-900/10'
                    : 'bg-white text-slate-400 hover:bg-slate-50 border border-slate-100'
                }`}
              >
                <div className="flex items-center">
                  <span className={`mr-4 ${activeTab === tab.id ? 'text-green-300' : 'text-slate-300'}`}>{tab.icon}</span>
                  {tab.name}
                </div>
                {activeTab === tab.id && <ChevronRight size={14} />}
              </button>
            ))}
            
            <div className="mt-12 p-8 bg-[#12633d]/5 rounded-[2rem] border border-[#12633d]/10 relative overflow-hidden group">
              <h4 className="text-[10px] uppercase tracking-[0.2em] font-black text-[#12633d] mb-3">Institutional Status</h4>
              <div className={`flex items-center font-black text-xs mb-6 ${kycStatus === 'Verified' ? 'text-emerald-600' : 'text-amber-600'}`}>
                <ShieldCheck size={16} className="mr-2" /> {kycStatus} Tier 1
              </div>
              <p className="text-[10px] text-slate-500 mb-6 font-medium leading-relaxed">Identity verification is mandatory for all members managing high-value assets on the MILLS network.</p>
              <button 
                onClick={() => setActiveTab('security')}
                className="w-full text-[10px] font-black uppercase tracking-widest bg-[#12633d] text-white py-3 rounded-xl hover:bg-[#0e4d2f] transition-all shadow-lg"
              >
                Complete KYC Verification
              </button>
              <Shield size={64} className="absolute -right-4 -bottom-4 opacity-5 text-[#12633d] group-hover:rotate-12 transition-transform" />
            </div>
          </div>

          {/* Settings Content Area */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden">
              
              {activeTab === 'profile' && (
                <div className="animate-in fade-in duration-500">
                  <div className="p-10 border-b border-slate-50">
                    <h2 className="text-2xl font-black text-slate-900 font-serif-elegant">Identity Profile</h2>
                    <p className="text-sm text-slate-400 font-medium">Update your global identity as recognized across our institutional network.</p>
                  </div>
                  
                  <form onSubmit={handleSave} className="p-10 space-y-10">
                    <div className="flex flex-col md:flex-row items-center gap-10 mb-6">
                      <div className="relative">
                        <div className="w-28 h-28 rounded-[2rem] bg-slate-50 flex items-center justify-center text-[#12633d] border-4 border-white shadow-2xl overflow-hidden group">
                          <User size={48} className="group-hover:scale-110 transition-transform" />
                        </div>
                        <button type="button" className="absolute -bottom-2 -right-2 bg-[#12633d] text-white p-2.5 rounded-2xl shadow-xl border-4 border-white hover:rotate-90 transition-transform">
                          <SettingsIcon size={16} />
                        </button>
                      </div>
                      <div>
                        <h3 className="font-black text-slate-900 uppercase text-xs tracking-widest mb-1">Authenticated Signature</h3>
                        <p className="text-[10px] font-bold text-slate-400 mb-4 uppercase tracking-tighter">JPG or PNG • Max 1.2MB</p>
                        <div className="flex gap-3">
                          <button type="button" className="text-[10px] font-black uppercase tracking-widest text-[#12633d] px-5 py-2.5 bg-green-50 rounded-xl hover:bg-green-100 transition-colors">Update Branding</button>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Full Legal Name</label>
                        <div className="relative group">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#12633d] transition-colors" size={18} />
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:bg-white focus:border-[#12633d] outline-none transition-all"
                          />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Verified Email Registry</label>
                        <div className="relative group">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#12633d] transition-colors" size={18} />
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:bg-white focus:border-[#12633d] outline-none transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-amber-50/50 border border-amber-100 p-6 rounded-[1.5rem] flex items-start space-x-4">
                      <AlertCircle size={20} className="text-amber-600 shrink-0 mt-0.5" />
                      <p className="text-[11px] text-amber-800 leading-relaxed font-medium">
                        <span className="font-black uppercase mr-2 tracking-widest">Network Update Warning:</span> 
                        Modifying your primary legal name or email registry triggers a mandatory 48-hour node audit. During this time, high-volume withdrawals may require manual intervention.
                      </p>
                    </div>

                    <div className="pt-6">
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="bg-[#12633d] text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-[#0e4d2f] transition-all flex items-center disabled:opacity-50 shadow-2xl shadow-green-900/10"
                      >
                        {isSaving ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></div>
                            Synchronizing...
                          </>
                        ) : 'Save Identity Changes'}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {activeTab === 'security' && (
                <div className="animate-in fade-in duration-500">
                  <div className="p-10 border-b border-slate-50">
                    <h2 className="text-2xl font-black text-slate-900 font-serif-elegant">Security & Compliance</h2>
                    <p className="text-sm text-slate-400 font-medium">Manage your institutional verification documents and network credentials.</p>
                  </div>
                  <div className="p-10 space-y-10">
                    
                    {/* KYC Section */}
                    <div className="space-y-6">
                      <h3 className="font-black text-slate-900 flex items-center text-xs uppercase tracking-widest">
                         <FileCheck size={18} className="mr-3 text-[#12633d]" /> Identity Verification (KYC)
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div className="p-8 rounded-[2rem] border border-slate-100 bg-slate-50 flex flex-col items-center text-center group hover:border-[#12633d]/30 transition-all">
                            <div className="p-4 bg-white rounded-2xl shadow-sm mb-4 group-hover:scale-110 transition-transform"><User size={28} className="text-[#12633d]" /></div>
                            <p className="text-xs font-black uppercase tracking-widest mb-1">Government ID</p>
                            <p className="text-[10px] text-slate-400 font-medium mb-6">Passport, Driver's License, or National ID</p>
                            <button onClick={handleVerify} className="text-[10px] font-black uppercase tracking-widest bg-white border border-slate-200 px-6 py-2.5 rounded-xl hover:bg-[#12633d] hover:text-white transition-all shadow-sm">Upload Scan</button>
                         </div>
                         <div className="p-8 rounded-[2rem] border border-slate-100 bg-slate-50 flex flex-col items-center text-center group hover:border-[#12633d]/30 transition-all">
                            <div className="p-4 bg-white rounded-2xl shadow-sm mb-4 group-hover:scale-110 transition-transform"><Globe size={28} className="text-[#12633d]" /></div>
                            <p className="text-xs font-black uppercase tracking-widest mb-1">Proof of Residence</p>
                            <p className="text-[10px] text-slate-400 font-medium mb-6">Utility bill or Bank statement (Last 3 mo)</p>
                            <button onClick={handleVerify} className="text-[10px] font-black uppercase tracking-widest bg-white border border-slate-200 px-6 py-2.5 rounded-xl hover:bg-[#12633d] hover:text-white transition-all shadow-sm">Upload Scan</button>
                         </div>
                      </div>
                    </div>

                    <div className="h-px bg-slate-50 w-full"></div>

                    <div className="flex items-center justify-between p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
                      <div className="flex items-center space-x-5">
                        <div className="p-4 bg-white rounded-[1.25rem] shadow-sm text-[#12633d]"><Smartphone size={28} /></div>
                        <div>
                          <p className="font-black text-slate-900 text-sm">Hardware 2FA (Recommended)</p>
                          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">YubiKey or Google Authenticator</p>
                        </div>
                      </div>
                      <div className="w-14 h-7 rounded-full bg-[#12633d] relative transition-all cursor-pointer shadow-inner">
                        <div className="absolute top-1 right-1 w-5 h-5 rounded-full bg-white shadow-md"></div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-black text-slate-900 flex items-center text-xs uppercase tracking-widest"><Lock size={18} className="mr-3 text-[#12633d]" /> Rotate Master Password</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <input type="password" placeholder="Existing Secret" className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:bg-white focus:border-[#12633d]" />
                        <input type="password" placeholder="New Master Secret" className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:bg-white focus:border-[#12633d]" />
                        <button className="bg-slate-900 text-white px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-slate-800 transition-all shadow-xl">Confirm Rotation</button>
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* Other tabs remain as high-end placeholders */}
              {activeTab === 'preferences' && (
                <div className="p-20 text-center animate-in fade-in duration-500">
                   <Globe size={64} className="mx-auto text-slate-100 mb-6" />
                   <h3 className="text-2xl font-black text-slate-900 font-serif-elegant">Regional Network Prefs</h3>
                   <p className="text-sm text-slate-400 max-w-sm mx-auto font-medium mt-4">Localized node discovery, trading pair defaults, and tax reporting localization settings are managed here.</p>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div className="p-20 text-center animate-in fade-in duration-500">
                   <Bell size={64} className="mx-auto text-slate-100 mb-6" />
                   <h3 className="text-2xl font-black text-slate-900 font-serif-elegant">Institutional Alert Hub</h3>
                   <p className="text-sm text-slate-400 max-w-sm mx-auto font-medium mt-4">Configure your push-to-audit logs, price alerts, and critical security incident notifications.</p>
                </div>
              )}

            </div>

            <div className="mt-12 flex justify-end">
               <button className="text-[10px] font-black uppercase tracking-[0.3em] text-red-400 hover:text-red-600 px-6 py-3 rounded-2xl transition-all">
                  Terminate Global Account & Data
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

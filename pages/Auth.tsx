
import React, { useState, useMemo } from 'react';
import { Shield, ArrowRight, Mail, Lock, User, CheckCircle, AlertTriangle, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  // Email validation regex
  const isEmailValid = useMemo(() => {
    return /\S+@\S+\.\S+/.test(email);
  }, [email]);

  // Password strength calculation
  const passwordStrength = useMemo(() => {
    if (!password) return 0;
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    return strength;
  }, [password]);

  const strengthLabel = useMemo(() => {
    if (passwordStrength <= 25) return { label: 'Insecure', color: 'bg-red-500', minPass: false };
    if (passwordStrength <= 50) return { label: 'Moderate', color: 'bg-amber-500', minPass: false };
    if (passwordStrength <= 75) return { label: 'Strong', color: 'bg-blue-600', minPass: true };
    return { label: 'Institutional Grade', color: 'bg-emerald-500', minPass: true };
  }, [passwordStrength]);

  const canSubmit = useMemo(() => {
    if (isLogin) return email && password;
    return fullName && isEmailValid && strengthLabel.minPass;
  }, [isLogin, fullName, isEmailValid, strengthLabel.minPass, email, password]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    setLoading(true);
    
    setTimeout(() => {
      if (!isLogin && fullName) {
        localStorage.setItem('mills_btc_user', fullName);
        localStorage.setItem('mills_btc_kyc', 'Unverified');
        localStorage.setItem('mills_btc_balance', '0');
      } else if (isLogin) {
        if (!localStorage.getItem('mills_btc_user')) {
          localStorage.setItem('mills_btc_user', 'Private Investor');
        }
      }
      localStorage.setItem('mills_btc_email', email);
      setLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-white font-sans">
      {/* Branding Sidebar */}
      <div className="hidden lg:flex w-5/12 bg-[#12633d] p-16 flex-col justify-between text-white relative overflow-hidden">
        <div className="relative z-10">
          <Link to="/" className="text-3xl font-black italic mb-16 block tracking-tighter">MILLS BTC</Link>
          <div className="space-y-6">
            <h1 className="text-6xl font-serif-elegant leading-[1.1] mb-8">
              Securing the <br />
              <span className="italic font-light opacity-80 underline decoration-green-400 underline-offset-8">wealth</span> of <br />
              tomorrow.
            </h1>
            <p className="text-green-100/70 text-lg max-w-sm font-medium leading-relaxed">
              Institutional access to high-liquidity digital asset markets and private blockchain nodes.
            </p>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-8">
          <div className="space-y-2">
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
              <ShieldCheck size={20} className="text-green-400" />
            </div>
            <p className="text-xs font-black uppercase tracking-widest">Biometric Encrypted</p>
          </div>
          <div className="space-y-2">
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
              <Lock size={20} className="text-green-400" />
            </div>
            <p className="text-xs font-black uppercase tracking-widest">FCA Compliant</p>
          </div>
        </div>

        {/* Dynamic Blobs */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-48 -left-48 w-80 h-80 bg-green-400/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Main Content */}
      <div className="w-full lg:w-7/12 flex items-center justify-center p-8 md:p-24 bg-slate-50/30">
        <div className="w-full max-w-md bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100">
          <div className="mb-10 text-center">
            <div className="inline-flex items-center space-x-2 text-[#12633d] mb-4 bg-green-50 px-4 py-2 rounded-full border border-green-100">
               <Shield size={16} className="animate-pulse" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em]">Institutional Node Access</span>
            </div>
            <h2 className="text-4xl font-black text-slate-900 mb-3 font-serif-elegant">
              {isLogin ? 'Vault Login' : 'Account Enrollment'}
            </h2>
            <p className="text-sm text-slate-400 font-medium">
              {isLogin 
                ? 'Enter secure credentials to establish node session.' 
                : 'Identity verification is mandatory for account activation.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Legal Name</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#12633d] transition-colors" size={18} />
                  <input 
                    type="text" 
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="As shown on Government ID" 
                    className="w-full bg-slate-50 border border-slate-100 focus:border-[#12633d] focus:bg-white py-4 pl-12 pr-4 rounded-2xl outline-none transition-all text-sm font-bold placeholder:text-slate-300"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Corporate Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#12633d] transition-colors" size={18} />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@institution.com" 
                  className={`w-full bg-slate-50 border py-4 pl-12 pr-4 rounded-2xl outline-none transition-all text-sm font-bold placeholder:text-slate-300 ${
                    email && !isEmailValid ? 'border-red-300 focus:border-red-500' : 'border-slate-100 focus:border-[#12633d] focus:bg-white'
                  }`}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Master Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#12633d] transition-colors" size={18} />
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 8 characters with numbers" 
                  className="w-full bg-slate-50 border border-slate-100 focus:border-[#12633d] focus:bg-white py-4 pl-12 pr-12 rounded-2xl outline-none transition-all text-sm font-bold placeholder:text-slate-300"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              
              {!isLogin && password && (
                <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 animate-in fade-in slide-in-from-top-2">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Security Strength</span>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${passwordStrength < 75 ? 'text-amber-500' : 'text-emerald-500'}`}>
                      {strengthLabel.label}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className={`h-full transition-all duration-700 ${strengthLabel.color}`} style={{ width: `${passwordStrength}%` }}></div>
                  </div>
                  {!strengthLabel.minPass && (
                    <p className="text-[9px] text-red-500 mt-2 font-bold flex items-center">
                      <AlertTriangle size={10} className="mr-1" /> Requirements: 8+ chars, Uppercase, Number, Special.
                    </p>
                  )}
                </div>
              )}
            </div>

            <button 
              type="submit" 
              disabled={loading || !canSubmit}
              className="w-full bg-[#12633d] text-white py-5 rounded-[1.25rem] font-black uppercase tracking-widest text-xs hover:bg-[#0e4d2f] transition-all flex items-center justify-center group disabled:opacity-30 disabled:grayscale shadow-xl shadow-green-900/10"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  {isLogin ? 'Establish Secure Session' : 'Authorize Enrollment'}
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button 
              onClick={() => { setIsLogin(!isLogin); setFullName(''); setPassword(''); }}
              className="text-xs font-bold text-slate-400 hover:text-[#12633d] transition-colors"
            >
              {isLogin ? "New institution? Begin enrollment process" : "Existing vault member? Sign in to node"}
            </button>
          </div>

          <div className="mt-10 flex justify-center space-x-6 opacity-30 grayscale hover:grayscale-0 transition-all">
             <div className="h-6 w-px bg-slate-200"></div>
             <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 pt-1">v4.8.2 Security Stack</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;


import React, { useState, useEffect } from 'react';
// Added Shield and Lock to the imports from lucide-react
import { Menu, X, Wallet, TrendingUp, BookOpen, LayoutDashboard, User, LogOut, Settings as SettingsIcon, Bell, Sun, LogIn, ExternalLink, Shield, Lock } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { PLATFORM_CONFIG } from '../config';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [currentUserName, setCurrentUserName] = useState(PLATFORM_CONFIG.DEFAULT_USER_NAME);
  const location = useLocation();

  useEffect(() => {
    const storedName = localStorage.getItem('mills_btc_user');
    if (storedName) {
      setCurrentUserName(storedName);
    }
  }, [location.pathname]); // Re-check on navigation

  // For this demonstration, we assume we are "logged in" on these pages
  const isLoggedIn = ['/dashboard', '/trade', '/deposit', '/withdraw', '/education', '/settings'].includes(location.pathname);

  const navItems = [
    { name: 'Home', path: '/', icon: <Wallet size={20} /> },
    { name: 'Education', path: '/education', icon: <BookOpen size={20} /> },
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Trade', path: '/trade', icon: <TrendingUp size={20} /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem('mills_btc_user');
    localStorage.removeItem('mills_btc_email');
    setIsProfileOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-[#12633d] text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-md hover:bg-[#0e4d2f] transition-colors"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <Link to="/" className="text-2xl font-bold tracking-tight italic">{PLATFORM_CONFIG.PLATFORM_NAME}</Link>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-bold uppercase tracking-wider hover:text-green-200 transition-colors ${
                    location.pathname === item.path ? 'border-b-2 border-white pb-1' : 'opacity-80'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="flex items-center space-x-4">
               {isLoggedIn ? (
                 <>
                   <button className="p-2 rounded-full hover:bg-[#0e4d2f] transition-colors hidden sm:block relative">
                     <Bell size={20} />
                     <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-[#12633d]"></span>
                   </button>
                   <div className="relative">
                     <button 
                       onClick={() => setIsProfileOpen(!isProfileOpen)}
                       className="flex items-center space-x-3 bg-white/10 px-4 py-2 rounded-full hover:bg-white/20 transition-all border border-white/10"
                     >
                       <div className="w-6 h-6 bg-[#12633d] rounded-full border border-white/20 flex items-center justify-center">
                          <User size={14} />
                       </div>
                       <span className="text-sm font-bold truncate max-w-[100px]">{currentUserName}</span>
                       <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                     </button>

                     {isProfileOpen && (
                       <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl py-2 z-50 text-gray-800 border border-gray-100 animate-in fade-in slide-in-from-top-2">
                         <div className="px-5 py-4 border-b border-gray-100">
                           <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Authenticated Account</p>
                           <p className="text-sm font-bold text-slate-900">{currentUserName}</p>
                         </div>
                         <div className="py-2">
                           <Link to="/dashboard" onClick={() => setIsProfileOpen(false)} className="flex items-center px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                             <LayoutDashboard size={16} className="mr-3 text-slate-400" /> Dashboard
                           </Link>
                           <Link to="/deposit" onClick={() => setIsProfileOpen(false)} className="flex items-center px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                             <Wallet size={16} className="mr-3 text-slate-400" /> Funding Center
                           </Link>
                           <Link to="/withdraw" onClick={() => setIsProfileOpen(false)} className="flex items-center px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                             <ExternalLink size={16} className="mr-3 text-slate-400" /> Withdrawals
                           </Link>
                           <Link to="/settings" onClick={() => setIsProfileOpen(false)} className="flex items-center px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                             <SettingsIcon size={16} className="mr-3 text-slate-400" /> Account Security
                           </Link>
                         </div>
                         <div className="border-t border-gray-100 mt-1">
                           <Link to="/auth" onClick={handleLogout} className="flex w-full items-center px-5 py-4 text-sm text-red-600 hover:bg-red-50 transition-colors font-black uppercase tracking-widest">
                             <LogOut size={16} className="mr-3" /> Terminate Session
                           </Link>
                         </div>
                       </div>
                     )}
                   </div>
                 </>
               ) : (
                 <div className="flex space-x-4">
                   <Link to="/auth" className="hidden sm:block text-sm font-black uppercase tracking-widest hover:text-green-200 transition-colors py-2">Log In</Link>
                   <Link to="/auth" className="bg-white text-[#12633d] px-5 py-2 rounded-xl text-sm font-black uppercase tracking-widest hover:bg-green-50 transition-colors flex items-center shadow-lg shadow-black/10">
                     <LogIn size={16} className="mr-2" /> Start Now
                   </Link>
                 </div>
               )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center px-3 py-3 rounded-xl text-base font-bold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <span className="mr-3 text-slate-400">{item.icon}</span>
                {item.name}
              </Link>
            ))}
            {isLoggedIn && (
               <Link
                to="/withdraw"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center px-3 py-3 rounded-xl text-base font-bold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <ExternalLink className="mr-3 text-slate-400" size={20} /> Withdraw
              </Link>
            )}
            {!isLoggedIn && (
              <Link
                to="/auth"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center px-3 py-3 rounded-xl text-base font-black uppercase tracking-widest text-[#12633d] hover:bg-green-50"
              >
                <LogIn className="mr-3" size={20} /> Access Vault
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#0e4d2f] text-green-100 py-16 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-white text-2xl font-bold italic mb-6">{PLATFORM_CONFIG.PLATFORM_NAME}</h2>
            <p className="text-sm leading-relaxed mb-8 max-w-md opacity-80">
              Providing secure, educational, and advanced trading tools for the next generation of digital asset investors. 
              Our platform bridges the gap between traditional finance and the decentralized future.
            </p>
            <div className="flex space-x-6">
               <Shield size={24} className="opacity-40" />
               <Lock size={24} className="opacity-40" />
               <Sun size={24} className="opacity-40" />
            </div>
          </div>
          <div>
            <h3 className="text-white font-black uppercase tracking-widest text-xs mb-6">Resources</h3>
            <ul className="space-y-4 text-sm font-bold opacity-70">
              <li><Link to="/education" className="hover:text-white transition-colors">Knowledge Academy</Link></li>
              <li><Link to="/deposit" className="hover:text-white transition-colors">Funding Center</Link></li>
              <li><Link to="/withdraw" className="hover:text-white transition-colors">Withdrawals</Link></li>
              <li><Link to="/trade" className="hover:text-white transition-colors">Real-time Markets</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-black uppercase tracking-widest text-xs mb-6">Legal & Security</h3>
            <ul className="space-y-4 text-sm font-bold opacity-70">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Charter</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cybersecurity Protocol</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Node Infrastructure</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Compliance Reports</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/5 mt-16 pt-8 text-center text-[10px] font-black uppercase tracking-[0.3em] opacity-40">
          © 2024 {PLATFORM_CONFIG.PLATFORM_NAME} Asset Management. Global Network.
        </div>
      </footer>
    </div>
  );
};

export default Layout;

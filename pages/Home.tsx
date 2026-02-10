
import React from 'react';
import { ArrowRight, Shield, Globe, Zap, Cpu, Link as LinkIcon, Database } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-[#12633d] text-white py-20 px-4 overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="z-10 animate-in slide-in-from-left duration-700">
            <h1 className="text-5xl md:text-6xl font-serif-elegant font-bold leading-tight mb-6">
              Blockchain <br /><span className="italic font-light opacity-90">explained</span>
            </h1>
            <p className="text-lg md:text-xl text-green-50 mb-8 max-w-lg leading-relaxed">
              Unlock the secrets of digital assets with MILLS BTC. We bridge the gap between complexity and understanding.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/education" className="bg-white text-[#12633d] px-8 py-3 rounded-full font-bold hover:bg-green-50 transition-all flex items-center group">
                Start Learning <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/dashboard" className="border border-white/30 bg-white/10 backdrop-blur-sm text-white px-8 py-3 rounded-full font-bold hover:bg-white/20 transition-all">
                Enter Dashboard
              </Link>
            </div>
          </div>

          <div className="relative z-10 flex justify-center items-center">
             <div className="relative w-full aspect-square max-w-md">
                <div className="absolute inset-0 bg-white/10 rounded-3xl rotate-6 transform transition-transform hover:rotate-3 duration-500"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-teal-500/20 rounded-3xl -rotate-3 transform transition-transform hover:rotate-0 duration-500"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center space-y-8 p-12">
                   {/* Visualizing 3D Elements as requested from screenshot */}
                   <div className="grid grid-cols-2 gap-8">
                      <div className="bg-white/90 p-4 rounded-xl shadow-xl transform hover:-translate-y-2 transition-transform">
                        <LinkIcon size={48} className="text-teal-600 mx-auto" />
                        <p className="text-[#12633d] text-center font-bold text-xs mt-2">Security</p>
                      </div>
                      <div className="bg-white/90 p-4 rounded-xl shadow-xl transform translate-y-4 hover:translate-y-2 transition-transform">
                        <Database size={48} className="text-blue-600 mx-auto" />
                        <p className="text-[#12633d] text-center font-bold text-xs mt-2">Ledger</p>
                      </div>
                      <div className="bg-white/90 p-4 rounded-xl shadow-xl transform -translate-y-4 hover:-translate-y-6 transition-transform">
                        <Shield size={48} className="text-red-500 mx-auto" />
                        <p className="text-[#12633d] text-center font-bold text-xs mt-2">Privacy</p>
                      </div>
                      <div className="bg-white/90 p-4 rounded-xl shadow-xl transform translate-y-2 hover:translate-y-0 transition-transform">
                        <Globe size={48} className="text-purple-600 mx-auto" />
                        <p className="text-[#12633d] text-center font-bold text-xs mt-2">Network</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-900/40 rounded-full blur-3xl -ml-32 -mb-32"></div>
      </section>

      {/* Main Content Section - Fidelity Style */}
      <section className="bg-white py-20">
        <div className="max-w-3xl mx-auto px-6 text-center md:text-left">
          <h2 className="text-4xl font-serif-elegant font-bold text-gray-900 mb-8 text-center">What is a blockchain?</h2>
          <p className="text-xl text-gray-700 leading-relaxed mb-6">
            <span className="text-[#12633d] font-semibold">Blockchain technology</span> is similar to an online database (or <span className="italic">ledger</span>) that records data across a network. Blockchains are commonly associated with cryptocurrencies, like <span className="text-blue-600 hover:underline cursor-pointer">bitcoin</span> and <span className="text-blue-600 hover:underline cursor-pointer">ethereum</span>, which are available to trade through MILLS BTC.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mb-12">
            But there are many other potential use cases, like healthcare, insurance, and even the food industry. The following infographic is a simplified explanation to help you visualize how the technology works.
          </p>

          <div className="space-y-16 mt-20">
            <div className="flex flex-col md:flex-row items-center gap-8 group">
              <div className="w-20 h-20 shrink-0 bg-green-50 rounded-2xl flex items-center justify-center text-[#12633d] group-hover:bg-[#12633d] group-hover:text-white transition-all duration-300 shadow-sm">
                <Shield size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Immutable & Secure</h3>
                <p className="text-gray-600">Once a transaction is recorded, it cannot be changed or deleted. This creates an permanent, verifiable record of all activity.</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8 group">
              <div className="w-20 h-20 shrink-0 bg-green-50 rounded-2xl flex items-center justify-center text-[#12633d] group-hover:bg-[#12633d] group-hover:text-white transition-all duration-300 shadow-sm">
                <Cpu size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Decentralized</h3>
                <p className="text-gray-600">No single entity controls the network. Instead, thousands of computers (nodes) validate transactions together.</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8 group">
              <div className="w-20 h-20 shrink-0 bg-green-50 rounded-2xl flex items-center justify-center text-[#12633d] group-hover:bg-[#12633d] group-hover:text-white transition-all duration-300 shadow-sm">
                <Zap size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Fast & Global</h3>
                <p className="text-gray-600">Transactions can be processed across borders in minutes, 24/7, without the need for traditional banking delays.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-12 shadow-xl text-center border border-gray-100">
          <h2 className="text-3xl font-serif-elegant font-bold mb-4">Public blockchains vs. private</h2>
          <p className="text-gray-600 mb-8 text-lg max-w-2xl mx-auto">
            Ready to explore the difference? Our dashboard offers advanced tools to track both institutional and retail flows.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/dashboard" className="bg-[#12633d] text-white px-10 py-4 rounded-xl font-bold hover:bg-[#0e4d2f] transition-all shadow-lg shadow-green-900/20">
              Open Portfolio
            </Link>
            <Link to="/trade" className="bg-teal-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-teal-700 transition-all shadow-lg shadow-teal-900/20">
              Start Trading
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

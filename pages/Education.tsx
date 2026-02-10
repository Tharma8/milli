
import React, { useState, useRef, useEffect } from 'react';
import { chatWithAssistant } from '../services/geminiService';
import { Send, User, Bot, BookOpen, Search, Filter, ShieldCheck, Cpu, Globe, ArrowRight } from 'lucide-react';

const Education: React.FC = () => {
  const [messages, setMessages] = useState<{role: 'user' | 'model', parts: {text: string}[]}[]>([
    { role: 'model', parts: [{ text: "Hello! I'm your MILLS BTC educational assistant. Ask me anything about blockchain, mining, or how to use our platform." }] }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', parts: [{ text: userMsg }] }]);
    setIsTyping(true);

    try {
      const response = await chatWithAssistant(userMsg, messages);
      setMessages(prev => [...prev, { role: 'model', parts: [{ text: response || "I'm sorry, I couldn't process that." }] }]);
    } catch (e) {
      console.error(e);
      setMessages(prev => [...prev, { role: 'model', parts: [{ text: "Service temporarily unavailable. Please try again later." }] }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Education Hero */}
      <section className="bg-white border-b border-gray-200 py-16 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <span className="text-[#12633d] font-bold text-sm tracking-widest uppercase mb-4 block">MILLS BTC ACADEMY</span>
            <h1 className="text-4xl md:text-5xl font-serif-elegant font-bold mb-6 text-slate-900 leading-tight">Empowering your <br /><span className="italic text-[#12633d]">financial future</span></h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
              Knowledge is the most valuable asset in the digital world. Browse our library or talk to our AI expert below.
            </p>
            <div className="flex space-x-4">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <img src={`https://picsum.photos/seed/${i*10}/40/40`} alt="user" />
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500 pt-2"><span className="font-bold text-slate-900">12,000+</span> students enrolled</p>
            </div>
          </div>
          <div className="md:w-1/2 grid grid-cols-2 gap-4">
             <div className="bg-green-50 p-6 rounded-3xl border border-green-100 hover:shadow-lg transition-all cursor-pointer">
                <ShieldCheck size={32} className="text-[#12633d] mb-4" />
                <h3 className="font-bold mb-2">Security 101</h3>
                <p className="text-xs text-gray-500">How to keep your digital assets safe from threats.</p>
             </div>
             <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 hover:shadow-lg transition-all cursor-pointer">
                <Cpu size={32} className="text-blue-700 mb-4" />
                <h3 className="font-bold mb-2">Mining Guide</h3>
                <p className="text-xs text-gray-500">The process of creating new digital coins explained.</p>
             </div>
             <div className="bg-orange-50 p-6 rounded-3xl border border-orange-100 hover:shadow-lg transition-all cursor-pointer">
                <Globe size={32} className="text-orange-700 mb-4" />
                <h3 className="font-bold mb-2">Defi Basics</h3>
                <p className="text-xs text-gray-500">Decentralized finance and why it matters today.</p>
             </div>
             <div className="bg-purple-50 p-6 rounded-3xl border border-purple-100 hover:shadow-lg transition-all cursor-pointer">
                <BookOpen size={32} className="text-purple-700 mb-4" />
                <h3 className="font-bold mb-2">Trading 2.0</h3>
                <p className="text-xs text-gray-500">Advanced strategies for the volatile crypto market.</p>
             </div>
          </div>
        </div>
      </section>

      {/* AI Assistant Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col h-[700px]">
          <div className="bg-[#12633d] p-6 text-white flex justify-between items-center">
             <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/20 rounded-xl">
                  <Bot size={24} />
                </div>
                <div>
                   <h3 className="font-bold">MILLS BTC Assistant</h3>
                   <p className="text-xs text-green-200">Online & ready to help</p>
                </div>
             </div>
             <button className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors border border-white/10">Clear Chat</button>
          </div>

          <div ref={scrollRef} className="flex-grow overflow-y-auto p-6 space-y-6 bg-slate-50/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2`}>
                <div className={`flex max-w-[80%] space-x-3 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    msg.role === 'user' ? 'bg-[#12633d] text-white' : 'bg-white text-[#12633d] border border-gray-200 shadow-sm'
                  }`}>
                    {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                  </div>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user' ? 'bg-[#12633d] text-white' : 'bg-white text-gray-800'
                  }`}>
                    {msg.parts[0].text}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex space-x-3">
                  <div className="w-8 h-8 bg-white border border-gray-200 rounded-lg flex items-center justify-center text-[#12633d] shadow-sm">
                    <Bot size={16} />
                  </div>
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex space-x-1">
                      <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce delay-150"></div>
                      <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce delay-300"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-gray-100">
             <div className="flex space-x-4">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me about cold wallets vs hot wallets..." 
                  className="flex-grow bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#12633d]/20 transition-all"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="bg-[#12633d] text-white p-3 rounded-xl hover:bg-[#0e4d2f] transition-all active:scale-95 disabled:opacity-50"
                >
                  <Send size={20} />
                </button>
             </div>
             <p className="text-[10px] text-gray-400 text-center mt-3">Powered by Gemini AI. For educational purposes only. Always do your own research.</p>
          </div>
        </div>
      </section>

      {/* Featured Articles Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-serif-elegant font-bold mb-2">Featured Articles</h2>
              <p className="text-gray-500">Expert analysis on the state of the blockchain</p>
            </div>
            <button className="text-[#12633d] font-bold flex items-center hover:underline">
              Browse Library <ArrowRight size={18} className="ml-2" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-4">
                  <img 
                    src={`https://picsum.photos/seed/edu${i}/600/450`} 
                    alt="Education" 
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full border border-white/30 uppercase">Analysis</span>
                  </div>
                </div>
                <h4 className="text-xl font-bold mb-2 group-hover:text-[#12633d] transition-colors line-clamp-2">
                  {i === 1 ? 'Understanding Bitcoin ETFs and Their Impact on the Market' : 
                   i === 2 ? 'The Future of Layer 2 Scaling Solutions for Ethereum' : 
                   'Proof of Stake vs Proof of Work: A Comprehensive Comparison'}
                </h4>
                <p className="text-sm text-gray-500 line-clamp-3">
                  Blockchain technology is rapidly evolving. Stay ahead of the curve with our in-depth research and expert opinions...
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Education;


import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Trade from './pages/Trade';
import Education from './pages/Education';
import Auth from './pages/Auth';
import Deposit from './pages/Deposit';
import Withdraw from './pages/Withdraw';
import Settings from './pages/Settings';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Auth pages don't use the main Layout */}
        <Route path="/auth" element={<Auth />} />
        
        {/* Pages with layout */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/trade" element={<Layout><Trade /></Layout>} />
        <Route path="/education" element={<Layout><Education /></Layout>} />
        <Route path="/deposit" element={<Layout><Deposit /></Layout>} />
        <Route path="/withdraw" element={<Layout><Withdraw /></Layout>} />
        <Route path="/settings" element={<Layout><Settings /></Layout>} />
        
        {/* Fallback to Home if route not found */}
        <Route path="*" element={<Layout><Home /></Layout>} />
      </Routes>
    </Router>
  );
};

export default App;

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/customer/Home';
import Menu from './pages/customer/Menu';
import Checkout from './pages/customer/Checkout';
import OrderConfirm from './pages/customer/OrderConfirm';
import SimpleDashboard from './pages/admin/SimpleDashboard';
import AdminLogin from './pages/admin/AdminLogin';
import { useLanguage } from './utils/languageResources';
import { setGlobalGetText } from './utils/message';
import './App.css';

function App() {
  const { getText } = useLanguage();
  
  // 設置全局的 getText 函數
  useEffect(() => {
    setGlobalGetText(getText);
  }, [getText]);

  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }}
    >
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order/:orderId" element={<OrderConfirm />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin-login.html" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<SimpleDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
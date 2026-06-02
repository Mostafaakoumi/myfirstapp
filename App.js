import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
// Import Shared Components
import Header from './components/Header';
import Footer from './components/Footer';

// Import All Pages
import Home from './pages/Home';
import Register from './pages/Register';
import Category from './pages/Category';
import Order from './pages/Order';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        
        {/* Header displays on every single page layout */}
        <Header />

        {/* Dynamic content updates instantly here without reload */}
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/category" element={<Category />} />
            <Route path="/order" element={<Order />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>

        {/* Footer sits safely at the bottom line */}
        <Footer />
        
      </div>
    </Router>
  );
}

export default App;
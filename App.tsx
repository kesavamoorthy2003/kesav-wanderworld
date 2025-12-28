
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppFAB from './components/WhatsAppFAB';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import Packages from './pages/Packages';
import Contact from './pages/Contact';
import About from './pages/About';
import Gallery from './pages/Gallery';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen selection:bg-cyan-500 selection:text-white">
        <Header />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Additional simulated pages for full navigation feel */}
            <Route path="/asia" element={<Destinations />} />
            <Route path="/europe" element={<Destinations />} />
            <Route path="/luxury" element={<Destinations />} />
            <Route path="/adventure" element={<Destinations />} />
            <Route path="/local" element={<Destinations />} />
            <Route path="/blog" element={<div className="pt-40 px-6 min-h-screen text-center text-white"><h1 className="text-6xl font-serif font-black">Travel Journal</h1><p className="mt-8 text-slate-400">Loading stories from the road...</p></div>} />
            <Route path="/faq" element={<div className="pt-40 px-6 min-h-screen text-center text-white"><h1 className="text-6xl font-serif font-black">Support Hub</h1></div>} />
          </Routes>
        </main>

        <Footer />
        <WhatsAppFAB />
      </div>
    </Router>
  );
};

export default App;

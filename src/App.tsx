import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import './App.css';

// Components
import Header from './components/Header';
import OverlayMenu from './components/OverlayMenu';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Sobre from './pages/Sobre';
import Pesquisadores from './pages/Pesquisadores';
import Projetos from './pages/Projetos';
import Publicacoes from './pages/Publicacoes';

const PageRoutes = () => {
  const location = useLocation();
  useEffect(() => window.scrollTo(0, 0), [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/pesquisadores" element={<Pesquisadores />} />
        <Route path="/projetos" element={<Projetos />} />
        <Route path="/publicacoes" element={<Publicacoes />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update dynamic CSS variable --top-nav-height for content layout clearance
  useEffect(() => {
    const updateHeight = () => {
      if (navRef.current) {
        document.documentElement.style.setProperty('--top-nav-height', `${navRef.current.offsetHeight}px`);
      }
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    if (navRef.current) {
      observer.observe(navRef.current);
    }

    window.addEventListener('resize', updateHeight);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateHeight);
    };
  }, []);
  
  return (
    <Router>
      <div className="main-wrapper">
        <div ref={navRef} className="top-navigation-container">
          <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} scrolled={scrolled} />
        </div>

        <OverlayMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

        <main id="main-content" className="content-container">
          <PageRoutes />
        </main>

        <Footer />
      </div>
    </Router>
  );
}

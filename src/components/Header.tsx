import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu } from 'lucide-react';

interface MenuProps {
  menuOpen: boolean;
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  scrolled: boolean;
}

const Header = ({ menuOpen, setMenuOpen, scrolled }: MenuProps) => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const headerClass = `site-header ${(!isHome || scrolled) ? 'sticky' : ''}`;

  return (
    <header className={headerClass}>
      <Link to="/" className="header-logo" aria-label="Ir para a página inicial" style={{ display: 'flex', alignItems: 'center' }}>
        <img src="/images/Image.png" alt="LabX Logo" style={{ height: '40px' }} />
      </Link>
      <nav className="header-right" aria-label="Navegação Principal">
        <button className="header-btn" aria-label="Abrir pesquisa"><Search size={18} /> Buscar</button>
        <button className="header-btn menu-btn" onClick={() => setMenuOpen(true)} aria-expanded={menuOpen} aria-controls="overlay-menu" aria-label="Abrir Menu de Navegação">
          <Menu size={18} /> Menu
        </button>
      </nav>
    </header>
  );
};

export default Header;

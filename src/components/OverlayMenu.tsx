import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface MenuProps {
  menuOpen: boolean;
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const OverlayMenu = ({ menuOpen, setMenuOpen }: MenuProps) => {
  const links = [
    { to: "/", label: "Início" },
    { to: "/sobre", label: "O Laboratório" },
    { to: "/pesquisadores", label: "Pesquisadores" },
    { to: "/projetos", label: "Projetos" },
    { to: "/publicacoes", label: "Publicações" }
  ];

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.nav 
          id="overlay-menu" 
          className="overlay-menu" 
          initial={{ x: '100%', opacity: 0.9 }} 
          animate={{ x: 0, opacity: 1 }} 
          exit={{ x: '100%', opacity: 0.9 }} 
          transition={{ type: 'spring', damping: 30, stiffness: 220 }} 
          role="navigation" 
          aria-label="Menu Tela Cheia"
        >
          <div className="menu-header">
            <div className="header-logo"><img src="/images/image2.png" alt="LabX Logo" style={{ height: '40px' }} /></div>
            <button className="menu-close" onClick={() => setMenuOpen(false)} aria-label="Fechar Menu" autoFocus>Fechar <X size={20} /></button>
          </div>
          <div className="menu-body">
            <motion.ul 
              className="menu-links"
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.08,
                    delayChildren: 0.15
                  }
                }
              }}
            >
              {links.map((link) => (
                <motion.li 
                  key={link.to}
                  variants={{
                    hidden: { opacity: 0, x: 40 },
                    visible: { opacity: 1, x: 0 }
                  }}
                  transition={{ type: 'spring', damping: 20, stiffness: 150 }}
                >
                  <Link to={link.to} className="menu-link" onClick={() => setMenuOpen(false)}>
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
            <div className="menu-divider" aria-hidden="true"></div>
            <motion.section 
              className="menu-right"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              <h4>Inovação </h4>
              <p>Laboratório de Inovação Interdisciplinar da Universidade Federal do Pará (UFPA).</p>
            </motion.section>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};

export default OverlayMenu;

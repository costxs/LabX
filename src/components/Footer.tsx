import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="site-footer">
    <div className="footer-content">
      <section className="footer-desc">
        <h4>Lab<span>X</span></h4>
        <p>Laboratório de Inovação Interdisciplinar da UFPA.</p>
      </section>
      <nav className="footer-links-col" aria-label="Links de Navegação do Rodapé">
        <h5>Navegação</h5>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/sobre">Sobre</Link></li>
          <li><Link to="/pesquisadores">Pesquisadores</Link></li>
          <li><Link to="/projetos">Projetos</Link></li>
          <li><Link to="/publicacoes">Publicações</Link></li>
        </ul>
      </nav>
    </div>
    <div className="footer-bottom">
      <p>&copy; 2026 LabX UFPA. Todos os direitos reservados.</p>
    </div>
  </footer>
);

export default Footer;

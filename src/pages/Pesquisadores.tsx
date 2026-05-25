import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import { pageVariants, pageTransition } from '../animations';

const Pesquisadores = () => {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const team = [
    { name: 'Prof. Dr. Silvério', role: 'Coordenador Geral / xxx', desc: 'Doutor em Geofísica Computacional.', category: 'docente', img: '/images/prof_pedro_aum.png' },
    { name: 'Prof. Dra. Angela Wu', role: 'Pesquisadora / Machine Learning', desc: 'Especialista em inteligência artificial.', category: 'pesquisador', img: '/images/angela_wu.jpg' },
    { name: 'Dr. Arthur Simmons', role: 'Pesquisador Sênior / Oceanografia', desc: 'Doutor em Oceanografia Física.', category: 'pesquisador', img: '/images/arthur_simmons.jpg' },
    { name: 'Ana Silva Santos', role: 'Bolsista PIBIC / Data Science', desc: 'Graduanda focada no desenvolvimento do Visualizador de Manguezais.', category: 'estudante', img: '/images/ana_silva.jpg' },

  ];

  const filtered = team.filter(m => 
    (filter === 'all' || m.category === filter) &&
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition} className="page-view active">
      <section className="researchers-container">
        <header className="section-head"><h2 className="section-title">Nossa Equipe</h2></header>
        <div className="filter-bar">
          <div className="search-input-wrap">
            <Search size={18} />
            <input type="text" className="search-input" placeholder="Pesquisar por nome..." value={search} onChange={e => setSearch(e.target.value)} aria-label="Pesquisar membro da equipe" />
          </div>
          <div className="filter-group" role="group" aria-label="Filtros de categoria">
            {['all', 'docente', 'pesquisador', 'estudante'].map(cat => (
              <button key={cat} className={`filter-btn ${filter === cat ? 'active' : ''}`} onClick={() => setFilter(cat)}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div className="team-grid">
          <AnimatePresence>
            {filtered.map(member => (
              <motion.article key={member.name} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.2 }} className="team-card">
                <img src={member.img} alt={`Foto de ${member.name}`} className="team-card-img" />
                <div className="team-card-info">
                  <h3 className="team-card-name">{member.name}</h3>
                  <span className="team-card-role">{member.role}</span>
                  <p className="team-card-desc">{member.desc}</p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </motion.div>
  );
};

export default Pesquisadores;

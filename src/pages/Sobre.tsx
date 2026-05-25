import React from 'react';
import { motion } from 'framer-motion';
import { Beaker, Cpu, Anchor } from 'lucide-react';
import { pageVariants, pageTransition } from '../animations';

const Sobre = () => (
  <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition} className="page-view active">
    <article className="about-container">
      <header className="section-head">
        <h2 className="section-title">O Laboratório</h2>
      </header>
      <div className="about-intro-grid">
        <section>
          <p className="about-text-lead">O LabX é o Laboratório de Inovação Interdisciplinar da UFPA no Campus Salinópolis. Focamos no desenvolvimento tecnológico para desafios da região costeira amazônica.</p>
          <p className="about-text-body">Nossa infraestrutura apoia processamento geofísico, marés, e computação paralela.</p>
        </section>
        <aside className="about-quote" aria-label="Citação do Coordenador">
          <p className="about-quote-text">"Nossa missão é unir a sofisticação matemática e computacional à realidade ecológica e social da Amazônia."</p>
          <p className="about-quote-author">Prof. Pedro Aum, Coordenador</p>
        </aside>
      </div>
      <section aria-labelledby="pillars-heading">
        <h3 id="pillars-heading" style={{fontFamily: 'var(--font-headings)', fontSize: '1.8rem', color: 'var(--color-deep-navy)', marginBottom: '2rem', fontWeight: 700}}>Pilares Científicos</h3>
        <div className="pillars-grid">
          <article className="pillar-card">
            <div className="pillar-icon-wrap" aria-hidden="true"><Beaker /></div>
            <h4 className="pillar-title">Ciência de Dados</h4>
            <p className="pillar-desc">Extração de padrões ambientais e aprendizado de máquina.</p>
          </article>
          <article className="pillar-card">
            <div className="pillar-icon-wrap" aria-hidden="true"><Cpu /></div>
            <h4 className="pillar-title">HPC</h4>
            <p className="pillar-desc">Cálculo numérico aplicado a fluidos e geofísica.</p>
          </article>
          <article className="pillar-card">
            <div className="pillar-icon-wrap" aria-hidden="true"><Anchor /></div>
            <h4 className="pillar-title">Inovação Costeira</h4>
            <p className="pillar-desc">Prototipagem ágil de hardware de sensoriamento de marés.</p>
          </article>
        </div>
      </section>
    </article>
  </motion.div>
);

export default Sobre;

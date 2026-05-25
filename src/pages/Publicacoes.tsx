import React from 'react';
import { motion } from 'framer-motion';
import { pageVariants, pageTransition } from '../animations';

const Publicacoes = () => (
  <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition} className="page-view active">
    <section className="publications-container">
      <header className="section-head">
        <h2 className="section-title">Publicações Científicas</h2>
      </header>

      <div className="pub-list">
        <article className="pub-row">
          <div className="pub-info">
            <span className="pub-tag">HPC / Oceanografia</span>
            <h4 className="pub-title">High-resolution modeling of tidal currents and sediment dynamics in the Salinópolis coastal estuary</h4>
            <div className="pub-authors">Aum, P. T. P., Simmons, A., &amp; Santos, A. M.</div>
            <div className="pub-journal">Journal of South American Earth Sciences (2025)</div>
          </div>
          <button className="pub-link" style={{background: 'none', border: 'none', cursor: 'pointer', padding: 0}} onClick={() => alert('Download do PDF...')}>
            Download PDF &rarr;
          </button>
        </article>

        <article className="pub-row">
          <div className="pub-info">
            <span className="pub-tag">Machine Learning / Sensoriamento Remoto</span>
            <h4 className="pub-title">Deep learning algorithms for mangrove cover detection on the Amazon coast: A multi-sensor comparative study</h4>
            <div className="pub-authors">Wu, A., &amp; Reddy, A. R.</div>
            <div className="pub-journal">Remote Sensing of Environment (2024)</div>
          </div>
          <button className="pub-link" style={{background: 'none', border: 'none', cursor: 'pointer', padding: 0}} onClick={() => alert('Download do PDF...')}>
            Download PDF &rarr;
          </button>
        </article>

        <article className="pub-row">
          <div className="pub-info">
            <span className="pub-tag">Data Science / Gestão Socioecológica</span>
            <h4 className="pub-title">Socio-ecological vulnerability assessment of Salinópolis coastal communities using machine learning models</h4>
            <div className="pub-authors">Aum, P. T. P., Wu, A., &amp; Lima, L. S.</div>
            <div className="pub-journal">Ocean &amp; Coastal Management (2024)</div>
          </div>
          <button className="pub-link" style={{background: 'none', border: 'none', cursor: 'pointer', padding: 0}} onClick={() => alert('Download do PDF...')}>
            Download PDF &rarr;
          </button>
        </article>
      </div>
    </section>
  </motion.div>
);

export default Publicacoes;

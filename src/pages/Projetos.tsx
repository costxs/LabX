import React from 'react';
import { motion } from 'framer-motion';
import { pageVariants, pageTransition } from '../animations';

const Projetos = () => (
  <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition} className="page-view active">
    <section className="projects-container">
      <header className="section-head">
        <h2 className="section-title">Projetos de Pesquisa</h2>
      </header>

      <div className="projects-grid">
        <article className="project-card">
          <div>
            <span className="project-tag">Ativo • Computação Paralela (HPC)</span>
            <h4 className="project-title">Amazônia Costeira Digital</h4>
            <p className="project-desc">Modelagem numérica bidimensional de correntes e marés para prever o avanço e recuo das faixas de areia na praia do Atalaia.</p>
          </div>
          <div className="project-leader">Coordenador: Prof. Pedro Aum</div>
        </article>

        <article className="project-card">
          <div>
            <span className="project-tag">Ativo • Inteligência Artificial</span>
            <h4 className="project-title">Visualizador Ecológico de Manguezais</h4>
            <p className="project-desc">Processamento de dados de satélite Landsat com algoritmos de Deep Learning para quantificar a saúde florestal dos mangues locais.</p>
          </div>
          <div className="project-leader">Coordenadora: Prof. Dra. Angela Wu</div>
        </article>

        <article className="project-card">
          <div>
            <span className="project-tag">Concluído • Sensoriamento de Campo</span>
            <h4 className="project-title">Sensores Térmicos Estuarinos</h4>
            <p className="project-desc">Montagem de malha de sensores térmicos de baixo custo e código aberto para monitorar a variação de calor em rios estuarinos de cultivo.</p>
          </div>
          <div className="project-leader">Coordenador: Dr. Arthur Simmons</div>
        </article>

        <article className="project-card">
          <div>
            <span className="project-tag">Ativo • Data Science</span>
            <h4 className="project-title">Preditor de Fluxo Turístico de Salinópolis</h4>
            <p className="project-desc">Utilização de Big Data de registros públicos de tráfego rodoviário e publicações sociais georreferenciadas para previsão de demandas de infraestrutura em alta temporada.</p>
          </div>
          <div className="project-leader">Coordenador: Prof. Pedro Aum</div>
        </article>
      </div>
    </section>
  </motion.div>
);

export default Projetos;

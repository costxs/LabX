import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { pageVariants, pageTransition } from '../animations';
import './Home.css';

const Home = () => (
  <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition} className="page-view active">
    <section className="hero-section-new" aria-labelledby="hero-heading">
      <div className="brain-wrapper">
        <img 
          src="/images/ImageToStl.com_Captura+de+tela+2026-05-24+120712.svg" 
          alt="Modelo do Cérebro" 
          style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
        />
      </div>
      <div className="hero-content-centered">
        <h1 className="hero-title-new">LAB<span>X</span></h1>
        <h2 id="hero-heading" className="hero-subtitle-new">Laboratório de inovação interdisciplinar</h2>
        <Link to="/sobre" className="btn-primary" aria-label="Conheça o LabX Salinópolis">
          Conheça o LabX Salinópolis
        </Link>
      </div>
    </section>

    <div className="home-padding">
      <section className="cards-grid" aria-label="Destaques do Laboratório">
        <article className="highlight-card">
          <div>
            <span className="card-num" aria-hidden="true">01 / ESTRUTURA</span>
            <h3 className="card-title">O Laboratório</h3>
            <p className="card-desc">Conheça nosso espaço físico e computacional focado na interdisciplinaridade.</p>
          </div>
          <Link to="/sobre" className="card-link" aria-label="Ler mais sobre o laboratório">Sobre nós <span aria-hidden="true">&rarr;</span></Link>
        </article>
        <article className="highlight-card">
          <div>
            <span className="card-num" aria-hidden="true">02 / PESQUISA</span>
            <h3 className="card-title">Projetos Ativos</h3>
            <p className="card-desc">Conheça as linhas de desenvolvimento tecnológico e análises de dados.</p>
          </div>
          <Link to="/projetos" className="card-link" aria-label="Ver projetos ativos">Ver projetos <span aria-hidden="true">&rarr;</span></Link>
        </article>
        <article className="highlight-card">
          <div>
            <span className="card-num" aria-hidden="true">03 / CAPITAL HUMANO</span>
            <h3 className="card-title">Pesquisadores</h3>
            <p className="card-desc">Nossa rede acadêmica de doutores, pesquisadores e bolsistas.</p>
          </div>
          <Link to="/pesquisadores" className="card-link" aria-label="Conhecer a equipe de pesquisadores">Conhecer equipe <span aria-hidden="true">&rarr;</span></Link>
        </article>
      </section>

      <section className="leader-section" aria-labelledby="leader-heading">
        <div className="leader-photo-wrap">
          <img src="/images/SS.png" alt="Retrato do Prof. Dr. Silvério" className="leader-photo" />
          <div className="leader-meta">
            <strong>Contato:</strong> <a href="mailto:pedroaum@ufpa.br">xxx@ufpa.br</a><br />
            <strong>Links:</strong>{' '}
            <a href="http://lattes.cnpq.br/2336091762748077">Lattes CV</a> • <a href="#">LinkedIn</a> • <a href="#">Orcid ID</a>
          </div>
        </div>
        <div className="leader-info">
          <div>
            <span className="leader-tag">Coordenador do Laboratório</span>
            <h3 id="leader-heading" className="leader-name">Prof. Dr. Silvério Sirotheau  </h3>
            
            <h4 className="leader-subtitle">Afiliação Principal (UFPA):</h4>
            <ul className="leader-list">
              <li>Campus Salinópolis - Engenharia</li>
              <li>Mestrado em xxx</li>
              <li>Doutorado em xxx</li>
            </ul>

            <h4 className="leader-subtitle">Honrarias e Prêmios:</h4>
            <ul className="leader-list">
              <li>Jacob Palis Award Fulbright/ABC 2025</li>
              <li>Membro Afiliado da ABC</li>
              <li>Bolsista de Produtividade CNPq</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sponsors-section" aria-labelledby="sponsors-heading">
        <h3 id="sponsors-heading" className="sponsors-title">Agências de Fomento e Parceiros</h3>
        <div className="sponsors-grid">
          <div className="sponsor-badge" tabIndex={0} aria-label="Parceiro: UFPA"><span className="sponsor-dot" style={{backgroundColor: '#0c2340'}}></span>UFPA</div>
          <div className="sponsor-badge" tabIndex={0} aria-label="Parceiro: CNPq"><span className="sponsor-dot" style={{backgroundColor: '#005691'}}></span>CNPq</div>
          <div className="sponsor-badge" tabIndex={0} aria-label="Parceiro: Fapespa"><span className="sponsor-dot" style={{backgroundColor: '#7bb827'}}></span>Fapespa</div>
          <div className="sponsor-badge" tabIndex={0} aria-label="Parceiro: CAPES"><span className="sponsor-dot" style={{backgroundColor: '#00a896'}}></span>CAPES</div>
        </div>
      </section>
    </div>
  </motion.div>
);

export default Home;

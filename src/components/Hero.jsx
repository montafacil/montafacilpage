import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              O Marketplace que Conecta Você aos Melhores Profissionais
            </h1>
            <p className="hero-subtitle">
              Montagem de móveis, fretes e entregas rápidas, seguras e sem complicação!
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary">Começar Agora</button>
              <button className="btn btn-secondary">Saiba Mais</button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Profissionais</span>
              </div>
              <div className="stat">
                <span className="stat-number">100K+</span>
                <span className="stat-label">Clientes</span>
              </div>
              <div className="stat">
                <span className="stat-number">500K+</span>
                <span className="stat-label">Serviços</span>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-globe">
              <span className="globe-icon">🌍</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
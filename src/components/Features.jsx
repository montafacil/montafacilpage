import React from 'react';
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: '📍',
      title: 'Geolocalização',
      description: 'Profissionais próximos de você em tempo real'
    },
    {
      icon: '⚡',
      title: 'Rapidez',
      description: 'Em minutos, o profissional chega até você'
    },
    {
      icon: '🛡️',
      title: 'Segurança',
      description: 'Pagamentos seguros e avaliações confiáveis'
    },
    {
      icon: '👥',
      title: 'Profissionais Qualificados',
      description: 'Só os melhores profissionais da região'
    },
    {
      icon: '💳',
      title: 'Pagamento Seguro',
      description: 'Múltiplas formas de pagamento'
    },
    {
      icon: '⭐',
      title: 'Avaliações Reais',
      description: 'Feedback transparente de clientes reais'
    }
  ];

  return (
    <section className="features" id="features">
      <div className="container">
        <h2 className="section-title">Por Que Escolher Monta Fácil?</h2>
        <p className="section-subtitle">Uma plataforma completa para suas necessidades</p>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
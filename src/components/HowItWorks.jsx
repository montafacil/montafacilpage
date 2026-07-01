import React from 'react';
import './HowItWorks.css';

const HowItWorks = () => {
  const steps = [
    {
      number: 1,
      title: 'Solicite pelo App',
      description: 'Abra o app e crie sua solicitação com foto e detalhes'
    },
    {
      number: 2,
      title: 'Receba Propostas',
      description: 'Profissionais próximos enviam suas melhores propostas'
    },
    {
      number: 3,
      title: 'Escolha o Melhor',
      description: 'Compare preços, avaliações e escolha seu profissional'
    },
    {
      number: 4,
      title: 'Acompanhe em Tempo Real',
      description: 'Localize o profissional em tempo real no mapa'
    },
    {
      number: 5,
      title: 'Serviço Concluído',
      description: 'Avalie e pague com segurança pelo app'
    }
  ];

  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <h2 className="section-title">Como Funciona</h2>
        <p className="section-subtitle">Um processo simples e eficiente</p>
        
        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step">
              <div className="step-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              {index < steps.length - 1 && <div className="step-arrow">→</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
import React from 'react';
import './Pricing.css';

const Pricing = () => {
  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <h2 className="section-title">Preços Transparentes</h2>
        <p className="section-subtitle">Sem taxas ocultas, apenas honestidade</p>
        
        <div className="pricing-card">
          <div className="pricing-header">
            <h3>Taxa da Plataforma</h3>
            <p className="price">5%</p>
          </div>
          <div className="pricing-body">
            <p>A plataforma retém apenas <strong>5% do valor do serviço</strong></p>
            <ul className="pricing-features">
              <li>✓ Mais transparência, mais ganhos para você</li>
              <li>✓ Sem taxas ocultas ou surpresas</li>
              <li>✓ Suporte 24/7 dedicado</li>
              <li>✓ Seguro de responsabilidade civil</li>
              <li>✓ Pagamento rápido e seguro</li>
            </ul>
          </div>
          <button className="btn btn-primary" style={{width: '100%'}}>Começar a Ganhar</button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
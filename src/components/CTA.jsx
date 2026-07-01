import React from 'react';
import './CTA.css';

const CTA = () => {
  return (
    <section className="cta" id="contact">
      <div className="container">
        <div className="cta-content">
          <h2>Pronto para Começar?</h2>
          <p>Junte-se a milhares de profissionais e clientes que já usam Monta Fácil</p>
          <div className="cta-buttons">
            <button className="btn btn-primary">Baixar App iOS</button>
            <button className="btn btn-primary">Baixar App Android</button>
          </div>
          <p className="cta-subtitle">Cadastre-se agora como parceiro e comece a ganhar</p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
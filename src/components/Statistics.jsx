import React from 'react';
import './Statistics.css';

const Statistics = () => {
  const stats = [
    { label: 'Profissionais Ativos', value: '50K+' },
    { label: 'Clientes Satisfeitos', value: '100K+' },
    { label: 'Serviços Realizados', value: '500K+' },
    { label: 'Cidades Atendidas', value: '150+' }
  ];

  return (
    <section className="statistics">
      <div className="container">
        <h2 className="section-title">Números Que Falam</h2>
        <p className="section-subtitle">Crescimento consistente e confiança dos usuários</p>
        
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
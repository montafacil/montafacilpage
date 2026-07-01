import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo">
          <span className="logo-text">🏗️ MONTA</span>
          <span className="logo-accent">FÁCIL</span>
        </div>
        
        <button 
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>

        <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
          <a href="#features">Recursos</a>
          <a href="#how-it-works">Como Funciona</a>
          <a href="#pricing">Preços</a>
          <a href="#contact">Contato</a>
        </nav>

        <button className="btn btn-primary">Baixar App</button>
      </div>
    </header>
  );
};

export default Header;
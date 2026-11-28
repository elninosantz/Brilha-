import React from 'react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__brand">
          <h3 className="footer__logo">BRILHAÊ</h3>
          <p>Cuidado, confiança e atenção aos detalhes.</p>
        </div>
        <div className="footer__links">
          <a href="#sobre">Sobre Mim</a>
          <a href="#como-funciona">Como Funciona</a>
          <a href="#valores">Valores</a>
          <a href="#contato">Como Agendar</a>
        </div>
        <div className="footer__copy">
          <p>&copy; {year} Brilhaê por Larissa Santana. Todos os direitos reservados.</p>
          <p>Rio das Ostras, RJ</p>
        </div>
      </div>
    </footer>
  );
}

import React from 'react';
import florImg from '../assets/images/flor.png';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__container">
        <div className="hero__content">
          <h1 className="hero__title">BRILHAÊ</h1>
          <p className="hero__subtitle">Por Larissa Santana</p>
          <p className="hero__tagline">
            Faxina com atendimento personalizado em Rio das Ostras.
          </p>
          <a href="#contato" className="hero__cta">Agende seu atendimento</a>
        </div>
        <div className="hero__image">
          <img src={florImg} alt="Flor decorativa Brilhaê" />
        </div>
      </div>
    </section>
  );
}

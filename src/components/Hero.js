import React, { useRef } from 'react';
import florImg from '../assets/images/flor-new.png';
import './Hero.css';

export default function Hero({ titleRef }) {
  return (
    <section id="hero" className="hero">
      <div className="hero__container">
        <div className="hero__image">
          <img src={florImg} alt="Flor decorativa Brilhaê" />
        </div>
        <div className="hero__content">
          <h1 className="hero__title" ref={titleRef}>BRILHAÊ</h1>
          <p className="hero__subtitle">Por Larissa Santana</p>
          <p className="hero__tagline">
            Faxina com atendimento personalizado em Rio das Ostras.
          </p>
        </div>
      </div>
      <a href="#sobre" className="hero__scroll" aria-label="Rolar para baixo">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </a>
    </section>
  );
}

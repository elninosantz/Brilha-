import React from 'react';
import './About.css';

export default function About() {
  return (
    <section id="sobre" className="about">
      <div className="about__container">
        <div className="about__header">
          <span className="about__label">Sobre Mim</span>
          <h2 className="about__title">Brilhaê Faxina</h2>
          <p className="about__motto">Cuidado, confiança e atenção aos detalhes.</p>
        </div>
        <div className="about__content">
          <div className="about__text">
            <p>
              Me chamo Larissa Santana, sou responsável pela Brilhaê. Acredito que
              uma casa limpa e organizada traz paz e leveza para o dia a dia, e o meu
              trabalho é cuidar do teu espaço com respeito, pontualidade e atenção às
              preferências da tua família.
            </p>
            <p>
              Cada atendimento é pensado para que você se sinta segura(o) e à vontade
              no teu próprio lar.
            </p>
          </div>
          <div className="about__values">
            <div className="about__value-item">
              <span className="about__value-icon">&#10047;</span>
              <h3>Cuidado</h3>
              <p>Cada detalhe importa no seu espaço</p>
            </div>
            <div className="about__value-item">
              <span className="about__value-icon">&#10047;</span>
              <h3>Confiança</h3>
              <p>Transparência em cada atendimento</p>
            </div>
            <div className="about__value-item">
              <span className="about__value-icon">&#10047;</span>
              <h3>Atenção</h3>
              <p>Foco nas suas preferências</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

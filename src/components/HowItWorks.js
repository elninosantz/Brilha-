import React from 'react';
import './HowItWorks.css';

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="how">
      <div className="how__container">
        <div className="how__header">
          <span className="how__label">O Serviço</span>
          <h2 className="how__title">Como Funciona</h2>
          <p className="how__subtitle">
            O serviço feito por hora permite adaptar o tempo disponível às
            prioridades da sua casa.
          </p>
        </div>

        <div className="how__grid">
          <div className="how__card">
            <div className="how__card-number">01</div>
            <h3>Foco nas suas prioridades</h3>
            <p>
              Combinamos previamente o que é mais importante para você (Ex.: cozinha,
              banheiros, sala, quartos, pisos, vidros ou organização pontual).
            </p>
          </div>

          <div className="how__card">
            <div className="how__card-number">02</div>
            <h3>Transparência no tempo</h3>
            <p>
              O ritmo do serviço respeita as horas contratadas e o nível de detalhe
              pedido para cada ambiente.
            </p>
          </div>

          <div className="how__card">
            <div className="how__card-number">03</div>
            <h3>Produtos</h3>
            <p>
              Trabalho com os produtos e utensílios disponíveis na residência, ou levo
              itens básicos combinados previamente com adicional no valor do serviço.
            </p>
          </div>

          <div className="how__card">
            <div className="how__card-number">04</div>
            <h3>Zona de atendimento</h3>
            <p>
              Atendimento residencial e comercial em Rio das Ostras. Bairros mais
              afastados do centro têm taxa de deslocamento, sempre combinado com você
              antes de fechar o agendamento.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

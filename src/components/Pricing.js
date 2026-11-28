import React from 'react';
import './Pricing.css';

export default function Pricing() {
  return (
    <section id="valores" className="pricing">
      <div className="pricing__container">
        <div className="pricing__header">
          <span className="pricing__label">Valores e Pagamentos</span>
          <h2 className="pricing__title">Pacotes por Hora</h2>
          <p className="pricing__subtitle">
            Escolha a duração que melhor se adapta à necessidade da tua casa.
          </p>
        </div>

        <div className="pricing__cards">
          <div className="pricing__card">
            <div className="pricing__card-hours">4 horas</div>
            <div className="pricing__card-price">R$ 200<span>,00</span></div>
            <p className="pricing__card-desc">
              Ideal para manutenção rápida ou áreas prioritárias.
            </p>
          </div>

          <div className="pricing__card pricing__card--featured">
            <div className="pricing__card-badge">Mais escolhido</div>
            <div className="pricing__card-hours">6 horas</div>
            <div className="pricing__card-price">R$ 240<span>,00</span></div>
            <p className="pricing__card-desc">
              Indicado para uma limpeza mais completa do dia a dia.
            </p>
          </div>

          <div className="pricing__card">
            <div className="pricing__card-hours">8 horas</div>
            <div className="pricing__card-price">R$ 280<span>,00</span></div>
            <p className="pricing__card-desc">
              Pensado para casas maiores ou rotinas mais exigentes.
            </p>
          </div>
        </div>

        <div className="pricing__info">
          <div className="pricing__info-block">
            <h3>Acréscimos e condições</h3>
            <ul>
              <li>
                <strong>Horários:</strong> Início dos atendimentos a partir das 7h e
                finalizados até às 18h.
              </li>
              <li>
                <strong>Hora extra:</strong> Adicional de R$20,00/hora sem poder
                ultrapassar o horário limite das 18h.
              </li>
            </ul>
          </div>

          <div className="pricing__info-block">
            <h3>Formas de pagamento</h3>
            <div className="pricing__payment-methods">
              <span className="pricing__payment-tag">Dinheiro</span>
              <span className="pricing__payment-tag">PIX</span>
              <span className="pricing__payment-tag">Crédito via link</span>
            </div>
          </div>

          <div className="pricing__info-block">
            <h3>O que não está incluso</h3>
            <p>
              Para manter a qualidade e o tempo de cada pacote, não realizamos:
              lavagem ou passadoria de roupas, preparo de refeições, recolhimento de
              fezes de pets, organização de partes internas de armários, limpeza
              pesada/pós-obra, remoção/arraste de móveis pesados ou limpeza em
              áreas altas/de difícil acesso.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

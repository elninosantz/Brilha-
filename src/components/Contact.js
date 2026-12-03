import React, { useState } from 'react';
import './Contact.css';

const WHATSAPP_NUMBER = '5521975082473';

export default function Contact() {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    nome: '',
    endereco: '',
    data: '',
    horas: '6',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const horasLabel = form.horas === '4' ? '4 horas' : form.horas === '6' ? '6 horas' : '8 horas';
    const msg = encodeURIComponent(
      `Olá! Gostaria de agendar uma limpeza com a Brilhaê.\n\n` +
      `*Nome:* ${form.nome}\n` +
      `*Endereço:* ${form.endereco}\n` +
      `*Data desejada:* ${form.data}\n` +
      `*Pacote:* ${horasLabel}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
    setModalOpen(false);
  };

  return (
    <section id="contato" className="contact">
      <div className="contact__container">
        <div className="contact__header">
          <span className="contact__label">Agende</span>
          <h2 className="contact__title">Como Agendar sua Limpeza?</h2>
          <p className="contact__subtitle">
            Para agendar ou pedir um orçamento rápido, envie uma mensagem com
            estas informações:
          </p>
        </div>

        <div className="contact__content">
          <div className="contact__steps">
            <div className="contact__step">
              <div className="contact__step-number">1</div>
              <div>
                <h3>Seu nome</h3>
                <p>Para que possamos te identificar no atendimento.</p>
              </div>
            </div>
            <div className="contact__step">
              <div className="contact__step-number">2</div>
              <div>
                <h3>Endereço</h3>
                <p>Para verificarmos a zona de atendimento e planejar a rota.</p>
              </div>
            </div>
            <div className="contact__step">
              <div className="contact__step-number">3</div>
              <div>
                <h3>Data desejada</h3>
                <p>Escolha o melhor dia para o seu atendimento.</p>
              </div>
            </div>
            <div className="contact__step">
              <div className="contact__step-number">4</div>
              <div>
                <h3>Pacote de horas</h3>
                <p>Escolha entre 4h, 6h ou 8h, ou diga o que precisa priorizar.</p>
              </div>
            </div>
          </div>

          <div className="contact__cta-area">
            <p className="contact__cta-text">
              Agende pelo WhatsApp
            </p>
            <button
              type="button"
              className="contact__whatsapp-btn"
              onClick={() => setModalOpen(true)}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Agendar pelo WhatsApp
            </button>
            <p className="contact__note">
              Atendimento em Rio das Ostras e região.
            </p>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="modal__overlay" onClick={() => setModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal__close"
              onClick={() => setModalOpen(false)}
              aria-label="Fechar"
            >
              &times;
            </button>
            <h2 className="modal__title">Agendar Limpeza</h2>
            <p className="modal__subtitle">
              Preencha os dados abaixo e enviaremos direto pelo WhatsApp.
            </p>
            <form className="modal__form" onSubmit={handleSubmit}>
              <label className="modal__field">
                <span>Nome</span>
                <input
                  type="text"
                  name="nome"
                  value={form.nome}
                  onChange={handleChange}
                  placeholder="Seu nome completo"
                  required
                />
              </label>
              <label className="modal__field">
                <span>Endereço</span>
                <input
                  type="text"
                  name="endereco"
                  value={form.endereco}
                  onChange={handleChange}
                  placeholder="Rua, número e bairro"
                  required
                />
              </label>
              <label className="modal__field">
                <span>Data desejada</span>
                <input
                  type="date"
                  name="data"
                  value={form.data}
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="modal__field">
                <span>Pacote de horas</span>
                <select name="horas" value={form.horas} onChange={handleChange}>
                  <option value="4">4 horas — R$200</option>
                  <option value="6">6 horas — R$240 (mais escolhido)</option>
                  <option value="8">8 horas — R$280</option>
                </select>
              </label>
              <button type="submit" className="modal__submit">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Enviar pelo WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

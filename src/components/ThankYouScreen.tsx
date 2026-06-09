import React, { useEffect } from 'react';
import logo from '../assets/logo.png';
import mascot from '../assets/mascot.png';

const ThankYouScreen: React.FC = () => {
  useEffect(() => {
    // Auto-reset após 5 segundos
    const timer = setTimeout(() => {
      window.location.reload();
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="screen thank-you-screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: '100%' }}></div>
      </div>

      <div className="screen-content">
        <div className="thank-you-hero">
          <img src={mascot} alt="Mascote Safe Cat acenando" className="thank-you-mascot" />
          <h1 className="thank-you-title">Obrigado!</h1>
        </div>

        <p className="screen-subtitle">
          Recebemos suas informações. Nossa equipe entrará em contato em breve para ajudar a encontrar a melhor solução para proteger seu gato.
        </p>

        <div className="thank-you-details">
          <div className="detail-item">
            <span className="detail-icon">💬</span>
            <span className="detail-text">Nossa equipe entrará em contato com você</span>
          </div>
          <div className="detail-item">
            <span className="detail-icon">⏱️</span>
            <span className="detail-text">Responderemos em até 24 horas</span>
          </div>
          <div className="detail-item">
            <span className="detail-icon">🐱</span>
            <span className="detail-text">Seu gato estará mais seguro em breve</span>
          </div>
        </div>

        <p className="auto-reset-message">
          Voltando ao início em alguns segundos...
        </p>

        <img src={logo} alt="Safe Cat - Telas de Proteção" className="thank-you-logo" />
      </div>
    </div>
  );
};

export default ThankYouScreen;

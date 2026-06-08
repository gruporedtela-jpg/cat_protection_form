import React from 'react';
import logo from '../assets/logo.png';
import mascot from '../assets/mascot.png';

interface WelcomeScreenProps {
  onNext: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNext }) => {
  return (
    <div className="screen welcome-screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: '14%' }}></div>
      </div>

      <div className="screen-content">
        <img src={logo} alt="Safe Cat - Telas de Proteção" className="welcome-logo-img" />

        <img src={mascot} alt="Mascote Safe Cat" className="welcome-mascot" />

        <h1 className="screen-title">Seu gato está realmente seguro?</h1>

        <p className="screen-subtitle">
          Responda algumas perguntas rápidas e receba uma avaliação gratuita.
        </p>

        <button className="btn btn-primary" onClick={onNext}>
          Começar
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;


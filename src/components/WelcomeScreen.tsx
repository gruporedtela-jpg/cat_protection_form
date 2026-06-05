import React from 'react';

interface WelcomeScreenProps {
  onNext: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNext }) => {
  return (
    <div className="screen welcome-screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: '11%' }}></div>
      </div>
      
      <div className="screen-content">
        <div className="welcome-logo">
          <svg viewBox="0 0 200 200" width="120" height="120">
            {/* Cabeça do gato */}
            <path
              d="M 100 40 Q 120 30 130 50 L 140 40 Q 145 35 150 45 L 140 60 Q 135 70 120 75 Q 110 80 100 80 Q 90 80 80 75 Q 65 70 60 60 L 50 45 Q 55 35 60 40 L 70 50 Q 80 30 100 40 Z"
              fill="#2B8A99"
            />
            {/* Olho */}
            <circle cx="95" cy="60" r="4" fill="white" />
            {/* Corpo */}
            <path
              d="M 85 85 Q 75 95 70 115 Q 68 130 75 145 Q 85 155 100 155 Q 115 155 125 145 Q 132 130 130 115 Q 125 95 115 85 Z"
              fill="#2B8A99"
            />
            {/* Cauda */}
            <path
              d="M 115 100 Q 135 105 145 90 Q 150 80 145 70"
              stroke="#2B8A99"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </div>
        
        <h1 className="screen-title">Seu gato está realmente seguro?</h1>
        
        <p className="screen-subtitle">
          Responda algumas perguntas rápidas e receba uma avaliação gratuita.
        </p>
        
        <div className="welcome-features">
          <div className="feature">
            <span className="feature-icon">✓</span>
            <span className="feature-text">Avaliação gratuita</span>
          </div>
          <div className="feature">
            <span className="feature-icon">✓</span>
            <span className="feature-text">Leva menos de 1 minuto</span>
          </div>
          <div className="feature">
            <span className="feature-icon">✓</span>
            <span className="feature-text">Soluções personalizadas</span>
          </div>
        </div>
        
        <button className="btn btn-primary" onClick={onNext}>
          Começar
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;

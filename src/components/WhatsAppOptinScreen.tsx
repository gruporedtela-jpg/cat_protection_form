import React, { useState } from 'react';

interface WhatsAppOptinScreenProps {
  onNext: (optin: string) => void;
  onPrevious: () => void;
}

const WhatsAppOptinScreen: React.FC<WhatsAppOptinScreenProps> = ({ onNext, onPrevious }) => {
  const [selected, setSelected] = useState<string>('');

  const options = ['Sim', 'Não'];

  const handleNext = () => {
    if (selected) {
      onNext(selected);
    }
  };

  return (
    <div className="screen form-screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: '88%' }}></div>
      </div>
      
      <div className="screen-content">
        <h2 className="screen-question">Deseja receber uma avaliação gratuita pelo WhatsApp?</h2>
        
        <div className="options-container">
          {options.map((option) => (
            <button
              key={option}
              className={`option-button ${selected === option ? 'selected' : ''}`}
              onClick={() => setSelected(option)}
            >
              {option}
            </button>
          ))}
        </div>
        
        <div className="nav-buttons">
          <button className="btn btn-secondary" onClick={onPrevious}>
            ← Voltar
          </button>
          <button
            className="btn btn-primary"
            onClick={handleNext}
            disabled={!selected}
            style={{ opacity: selected ? 1 : 0.5 }}
          >
            Enviar →
          </button>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppOptinScreen;

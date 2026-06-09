import React, { useState } from 'react';

interface WhatsAppScreenProps {
  onNext: (whatsapp: string) => void;
  onPrevious: () => void;
}

const WhatsAppScreen: React.FC<WhatsAppScreenProps> = ({ onNext, onPrevious }) => {
  const [whatsapp, setWhatsapp] = useState('');

  const handleNext = () => {
    if (whatsapp.trim()) {
      onNext(whatsapp);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleNext();
    }
  };

  return (
    <div className="screen form-screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: '80%' }}></div>
      </div>

      <div className="screen-content">
        <h2 className="screen-question">Qual seu número de WhatsApp?</h2>

        <input
          type="tel"
          className="input-field"
          placeholder="(00) 00000-0000"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          onKeyPress={handleKeyPress}
          autoFocus
        />

        <div className="nav-buttons">
          <button className="btn btn-secondary" onClick={onPrevious}>
            ← Voltar
          </button>
          <button
            className="btn btn-primary"
            onClick={handleNext}
            disabled={!whatsapp.trim()}
            style={{ opacity: whatsapp.trim() ? 1 : 0.5 }}
          >
            Próximo →
          </button>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppScreen;

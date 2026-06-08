import React, { useState } from 'react';

interface WhatsAppScreenProps {
  onNext: (whatsapp: string) => void;
  onPrevious: () => void;
}

const WhatsAppScreen: React.FC<WhatsAppScreenProps> = ({ onNext, onPrevious }) => {
  const [whatsapp, setWhatsapp] = useState('');

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 11) {
      value = value.slice(0, 11);
    }
    
    if (value.length <= 2) {
      setWhatsapp(value);
    } else if (value.length <= 7) {
      setWhatsapp(`(${value.slice(0, 2)}) ${value.slice(2)}`);
    } else {
      setWhatsapp(`(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`);
    }
  };

  const handleNext = () => {
    if (whatsapp.replace(/\D/g, '').length === 11) {
      onNext(whatsapp);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleNext();
    }
  };

  const isValid = whatsapp.replace(/\D/g, '').length === 11;

  return (
    <div className="screen form-screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: '42%' }}></div>
      </div>
      
      <div className="screen-content">
        <h2 className="screen-question">Qual é o seu WhatsApp?</h2>
        
        <input
          type="tel"
          className="input-field"
          placeholder="(11) 99999-9999"
          value={whatsapp}
          onChange={handlePhoneChange}
          onKeyPress={handleKeyPress}
          autoFocus
        />
        
        <p className="input-hint">
          {whatsapp.replace(/\D/g, '').length}/11 dígitos
        </p>
        
        <div className="nav-buttons">
          <button className="btn btn-secondary" onClick={onPrevious}>
            ← Voltar
          </button>
          <button
            className="btn btn-primary"
            onClick={handleNext}
            disabled={!isValid}
            style={{ opacity: isValid ? 1 : 0.5 }}
          >
            Próximo →
          </button>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppScreen;

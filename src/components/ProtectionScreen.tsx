import React, { useState } from 'react';

interface ProtectionScreenProps {
  onNext: (protection: string[]) => void;
  onPrevious: () => void;
}

const ProtectionScreen: React.FC<ProtectionScreenProps> = ({ onNext, onPrevious }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const options = [
    'Janelas',
    'Sacada',
    'Muro',
    'Quintal',
    'Garden',
    'Tela removível',
    'Gatil',
    'Mão Francesa',
  ];

  const toggleOption = (option: string) => {
    setSelected((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  const handleNext = () => {
    if (selected.length > 0) {
      onNext(selected);
    }
  };

  return (
    <div className="screen form-screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: '85%' }}></div>
      </div>
      
      <div className="screen-content">
        <h2 className="screen-question">Onde você deseja a rede de proteção?</h2>
        
        <div className="options-grid">
          {options.map((option) => (
            <button
              key={option}
              className={`option-button ${selected.includes(option) ? 'selected' : ''}`}
              onClick={() => toggleOption(option)}
            >
              <span className="option-checkbox">
                {selected.includes(option) && '✓'}
              </span>
              {option}
            </button>
          ))}
        </div>
        
        <p className="selection-hint">
          {selected.length > 0 ? `${selected.length} selecionado(s)` : 'Selecione pelo menos uma opção'}
        </p>
        
        <div className="nav-buttons">
          <button className="btn btn-secondary" onClick={onPrevious}>
            ← Voltar
          </button>
          <button
            className="btn btn-primary"
            onClick={handleNext}
            disabled={selected.length === 0}
            style={{ opacity: selected.length > 0 ? 1 : 0.5 }}
          >
            Finalizar →
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProtectionScreen;

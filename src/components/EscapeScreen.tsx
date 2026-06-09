import React, { useState } from 'react';

interface EscapeScreenProps {
  onNext: (escaped: string) => void;
  onPrevious: () => void;
}

const EscapeScreen: React.FC<EscapeScreenProps> = ({ onNext, onPrevious }) => {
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
        <div className="progress-fill" style={{ width: '100%' }}></div>
      </div>
      
      <div className="screen-content">
        <h2 className="screen-question">Seu gato já tentou escapar?</h2>
        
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
            Próximo →
          </button>
        </div>
      </div>
    </div>
  );
};

export default EscapeScreen;

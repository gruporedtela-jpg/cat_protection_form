import React, { useState } from 'react';

interface AddressScreenProps {
  onNext: (address: string) => void;
  onPrevious: () => void;
}

const AddressScreen: React.FC<AddressScreenProps> = ({ onNext, onPrevious }) => {
  const [address, setAddress] = useState('');

  const handleNext = () => {
    if (address.trim()) {
      onNext(address);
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
        <div className="progress-fill" style={{ width: '40%' }}></div>
      </div>
      
      <div className="screen-content">
        <h2 className="screen-question">Qual seu endereço?</h2>
        
        <input
          type="text"
          className="input-field"
          placeholder="Rua, número, bairro, cidade"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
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
            disabled={!address.trim()}
            style={{ opacity: address.trim() ? 1 : 0.5 }}
          >
            Próximo →
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddressScreen;

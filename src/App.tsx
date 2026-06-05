import { useState } from 'react';
import './App.css';
import './screens.css';
import WelcomeScreen from './components/WelcomeScreen';
import NameScreen from './components/NameScreen';
import WhatsAppScreen from './components/WhatsAppScreen';
import AddressScreen from './components/AddressScreen';
import ProtectionScreen from './components/ProtectionScreen';
import SolutionScreen from './components/SolutionScreen';
import EscapeScreen from './components/EscapeScreen';
import WhatsAppOptinScreen from './components/WhatsAppOptinScreen';
import ThankYouScreen from './components/ThankYouScreen';
import { sendFormDataToWhatsApp, simulateSend } from './services/whatsappService';

export interface FormData {
  name: string;
  whatsapp: string;
  address: string;
  protection: string[];
  solution: string;
  escaped: string;
  whatsappOptin: string;
}

function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    whatsapp: '',
    address: '',
    protection: [],
    solution: '',
    escaped: '',
    whatsappOptin: '',
  });

  const handleNext = (data: Partial<FormData>) => {
    setFormData({ ...formData, ...data });
    setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    console.log('Formulário completo:', formData);
    
    // Tentar enviar para WhatsApp
    if (formData.whatsappOptin === 'Sim') {
      const result = await sendFormDataToWhatsApp(formData, 'serverless');
      console.log('Resultado do envio:', result);
    } else {
      // Se não quer receber por WhatsApp, apenas simular
      simulateSend(formData);
    }
    
    setCurrentStep(currentStep + 1);
  };

  const screens = [
    <WelcomeScreen key="welcome" onNext={() => handleNext({})} />,
    <NameScreen key="name" onNext={(name) => handleNext({ name })} onPrevious={handlePrevious} />,
    <WhatsAppScreen key="whatsapp" onNext={(whatsapp) => handleNext({ whatsapp })} onPrevious={handlePrevious} />,
    <AddressScreen key="address" onNext={(address) => handleNext({ address })} onPrevious={handlePrevious} />,
    <ProtectionScreen key="protection" onNext={(protection) => handleNext({ protection })} onPrevious={handlePrevious} />,
    <SolutionScreen key="solution" onNext={(solution) => handleNext({ solution })} onPrevious={handlePrevious} />,
    <EscapeScreen key="escape" onNext={(escaped) => handleNext({ escaped })} onPrevious={handlePrevious} />,
    <WhatsAppOptinScreen key="optin" onNext={(whatsappOptin) => { handleNext({ whatsappOptin }); handleSubmit(); }} onPrevious={handlePrevious} />,
    <ThankYouScreen key="thankyou" />,
  ];

  return (
    <div className="app">
      {screens[currentStep]}
    </div>
  );
}

export default App;

import { useState } from 'react';
import './App.css';
import './screens.css';
import WelcomeScreen from './components/WelcomeScreen';
import NameScreen from './components/NameScreen';
import AddressScreen from './components/AddressScreen';
import ProtectionScreen from './components/ProtectionScreen';
import WhatsAppScreen from './components/WhatsAppScreen';
import EscapeScreen from './components/EscapeScreen';
import ThankYouScreen from './components/ThankYouScreen';
import { sendFormDataToWhatsApp } from './services/whatsappService';

export interface FormData {
  name: string;
  address: string;
  protection: string[];
  whatsapp: string;
  escaped: string;
}

function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    address: '',
    protection: [],
    whatsapp: '',
    escaped: '',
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

  const handleFinish = async (escaped: string) => {
    const finalData = { ...formData, escaped };
    setFormData(finalData);
    console.log('Formulário completo:', finalData);

    const result = await sendFormDataToWhatsApp(finalData, 'serverless');
    console.log('Resultado do envio:', result);

    setCurrentStep(currentStep + 1);
  };

  const screens = [
    <WelcomeScreen key="welcome" onNext={() => handleNext({})} />,
    <NameScreen key="name" onNext={(name) => handleNext({ name })} onPrevious={handlePrevious} />,
    <AddressScreen key="address" onNext={(address) => handleNext({ address })} onPrevious={handlePrevious} />,
    <ProtectionScreen key="protection" onNext={(protection) => handleNext({ protection })} onPrevious={handlePrevious} />,
    <WhatsAppScreen key="whatsapp" onNext={(whatsapp) => handleNext({ whatsapp })} onPrevious={handlePrevious} />,
    <EscapeScreen key="escape" onNext={handleFinish} onPrevious={handlePrevious} />,
    <ThankYouScreen key="thankyou" />,
  ];

  return (
    <div className="app">
      {screens[currentStep]}
    </div>
  );
}

export default App;

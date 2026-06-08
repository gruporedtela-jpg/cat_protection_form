import { useState } from 'react';
import './App.css';
import './screens.css';
import WelcomeScreen from './components/WelcomeScreen';
import NameScreen from './components/NameScreen';
import WhatsAppScreen from './components/WhatsAppScreen';
import AddressScreen from './components/AddressScreen';
import ProtectionScreen from './components/ProtectionScreen';
import ThankYouScreen from './components/ThankYouScreen';
import { sendFormDataToWhatsApp } from './services/whatsappService';

export interface FormData {
  name: string;
  whatsapp: string;
  address: string;
  protection: string[];
}

function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    whatsapp: '',
    address: '',
    protection: [],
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

  const handleSubmit = async (finalData: FormData) => {
    console.log('Formulário completo:', finalData);

    // Enviar dados para a equipe (função serverless / WhatsApp)
    const result = await sendFormDataToWhatsApp(finalData, 'serverless');
    console.log('Resultado do envio:', result);

    setCurrentStep((step) => step + 1);
  };

  const handleProtection = (protection: string[]) => {
    const finalData = { ...formData, protection };
    setFormData(finalData);
    handleSubmit(finalData);
  };

  const screens = [
    <WelcomeScreen key="welcome" onNext={() => handleNext({})} />,
    <NameScreen key="name" onNext={(name) => handleNext({ name })} onPrevious={handlePrevious} />,
    <WhatsAppScreen key="whatsapp" onNext={(whatsapp) => handleNext({ whatsapp })} onPrevious={handlePrevious} />,
    <AddressScreen key="address" onNext={(address) => handleNext({ address })} onPrevious={handlePrevious} />,
    <ProtectionScreen key="protection" onNext={handleProtection} onPrevious={handlePrevious} />,
    <ThankYouScreen key="thankyou" />,
  ];

  return (
    <div className="app">
      {screens[currentStep]}
    </div>
  );
}

export default App;

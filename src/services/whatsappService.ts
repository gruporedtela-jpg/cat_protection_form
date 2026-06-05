import { FormData } from '../App';

/**
 * Serviço para enviar dados do formulário para WhatsApp
 * Integra com a API oficial do WhatsApp Business
 */

export interface WhatsAppMessage {
  messaging_product: string;
  to: string;
  type: string;
  text: {
    body: string;
  };
}

/**
 * Formata os dados do formulário em uma mensagem legível para WhatsApp
 */
export const formatFormDataToMessage = (formData: FormData): string => {
  const protectionList = formData.protection.join(', ');
  const timestamp = new Date().toLocaleString('pt-BR');

  return `
🐱 *NOVA INSCRIÇÃO - SAFE CAT*

*Dados do Cliente:*
📝 Nome: ${formData.name}
📱 WhatsApp: ${formData.whatsapp}
📍 Endereço: ${formData.address}

*Informações sobre Proteção:*
🛡️ O que deseja proteger: ${protectionList}
💡 Solução de interesse: ${formData.solution}
🚪 Gato já tentou escapar: ${formData.escaped}
✉️ Deseja avaliação por WhatsApp: ${formData.whatsappOptin}

⏰ Data/Hora: ${timestamp}

---
Responda a este cliente assim que possível! 🚀
  `.trim();
};

/**
 * Envia os dados do formulário para WhatsApp via API
 * Suporta múltiplos métodos:
 * 1. Função serverless (Netlify/Vercel) - RECOMENDADO
 * 2. API oficial do WhatsApp Business
 * 3. Webhook customizado
 * 4. Backend local
 */
export const sendFormDataToWhatsApp = async (
  formData: FormData,
  method: 'serverless' | 'official' | 'webhook' | 'backend' = 'serverless'
): Promise<{ success: boolean; message: string; data?: any }> => {
  try {
    const message = formatFormDataToMessage(formData);

    switch (method) {
      case 'serverless':
        return await sendViaServerless(formData, message);
      case 'official':
        return await sendViaOfficialAPI(message);
      case 'webhook':
        return await sendViaWebhook(message);
      case 'backend':
      default:
        return await sendViaBackend(formData, message);
    }
  } catch (error) {
    console.error('Erro ao enviar para WhatsApp:', error);
    return {
      success: false,
      message: 'Erro ao enviar dados para WhatsApp',
      data: error,
    };
  }
};

/**
 * Envia via função serverless (Netlify/Vercel)
 */
const sendViaServerless = async (
  formData: FormData,
  message: string
): Promise<{ success: boolean; message: string; data?: any }> => {
  try {
    // Detectar se está em produção ou desenvolvimento
    const apiUrl = window.location.origin;
    const endpoint = `${apiUrl}/.netlify/functions/form-submission`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        formData,
        message,
        timestamp: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      return {
        success: false,
        message: 'Erro ao enviar via função serverless',
        data: error,
      };
    }

    const result = await response.json();
    return {
      success: true,
      message: result.message || 'Dados enviados com sucesso!',
      data: result,
    };
  } catch (error) {
    console.error('Erro ao chamar função serverless:', error);
    return {
      success: false,
      message: 'Erro ao conectar com servidor',
      data: error,
    };
  }
};

/**
 * Envia via API oficial do WhatsApp Business
 */
const sendViaOfficialAPI = async (
  message: string
): Promise<{ success: boolean; message: string; data?: any }> => {
  const phoneId = import.meta.env.VITE_WHATSAPP_PHONE_ID;
  const accessToken = import.meta.env.VITE_WHATSAPP_ACCESS_TOKEN;
  const recipient = import.meta.env.VITE_WHATSAPP_RECIPIENT;

  if (!phoneId || !accessToken) {
    return {
      success: false,
      message:
        'Credenciais do WhatsApp não configuradas. Configure VITE_WHATSAPP_PHONE_ID e VITE_WHATSAPP_ACCESS_TOKEN',
    };
  }

  const url = `https://graph.instagram.com/v18.0/${phoneId}/messages`;

  const payload = {
    messaging_product: 'whatsapp',
    to: recipient,
    type: 'text',
    text: {
      body: message,
    },
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.json();
    return {
      success: false,
      message: 'Erro ao enviar via API oficial do WhatsApp',
      data: error,
    };
  }

  const result = await response.json();
  return {
    success: true,
    message: 'Mensagem enviada com sucesso via WhatsApp!',
    data: result,
  };
};

/**
 * Envia via webhook customizado (para serviços como n8n, Make, etc)
 */
const sendViaWebhook = async (
  message: string
): Promise<{ success: boolean; message: string; data?: any }> => {
  const webhookUrl = import.meta.env.VITE_WEBHOOK_URL;

  if (!webhookUrl) {
    return {
      success: false,
      message: 'URL do webhook não configurada. Configure VITE_WEBHOOK_URL',
    };
  }

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message,
      timestamp: new Date().toISOString(),
    }),
  });

  if (!response.ok) {
    return {
      success: false,
      message: 'Erro ao enviar via webhook',
    };
  }

  return {
    success: true,
    message: 'Dados enviados com sucesso!',
  };
};

/**
 * Envia via backend local/serverless
 */
const sendViaBackend = async (
  formData: FormData,
  message: string
): Promise<{ success: boolean; message: string; data?: any }> => {
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  try {
    const response = await fetch(`${apiUrl}/api/form-submission`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        formData,
        message,
        timestamp: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      return {
        success: false,
        message: 'Erro ao enviar dados para o servidor',
        data: error,
      };
    }

    const result = await response.json();
    return {
      success: true,
      message: result.message || 'Dados enviados com sucesso!',
      data: result,
    };
  } catch (error) {
    console.error('Erro de conexão com backend:', error);
    return {
      success: false,
      message:
        'Erro de conexão com servidor. Verifique se o backend está rodando.',
      data: error,
    };
  }
};

/**
 * Simula o envio (útil para testes sem configuração)
 */
export const simulateSend = (formData: FormData): void => {
  const message = formatFormDataToMessage(formData);
  console.log('=== SIMULAÇÃO DE ENVIO WHATSAPP ===');
  console.log(message);
  console.log('===================================');
  alert('Dados simulados no console. Configure as credenciais do WhatsApp para enviar de verdade!');
};

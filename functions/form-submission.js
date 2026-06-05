/**
 * Função Serverless Netlify para processar submissões do formulário
 * e enviar para WhatsApp via API oficial
 * 
 * Deploy automático com Netlify
 */

const axios = require('axios');

/**
 * Formata os dados do formulário em uma mensagem legível
 */
function formatFormDataToMessage(formData) {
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
}

/**
 * Envia mensagem via WhatsApp Business API
 */
async function sendViaWhatsApp(message) {
  const phoneId = process.env.WHATSAPP_PHONE_ID;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const recipient = process.env.WHATSAPP_RECIPIENT || '5541995214192';

  if (!phoneId || !accessToken) {
    console.log('⚠️  WhatsApp não configurado, salvando dados localmente');
    return { success: false, reason: 'not_configured' };
  }

  try {
    const url = `https://graph.instagram.com/v18.0/${phoneId}/messages`;

    const payload = {
      messaging_product: 'whatsapp',
      to: recipient,
      type: 'text',
      text: {
        body: message,
      },
    };

    const response = await axios.post(url, payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      timeout: 10000,
    });

    console.log('✅ Mensagem enviada para WhatsApp:', response.data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error('❌ Erro ao enviar para WhatsApp:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Handler principal da função
 */
exports.handler = async (event, context) => {
  // Apenas aceitar POST
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Método não permitido' }),
    };
  }

  try {
    const { formData, message, timestamp } = JSON.parse(event.body);

    // Validar dados obrigatórios
    if (!formData || !formData.name || !formData.whatsapp || !formData.address) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          success: false,
          message: 'Dados obrigatórios faltando',
        }),
      };
    }

    console.log('📨 Nova submissão recebida:', {
      nome: formData.name,
      whatsapp: formData.whatsapp,
      timestamp,
    });

    // Formatar mensagem
    const formattedMessage = message || formatFormDataToMessage(formData);

    // Tentar enviar para WhatsApp
    const whatsappResult = await sendViaWhatsApp(formattedMessage);

    // Salvar em variável de ambiente ou log (Netlify Analytics)
    console.log('💾 Dados da submissão:', JSON.stringify(formData, null, 2));

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify({
        success: true,
        message: 'Formulário recebido com sucesso!',
        data: {
          id: `form_${Date.now()}`,
          timestamp,
          whatsappSent: whatsappResult.success,
        },
      }),
    };
  } catch (error) {
    console.error('❌ Erro ao processar formulário:', error);
    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify({
        success: false,
        message: 'Erro ao processar formulário',
        error: error.message,
      }),
    };
  }
};

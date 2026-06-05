/**
 * Servidor backend simples para processar submissões do formulário
 * e enviar para WhatsApp via API oficial
 * 
 * Para usar:
 * 1. npm install express cors dotenv axios
 * 2. Crie um arquivo .env com as credenciais do WhatsApp
 * 3. node server.js
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Variáveis de ambiente
const WHATSAPP_PHONE_ID = process.env.WHATSAPP_PHONE_ID;
const WHATSAPP_ACCESS_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN;
const WHATSAPP_RECIPIENT = process.env.WHATSAPP_RECIPIENT || '5541995214192';

/**
 * Endpoint para receber submissões do formulário
 */
app.post('/api/form-submission', async (req, res) => {
  try {
    const { formData, message, timestamp } = req.body;

    console.log('📨 Nova submissão recebida:', {
      nome: formData.name,
      whatsapp: formData.whatsapp,
      timestamp,
    });

    // Validar dados obrigatórios
    if (!formData.name || !formData.whatsapp || !formData.address) {
      return res.status(400).json({
        success: false,
        message: 'Dados obrigatórios faltando',
      });
    }

    // Se tem credenciais do WhatsApp, enviar via API oficial
    if (WHATSAPP_PHONE_ID && WHATSAPP_ACCESS_TOKEN) {
      const whatsappResult = await sendViaWhatsAppAPI(message);
      
      if (!whatsappResult.success) {
        console.error('❌ Erro ao enviar para WhatsApp:', whatsappResult.error);
        // Mesmo com erro, salvar os dados localmente
      } else {
        console.log('✅ Mensagem enviada para WhatsApp com sucesso!');
      }
    } else {
      console.log('⚠️  Credenciais do WhatsApp não configuradas');
      console.log('📝 Dados que seriam enviados:');
      console.log(message);
    }

    // Salvar dados localmente (em arquivo ou banco de dados)
    await saveFormData(formData, timestamp);

    res.json({
      success: true,
      message: 'Formulário recebido com sucesso!',
      data: {
        id: `form_${Date.now()}`,
        timestamp,
        whatsappSent: WHATSAPP_PHONE_ID ? true : false,
      },
    });
  } catch (error) {
    console.error('Erro ao processar formulário:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao processar formulário',
      error: error.message,
    });
  }
});

/**
 * Envia mensagem via API oficial do WhatsApp Business
 */
async function sendViaWhatsAppAPI(message) {
  try {
    if (!WHATSAPP_PHONE_ID || !WHATSAPP_ACCESS_TOKEN) {
      return {
        success: false,
        error: 'Credenciais não configuradas',
      };
    }

    const url = `https://graph.instagram.com/v18.0/${WHATSAPP_PHONE_ID}/messages`;

    const payload = {
      messaging_product: 'whatsapp',
      to: WHATSAPP_RECIPIENT,
      type: 'text',
      text: {
        body: message,
      },
    };

    const response = await axios.post(url, payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${WHATSAPP_ACCESS_TOKEN}`,
      },
    });

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data || error.message,
    };
  }
}

/**
 * Salva os dados do formulário localmente
 */
async function saveFormData(formData, timestamp) {
  try {
    const fs = await import('fs').then((m) => m.promises);
    const path = await import('path').then((m) => m.default);
    
    const dataDir = './submissions';
    const fileName = `${dataDir}/submission_${Date.now()}.json`;

    // Criar diretório se não existir
    try {
      await fs.mkdir(dataDir, { recursive: true });
    } catch (err) {
      // Diretório já existe
    }

    const data = {
      timestamp,
      formData,
      receivedAt: new Date().toISOString(),
    };

    await fs.writeFile(fileName, JSON.stringify(data, null, 2));
    console.log(`💾 Dados salvos em: ${fileName}`);
  } catch (error) {
    console.error('Erro ao salvar dados:', error);
  }
}

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    whatsappConfigured: !!WHATSAPP_PHONE_ID,
  });
});

/**
 * Endpoint para listar submissões (apenas para teste)
 */
app.get('/api/submissions', async (req, res) => {
  try {
    const fs = await import('fs').then((m) => m.promises);
    const files = await fs.readdir('./submissions').catch(() => []);
    
    const submissions = [];
    for (const file of files) {
      const content = await fs.readFile(`./submissions/${file}`, 'utf-8');
      submissions.push(JSON.parse(content));
    }

    res.json({
      success: true,
      count: submissions.length,
      submissions: submissions.sort((a, b) => 
        new Date(b.timestamp) - new Date(a.timestamp)
      ),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║  🐱 Safe Cat Form Server              ║
║  Rodando em: http://localhost:${PORT}  ║
╚════════════════════════════════════════╝

📋 Endpoints disponíveis:
  POST /api/form-submission  - Receber submissão do formulário
  GET  /api/health          - Verificar status do servidor
  GET  /api/submissions     - Listar todas as submissões

⚙️  Configuração WhatsApp:
  ${WHATSAPP_PHONE_ID ? '✅ Configurado' : '❌ Não configurado'}

📝 Para configurar, crie um arquivo .env com:
  WHATSAPP_PHONE_ID=seu_phone_id
  WHATSAPP_ACCESS_TOKEN=seu_token
  WHATSAPP_RECIPIENT=5541995214192
  `);
});

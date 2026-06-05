# 📱 Guia de Configuração - Integração WhatsApp

## 🎯 Objetivo
Enviar automaticamente as inscrições do formulário para WhatsApp via API oficial do WhatsApp Business.

## 📋 Pré-requisitos

1. **Conta Meta Business** (Facebook/Instagram)
2. **Número de telefone verificado** no WhatsApp Business
3. **Access Token** da API do WhatsApp Business
4. **Phone ID** do seu número de WhatsApp

## 🚀 Passo a Passo

### 1️⃣ Criar Conta Meta Business

1. Acesse [business.facebook.com](https://business.facebook.com)
2. Clique em "Criar conta"
3. Preencha os dados da sua empresa
4. Confirme o email

### 2️⃣ Configurar WhatsApp Business

1. No Meta Business Manager, vá para **Configurações** → **Contas**
2. Procure por **WhatsApp Business**
3. Clique em **Adicionar conta**
4. Selecione seu número de telefone ou crie um novo
5. Verifique o número via SMS ou chamada

### 3️⃣ Gerar Access Token

1. Vá para [developers.facebook.com](https://developers.facebook.com)
2. Clique em **Meus Aplicativos** → **Criar Aplicativo**
3. Escolha **Tipo de Aplicativo: Negócio**
4. Preencha os detalhes
5. Vá para **Configurações** → **Básico** e copie seu **ID do Aplicativo**
6. Vá para **Ferramentas** → **Explorador de Gráfico**
7. Selecione seu aplicativo
8. Clique em **Gerar Token de Acesso**
9. Copie o token (válido por 2 horas) ou crie um **Token de Longa Duração**

### 4️⃣ Obter Phone ID

1. No Meta Business Manager, vá para **Configurações** → **Contas do WhatsApp**
2. Clique no seu número de WhatsApp
3. Vá para **Configurações** → **Informações da Conta**
4. Copie o **ID do Número de Telefone**

### 5️⃣ Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# WhatsApp Business API
WHATSAPP_PHONE_ID=seu_phone_id_aqui
WHATSAPP_ACCESS_TOKEN=seu_access_token_aqui
WHATSAPP_RECIPIENT=5541995214192

# Backend
PORT=3000
NODE_ENV=development
```

### 6️⃣ Iniciar o Servidor

```bash
# Instalar dependências
pnpm install

# Opção 1: Rodar frontend e backend separadamente
pnpm dev          # Terminal 1 - Frontend (porta 5173)
pnpm server       # Terminal 2 - Backend (porta 3000)

# Opção 2: Rodar tudo junto
pnpm dev:all
```

## ✅ Testar a Integração

### Via Navegador

1. Abra [http://localhost:5173](http://localhost:5173)
2. Preencha o formulário completo
3. Selecione "Sim" para receber avaliação por WhatsApp
4. Clique em "Enviar"
5. Verifique se a mensagem chegou no WhatsApp (+5541995214192)

### Via cURL (Backend)

```bash
curl -X POST http://localhost:3000/api/form-submission \
  -H "Content-Type: application/json" \
  -d '{
    "formData": {
      "name": "João Silva",
      "whatsapp": "(41) 99521-4192",
      "address": "Rua das Flores, 123, Curitiba",
      "protection": ["Janelas", "Sacada"],
      "solution": "Tela de Proteção",
      "escaped": "Sim",
      "whatsappOptin": "Sim"
    },
    "message": "Teste de mensagem",
    "timestamp": "2024-06-05T12:00:00Z"
  }'
```

### Verificar Status do Servidor

```bash
curl http://localhost:3000/api/health
```

### Listar Submissões

```bash
curl http://localhost:3000/api/submissions
```

## 📊 Estrutura de Dados

### Submissão do Formulário

```json
{
  "formData": {
    "name": "João Silva",
    "whatsapp": "(41) 99521-4192",
    "address": "Rua das Flores, 123",
    "protection": ["Janelas", "Sacada", "Muro"],
    "solution": "Tela de Proteção",
    "escaped": "Sim",
    "whatsappOptin": "Sim"
  },
  "message": "Mensagem formatada para WhatsApp",
  "timestamp": "2024-06-05T12:00:00Z"
}
```

### Resposta do Servidor

```json
{
  "success": true,
  "message": "Formulário recebido com sucesso!",
  "data": {
    "id": "form_1717593600000",
    "timestamp": "2024-06-05T12:00:00Z",
    "whatsappSent": true
  }
}
```

## 🔐 Segurança

⚠️ **IMPORTANTE:**

- ❌ **Nunca** commit o arquivo `.env` no Git
- ✅ Use `.env.example` como template
- 🔒 Mantenha o Access Token seguro
- 🛡️ Use variáveis de ambiente em produção

## 🚨 Troubleshooting

### Erro: "Credenciais não configuradas"

- Verifique se o arquivo `.env` existe
- Confirme que `WHATSAPP_PHONE_ID` e `WHATSAPP_ACCESS_TOKEN` estão preenchidos

### Erro: "Falha ao enviar mensagem"

- Verifique se o Access Token ainda é válido
- Confirme que o número de telefone está verificado no WhatsApp Business
- Verifique se o `WHATSAPP_RECIPIENT` está no formato correto (com código do país)

### Backend não responde

- Verifique se o servidor está rodando: `curl http://localhost:3000/api/health`
- Confirme que a porta 3000 não está em uso
- Verifique os logs do servidor

## 📚 Recursos Adicionais

- [Documentação WhatsApp Business API](https://developers.facebook.com/docs/whatsapp/cloud-api/get-started)
- [Meta Business Manager](https://business.facebook.com)
- [Explorador de Gráfico do Facebook](https://developers.facebook.com/tools/explorer)

## 💡 Alternativas Gratuitas

Se preferir não usar a API oficial, existem alternativas:

1. **n8n** - Automação visual (gratuito com auto-hospedagem)
2. **Make (Integromat)** - Automação com webhooks
3. **Zapier** - Integração com múltiplos serviços (plano gratuito limitado)
4. **Evolution API** - API open-source para WhatsApp

## 📞 Suporte

Para mais informações sobre a integração WhatsApp, consulte:
- Documentação do servidor: `server.js`
- Serviço de envio: `src/services/whatsappService.ts`

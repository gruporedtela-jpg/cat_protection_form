# 🐱 Safe Cat - Formulário Interativo para Totem Touchscreen

Formulário multi-etapas moderno e intuitivo para captar clientes interessados em telas de proteção para gatos, com integração automática de envio para WhatsApp.

## ✨ Características

### 🎨 Design
- **Cores da marca Safe Cat**: Azul teal (#2B8A99) e cinza escuro
- **Interface responsiva**: Otimizada para touchscreen
- **Animações suaves**: Transições elegantes entre telas
- **Barra de progresso**: Indicador visual do avanço
- **Logo animada**: Ilustração de gato com efeito bounce

### 📱 Funcionalidades
- **9 telas** com fluxo intuitivo
- **Validação de dados** em tempo real
- **Formatação automática** de telefone
- **Múltipla escolha** com checkboxes
- **Navegação com botões Voltar/Próximo**
- **Tela final** com auto-reset após 5 segundos

### 🚀 Integração WhatsApp
- **API oficial do WhatsApp Business**
- **Mensagens de serviço gratuitas** (desde nov/2024)
- **Envio automático** de inscrições
- **Formatação profissional** das mensagens
- **Suporte a múltiplos métodos** de envio

## 📋 Estrutura do Formulário

| Tela | Pergunta | Tipo |
|------|----------|------|
| 1 | Boas-vindas | Informativo |
| 2 | Qual é o seu nome? | Texto |
| 3 | Qual é o seu WhatsApp? | Telefone |
| 4 | Qual seu endereço? | Texto |
| 5 | O que você deseja proteger? | Múltipla escolha |
| 6 | Qual solução mais chamou sua atenção? | Escolha única |
| 7 | Seu gato já tentou escapar? | Sim/Não |
| 8 | Deseja receber avaliação por WhatsApp? | Sim/Não |
| 9 | Agradecimento | Confirmação |

## 🛠️ Tecnologia

- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Express.js + Node.js
- **Integração**: API WhatsApp Business (Meta)
- **Styling**: CSS puro com variáveis CSS
- **Sem dependências externas** (além do React)

## 🚀 Quick Start

### 1. Clonar/Baixar o Projeto

```bash
cd /home/ubuntu/cat_protection_form
```

### 2. Instalar Dependências

```bash
pnpm install
```

### 3. Configurar WhatsApp (Opcional)

Crie um arquivo `.env`:

```env
WHATSAPP_PHONE_ID=seu_phone_id
WHATSAPP_ACCESS_TOKEN=seu_token
WHATSAPP_RECIPIENT=5541995214192
PORT=3000
```

Veja [WHATSAPP_SETUP.md](./WHATSAPP_SETUP.md) para instruções detalhadas.

### 4. Iniciar o Projeto

**Opção 1: Frontend apenas**
```bash
pnpm dev
```
Acesse: [http://localhost:5173](http://localhost:5173)

**Opção 2: Frontend + Backend**
```bash
pnpm dev:all
```
- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend: [http://localhost:3000](http://localhost:3000)

## 📁 Estrutura de Arquivos

```
cat_protection_form/
├── src/
│   ├── components/          # Componentes React das telas
│   │   ├── WelcomeScreen.tsx
│   │   ├── NameScreen.tsx
│   │   ├── WhatsAppScreen.tsx
│   │   ├── AddressScreen.tsx
│   │   ├── ProtectionScreen.tsx
│   │   ├── SolutionScreen.tsx
│   │   ├── EscapeScreen.tsx
│   │   ├── WhatsAppOptinScreen.tsx
│   │   └── ThankYouScreen.tsx
│   ├── services/
│   │   └── whatsappService.ts  # Serviço de integração WhatsApp
│   ├── App.tsx              # Componente principal
│   ├── App.css              # Estilos globais
│   ├── screens.css          # Estilos específicos das telas
│   └── main.tsx             # Entry point
├── server.js                # Backend Express
├── package.json
├── vite.config.ts
├── tsconfig.json
├── index.html
├── WHATSAPP_SETUP.md        # Guia de configuração WhatsApp
└── README.md                # Este arquivo
```

## 🎯 Como Usar

### Modo Demonstração (sem WhatsApp)

1. Abra [http://localhost:5173](http://localhost:5173)
2. Preencha o formulário
3. Os dados aparecerão no console do navegador
4. Na tela final, será exibida uma mensagem de sucesso

### Modo Produção (com WhatsApp)

1. Configure as credenciais do WhatsApp (veja [WHATSAPP_SETUP.md](./WHATSAPP_SETUP.md))
2. Inicie o backend: `pnpm server`
3. Inicie o frontend: `pnpm dev`
4. Preencha o formulário
5. As inscrições serão enviadas automaticamente para WhatsApp

## 📊 API Backend

### Endpoints

#### POST `/api/form-submission`
Recebe submissão do formulário

**Request:**
```json
{
  "formData": {
    "name": "João Silva",
    "whatsapp": "(41) 99521-4192",
    "address": "Rua das Flores, 123",
    "protection": ["Janelas", "Sacada"],
    "solution": "Tela de Proteção",
    "escaped": "Sim",
    "whatsappOptin": "Sim"
  },
  "message": "Mensagem formatada",
  "timestamp": "2024-06-05T12:00:00Z"
}
```

**Response:**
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

#### GET `/api/health`
Verificar status do servidor

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-06-05T12:00:00Z",
  "whatsappConfigured": true
}
```

#### GET `/api/submissions`
Listar todas as submissões

**Response:**
```json
{
  "success": true,
  "count": 5,
  "submissions": [...]
}
```

## 🔧 Customização

### Alterar Cores

Edite as variáveis CSS em `src/App.css`:

```css
:root {
  --primary-teal: #2B8A99;      /* Cor primária */
  --primary-dark: #1F5F6A;      /* Cor escura */
  --light-teal: #E8F4F6;        /* Cor clara */
  --accent-teal: #3A9AAA;       /* Cor de destaque */
}
```

### Adicionar Novas Perguntas

1. Crie um novo componente em `src/components/`
2. Importe em `src/App.tsx`
3. Adicione à array `screens`
4. Atualize a interface `FormData`

### Modificar Mensagem WhatsApp

Edite a função `formatFormDataToMessage` em `src/services/whatsappService.ts`

## 📱 Otimizações para Totem

- ✅ Botões grandes (min 60px de altura)
- ✅ Fontes legíveis (1.2rem mínimo)
- ✅ Sem hover (otimizado para touch)
- ✅ Feedback visual ao clicar
- ✅ Sem timeout (usuário controla)
- ✅ Auto-reset após conclusão

## 🚨 Troubleshooting

### Formulário não envia para WhatsApp

1. Verifique se o backend está rodando: `curl http://localhost:3000/api/health`
2. Confirme as credenciais em `.env`
3. Verifique os logs do servidor
4. Consulte [WHATSAPP_SETUP.md](./WHATSAPP_SETUP.md)

### Frontend não carrega

1. Verifique se Vite está rodando: `pnpm dev`
2. Limpe o cache: `rm -rf node_modules && pnpm install`
3. Verifique a porta 5173

### Erro de CORS

- Certifique-se de que o backend está rodando
- Verifique se `VITE_API_URL` está correto em `.env`

## 📦 Build para Produção

```bash
# Build frontend
pnpm build

# Resultado em: dist/

# Para servir em produção, use um servidor web (nginx, Apache, etc)
```

## 🔐 Segurança

- ❌ Nunca commite `.env` no Git
- ✅ Use `.env.example` como template
- 🔒 Mantenha tokens seguros
- 🛡️ Valide dados no backend

## 📞 Suporte

Para dúvidas sobre:
- **WhatsApp API**: Veja [WHATSAPP_SETUP.md](./WHATSAPP_SETUP.md)
- **Customização**: Edite os arquivos em `src/`
- **Backend**: Consulte `server.js`

## 📄 Licença

Projeto desenvolvido para Safe Cat - Telas de Proteção para Gatos

## 🎉 Próximos Passos

- [ ] Integrar com banco de dados
- [ ] Dashboard de análise
- [ ] Envio de imagens via WhatsApp
- [ ] Agendamento de visitas
- [ ] Integração com CRM

---

**Desenvolvido com ❤️ para proteger gatos** 🐱✨

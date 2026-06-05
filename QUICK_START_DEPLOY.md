# ⚡ Guia Rápido de Deploy (5 minutos)

## 🎯 Objetivo
Colocar seu formulário online de forma permanente com domínio próprio.

## ✅ Pré-requisitos
- Conta GitHub (gratuita em [github.com](https://github.com))
- Conta Netlify (gratuita em [netlify.com](https://netlify.com))

---

## 📋 Passo 1: Fazer Push para GitHub

```bash
# 1. Criar repositório no GitHub
# Acesse: https://github.com/new
# Nome: cat_protection_form
# Descrição: Safe Cat - Formulário interativo para totem touchscreen
# Clique em "Create repository"

# 2. Fazer push do código
cd /home/ubuntu/cat_protection_form

git branch -M main
git remote add origin https://github.com/SEU_USUARIO/cat_protection_form.git
git push -u origin main
```

---

## 🚀 Passo 2: Deploy em Netlify

### 2.1 Conectar Netlify ao GitHub

1. Acesse [netlify.com](https://netlify.com)
2. Clique em **"Sign up"** e escolha **"GitHub"**
3. Autorize o Netlify a acessar sua conta GitHub
4. Clique em **"New site from Git"**
5. Selecione **GitHub** como provedor
6. Procure por **`cat_protection_form`** e clique para selecionar
7. Clique em **"Deploy site"**

### 2.2 Aguardar Deploy

- Netlify fará o build automaticamente
- Você verá um link como: `https://seu-site-aleatorio.netlify.app`
- Seu site está **ONLINE**! 🎉

---

## 🔧 Passo 3: Configurar WhatsApp (Opcional)

Se quiser receber inscrições por WhatsApp:

1. Em Netlify, vá para **Site settings** → **Build & deploy** → **Environment**
2. Clique em **"Edit variables"**
3. Adicione as variáveis:
   ```
   WHATSAPP_PHONE_ID = seu_phone_id
   WHATSAPP_ACCESS_TOKEN = seu_token
   WHATSAPP_RECIPIENT = 5541995214192
   ```
4. Clique em **"Save"**
5. Vá para **Deploys** → **Trigger deploy** → **Deploy site**

> **Como obter essas credenciais?** Veja [WHATSAPP_SETUP.md](./WHATSAPP_SETUP.md)

---

## 🌐 Passo 4: Usar Domínio Próprio (Opcional)

Se tem um domínio próprio (ex: `formulario.safecat.com.br`):

1. Em Netlify, vá para **Site settings** → **Domain management**
2. Clique em **"Add custom domain"**
3. Digite seu domínio
4. Siga as instruções para configurar DNS
5. Aguarde até 48h para propagação

---

## ✨ Pronto!

Seu site está **online e permanente**! 

- 📱 Acesse em qualquer navegador
- 🔄 Atualizações automáticas (faça push no GitHub)
- 🔐 SSL/HTTPS automático
- ⚡ Rápido e confiável

---

## 🔄 Como Atualizar

Qualquer mudança no código:

```bash
git add .
git commit -m "Descrição da mudança"
git push
```

Netlify fará deploy automático em poucos minutos!

---

## 📞 Suporte Rápido

| Problema | Solução |
|----------|---------|
| Site não carrega | Aguarde 5 minutos, limpe cache do navegador |
| Build falhou | Verifique os logs em Netlify → Deploys |
| WhatsApp não funciona | Confirme credenciais em Environment variables |
| Domínio não funciona | Aguarde 48h para propagação DNS |

---

## 🎉 Parabéns!

Seu formulário está **100% online e permanente**! 🐱✨

**Próximos passos:**
- Compartilhe o link com clientes
- Configure WhatsApp para receber inscrições
- Customize o domínio (opcional)
- Monitore as submissões nos logs do Netlify

---

**Dúvidas?** Consulte:
- [README.md](./README.md) - Documentação completa
- [DEPLOY.md](./DEPLOY.md) - Opções de deploy
- [WHATSAPP_SETUP.md](./WHATSAPP_SETUP.md) - Configuração WhatsApp

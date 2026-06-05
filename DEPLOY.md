# 🚀 Guia de Deploy Permanente

Este guia explica como fazer o deploy do formulário em uma plataforma gratuita e permanente.

## 📋 Opções de Deploy

### 1️⃣ **Netlify** (RECOMENDADO - Mais fácil)

#### Vantagens:
- ✅ Funções serverless gratuitas
- ✅ Deploy automático via Git
- ✅ Domínio gratuito (seu-site.netlify.app)
- ✅ SSL/HTTPS automático
- ✅ Suporte a variáveis de ambiente

#### Passo a Passo:

1. **Criar conta no Netlify**
   - Acesse [netlify.com](https://netlify.com)
   - Clique em "Sign up"
   - Use GitHub, GitLab ou email

2. **Conectar repositório Git**
   - Clique em "New site from Git"
   - Selecione seu provedor (GitHub, GitLab, Bitbucket)
   - Autorize o Netlify
   - Selecione o repositório `cat_protection_form`

3. **Configurar build**
   - Build command: `pnpm build`
   - Publish directory: `dist`
   - Clique em "Deploy site"

4. **Configurar variáveis de ambiente**
   - Vá para **Site settings** → **Build & deploy** → **Environment**
   - Clique em "Edit variables"
   - Adicione:
     ```
     WHATSAPP_PHONE_ID=seu_phone_id
     WHATSAPP_ACCESS_TOKEN=seu_token
     WHATSAPP_RECIPIENT=5541995214192
     ```
   - Clique em "Save"

5. **Redeploy**
   - Vá para **Deploys**
   - Clique em **Trigger deploy** → **Deploy site**

6. **Seu site está online!**
   - URL: `https://seu-site.netlify.app`

---

### 2️⃣ **Vercel** (Alternativa)

#### Vantagens:
- ✅ Otimizado para Vite/React
- ✅ Deploy automático
- ✅ Domínio gratuito
- ✅ Funções serverless

#### Passo a Passo:

1. **Criar conta no Vercel**
   - Acesse [vercel.com](https://vercel.com)
   - Clique em "Sign up"
   - Use GitHub ou email

2. **Importar projeto**
   - Clique em "New Project"
   - Selecione "Import Git Repository"
   - Autorize e selecione `cat_protection_form`

3. **Configurar ambiente**
   - Em "Environment Variables", adicione:
     ```
     VITE_WHATSAPP_PHONE_ID=seu_phone_id
     VITE_WHATSAPP_ACCESS_TOKEN=seu_token
     VITE_WHATSAPP_RECIPIENT=5541995214192
     ```

4. **Deploy**
   - Clique em "Deploy"
   - Aguarde a conclusão

5. **Seu site está online!**
   - URL: `https://seu-site.vercel.app`

---

### 3️⃣ **GitHub Pages** (Mais simples, sem backend)

#### Vantagens:
- ✅ Totalmente gratuito
- ✅ Integrado com GitHub
- ✅ Sem necessidade de configuração

#### Desvantagens:
- ❌ Sem funções serverless
- ❌ Não pode enviar para WhatsApp automaticamente

#### Passo a Passo:

1. **Fazer push para GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/seu-usuario/cat_protection_form.git
   git push -u origin main
   ```

2. **Ativar GitHub Pages**
   - Vá para **Settings** → **Pages**
   - Source: `Deploy from a branch`
   - Branch: `main` / `dist`
   - Clique em "Save"

3. **Seu site está online!**
   - URL: `https://seu-usuario.github.io/cat_protection_form`

---

## 🔐 Configurar Domínio Próprio

### Em Netlify:

1. Vá para **Site settings** → **Domain management**
2. Clique em "Add custom domain"
3. Digite seu domínio (ex: `formulario.safecat.com.br`)
4. Siga as instruções para configurar DNS
5. Aguarde a propagação (até 48h)

### Em Vercel:

1. Vá para **Settings** → **Domains**
2. Clique em "Add"
3. Digite seu domínio
4. Configure os registros DNS conforme indicado

---

## 📦 Preparar Repositório Git

Se ainda não tem repositório:

```bash
cd /home/ubuntu/cat_protection_form

# Inicializar Git
git init

# Adicionar todos os arquivos
git add .

# Criar commit inicial
git commit -m "Initial commit: Safe Cat Form"

# Criar branch main
git branch -M main

# Adicionar remote (substitua seu-usuario e seu-repo)
git remote add origin https://github.com/seu-usuario/cat_protection_form.git

# Fazer push
git push -u origin main
```

---

## 🔄 Deploy Automático

Após configurar, qualquer push para `main` fará deploy automático:

```bash
# Fazer mudanças
git add .
git commit -m "Descrição das mudanças"
git push
```

O site será atualizado automaticamente em poucos minutos!

---

## 📊 Monitorar Submissões

### Em Netlify:

1. Vá para **Functions**
2. Clique em `form-submission`
3. Veja os logs em tempo real

### Em Vercel:

1. Vá para **Functions**
2. Selecione `form-submission`
3. Veja os logs e analytics

---

## 🚨 Troubleshooting

### "Build failed"

- Verifique se `pnpm install` funciona localmente
- Confirme que `pnpm build` gera a pasta `dist`
- Verifique os logs de build na plataforma

### "Função serverless não funciona"

- Confirme que `functions/form-submission.js` existe
- Verifique as variáveis de ambiente
- Consulte os logs da função

### "WhatsApp não recebe mensagens"

- Verifique se `WHATSAPP_PHONE_ID` e `WHATSAPP_ACCESS_TOKEN` estão corretos
- Confirme que o número está verificado no WhatsApp Business
- Verifique os logs da função serverless

---

## 💡 Próximos Passos

1. **Escolher plataforma** (Netlify recomendado)
2. **Criar repositório Git**
3. **Fazer push do código**
4. **Configurar variáveis de ambiente**
5. **Fazer deploy**
6. **Testar o formulário**
7. **Configurar domínio próprio** (opcional)

---

## 📞 Suporte

- **Netlify**: [docs.netlify.com](https://docs.netlify.com)
- **Vercel**: [vercel.com/docs](https://vercel.com/docs)
- **GitHub Pages**: [pages.github.com](https://pages.github.com)

---

**Seu site estará online e permanente em poucos minutos! 🚀**

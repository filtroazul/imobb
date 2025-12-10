# 🚀 Como Fazer Deploy no Vercel

## 📋 Pré-requisitos

Antes de fazer o deploy, certifique-se de que:
- ✅ Você configurou o bucket `imoveis` no Supabase
- ✅ Você testou o upload localmente e funcionou
- ✅ Seu código está em um repositório Git (GitHub, GitLab, etc.)

---

## 🌐 Passo a Passo para Deploy

### 1. Acesse o Vercel
- Vá para: https://vercel.com
- Faça login com sua conta GitHub/GitLab

### 2. Importar o Projeto
1. Clique em **"Add New..."** → **"Project"**
2. Selecione o repositório do seu projeto `ac_imoveis_frontend`
3. Clique em **"Import"**

### 3. Configurar o Projeto
Na tela de configuração:

#### Framework Preset
- **Framework:** Vite
- **Build Command:** `pnpm build` (ou deixe o padrão)
- **Output Directory:** `dist` (ou deixe o padrão)
- **Install Command:** `pnpm install` (ou deixe o padrão)

#### Root Directory
- Se o projeto está na pasta `ac_imoveis_frontend/ac_imoveis_frontend/`, configure:
  - **Root Directory:** `ac_imoveis_frontend`

### 4. **IMPORTANTE:** Adicionar Variáveis de Ambiente

⚠️ **Esta é a parte mais importante!**

Antes de clicar em "Deploy", você precisa adicionar as variáveis de ambiente:

1. Expanda a seção **"Environment Variables"**
2. Adicione as seguintes variáveis:

| Key (Nome da Variável) | Value (Valor) |
|------------------------|---------------|
| `VITE_SUPABASE_URL` | `https://ovcjlafbwxzxhwtfmde.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im92Y2psYWZiaXd4enhod3RmbWRlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3NTUxMzcsImV4cCI6MjA3OTMzMTEzN30.1zPxbr9SE3feEwQFaq-0ilf30vCTdjm0WnYXF4gUXBA` |

**Como adicionar:**
- Clique em **"Add"** ou **"Add New"**
- Cole o nome da variável no campo **"Key"**
- Cole o valor no campo **"Value"**
- **NÃO coloque aspas** nos valores
- Repita para cada variável

### 5. Deploy
Após adicionar as variáveis, clique em **"Deploy"**

O Vercel vai:
1. Instalar as dependências
2. Fazer o build do projeto
3. Publicar o site

Isso leva cerca de 1-2 minutos.

---

## ✅ Verificação Pós-Deploy

Após o deploy:
1. Acesse a URL fornecida pelo Vercel (ex: `https://seu-projeto.vercel.app`)
2. Teste a funcionalidade de upload
3. Verifique se as imagens aparecem corretamente

---

## 🔄 Redeploy (Atualizar o Site)

Se você fizer alterações no código e quiser atualizar o site:

### Opção 1: Push para o Git (Automático)
1. Faça commit das alterações: `git add . && git commit -m "mensagem"`
2. Faça push: `git push`
3. O Vercel detecta automaticamente e faz redeploy

### Opção 2: Redeploy Manual
1. Acesse o projeto no painel do Vercel
2. Vá em **"Deployments"**
3. Clique nos três pontinhos do último deploy
4. Clique em **"Redeploy"**

---

## 🔧 Adicionar/Editar Variáveis de Ambiente Depois

Se precisar adicionar ou editar variáveis após o deploy:

1. Acesse o projeto no Vercel
2. Vá em **"Settings"** → **"Environment Variables"**
3. Adicione/edite as variáveis
4. **IMPORTANTE:** Após editar, você precisa fazer **Redeploy** para as mudanças terem efeito

---

## 🐛 Problemas Comuns

### Upload não funciona no Vercel
- ✅ Verifique se as variáveis de ambiente foram adicionadas corretamente
- ✅ Verifique se o bucket `imoveis` está configurado como público no Supabase
- ✅ Verifique se as políticas de acesso (RLS) estão configuradas

### Erro "supabase is not defined"
- ✅ Verifique se as variáveis de ambiente começam com `VITE_` (não `NEXT_PUBLIC_`)
- ✅ Faça redeploy após adicionar as variáveis

### Imagens não aparecem
- ✅ Verifique se o bucket está marcado como "Public"
- ✅ Verifique se a política de SELECT (leitura) está configurada

---

## 📞 Suporte

Se tiver problemas:
1. Verifique os logs do deploy no Vercel
2. Abra o console do navegador (F12) para ver erros JavaScript
3. Verifique os logs do Supabase em: Dashboard → Logs

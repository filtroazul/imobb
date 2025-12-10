# 🚀 COMECE AQUI - Guia de Início Rápido

## 👋 Bem-vindo!

Seu projeto foi **integrado com sucesso ao Supabase**! Agora você precisa fazer algumas configurações rápidas para tudo funcionar.

---

## ⏱️ Tempo Total: ~30 minutos

- ⚙️ Configurar Supabase: **10 minutos**
- 🧪 Testar localmente: **10 minutos**
- 🌐 Deploy no Vercel: **10 minutos**

---

## 📚 Documentos Disponíveis

Você tem vários documentos de ajuda. Aqui está a ordem recomendada:

### 1️⃣ **LEIA PRIMEIRO**
- **`RESUMO_EXECUTIVO.md`** ← Entenda o que foi feito e por quê

### 2️⃣ **SIGA ESTE**
- **`CHECKLIST.md`** ← Lista passo a passo com checkboxes

### 3️⃣ **CONSULTE QUANDO NECESSÁRIO**
- **`INSTRUCOES_SUPABASE.md`** - Configurar Storage (bucket)
- **`CONFIGURAR_BANCO_DADOS.md`** - Configurar banco de dados
- **`DEPLOY_VERCEL.md`** - Fazer deploy no Vercel
- **`README_INTEGRACAO.md`** - Guia completo do projeto

### 4️⃣ **ARQUIVOS TÉCNICOS**
- **`DATABASE_SETUP.sql`** - Script SQL (copie e cole no Supabase)
- **`.env.local`** - Variáveis de ambiente (já configurado)

---

## 🎯 Passo a Passo Simplificado

### Etapa 1: Configurar o Supabase (10 min)

#### A. Criar Bucket de Storage
1. Acesse: https://supabase.com/dashboard
2. Vá em **Storage** → **New bucket**
3. Nome: `imoveis`
4. ✅ Marque "Public bucket"
5. Crie 2 políticas:
   - SELECT (leitura pública)
   - INSERT (upload público)

📖 **Detalhes:** Veja `INSTRUCOES_SUPABASE.md`

#### B. Criar Tabela no Banco
1. Vá em **SQL Editor** → **New query**
2. Copie **TODO** o conteúdo de `DATABASE_SETUP.sql`
3. Cole e clique em **Run**
4. Verifique em **Table Editor** se a tabela `imoveis` apareceu

📖 **Detalhes:** Veja `CONFIGURAR_BANCO_DADOS.md`

---

### Etapa 2: Testar Localmente (10 min)

1. Abra o terminal na pasta do projeto
2. Execute:
   ```bash
   pnpm install
   pnpm dev
   ```
3. Acesse: http://localhost:5173
4. Clique em **"Upload"** no menu
5. Preencha o formulário e envie uma imagem
6. Deve aparecer: **"Imóvel cadastrado com sucesso!"**

**Se não funcionar:**
- Abra o console do navegador (F12)
- Veja os erros e consulte `README_INTEGRACAO.md` → Solução de Problemas

---

### Etapa 3: Deploy no Vercel (10 min)

1. Faça push para o GitHub:
   ```bash
   git add .
   git commit -m "Integração com Supabase"
   git push
   ```

2. Acesse: https://vercel.com
3. **Add New** → **Project**
4. Selecione seu repositório
5. **IMPORTANTE:** Adicione as variáveis de ambiente:
   - `VITE_SUPABASE_URL` = `https://ovcjlafbwxzxhwtfmde.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (cole a chave completa do `.env.local`)
6. Clique em **Deploy**

📖 **Detalhes:** Veja `DEPLOY_VERCEL.md`

---

## ✅ Como Saber se Está Funcionando?

### ✔️ Storage Configurado Corretamente
- Você consegue fazer upload de imagens
- As imagens aparecem em: Dashboard → Storage → imoveis

### ✔️ Banco de Dados Configurado Corretamente
- Após cadastrar um imóvel, ele aparece em: Dashboard → Table Editor → imoveis
- Os dados incluem título, descrição, preço, etc.

### ✔️ Deploy no Vercel Funcionando
- O site abre normalmente na URL do Vercel
- O upload funciona igual ao local
- Não há erros no console do navegador

---

## 🆘 Problemas Comuns

### "The resource you are looking for could not be found"
❌ O bucket `imoveis` não foi criado
✅ Solução: Veja `INSTRUCOES_SUPABASE.md`

### "new row violates row-level security policy"
❌ As políticas de acesso não foram criadas
✅ Solução: Execute o script `DATABASE_SETUP.sql` novamente

### "supabase is not defined"
❌ As variáveis de ambiente não foram configuradas no Vercel
✅ Solução: Adicione as variáveis e faça redeploy

### Upload funciona mas dados não aparecem
❌ A tabela `imoveis` não foi criada
✅ Solução: Veja `CONFIGURAR_BANCO_DADOS.md`

---

## 📞 Precisa de Mais Ajuda?

1. **Consulte o `CHECKLIST.md`** - Lista completa de verificação
2. **Consulte o `README_INTEGRACAO.md`** - Guia completo com solução de problemas
3. **Veja os logs:**
   - Console do navegador (F12)
   - Supabase Dashboard → Logs
   - Vercel → Deployments → Function Logs

---

## 🎉 Pronto!

Após seguir estes passos, seu site estará **100% funcional** e pronto para uso!

**Próximos passos:**
1. Adicionar mais imóveis
2. Implementar listagem de imóveis (buscar da tabela)
3. Adicionar filtros de busca
4. Implementar autenticação (opcional)

---

**Boa sorte! 🚀**

Se tudo funcionar, você terá um site profissional de imobiliária com upload de imagens para a nuvem, tudo de graça! 💰

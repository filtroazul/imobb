# ✅ Checklist de Configuração - Site de Imobiliária

Use este checklist para garantir que tudo está configurado corretamente.

---

## 📋 Configuração do Supabase

### Storage (Armazenamento de Arquivos)

- [ ] **1. Criar bucket `imoveis`**
  - Acesse: Dashboard → Storage → New bucket
  - Nome: `imoveis`
  - ✅ Marcar como "Public bucket"
  
- [ ] **2. Configurar política de leitura (SELECT)**
  - Dentro do bucket → Policies → New Policy
  - Nome: `Permitir leitura pública`
  - Operation: `SELECT`
  - Target roles: `public`
  - USING expression: `true`
  
- [ ] **3. Configurar política de upload (INSERT)**
  - New Policy
  - Nome: `Permitir upload público`
  - Operation: `INSERT`
  - Target roles: `public`
  - WITH CHECK expression: `true`

### Database (Banco de Dados)

- [ ] **4. Executar script SQL**
  - Acesse: Dashboard → SQL Editor → New query
  - Copie todo o conteúdo de `DATABASE_SETUP.sql`
  - Cole no editor e clique em "Run"
  
- [ ] **5. Verificar se a tabela foi criada**
  - Acesse: Dashboard → Table Editor
  - Deve aparecer a tabela `imoveis` na lista
  
- [ ] **6. Verificar políticas RLS da tabela**
  - Na tabela `imoveis`, vá em "Policies"
  - Deve ter 2 políticas:
    - ✅ Permitir leitura pública (SELECT)
    - ✅ Permitir inserção pública (INSERT)

---

## 💻 Configuração Local

- [ ] **7. Verificar arquivo `.env.local`**
  - Deve existir na raiz do projeto
  - Deve conter:
    ```
    VITE_SUPABASE_URL=https://ovcjlafbwxzxhwtfmde.supabase.co
    VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
    ```
  
- [ ] **8. Instalar dependências**
  ```bash
  pnpm install
  ```
  
- [ ] **9. Rodar o projeto localmente**
  ```bash
  pnpm dev
  ```
  
- [ ] **10. Testar upload de imóvel**
  - Abra http://localhost:5173
  - Clique em "Upload" no menu
  - Preencha o formulário
  - Selecione imagens/vídeos
  - Clique em "Cadastrar Imóvel"
  - Deve aparecer: "Imóvel cadastrado com sucesso!"
  
- [ ] **11. Verificar se os arquivos foram enviados**
  - Acesse: Dashboard → Storage → imoveis
  - Deve aparecer pastas: `a-simulated-user-uuid-12345/`
  - Dentro dela, suas imagens/vídeos
  
- [ ] **12. Verificar se os dados foram salvos**
  - Acesse: Dashboard → Table Editor → imoveis
  - Deve aparecer o registro do imóvel cadastrado

---

## 🌐 Deploy no Vercel

- [ ] **13. Fazer commit e push para o GitHub**
  ```bash
  git add .
  git commit -m "Integração com Supabase"
  git push
  ```
  
- [ ] **14. Importar projeto no Vercel**
  - Acesse: https://vercel.com
  - Add New → Project
  - Selecione o repositório
  
- [ ] **15. Configurar Root Directory (se necessário)**
  - Se o projeto está em `ac_imoveis_frontend/ac_imoveis_frontend/`
  - Configure: Root Directory → `ac_imoveis_frontend`
  
- [ ] **16. Adicionar variáveis de ambiente**
  - Expanda "Environment Variables"
  - Adicione:
    - Key: `VITE_SUPABASE_URL`
    - Value: `https://ovcjlafbwxzxhwtfmde.supabase.co`
  - Adicione:
    - Key: `VITE_SUPABASE_ANON_KEY`
    - Value: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (cole a chave completa)
  
- [ ] **17. Fazer deploy**
  - Clique em "Deploy"
  - Aguarde o build (1-2 minutos)
  
- [ ] **18. Testar o site em produção**
  - Acesse a URL fornecida pelo Vercel
  - Teste o cadastro de imóvel
  - Verifique se funciona igual ao local

---

## 🧪 Testes Finais

- [ ] **19. Testar upload de imagem**
  - Selecione uma imagem PNG ou JPEG
  - Deve fazer upload com sucesso
  
- [ ] **20. Testar upload de vídeo**
  - Selecione um vídeo MP4
  - Deve fazer upload com sucesso
  
- [ ] **21. Testar validação de tamanho**
  - Tente enviar uma imagem > 10MB
  - Deve mostrar erro
  
- [ ] **22. Testar validação de tipo**
  - Tente enviar um arquivo .txt
  - Deve mostrar erro
  
- [ ] **23. Verificar URLs públicas**
  - Após upload, copie a URL da imagem do banco de dados
  - Cole no navegador
  - A imagem deve abrir

---

## 🔧 Configurações Opcionais

- [ ] **24. Configurar domínio personalizado no Vercel**
  - Settings → Domains → Add Domain
  
- [ ] **25. Configurar CORS no Supabase (se necessário)**
  - Settings → API → CORS
  
- [ ] **26. Implementar autenticação (futuro)**
  - Supabase Auth
  - Restringir uploads para usuários logados

---

## ✅ Tudo Pronto!

Se você marcou todos os itens acima, seu site está **100% funcional** e pronto para uso!

**Próximos passos:**
1. Adicionar mais imóveis
2. Implementar listagem de imóveis
3. Adicionar filtros de busca
4. Melhorar o design

---

## 🆘 Precisa de Ajuda?

Se algo não funcionou, consulte:
- `README_INTEGRACAO.md` - Guia completo
- `CONFIGURAR_BANCO_DADOS.md` - Problemas com banco de dados
- `INSTRUCOES_SUPABASE.md` - Problemas com Storage
- `DEPLOY_VERCEL.md` - Problemas com deploy

Ou abra o console do navegador (F12) para ver erros detalhados.

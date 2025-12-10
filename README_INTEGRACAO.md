# 🏠 Site de Imobiliária - Integração com Supabase

Este projeto é um site de imobiliária desenvolvido com **React + Vite** e integrado com **Supabase** para armazenamento de imagens/vídeos e dados dos imóveis.

---

## 🎯 O que foi feito

### ✅ Integração com Supabase
- Upload de imagens e vídeos diretamente para o **Supabase Storage**
- Armazenamento de dados dos imóveis no **banco de dados PostgreSQL** do Supabase
- Configuração de variáveis de ambiente para desenvolvimento e produção

### ✅ Componentes Atualizados
- **`UploadManager.jsx`** - Faz upload de arquivos para o Supabase Storage
- **`PropertyForm.jsx`** - Formulário completo para cadastrar imóveis (com upload de mídia + dados)

### ✅ Documentação Criada
- `INSTRUCOES_SUPABASE.md` - Como criar o bucket de armazenamento
- `CONFIGURAR_BANCO_DADOS.md` - Como criar a tabela no banco de dados
- `DEPLOY_VERCEL.md` - Como fazer deploy no Vercel
- `DATABASE_SETUP.sql` - Script SQL para criar a estrutura do banco

---

## 📋 Configuração Inicial (Faça uma vez)

### 1️⃣ Configurar o Supabase Storage

Siga as instruções em **`INSTRUCOES_SUPABASE.md`** para:
- Criar o bucket `imoveis`
- Configurar as políticas de acesso (permitir leitura e upload públicos)

**Tempo estimado:** 2-3 minutos

### 2️⃣ Configurar o Banco de Dados

Siga as instruções em **`CONFIGURAR_BANCO_DADOS.md`** para:
- Executar o script SQL (`DATABASE_SETUP.sql`)
- Criar a tabela `imoveis`
- Configurar as políticas de acesso

**Tempo estimado:** 2-3 minutos

### 3️⃣ Instalar Dependências

```bash
pnpm install
```

Se você não tem o `pnpm` instalado:
```bash
npm install -g pnpm
```

---

## 🚀 Como Rodar Localmente

### 1. Certifique-se de que o arquivo `.env.local` existe

O arquivo `.env.local` já foi criado com suas credenciais do Supabase:

```env
VITE_SUPABASE_URL=https://ovcjlafbwxzxhwtfmde.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**⚠️ IMPORTANTE:** Este arquivo **NÃO** deve ser enviado para o GitHub (já está no `.gitignore`).

### 2. Rodar o servidor de desenvolvimento

```bash
pnpm dev
```

O site estará disponível em: **http://localhost:5173**

### 3. Testar o Upload

1. Clique no botão **"Upload"** no menu superior
2. Preencha o formulário de cadastro de imóvel
3. Selecione imagens/vídeos
4. Clique em **"Cadastrar Imóvel"**

Se tudo estiver configurado corretamente, você verá a mensagem: **"Imóvel cadastrado com sucesso!"**

---

## 🌐 Deploy no Vercel

Siga as instruções detalhadas em **`DEPLOY_VERCEL.md`**.

**Resumo:**
1. Faça push do código para o GitHub
2. Importe o projeto no Vercel
3. **Configure as variáveis de ambiente** (VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY)
4. Faça o deploy

---

## 📁 Estrutura do Projeto

```
ac_imoveis_frontend/
├── src/
│   ├── components/
│   │   ├── PropertyForm.jsx      # Formulário de cadastro de imóveis
│   │   ├── UploadManager.jsx     # Componente de upload (standalone)
│   │   ├── SearchForm.jsx        # Formulário de busca
│   │   └── ui/                   # Componentes de UI (shadcn)
│   ├── lib/
│   │   └── supabaseClient.js     # Configuração do Supabase
│   ├── App.jsx                   # Componente principal
│   └── main.jsx                  # Entry point
├── public/                       # Arquivos estáticos
├── .env.local                    # Variáveis de ambiente (local)
├── .gitignore                    # Arquivos ignorados pelo Git
├── package.json                  # Dependências do projeto
├── vite.config.js                # Configuração do Vite
├── DATABASE_SETUP.sql            # Script SQL para criar tabelas
├── INSTRUCOES_SUPABASE.md        # Guia de configuração do Storage
├── CONFIGURAR_BANCO_DADOS.md     # Guia de configuração do banco
└── DEPLOY_VERCEL.md              # Guia de deploy no Vercel
```

---

## 🔐 Segurança

### Variáveis de Ambiente

- **Local:** Armazenadas em `.env.local` (não vai para o Git)
- **Produção:** Configuradas no painel do Vercel

### Chaves Públicas vs. Privadas

Este projeto usa apenas **chaves públicas** (`ANON_KEY`), que podem ser expostas no frontend sem problemas.

**⚠️ NUNCA** exponha a `SERVICE_ROLE_KEY` no frontend!

### Row Level Security (RLS)

O banco de dados está configurado com políticas de acesso:
- ✅ Qualquer pessoa pode **ler** imóveis
- ✅ Qualquer pessoa pode **cadastrar** imóveis
- ❌ Ninguém pode **editar** ou **deletar** imóveis (por enquanto)

Se você implementar autenticação no futuro, pode ajustar essas políticas.

---

## 🛠️ Tecnologias Utilizadas

- **React 19** - Biblioteca para construção de interfaces
- **Vite 6** - Build tool e dev server
- **Supabase** - Backend as a Service (BaaS)
  - Storage (armazenamento de arquivos)
  - PostgreSQL (banco de dados)
  - Row Level Security (controle de acesso)
- **Tailwind CSS 4** - Framework CSS
- **shadcn/ui** - Componentes de UI
- **Lucide React** - Ícones

---

## 📝 Fluxo de Cadastro de Imóvel

1. Usuário preenche o formulário (`PropertyForm.jsx`)
2. Seleciona imagens/vídeos
3. Clica em "Cadastrar Imóvel"
4. **Upload das mídias** para o Supabase Storage (bucket `imoveis`)
5. **Salvamento dos dados** na tabela `imoveis` (incluindo URLs das mídias)
6. Mensagem de sucesso é exibida

---

## 🐛 Solução de Problemas

### Erro: "supabase is not defined"
- ✅ Verifique se o arquivo `.env.local` existe e está configurado corretamente
- ✅ Reinicie o servidor de desenvolvimento (`pnpm dev`)

### Erro: "The resource you are looking for could not be found"
- ✅ Verifique se o bucket `imoveis` foi criado no Supabase
- ✅ Verifique se o bucket está marcado como "Public"

### Erro: "new row violates row-level security policy"
- ✅ Verifique se as políticas de INSERT foram criadas corretamente
- ✅ Execute o script `DATABASE_SETUP.sql` novamente

### Upload funciona mas dados não aparecem
- ✅ Verifique se a tabela `imoveis` foi criada
- ✅ Abra o Table Editor no Supabase e veja se os registros estão lá
- ✅ Verifique se a política de SELECT está habilitada

---

## 📞 Próximos Passos (Opcional)

### 1. Implementar Autenticação
- Usar Supabase Auth para login/registro
- Restringir upload apenas para usuários autenticados
- Permitir que usuários editem/deletem apenas seus próprios imóveis

### 2. Listar Imóveis Cadastrados
- Criar componente para buscar e exibir imóveis do banco de dados
- Implementar filtros (preço, localização, tipo)
- Paginação

### 3. Melhorias no Upload
- Barra de progresso real (usando eventos do Supabase)
- Compressão de imagens antes do upload
- Validação de dimensões mínimas

### 4. SEO e Performance
- Meta tags dinâmicas
- Lazy loading de imagens
- Otimização de bundle

---

## 📄 Licença

Este projeto é privado e pertence à ALEJOC.

---

## 👨‍💻 Desenvolvido por

ALEJOC - Sua presença digital está prestes a decolar 🚀

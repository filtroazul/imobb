# 🗄️ Como Configurar o Banco de Dados no Supabase

## 📋 O que vamos fazer

Vamos criar uma **tabela** no banco de dados do Supabase para armazenar as informações dos imóveis (título, descrição, preço, endereço, etc.).

---

## 🎯 Passo a Passo

### 1. Acesse o SQL Editor do Supabase

1. Vá para: https://supabase.com/dashboard
2. Faça login e selecione seu projeto
3. No menu lateral esquerdo, clique em **"SQL Editor"** (ícone de código)

### 2. Execute o Script SQL

1. Clique em **"New query"** (ou "+ New")
2. Copie **TODO** o conteúdo do arquivo `DATABASE_SETUP.sql`
3. Cole no editor SQL
4. Clique em **"Run"** (ou pressione `Ctrl+Enter`)

**O que este script faz:**
- ✅ Cria a tabela `imoveis` com todos os campos necessários
- ✅ Cria índices para melhorar a performance das buscas
- ✅ Configura as políticas de acesso (RLS) para permitir leitura e inserção públicas
- ✅ Cria um trigger para atualizar automaticamente a data de modificação

### 3. Verificar se funcionou

Após executar o script, você deve ver uma mensagem de sucesso.

Para verificar se a tabela foi criada:
1. No menu lateral, clique em **"Table Editor"**
2. Você deve ver a tabela **"imoveis"** na lista
3. Clique nela para ver a estrutura

---

## 📊 Estrutura da Tabela `imoveis`

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | UUID | ID único do imóvel (gerado automaticamente) |
| `user_id` | TEXT | ID do usuário que cadastrou (simulado por enquanto) |
| `title` | TEXT | Título do imóvel (ex: "Apartamento 3 quartos") |
| `description` | TEXT | Descrição detalhada do imóvel |
| `price` | NUMERIC | Preço do imóvel (ex: 450000.00) |
| `address` | TEXT | Endereço completo |
| `tags` | TEXT[] | Array de tags (ex: ["apartamento", "3 quartos"]) |
| `contact` | TEXT | Informações de contato |
| `media` | TEXT[] | Array de URLs das imagens/vídeos |
| `created_at` | TIMESTAMP | Data de criação (automático) |
| `updated_at` | TIMESTAMP | Data de última atualização (automático) |

---

## 🔒 Políticas de Acesso (RLS)

O script configura as seguintes permissões:

### ✅ Leitura Pública (SELECT)
Qualquer pessoa pode **ver** os imóveis cadastrados.

### ✅ Inserção Pública (INSERT)
Qualquer pessoa pode **cadastrar** novos imóveis.

> **⚠️ ATENÇÃO:** Em produção, você pode querer restringir a inserção apenas para usuários autenticados. O script SQL tem comentários mostrando como fazer isso.

### 🔐 Atualização/Deleção (UPDATE/DELETE)
Por padrão, essas operações estão **desabilitadas** para evitar que qualquer pessoa edite ou delete imóveis.

Se você implementar autenticação no futuro, pode descomentar as políticas no script SQL para permitir que usuários editem/deletem apenas seus próprios imóveis.

---

## 🧪 Testar a Tabela

Após criar a tabela, você pode testar inserindo um registro manualmente:

1. No **Table Editor**, clique na tabela `imoveis`
2. Clique em **"Insert row"**
3. Preencha os campos:
   - `user_id`: `teste-123`
   - `title`: `Apartamento de Teste`
   - `description`: `Descrição de teste`
   - `price`: `250000`
   - `address`: `Rua Teste, 123`
   - `contact`: `(85) 99999-9999`
4. Clique em **"Save"**

Se funcionar, você verá o registro aparecer na tabela!

---

## 🔄 Próximos Passos

Após configurar o banco de dados:

1. ✅ Certifique-se de que o bucket `imoveis` está criado (veja `INSTRUCOES_SUPABASE.md`)
2. ✅ Teste o formulário de cadastro localmente
3. ✅ Faça o deploy no Vercel (veja `DEPLOY_VERCEL.md`)

---

## 🐛 Problemas Comuns

### Erro: "permission denied for table imoveis"
- ✅ Verifique se as políticas RLS foram criadas corretamente
- ✅ Execute a query de verificação no final do script SQL

### Erro: "relation 'imoveis' does not exist"
- ✅ A tabela não foi criada. Execute o script SQL novamente

### Dados não aparecem no site
- ✅ Verifique se a política de SELECT está habilitada
- ✅ Abra o console do navegador (F12) e veja se há erros JavaScript

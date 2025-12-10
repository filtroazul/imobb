# 📋 Instruções para Configurar o Supabase Storage

## 🎯 Passo a Passo para Criar o Bucket

### 1. Acesse o Painel do Supabase
- Vá para: https://supabase.com/dashboard
- Faça login na sua conta
- Selecione o projeto: `ovcjlafbwxzxhwtfmde`

### 2. Criar o Bucket de Armazenamento
1. No menu lateral esquerdo, clique em **Storage**
2. Clique no botão **"New bucket"** (ou "Criar novo bucket")
3. Preencha os campos:
   - **Name (Nome):** `imoveis`
   - **Public bucket:** ✅ **MARQUE ESTA OPÇÃO** (para que as imagens sejam acessíveis publicamente)
4. Clique em **"Create bucket"**

### 3. Configurar Políticas de Acesso (RLS - Row Level Security)

Após criar o bucket, você precisa permitir que qualquer pessoa possa:
- **Ver** as imagens/vídeos (para exibir no site)
- **Fazer upload** de arquivos (para adicionar imóveis)

#### 3.1. Permitir Leitura Pública (SELECT)
1. Dentro do bucket `imoveis`, clique na aba **"Policies"**
2. Clique em **"New Policy"**
3. Escolha **"For full customization"** ou **"Create policy from scratch"**
4. Preencha:
   - **Policy name:** `Permitir leitura pública`
   - **Allowed operation:** `SELECT` (leitura)
   - **Target roles:** `public`
   - **USING expression:** `true` (permite para todos)
5. Clique em **"Review"** e depois **"Save policy"**

#### 3.2. Permitir Upload Público (INSERT)
1. Clique novamente em **"New Policy"**
2. Preencha:
   - **Policy name:** `Permitir upload público`
   - **Allowed operation:** `INSERT` (inserção)
   - **Target roles:** `public`
   - **WITH CHECK expression:** `true` (permite para todos)
3. Clique em **"Review"** e depois **"Save policy"**

#### 3.3. (Opcional) Permitir Deleção Pública (DELETE)
Se você quiser permitir que usuários deletem arquivos:
1. Clique em **"New Policy"**
2. Preencha:
   - **Policy name:** `Permitir deleção pública`
   - **Allowed operation:** `DELETE`
   - **Target roles:** `public`
   - **USING expression:** `true`
3. Clique em **"Review"** e depois **"Save policy"**

---

## ✅ Verificação

Após configurar, você pode testar:
1. Rode o projeto localmente: `pnpm dev`
2. Acesse a página de upload
3. Tente fazer upload de uma imagem
4. Se funcionar, você verá a URL pública da imagem no console

---

## 🔒 Segurança (Opcional - Para Produção)

Se você quiser **restringir uploads apenas para usuários autenticados**, altere a política de INSERT:

```sql
-- No campo USING expression da política de INSERT, use:
auth.role() = 'authenticated'
```

Isso exigirá que os usuários façam login antes de fazer upload.

---

## 📝 Estrutura do Bucket

Após configurado, seus arquivos ficarão organizados assim:

```
imoveis/
├── images/
│   ├── 1234567890-abc123.jpg
│   ├── 1234567891-def456.png
│   └── ...
└── videos/
    ├── 1234567892-ghi789.mp4
    ├── 1234567893-jkl012.mov
    └── ...
```

---

## 🌐 URLs Públicas

As URLs dos arquivos seguirão este padrão:

```
https://ovcjlafbwxzxhwtfmde.supabase.co/storage/v1/object/public/imoveis/images/1234567890-abc123.jpg
```

Essas URLs podem ser usadas diretamente no HTML/CSS do seu site.

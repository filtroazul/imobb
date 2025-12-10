-- ============================================
-- SCRIPT SQL PARA CONFIGURAR O BANCO DE DADOS
-- Execute este script no SQL Editor do Supabase
-- ============================================

-- 1. Criar a tabela de imóveis
CREATE TABLE IF NOT EXISTS public.imoveis (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  price NUMERIC(12, 2) NOT NULL,
  address TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  contact TEXT NOT NULL,
  media TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 2. Criar índices para melhorar performance
CREATE INDEX IF NOT EXISTS idx_imoveis_user_id ON public.imoveis(user_id);
CREATE INDEX IF NOT EXISTS idx_imoveis_created_at ON public.imoveis(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_imoveis_price ON public.imoveis(price);

-- 3. Habilitar Row Level Security (RLS)
ALTER TABLE public.imoveis ENABLE ROW LEVEL SECURITY;

-- 4. Criar políticas de acesso

-- 4.1. Permitir que todos vejam os imóveis (SELECT)
CREATE POLICY "Permitir leitura pública de imóveis"
ON public.imoveis
FOR SELECT
TO public
USING (true);

-- 4.2. Permitir que qualquer pessoa insira imóveis (INSERT)
-- ATENÇÃO: Em produção, você pode querer restringir isso apenas para usuários autenticados
CREATE POLICY "Permitir inserção pública de imóveis"
ON public.imoveis
FOR INSERT
TO public
WITH CHECK (true);

-- 4.3. Permitir que usuários atualizem apenas seus próprios imóveis (UPDATE)
-- Se você implementar autenticação no futuro, descomente esta política:
-- CREATE POLICY "Permitir atualização própria"
-- ON public.imoveis
-- FOR UPDATE
-- TO authenticated
-- USING (auth.uid()::text = user_id)
-- WITH CHECK (auth.uid()::text = user_id);

-- 4.4. Permitir que usuários deletem apenas seus próprios imóveis (DELETE)
-- Se você implementar autenticação no futuro, descomente esta política:
-- CREATE POLICY "Permitir deleção própria"
-- ON public.imoveis
-- FOR DELETE
-- TO authenticated
-- USING (auth.uid()::text = user_id);

-- 5. Criar função para atualizar o campo updated_at automaticamente
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc', NOW());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 6. Criar trigger para chamar a função acima
DROP TRIGGER IF EXISTS set_updated_at ON public.imoveis;
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON public.imoveis
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- ============================================
-- VERIFICAÇÃO
-- ============================================

-- Execute esta query para verificar se a tabela foi criada corretamente:
SELECT 
  column_name, 
  data_type, 
  is_nullable
FROM 
  information_schema.columns
WHERE 
  table_schema = 'public' 
  AND table_name = 'imoveis'
ORDER BY 
  ordinal_position;

import { createClient } from '@supabase/supabase-js';

// Variáveis de ambiente públicas (VITE_...)
// O Vite exige que variáveis públicas comecem com VITE_
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("As variáveis de ambiente do Supabase (VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY) não estão configuradas.");
  // Retorna um cliente mock para evitar quebra total, mas o upload falhará
  // Isso ajuda a diagnosticar o erro no console do navegador
  // O URL inválido será usado, causando o ERR_NAME_NOT_RESOLVED
  // return { storage: { from: () => ({ upload: () => ({ error: new Error("Supabase not configured") }), getPublicUrl: () => ({ publicUrl: "" }) }) } };
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Para uso server-side (não aplicável neste projeto frontend puro)
// export const createServerClient = (req, res) => {
//   return createClient(
//     supabaseUrl,
//     process.env.SUPABASE_SERVICE_ROLE, // Chave de serviço (privada)
//     {
//       auth: {
//         autoRefreshToken: false,
//         persistSession: false,
//       },
//     }
//   );
// };

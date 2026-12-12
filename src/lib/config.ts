export const isSupabaseConfigured =
  Boolean(import.meta.env.V_SUPABASE_URL) && Boolean(import.meta.env.V_SUPABASE_ANON_KEY);

export const SUPABASE_FUNCTION_URL = import.meta.env.V_SUPABASE_URL
  ? `${import.meta.env.V_SUPABASE_URL}/functions/v1/send-registration-email`
  : '';
export const SUPABASE_ANON_KEY = import.meta.env.V_SUPABASE_ANON_KEY ?? '';

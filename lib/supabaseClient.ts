import { createClient } from '@supabase/supabase-js';

// User's NEW project reference: qmgosryncsmafzeiqtek
const DEFAULT_URL = 'https://qmgosryncsmafzeiqtek.supabase.co';
const DEFAULT_KEY = 'sb_publishable_laikhElu5SeFFnDgKGFECw_Ro2wHZjn';

// Use localStorage if available, otherwise fallback to defaults
const supabaseUrl = localStorage.getItem('sb_url') || DEFAULT_URL;
const supabaseKey = localStorage.getItem('sb_key') || DEFAULT_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

// Helper to check if using default/placeholder keys
export const isUsingPlaceholderKey = () => {
  const key = localStorage.getItem('sb_key') || DEFAULT_KEY;
  return key === 'PLEASE_REPLACE_WITH_ACTUAL_ANON_KEY';
};

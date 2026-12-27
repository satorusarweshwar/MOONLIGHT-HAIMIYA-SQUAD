
import { createClient } from
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const SUPABASE_URL = "https://zesikuogcpcfnqlwzjua.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_BnosAEhwUOJCScHUBMXSWQ_Uv3WQozI";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);


import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing Supabase environment variables. Check your .env file.");
}

let rememberMeEnabled = false;

export function setAuthPersistence(rememberMe) {
  rememberMeEnabled = rememberMe;
}

const authStorage = {
  getItem(key) {
    if (typeof window === "undefined") return null;

    return (
      window.localStorage.getItem(key) ??
      window.sessionStorage.getItem(key)
    );
  },

  setItem(key, value) {
    if (typeof window === "undefined") return;

    if (rememberMeEnabled) {
      window.localStorage.setItem(key, value);
      window.sessionStorage.removeItem(key);
    } else {
      window.sessionStorage.setItem(key, value);
      window.localStorage.removeItem(key);
    }
  },

  removeItem(key) {
    if (typeof window === "undefined") return;

    window.localStorage.removeItem(key);
    window.sessionStorage.removeItem(key);
  }
};

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    storage: authStorage,
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
});

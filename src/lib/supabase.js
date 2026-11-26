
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

// Prevent stalled mobile/network requests from leaving the interface waiting forever.
// Supabase requests receive a 20-second ceiling while still respecting caller cancellation.
const fetchWithTimeout = (input, init = {}) => {
  const controller = new AbortController();
  const externalSignal = init.signal;
  const timeoutId = window.setTimeout(() => {
    controller.abort(new Error('The request timed out. Check your connection and try again.'));
  }, 20000);
  const abortFromCaller = () => controller.abort(externalSignal?.reason);

  if (externalSignal?.aborted) abortFromCaller();
  else externalSignal?.addEventListener('abort', abortFromCaller, { once: true });

  return fetch(input, { ...init, signal: controller.signal }).finally(() => {
    window.clearTimeout(timeoutId);
    externalSignal?.removeEventListener('abort', abortFromCaller);
  });
};

export const supabase = createClient(supabaseUrl, supabaseKey, {
  global: { fetch: fetchWithTimeout },
  auth: {
    storage: authStorage,
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
});

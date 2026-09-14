import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Create a real client only if credentials are configured.
// During build or when Supabase isn't set up yet, we return a
// dummy client that won't crash — callers handle errors gracefully.
let supabase: SupabaseClient;

if (supabaseUrl && supabaseAnonKey) {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
} else {
  // Proxy that returns empty results for any query
  // so the app can run with fallback data before Supabase is configured
  const handler: ProxyHandler<object> = {
    get: (_target, prop) => {
      if (prop === 'from') {
        return () =>
          new Proxy(
            {},
            {
              get: () => {
                const chainFn = (): unknown =>
                  new Proxy(
                    {},
                    {
                      get: (_t, p) => {
                        if (p === 'then') return undefined; // not a thenable
                        if (p === 'single') {
                          return () => Promise.resolve({ data: null, error: { message: 'Supabase not configured' }, count: 0 });
                        }
                        return () => chainFn();
                      },
                    },
                  );
                // Make final call return a promise
                const result = chainFn() as Record<string, unknown>;
                result.then = (resolve: (val: unknown) => void) =>
                  Promise.resolve({ data: [], error: null, count: 0 }).then(resolve);
                return () => result;
              },
            },
          );
      }
      return () => {};
    },
  };
  supabase = new Proxy({}, handler) as unknown as SupabaseClient;
}

export { supabase };

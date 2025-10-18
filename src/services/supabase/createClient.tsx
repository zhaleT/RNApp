import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setupURLPolyfill } from 'react-native-url-polyfill';
import Config from 'react-native-config';
setupURLPolyfill();
const supabaseUrl = Config.API_URL_LIFTLOGIC as string;
const supabaseAnonKey = Config.REACT_APP_SUPABASE_SECRET_KEY as string;
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
  global: {
    headers: {
      'X-Client-Info': 'supabase-js-react-native',
    },
  },
});

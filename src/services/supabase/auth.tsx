import { txtErrorConnection } from '~/constants';
import { supabase } from './createClient';
import * as Sentry from '@sentry/react-native';

export const RESET_PASSWORD = async (email: string) => {
  const { data, error } = await supabase.auth.resetPasswordForEmail(email);
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return data ? data : false;
};
export const UPDATE_USER = async (new_password: string) => {
  const res = await supabase.auth.updateUser({
    password: new_password,
  });
  if (res.error && res.error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(res.error?.message || 'Unknown error'));
  }
  return res;
};
export const SING_UP = async (emailIn: string, passIn: string) => {
  let { data, error } = await supabase.auth.signUp({
    email: emailIn,
    password: passIn,
  });
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return data.user
    ? { data: data, isSuccess: true }
    : { error: error, isSuccess: false };
};
export const SING_IN_SOCIAL = async (
  provider: 'facebook' | 'apple' | 'google',
) => {
  console.log(`🔐 [OAuth] Starting for: ${provider}`);

  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: provider,
      options: {
        skipBrowserRedirect: true,
        redirectTo: 'liftlogic.app://app',
        queryParams:
          provider === 'google'
            ? {
                prompt: 'select_account',
              }
            : undefined,
      },
    });

    console.log(`🔐 [OAuth] Response for ${provider}:`, {
      hasUrl: !!data?.url,
      urlPreview: data?.url ? data.url : 'null',
      hasError: !!error,
      errorMsg: error?.message,
    });

    if (error) {
      console.error(`❌ [OAuth] Error for ${provider}:`, error);
      if (error?.message !== txtErrorConnection) {
        Sentry.captureException(
          new Error(`${provider} OAuth: ${error?.message || 'Unknown error'}`),
        );
      }
      throw error;
    }

    if (!data?.url) {
      console.error(`❌ [OAuth] No URL returned for ${provider}`);
      throw new Error('No authorization URL received');
    }

    return data.url;
  } catch (err) {
    console.error(`❌ [OAuth] Exception for ${provider}:`, err);
    throw err;
  }
};

export const SING_IN = async (emailIn: string, passIn: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: emailIn,
    password: passIn,
  });
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return data.user
    ? { data: data, isSuccess: true }
    : { error: error, isSuccess: false };
};
export const SING_OUT = async () => {
  const { error } = await supabase.auth.signOut();

  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return error;
};
export const SET_SESSION = async (
  accessToken: string,
  refreshToken: string,
) => {
  await supabase.auth.setSession({
    access_token: accessToken,
    refresh_token: refreshToken,
  });
};
export const SET_SESSION_LOGIN = async (
  accessToken: string,
  refreshToken: string,
) => {
  const { data, error } = await supabase.auth.setSession({
    access_token: accessToken,
    refresh_token: refreshToken,
  });
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return data ? data : error;
};
export const SET_DATA_SETTING = async (table: string, input: any) => {
  const { error, data } = await supabase
    .from(table)
    .update({ email: input.email })
    .eq('userId', input.userId);
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return data ? data : false;
};

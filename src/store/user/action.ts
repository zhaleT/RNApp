import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  SING_IN,
  SET_SESSION,
  SING_OUT,
  SING_UP,
  SET_SESSION_LOGIN,
  UPDATE_USER,
  RESET_PASSWORD,
} from '~/services/supabase/auth';
import {
  GET_DATA_BY_USER_ID,
  CREATE_UPDATE_DATA_USER,
  GET_USER_ACCESS_ARANTS_BY_OWNER_ID,
  GET_DATA_BY_SHARE_CODE,
  CREATE_UPDATE_DATA_S,
  DELETE_DATA,
  GET_USER_ACCESS_ARANTS_BY_GRANTED_TO_ID,
} from '~/services/supabase/getSetData';
import { table } from '~/services/supabase/tableName';

interface input {
  email: string;
  password: string;
}
export const signInAction = createAsyncThunk(
  'userSettings/signIn',
  async (input: input) => {
    const data = await SING_IN(input.email, input.password);
    data.data?.session?.refresh_token &&
      (await SET_SESSION(
        data.data?.session?.access_token,
        data.data?.session?.refresh_token,
      ));
    return data;
  },
);
export const signUpAction = createAsyncThunk(
  'userSettings/signUp',
  async (input: input) => {
    const data = SING_UP(input.email, input.password);
    return data;
  },
);
export const signOutAction = createAsyncThunk('user/signOut', async () => {
  const data = await SING_OUT();
  return data;
});
export const getUserAction = createAsyncThunk(
  'userSettings/get',
  async (userId: string) => {
    const user = GET_DATA_BY_USER_ID(table.userSettings, userId);

    return user;
  },
);
export const setUserDataAction = createAsyncThunk(
  'userSettings/setData',
  async (input: any) => {
    const user = CREATE_UPDATE_DATA_USER(table.userSettings, input);
    return user;
  },
);

export const setSessionLoginAction = createAsyncThunk(
  'userSettings/setSessionLogin',
  async (input: any) => {
    const user = SET_SESSION_LOGIN(input.accessToken, input.refreshToken);
    return user;
  },
);
export const updateAccessTokenAction = async (input: any) => {
  const data = await CREATE_UPDATE_DATA_USER(table.userSettings, input);
  return data;
};
export const updatePasswordAction = async (input: any) => {
  const data = await UPDATE_USER(input);
  return data;
};
export const resetPasswordAction = async (input: any) => {
  const data = await RESET_PASSWORD(input);
  return data;
};
export const getUserAccessArantsByOwnerId = async (input: any) => {
  const data = await GET_USER_ACCESS_ARANTS_BY_OWNER_ID(input);
  return data;
};
export const getUserAccessArantsByGrantedToId = async (input: any) => {
  const data = await GET_USER_ACCESS_ARANTS_BY_GRANTED_TO_ID(input);
  return data;
};
export const setUserAccessArants = async (input: any) => {
  const user = CREATE_UPDATE_DATA_S(table.userAccessArants, input);
  return user;
};
export const getUserByShareCodeAction = async (code: number) => {
  const user = GET_DATA_BY_SHARE_CODE(table.userSettings, code);
  return user;
};
export const revokeUserAccessArants = async (id: string) => {
  const user = DELETE_DATA(table.userAccessArants, id);
  return user;
};

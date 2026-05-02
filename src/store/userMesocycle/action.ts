import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  FILTER_DATA_BY_USERID,
  CREATE_USERMESOCYCLEALL,
} from '~/services/supabase/getSetData';

export const getUserMesocycleAction = createAsyncThunk(
  'userMesocycle/get',
  async (input: any) => {
    const data = FILTER_DATA_BY_USERID(input);
    return data;
  },
);
export const setUserMesocycleAllAction = async (input: any) => {
  const data = await CREATE_USERMESOCYCLEALL(input);
  return data;
};

import {createAsyncThunk} from '@reduxjs/toolkit';
import {
  FILTER_DATA_BY_USERID,
  DELETE_DATA,
  CREATE_USERMESOCYCLEALL,
} from '~/services/supabase/getSetData';
import {table} from '~/services/supabase/tableName';

export const getUserMesocycleAction = createAsyncThunk(
  'userMesocycle/get',
  async (input: any) => {
    const data = FILTER_DATA_BY_USERID(input);
    return data;
  },
);
export const deleteUserMesocycleAction = async (input: any) => {
  const data = DELETE_DATA(table.userMesocycle, input);
  return data;
};
export const setUserMesocycleAllAction = async (input: any) => {
  const data = await CREATE_USERMESOCYCLEALL(input);
  return data;
};

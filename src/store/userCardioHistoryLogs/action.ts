import {createAsyncThunk} from '@reduxjs/toolkit';
import {
  CREATE_UPDATE_DATA_S,
  FILTER_DATA_BY_USERID,
} from '~/services/supabase/getSetData';
import {table} from '~/services/supabase/tableName';

export const getUserCardioHistoryAction = createAsyncThunk(
  'userCardioHistory/get',
  async (input: any) => {
    const data = await FILTER_DATA_BY_USERID(input);
    return data;
  },
);
export const addCardioHistoryAction = createAsyncThunk(
  'userCardioHistory/add',
  async (input: any) => {
    const data = await CREATE_UPDATE_DATA_S(table.userCardioHistoryLogs, input);
    return data;
  },
);

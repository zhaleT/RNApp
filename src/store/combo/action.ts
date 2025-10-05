import {createAsyncThunk} from '@reduxjs/toolkit';
import {
  FILTER_DATA_BY_USERID,
  CREATE_UPDATE_DATA_S,
} from '~/services/supabase/getSetData';
import {table} from '~/services/supabase/tableName';

export const getComboAction = createAsyncThunk(
  'combo/get',
  async (input: any) => {
    const data = FILTER_DATA_BY_USERID(input);
    return data;
  },
);
export const setComboAction = createAsyncThunk(
  'combo/set',
  async (input: any) => {
    const data = CREATE_UPDATE_DATA_S(table.combo, input);
    return data;
  },
);

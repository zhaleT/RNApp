import {createAsyncThunk} from '@reduxjs/toolkit';
import {
  CREATE_UPDATE_DATA_S,
  FILTER_DATA_BY_USERID,
} from '~/services/supabase/getSetData';
import {table} from '~/services/supabase/tableName';

export const getUserCustomFoodAction = createAsyncThunk(
  'customFood/get',
  async (input: any) => {
    const data = FILTER_DATA_BY_USERID(input);
    return data;
  },
);
export const addUserCustomFoodAction = createAsyncThunk(
  'customFood/add',
  async (input: any) => {
    console.log('input', input);
    const data = CREATE_UPDATE_DATA_S(table.userCustomFood, input, 'item_id');
    return data;
  },
);

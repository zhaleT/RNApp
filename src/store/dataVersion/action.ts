import {createAsyncThunk} from '@reduxjs/toolkit';
import {GET_DATA} from '~/services/supabase/getSetData';
import {table} from '~/services/supabase/tableName';

export const getDataVersionAction = createAsyncThunk(
  'dataVersion/get',
  async () => {
    const data = await GET_DATA(table.dataVersion);
    return data;
  },
);

import { createAsyncThunk } from '@reduxjs/toolkit';
import { FILTER_DATA_BY_USERID } from '~/services/supabase/getSetData';

export const getUserCardioHistoryAction = createAsyncThunk(
  'userCardioHistory/get',
  async (input: any) => {
    const data = await FILTER_DATA_BY_USERID(input);
    return data;
  },
);

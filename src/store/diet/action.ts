import { createAsyncThunk } from '@reduxjs/toolkit';
import { FILTER_DATA_BY_USERID } from '~/services/supabase/diet';

export const getDietAction = createAsyncThunk(
  'diet/get',
  async (input: any) => {
    const data = FILTER_DATA_BY_USERID(input);
    return data;
  },
);

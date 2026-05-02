import { createAsyncThunk } from '@reduxjs/toolkit';
import { FILTER_DATA_BY_USERID } from '~/services/supabase/getSetData';

export const getUserCustomFoodAction = createAsyncThunk(
  'userCustomFood/get',
  async (input: any) => {
    const data = FILTER_DATA_BY_USERID(input);
    return data;
  },
);

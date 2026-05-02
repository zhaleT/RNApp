import { createAsyncThunk } from '@reduxjs/toolkit';
import { FILTER_DATA_BY_USERID } from '~/services/supabase/getSetData';
export const getUserCustomExerciseAction = createAsyncThunk(
  'userCustomExercise/get',
  async (input: any) => {
    const data = FILTER_DATA_BY_USERID(input);
    return data;
  },
);

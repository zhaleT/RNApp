import {createAsyncThunk} from '@reduxjs/toolkit';
import {
  FILTER_DATA_BY_USERID,
  CREATE_UPDATE_DATA_S,
} from '~/services/supabase/getSetData';
import {table} from '~/services/supabase/tableName';
export const getUserCustomExerciseAction = createAsyncThunk(
  'userCustomExercise/get',
  async (input: any) => {
    const data = FILTER_DATA_BY_USERID(input);
    return data;
  },
);
export const setUserCustomExerciseAction = createAsyncThunk(
  'userCustomExercise/set',
  async (input: any) => {
    const data = CREATE_UPDATE_DATA_S(table.userCustomExercise, input);
    return data;
  },
);

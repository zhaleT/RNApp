import {createAsyncThunk} from '@reduxjs/toolkit';
import {DELETE_DATA, UPDATE_DATA_ID} from '~/services/supabase/getSetData';
import {setDietActive, FILTER_DATA_BY_USERID} from '~/services/supabase/diet';
import {table} from '~/services/supabase/tableName';

export const getDietAction = createAsyncThunk(
  'diet/get',
  async (input: any) => {
    const data = FILTER_DATA_BY_USERID(input);
    return data;
  },
);
export const setDietAction = createAsyncThunk(
  'diet/set',
  async (input: any) => {
    const data = setDietActive(input);
    return data;
  },
);
export const deleteDietAction = createAsyncThunk(
  'diet/delete',
  async (input: any) => {
    const data = DELETE_DATA(table.diet, input);
    return data;
  },
);
export const updateDietAction = createAsyncThunk(
  'diet/update',
  async (input: any) => {
    const data = UPDATE_DATA_ID(table.diet, input.data, input.id);
    return data;
  },
);

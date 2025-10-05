import {createAsyncThunk} from '@reduxjs/toolkit';
import {
  FILTER_DATA_BY_USERID,
  CREATE_UPDATE_DATA_S,
  DELETE_DATA,
} from '~/services/supabase/getSetData';
import {table} from '~/services/supabase/tableName';

export const getUserFavFoodAction = createAsyncThunk(
  'FavFood/get',
  async (input: any) => {
    const data = FILTER_DATA_BY_USERID(input);
    return data;
  },
);
export const setUserFavFoodAction = createAsyncThunk(
  'FavFood/set',
  async (input: any) => {
    const data = CREATE_UPDATE_DATA_S(table.userFavouriteFood, input);
    return data;
  },
);
export const deleteUserFavFoodAction = createAsyncThunk(
  'FavFood/delete',
  async (input: any) => {
    const data = DELETE_DATA(table.userFavouriteFood, input);
    return data;
  },
);

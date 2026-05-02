import { createSlice } from '@reduxjs/toolkit';
import { getUserCustomFoodAction } from './action';

export type userCustomFoodModel = {
  item_name: string | null;
  protein_grams: string | null;
  carb_grams: string | null;
  fat_grams: string | null;
  category: number | null;
  item_id: string | null;
  fat: number | null;
  carb: number | null;
  protein: number | null;
  fiber: number | null;
  isSaveDB: boolean;
  images: string;
};
export interface userCustomFoodState {
  value: userCustomFoodModel[];
  loading: boolean;
  error: string;
}
const initialState: userCustomFoodState = {
  value: [],
  loading: false,
  error: '',
};
export const userCustomFoodSlice = createSlice({
  name: 'userCustomFood',
  initialState,
  reducers: {
    insert: (state, action) => {
      const item = action?.payload;
      const uindex = state.value?.findIndex(i => i?.item_id == item?.item_id);
      if (uindex < 0) {
        state.value?.push(item);
      } else {
        state.value[uindex] = action?.payload;
      }
      return;
    },
    removeCustomFavFood: state => {
      state.value = initialState.value;
      state.loading = false;
      state.error = '';
      return;
    },
  },
  extraReducers: builder => {
    builder.addCase(getUserCustomFoodAction.fulfilled, (state, action) => {
      console.log('action.payload?.data', action.payload?.data);
      if (action.payload?.data) {
        action.payload?.data.map((i: any) => {
          const uindex = state.value.findIndex(
            item => item.item_id == i?.item_id,
          );
          if (uindex < 0) {
            i.isSaveDB = true;
            i.images = 'cat0';
            state.value.push(i);
          }
        });
        state.error = '';
        state.loading = false;
      } else {
        state.error = action.payload?.error?.message;
        state.loading = true;
      }
    });
  },
});
export const { insert, removeCustomFavFood } = userCustomFoodSlice.actions;
export default userCustomFoodSlice.reducer;

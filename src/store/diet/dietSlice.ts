import { createSlice } from '@reduxjs/toolkit';
import { getDietAction } from './action';

export interface dietModel {
  id: string;
  onboardingId: string;
  time: string;
  proteinT: number;
  carbsT: number;
  fatT: number;
  day: string | null;
  food: string | null;
  type: boolean;
  protein: number;
  carbs: number;
  fat: number;
  status_food: boolean;
  isSaveDB: boolean;
  isDelete: boolean;
  userMesocycleId: string | null;
  index: number;
}

export interface dietState {
  value: dietModel[];
  loading: boolean;
  error: string;
}
const initialState: dietState = {
  value: [],
  loading: false,
  error: '',
};

export const dietSlice = createSlice({
  name: 'diet',
  initialState,
  reducers: {
    insert: (state, action) => {
      state.value = action.payload;
    },
    update: (state, action) => {
      const indexItem = state.value.findIndex(p => p.id == action.payload.id);
      state.value[indexItem] = action.payload;
    },
    remove: (state, action) => {
      state.value = state.value.filter(p => p.onboardingId == action.payload);
    },
    updateCarbDiet: (state, action) => {
      const indexItem = state.value.findIndex(p => p.id == action.payload.id);
      state.value[indexItem].carbsT = action.payload.carbsT;
    },
    // deleteDiet: state => {
    //   state.value = [];
    //   state.loading = false;
    //   state.error = '';
    //   return;
    // },
  },
  extraReducers: builder => {
    builder.addCase(getDietAction.fulfilled, (state, action) => {
      if (
        !action.payload.error &&
        action.payload.data &&
        action.payload.data.length > 0
      ) {
        let valueItems: any = state.value;
        action.payload.data?.forEach(data => {
          if (
            state.value.length == 0 ||
            !state.value.find(p => p.id == data.id)
          ) {
            const isSaveDB = true;
            const isDelete = false;
            const item = { ...data, isSaveDB, isDelete };
            valueItems = [...valueItems, item];
          }
        });
        state.value = valueItems;
        state.error = '';
        state.loading = false;
      } else {
        state.error = action.payload.error?.message || '';
        state.loading = false;
      }
    });
  },
});
export const { insert, update, updateCarbDiet, remove } = dietSlice.actions;
export default dietSlice.reducer;

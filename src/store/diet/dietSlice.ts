import {createSlice} from '@reduxjs/toolkit';
import {
  setDietAction,
  getDietAction,
  deleteDietAction,
  updateDietAction,
} from './action';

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
    setAddValue: (state, action) => {
      state.value = action.payload;
    },
    updateFood: (state, action) => {
      const indexItem = state.value.findIndex(p => p.id == action.payload.id);
      state.value[indexItem].food = action.payload.food;
      state.value[indexItem].protein = Math.round(action.payload.protein);
      state.value[indexItem].carbs = Math.round(action.payload.carbs);
      state.value[indexItem].fat = Math.round(action.payload.fat);
      state.value[indexItem].status_food = action.payload.status_food;
      state.value[indexItem].isSaveDB = false;
    },
    endDiet: (state, action) => {
      state.value = state.value.filter(p => p.onboardingId == action.payload);
    },
    updateCarbDiet: (state, action) => {
      const indexItem = state.value.findIndex(p => p.id == action.payload.id);
      state.value[indexItem].carbsT = action.payload.carbsT;
    },
    deleteDiet: state => {
      state.value = [];
      state.loading = false;
      state.error = '';
      return;
    },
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
            const item = {...data, isSaveDB, isDelete};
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
    builder.addCase(setDietAction.fulfilled, (state, action) => {
      if (action.payload?.isSuccess && action.payload?.data) {
        action.payload?.data?.forEach(element => {
          const uindex = state.value.findIndex(item => item.id == element?.id);
          if (uindex >= 0) {
            state.value[uindex].isSaveDB = true;
            state.value[uindex].isDelete = false;
          } else {
            element.isSaveDB = true;
            element.isDelete = false;
            state.value.push(element);
          }
        });
      } else {
        state.error = action.payload.error?.message || '';
        state.loading = false;
      }
    });
    builder.addCase(deleteDietAction.fulfilled, (state, action) => {
      state.value = state.value.filter(p => p.id != action.payload.data);
    });
    builder.addCase(updateDietAction.fulfilled, (state, action) => {
      if (action.payload.isSuccess) {
        const indexItem = state.value.findIndex(
          p => p.id == action.payload.data[0].id,
        );
        if (state.value[indexItem]) {
          state.value[indexItem].isSaveDB = true;
        }
      }
    });
  },
});
export const {setAddValue, updateFood, endDiet, deleteDiet, updateCarbDiet} =
  dietSlice.actions;
export default dietSlice.reducer;

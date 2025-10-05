import {createSlice} from '@reduxjs/toolkit';
import {setComboAction, getComboAction} from './action';

export interface combotModel {
  id: string;
  proteinT: number;
  carbsT: number;
  fatT: number;
  food: string | null;
  protein: number;
  carbs: number;
  fat: number;
  name: string;
  date: string;
  isSaveDB: boolean;
  time: string;
}

export interface combotState {
  value: combotModel[];
  loading: boolean;
  error: string;
}
const initialState: combotState = {
  value: [],
  loading: false,
  error: '',
};

export const combotSlice = createSlice({
  name: 'combot',
  initialState,
  reducers: {
    removeCombotAgo: state => {
      state.value = [];
      state.loading = false;
      state.error = '';
      return;
    },
    setAddComboValue: (state, action) => {
      state.value = [action.payload, ...state.value];
    },
  },
  extraReducers: builder => {
    builder.addCase(setComboAction.fulfilled, (state, action) => {
      action.payload?.data?.forEach(element => {
        const uindex = state.value.findIndex(item => item.id == element?.id);
        if (uindex >= 0) {
          state.value[uindex].isSaveDB = true;
        } else {
          element.isSaveDB = true;
          state.value.push(element);
        }
      });
    });
    builder.addCase(getComboAction.fulfilled, (state, action) => {
      action.payload?.data?.forEach(element => {
        const uindex = state.value.findIndex(item => item.id == element?.id);
        if (uindex < 0) {
          element.isSaveDB = true;
          state.value.push(element);
        }
      });
    });
  },
});
export const {setAddComboValue, removeCombotAgo} = combotSlice.actions;
export default combotSlice.reducer;

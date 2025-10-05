import {createSlice} from '@reduxjs/toolkit';
import {getUserMesocycleAction} from './action';

export interface userMesocycleModel {
  id: string;
  name: string;
  weekReload: number;
  isSaveDB: number;
  notes?: string;
  isDelete: number;
  training: string;
  start?: number;
  date?: string;
  startWeek: number;
  endTime?: string;
  countDay?: number;
  indexInWeek: number;
  nameTemplate?: string;
  groupProgressions?: string;
  perWeekStyle?: string;
  userId: string;
  jsonData?: string;
}
export interface userMesocycleState {
  value: userMesocycleModel | null;
  loading: boolean;
  error: string;
}
const initialState: userMesocycleState = {
  value: null,
  loading: false,
  error: '',
};

export const userMesocycleSlice = createSlice({
  name: 'userMesocycle',
  initialState,
  reducers: {
    addAndUpdateUserMesocycle: (state, action) => {
      state.value = action.payload;
    },
  },
  extraReducers: builder => {
    builder.addCase(getUserMesocycleAction.fulfilled, (state, action) => {
      if (action.payload?.data.length > 0) {
        state.value = action.payload?.data.find(p => p.start);
      }
    });
  },
});
export const {addAndUpdateUserMesocycle} = userMesocycleSlice.actions;
export default userMesocycleSlice.reducer;

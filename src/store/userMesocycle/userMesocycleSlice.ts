// store/slices/userMesocycleSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { getUserMesocycleAction } from './action';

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
    update: (state, action: PayloadAction<userMesocycleModel>) => {
      state.value = action.payload;
    },

    delete: (state, action: PayloadAction<{ id: string }>) => {
      state.value = null;
    },
  },
  extraReducers: builder => {
    builder.addCase(getUserMesocycleAction.fulfilled, (state, action) => {
      if (action.payload?.data.length > 0) {
        state.value = action.payload?.data.find(p => p.start) || null;
      }
    });
  },
});

export const { update, delete: deleteUserMesocycle } =
  userMesocycleSlice.actions;

export default userMesocycleSlice.reducer;

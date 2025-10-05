import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {getDataVersionAction} from './action';

export type dataVersionModel = {
  equipmentsVer: number;
  isSyncDataVersionVer: boolean;
  workoutPlan_womanVer: number;
  exercise_allVer: number;
  workoutPlan_menVer: number;
};
export interface dataVersionState {
  value: dataVersionModel;
  loading: boolean;
  error: string;
}
const initialState: dataVersionState = {
  value: {
    equipmentsVer: 0,
    isSyncDataVersionVer: false,
    workoutPlan_womanVer: 0,
    exercise_allVer: 0,
    workoutPlan_menVer: 0,
  },
  loading: false,
  error: '',
};
export const dataVersionSlice = createSlice({
  name: 'dataVersion',
  initialState,
  reducers: {
    setIsSyncDataVersionVer: (state, action: PayloadAction<boolean>) => {
      state.value.isSyncDataVersionVer = action.payload;
    },
    setEquipmentsVer: (state, action: PayloadAction<number>) => {
      state.value.equipmentsVer = action.payload;
    },
    setWorkoutPlan_womanVer: (state, action: PayloadAction<number>) => {
      state.value.workoutPlan_womanVer = action.payload;
    },
    setExercise_allVer: (state, action: PayloadAction<number>) => {
      state.value.exercise_allVer = action.payload;
    },
    setWorkoutPlan_menVer: (state, action: PayloadAction<number>) => {
      state.value.workoutPlan_menVer = action.payload;
    },
    deletedataVersion: state => {
      state.value = initialState.value;
      state.loading = false;
      state.error = '';
      return;
    },
  },
  extraReducers: builder => {
    builder.addCase(getDataVersionAction.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(getDataVersionAction.rejected, (state, action) => {
      state.loading = false;
      state.error = 'error for get data from table  DataVersion';
    });
    builder.addCase(getDataVersionAction.fulfilled, (state, action) => {
      state.value.isSyncDataVersionVer = true;
      state.error = '';
      state.loading = false;
    });
  },
});
export const {
  setIsSyncDataVersionVer,
  setEquipmentsVer,
  deletedataVersion,
  setWorkoutPlan_womanVer,
  setWorkoutPlan_menVer,
  setExercise_allVer,
} = dataVersionSlice.actions;
export default dataVersionSlice.reducer;

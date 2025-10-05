import {createSlice} from '@reduxjs/toolkit';

export type timerSetsAndRepsState = {
  setId: string | null;
  time: number;
  start: boolean | null;
  totallTime: number;
  timerInterval: string | number | NodeJS.Timer | undefined;
};
const initialState: timerSetsAndRepsState = {
  setId: null,
  time: 0,
  start: false,
  totallTime: 0,
  timerInterval: undefined,
};
export const timerSetsAndRepsSlice = createSlice({
  name: 'timerSetsAndReps',
  initialState,
  reducers: {
    setOffTimer: state => {
      state.start = false;
      state.time = 0;
      state.totallTime = 0;
    },
  },
});
export const {setOffTimer} = timerSetsAndRepsSlice.actions;
export default timerSetsAndRepsSlice.reducer;

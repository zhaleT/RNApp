import {createSlice} from '@reduxjs/toolkit';

export type intervalTimerState = {
  numberOfSets: string;
  workInterval: string;
  restInterval: string;
  timeWork: number;
  timeRest: number;
  startRest: boolean;
  startWork: boolean;
  startSetNum: number;
  complateSet: boolean;
  startTimer: boolean;
  paused: boolean;
};

const initialState: intervalTimerState = {
  numberOfSets: '00',
  workInterval: '00',
  restInterval: '00',
  timeWork: 0,
  timeRest: 0,
  startRest: false,
  startWork: false,
  startSetNum: 0,
  complateSet: true,
  startTimer: false,
  paused: false,
};
export const intervalTimerSlice = createSlice({
  name: 'intervalTimer',
  initialState,
  reducers: {
    updateSets: (state, action) => {
      if (action.payload < 0) state.numberOfSets = '00';
      else {
        state.numberOfSets = action.payload;
      }
    },
    updateWorkInterval: (state, action) => {
      if (action.payload < 0) state.workInterval = '00';
      else state.workInterval = action.payload;
    },
    updateRestInterval: (state, action) => {
      if (action.payload < 0) state.restInterval = '00';
      else state.restInterval = action.payload;
    },

    setPaused: (state, action) => {
      state.paused = action.payload;
    },
    setRestartSet: state => {
      state.timeWork = 0;
      state.timeRest = 0;
    },
    setStartWork: (state, action) => {
      if (!state.paused && state.startSetNum < parseInt(state.numberOfSets))
        state.startSetNum = state.startSetNum + 1;
      state.startTimer = true;
      state.paused = false;
      state.timeWork = state.timeWork > 0 ? state.timeWork : action.payload;
    },
    setTimeRest: (state, action) => {
      state.timeRest = state.timeRest > 0 ? state.timeRest : action.payload;
      state.paused = false;
    },
    setCountDownWork: state => {
      if (state.timeWork > 0 && state.startTimer) {
        if (state.startRest) state.startRest = false;
        if (state.startWork) state.startWork = false;
        if (state.complateSet) state.complateSet = false;
        state.timeWork = state.timeWork - 1;
      } else {
        state.timeWork = 0;
        state.startRest = true;
      }
    },
    setCountDownRest: state => {
      if (state.timeRest > 0 && state.startTimer) {
        if (state.startRest) state.startRest = false;
        if (state.startWork) state.startWork = false;
        if (state.complateSet) state.complateSet = false;
        state.timeRest = state.timeRest - 1;
      } else {
        if (
          state.startSetNum < parseInt(state.numberOfSets) &&
          state.startTimer
        ) {
          state.startWork = true;
          state.timeRest = 0;
        } else {
          state.startSetNum = 0;
          state.timeRest = 0;
          state.timeWork = 0;
          state.startWork = false;
          state.startRest = false;
          state.complateSet = true;
          state.startTimer = false;
          state.paused = false;
        }
      }
    },
    setRest: state => {
      state.numberOfSets = '00';
      state.workInterval = '00';
      state.restInterval = '00';
      state.startSetNum = 0;
      state.timeRest = 0;
      state.timeWork = 0;
      state.startWork = false;
      state.startRest = false;
      state.complateSet = false;
      state.startTimer = false;
      state.paused = false;
    },
  },
});
export const {
  updateSets,
  updateWorkInterval,
  updateRestInterval,
  setCountDownWork,
  setCountDownRest,
  setRestartSet,
  setTimeRest,
  setPaused,
  setRest,
  setStartWork,
} = intervalTimerSlice.actions;
export default intervalTimerSlice.reducer;

import {createSlice} from '@reduxjs/toolkit';
import {} from './action';

export interface userMesocycleDayModel {
  id: string;
  day: string;
  userMesocycleId: string;
  isSaveDB: number;
  isDelete: number;
  startTime?: string;
  endTime?: string;
  week: number;
  index: number;
  date: string;
  start: number;
  indexInWeek: number;
  jsonSets: string;
  userId: string;
}
export interface userMesocycleDayState {
  value: userMesocycleDayModel[];
  loading: boolean;
  error: string;
}
const initialState: userMesocycleDayState = {
  value: [],
  loading: false,
  error: '',
};

export const userMesocycleDaySlice = createSlice({
  name: 'userMesocycleDay',
  initialState,
  reducers: {
    updateCurrentUserMesocycleDays: (state, action) => {
      state.value = action.payload;
    },
    updateUserMesocycleDay: (state, action) => {
      state.value = state.value.filter(item => item.id != action.payload.id);
      state.value = [action.payload, ...state.value];
    },
    updateUserMesocycleDays: (state, action) => {
      const newItems = state.value.map(set => {
        const found = action.payload.find(el => el.id === set.id);
        return found ? {...set, ...found} : set;
      });
      state.value = newItems;
    },
    addUserMesocycleDays: (state, action) => {
      state.value = [...action.payload, ...state.value];
    },
    deleteUserMesocycleDays: (state, action) => {
      state.value = state.value.filter(
        item => !action.payload.includes(item.id),
      );
    },
  },
  extraReducers: builder => {},
});
export const {
  updateUserMesocycleDay,
  updateCurrentUserMesocycleDays,
  addUserMesocycleDays,
  deleteUserMesocycleDays,
  updateUserMesocycleDays,
} = userMesocycleDaySlice.actions;
export default userMesocycleDaySlice.reducer;

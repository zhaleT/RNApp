import {createSlice} from '@reduxjs/toolkit';

export type userSetHistoryLogsModel = {
  id: string | null;
  endTime: number | null;
  userId: string | null;
  startTime: number | null;
  reps: string | null;
  weight: string | null;
  notes: string | null;
  injuries: string | null;
  isSaveDB: boolean;
  userMesocycleExercisesId: string;
  userMesocycleId: string;
  weightOffer: string | null;
  repsOffer: string | null;
  isDelete: boolean;
  index: number | null;
  isSelected: boolean;
  setType: number;
  skip: boolean;
  steps: number;
  baseWeight: string | null;
  baseReps: string | null;
};
export interface userSetHistoryLogsState {
  value: userSetHistoryLogsModel[];
  loading: boolean;
  error: string;
}
const initialState: userSetHistoryLogsState = {
  value: [],
  loading: false,
  error: '',
};
export const userSetHistoryLogsSlice = createSlice({
  name: 'userSetHistoryLogs',
  initialState,
  reducers: {
    updateCurrentSets: (state, action) => {
      state.value = action.payload;
    },
    addSetHistory: (state, action) => {
      state.value = [...state.value, ...action.payload];
    },
    updateSetHistory: (state, action) => {
      state.value = state.value.filter(item => item.id != action.payload.id);
      state.value = [action.payload, ...state.value];
    },
    updateSetsHistory: (state, action) => {
      const newItems = state.value.map(set => {
        const found = action.payload.find(el => el.id === set.id);
        return found ? {...set, ...found} : set;
      });
      state.value = newItems;
    },
    deleteSetHistoryMesocycle: (state, action) => {
      state.value = state.value.map(set => {
        const found = action.payload.find(el => el == set.id);
        return found
          ? {
              ...set,
              isDelete: true,
              isSaveDB: false,
            }
          : set;
      });
    },
    deleteUserSetHistory: (state, action) => {
      state.value = state.value.filter(
        item => !action.payload.map(p => p.id).includes(item.id),
      );
    },
  },
});
export const {
  addSetHistory,
  updateSetHistory,
  deleteSetHistoryMesocycle,
  updateCurrentSets,
  deleteUserSetHistory,
  updateSetsHistory,
} = userSetHistoryLogsSlice.actions;
export default userSetHistoryLogsSlice.reducer;

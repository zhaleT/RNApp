import { createSlice } from '@reduxjs/toolkit';
export interface userMesocycleExercisesModel {
  id: string;
  exerciseId: string;
  userMesocycleDayId: string;
  isSaveDB: boolean;
  isDelete: boolean;
  group: string;
  date: string;
  startTime?: string | null;
  endTime?: string | null;
  jointPain: string;
  pumpRating: string;
  workload: string;
  soreness: string;
  week: number;
  userMesocycleId: string;
  index: number;
  exerciseName: string;
  indexGroup: number;
  idSoreness: string | null;
  userId: string;
  isGenerateSets: boolean;
  comment: string | null;
  bodyWeight: number | null;
}
export interface userMesocycleExercisesState {
  value: userMesocycleExercisesModel[];
  loading: boolean;
  error: string;
}
const initialState: userMesocycleExercisesState = {
  value: [],
  loading: false,
  error: '',
};
export const userMesocycleExercisesSlice = createSlice({
  name: 'userMesocycleExercises',
  initialState,
  reducers: {
    updateCurrentUserMesocycleExercises: (state, action) => {
      state.value = action.payload;
    },
    updateUserMesocycleExercises: (state, action) => {
      state.value = state.value.filter(item => item.id != action.payload.id);
      state.value = [action.payload, ...state.value];
    },
    deleteUserMesocycleExercises: (state, action) => {
      state.value = state.value.filter(
        item => !action.payload.map(p => p.id).includes(item.id),
      );
    },
    addUserMesocycleExercises: (state, action) => {
      state.value = [...action.payload, ...state.value];
    },
    updateIsGenerateSetsUserMesocycleExercise: (state, action) => {
      const existingItem = state.value.find(p => p.id === action.payload);
      if (existingItem) {
        state.value = state.value.filter(item => item.id !== action.payload);
        state.value = [
          { ...existingItem, isGenerateSets: true, isSaveDB: false },
          ...state.value,
        ];
      }
    },
    updateCommentUserMesocycleExercise: (state, action) => {
      const existingItem = state.value.find(p => p.id === action.payload.id);
      if (existingItem) {
        state.value = state.value.filter(item => item.id !== action.payload.id);
        state.value = [
          { ...existingItem, comment: action.payload.comment, isSaveDB: false },
          ...state.value,
        ];
      }
    },
    updateUserMesocycleExercisesItems: (state, action) => {
      const newItems = state.value.map(set => {
        const found = action.payload.find(el => el.id === set.id);
        return found ? { ...set, ...found } : set;
      });
      state.value = newItems;
    },
    endMesocycleExercisesInMesocycleDay: (state, action) => {
      state.value = state.value.map(item => {
        if (item.userMesocycleDayId === action.payload) {
          return {
            ...item,
            endTime: item.endTime ?? Date.now().toString(),
            isSaveDB: false,
          };
        }
        return item;
      });
    },
    updateIsGenerateSetsUserMesocycleExercises: (state, action) => {
      state.value = state.value.map(item => {
        if (action.payload.find(p => p === item.id)) {
          return {
            ...item,
            isGenerateSets: true,
            isSaveDB: false,
          };
        }
        return item;
      });
    },
  },
});
export const {
  addUserMesocycleExercises,
  updateUserMesocycleExercises,
  updateCurrentUserMesocycleExercises,
  deleteUserMesocycleExercises,
  endMesocycleExercisesInMesocycleDay,
  updateUserMesocycleExercisesItems,
  updateIsGenerateSetsUserMesocycleExercise,
  updateIsGenerateSetsUserMesocycleExercises,
  updateCommentUserMesocycleExercise,
} = userMesocycleExercisesSlice.actions;
export default userMesocycleExercisesSlice.reducer;

import {createSlice} from '@reduxjs/toolkit';
import {
  getUserCustomExerciseAction,
  setUserCustomExerciseAction,
} from './action';

export interface userCustomExerciseModel {
  id: string;
  name: string;
  description: string;
  userId: string;
  viedo?: string;
  group: string | null;
  equipmentId: number | null;
  isSaveDB: boolean;
  bodyweight: number;
}
export interface userCustomExerciseState {
  value: userCustomExerciseModel[];
  loading: boolean;
  error: string;
}
const initialState: userCustomExerciseState = {
  value: [],
  loading: false,
  error: '',
};
export const userCustomExerciseSlice = createSlice({
  name: 'userCustomExercise',
  initialState,
  reducers: {
    addUserCustomExercise: (state, action) => {
      state.value = [action.payload, ...state.value];
    },
  },
  extraReducers: builder => {
    builder.addCase(setUserCustomExerciseAction.fulfilled, (state, action) => {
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
    builder.addCase(getUserCustomExerciseAction.fulfilled, (state, action) => {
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
export const {addUserCustomExercise} = userCustomExerciseSlice.actions;
export default userCustomExerciseSlice.reducer;

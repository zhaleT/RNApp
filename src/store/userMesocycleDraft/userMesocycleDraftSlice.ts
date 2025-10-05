import {createSlice} from '@reduxjs/toolkit';

export interface userMesocycleDraftModel {
  id: string;
  groupProgressions?: string;
  perWeekStyle?: string;
  jsonData?: string;
}
export interface userMesocycleDraftState {
  value: userMesocycleDraftModel | null;
  loading: boolean;
  error: string;
}
const initialState: userMesocycleDraftState = {
  value: null,
  loading: false,
  error: '',
};

export const userMesocycleDraftSlice = createSlice({
  name: 'userMesocycleDraft',
  initialState,
  reducers: {
    setUserMesocycleDarft: (state, action) => {
      state.value = action.payload;
    },
  },
});
export const {setUserMesocycleDarft} = userMesocycleDraftSlice.actions;
export default userMesocycleDraftSlice.reducer;

import {createSlice} from '@reduxjs/toolkit';

export type userLogSetModel = {
  indexSelected: number | null;
};
export interface userLogSetState {
  value: userLogSetModel;
  loading: boolean;
  error: string;
}
const initialState: userLogSetState = {
  value: {
    indexSelected: null,
  },
  loading: false,
  error: '',
};
export const userLogSetSlice = createSlice({
  name: 'userLogSet',
  initialState,
  reducers: {
    updateIndexLogSet: (state, action) => {
      state.value.indexSelected = action.payload;
    },
  },
});
export const {updateIndexLogSet} = userLogSetSlice.actions;
export default userLogSetSlice.reducer;

import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface alertState {
  value: any;
}

const initialState: alertState = {
  value: {
    txtResultSave: '',
    aType: 'danger',
  },
};
export const alertSlice = createSlice({
  name: 'alert',
  initialState,
  reducers: {
    setAlertMsg: (state, action: PayloadAction<any>) => {
      state.value = action.payload;
    },
  },
});

export const {setAlertMsg} = alertSlice.actions;

export default alertSlice.reducer;

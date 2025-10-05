import {createSlice} from '@reduxjs/toolkit';

export type weeklyChekinModel = {
  id: string | null;
  weight: number | null;
  diet: number | null;
  mens: number | null;
  front_pic: string | null;
  back_pic: string | null;
  side_pic: string | null;
  userId: string | null;
  created_at: string;
  date: number;
  isSaveDB: boolean;
  week: number | null;
  onboardingId: string | null;
  userMesocycleId: string | null;
  groupWeek: string | null;
};
export interface weeklyChekinState {
  value: weeklyChekinModel[];
  loading: boolean;
  error: string;
}
const initialState: weeklyChekinState = {
  value: [],
  loading: false,
  error: '',
};
export const weeklyChekinSlice = createSlice({
  name: 'weeklyChekin',
  initialState,
  reducers: {
    addWeeklyChekin: (state, action) => {
      state.value = [...state.value, action.payload];
    },
    deleteWeeklyChekin: state => {
      state.value = [];
      state.loading = false;
      state.error = '';
      return;
    },
  },
});
export const {addWeeklyChekin, deleteWeeklyChekin} = weeklyChekinSlice.actions;
export default weeklyChekinSlice.reducer;

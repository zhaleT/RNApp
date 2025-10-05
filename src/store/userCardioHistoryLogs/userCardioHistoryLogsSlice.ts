import {createSlice} from '@reduxjs/toolkit';
import {addCardioHistoryAction, getUserCardioHistoryAction} from './action';

export type userCardioHistoryModel = {
  id: string | null;
  minutes: string | null;
  name: string | null;
  userMesocycleId: string | null;
  speed: string | null;
  timeSelect: number | 0;
  endTime: number | null;
  isSaveDB: boolean;
  userId: string | null;
  level: string | null;
  created_at: string | null;
};
export interface userCardioHistoryState {
  value: userCardioHistoryModel[];
  loading: boolean;
  error: string;
}
const initialState: userCardioHistoryState = {
  value: [],
  loading: false,
  error: '',
};
export const userCardioHistorySlice = createSlice({
  name: 'userCardioHistoryLogs',
  initialState,
  reducers: {
    addCardioHistory: (state, action) => {
      state.value = [...state.value, action.payload];
      console.log(' state.value::', state.value);
      return;
    },
    deleteCardioHistory: state => {
      state.value = [];
      state.loading = false;
      state.error = '';
      return;
    },
  },
  extraReducers: builder => {
    builder.addCase(getUserCardioHistoryAction.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(getUserCardioHistoryAction.rejected, (state, action) => {
      state.loading = false;
      state.error = 'error for get data from table  UserCardioHistory';
    });
    builder.addCase(getUserCardioHistoryAction.fulfilled, (state, action) => {
      if (action.payload.data) {
        action.payload.data?.forEach(element => {
          if (!state.value.find(p => p.id == element.id))
            state.value = [...state.value, {...element, isSaveDB: true}];
        });
        state.error = '';
        state.loading = false;
      } else {
        state.error = action.payload?.error?.message;
        state.loading = true;
      }
    });
    builder.addCase(addCardioHistoryAction.fulfilled, (state, action) => {
      console.log('addCardioHistoryAction', action.payload);
      if (action.payload.data) {
        state.error = '';
        state.loading = false;
      } else {
        state.error = action.payload?.error?.message;
        state.loading = true;
      }
    });
  },
});
export const {addCardioHistory, deleteCardioHistory} =
  userCardioHistorySlice.actions;
export default userCardioHistorySlice.reducer;

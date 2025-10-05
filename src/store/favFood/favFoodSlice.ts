import {createSlice} from '@reduxjs/toolkit';
import {
  getUserFavFoodAction,
  setUserFavFoodAction,
  deleteUserFavFoodAction,
} from './action';

export interface favFoodModel {
  id: string;
  tableId: string | null;
  tableName: string | null;
  isSaveDB: boolean;
  isDeleted: boolean;
}
export interface favFoodState {
  favList: favFoodModel[];
  loading: boolean;
  error: string;
  isSaveDB: boolean;
}
const initialState: favFoodState = {
  favList: [],
  isSaveDB: true,
  loading: false,
  error: '',
};
export const favFoodSlice = createSlice({
  name: 'favFood',
  initialState,
  reducers: {
    addFavFood: (state, action) => {
      state.favList = [action.payload, ...state.favList];
      state.isSaveDB = false;
    },
    removeFavFood: (state, action) => {
      const item = state.favList.find(p => p.id == action.payload);
      if (item) {
        item.isDeleted = true;
        item.isSaveDB = false;
        const otherItems = state.favList.filter(p => p.id != action.payload);
        state.favList = otherItems.length > 0 ? [...otherItems, item] : [item];
      }
      return;
    },
    deleteFavFood: state => {
      state.favList = [];
      state.isSaveDB = true;
      state.loading = false;
      state.error = '';
      return;
    },
  },
  extraReducers: builder => {
    builder.addCase(getUserFavFoodAction.fulfilled, (state, action) => {
      action.payload?.data?.forEach(element => {
        const uindex = state.favList.findIndex(item => item.id == element?.id);
        if (uindex < 0) {
          element.isSaveDB = true;
          element.isDeleted = false;
          state.favList.push(element);
        }
      });
    });
    builder.addCase(setUserFavFoodAction.fulfilled, (state, action) => {
      if (action.payload?.isSuccess && action.payload?.data) {
        action.payload?.data?.forEach(element => {
          const uindex = state.favList.findIndex(
            item => item.id == element?.id,
          );
          if (uindex >= 0) {
            state.favList[uindex].isSaveDB = true;
            state.favList[uindex].isDeleted = false;
          } else {
            element.isSaveDB = true;
            element.isDeleted = false;
            state.favList.push(element);
          }
        });
      } else {
        state.error = action.payload.error?.message || '';
        state.loading = false;
      }
    });
    builder.addCase(deleteUserFavFoodAction.fulfilled, (state, action) => {
      state.favList = state.favList.filter(p => p.id != action.payload.data);
    });
  },
});
export const {addFavFood, removeFavFood, deleteFavFood} = favFoodSlice.actions;
export default favFoodSlice.reducer;

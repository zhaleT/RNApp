import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  signInAction,
  getUserAction,
  signOutAction,
  setSessionLoginAction,
  setUserDataAction,
} from './action';

export interface userModel {
  userId: string;
  fillQuestion: boolean;
  mu: string | null;
  avatar: string | null;
  injuries: string | null;
  fullName: string | null;
  sex: string | null;
  birth: string | null;
  heightTall: string | null;
  comfortableWO: number;
  goal: number;
  email: string | null;
  AllowGoogleFit: boolean | null;
  AllowHealthKit: boolean | null;
  isOnboarding: boolean;
  weight: string | null;
  shareCode: number;
  role: string;
  coacheId: string | null;
  coacheEmail: string;
}

export interface userState {
  value: userModel;
  loading: boolean;
  error: string;
  isSaveDB: boolean;
}
const initialState: userState = {
  value: {
    userId: '',
    fillQuestion: false,
    mu: null,
    avatar: null,
    injuries: null,
    fullName: null,
    sex: null,
    birth: null,
    heightTall: null,
    comfortableWO: 1,
    goal: 1,
    email: null,
    AllowGoogleFit: null,
    AllowHealthKit: null,
    isOnboarding: false,
    weight: null,
    shareCode: 0,
    role: '',
    coacheId: null,
    coacheEmail: '',
  },
  isSaveDB: true,
  loading: false,
  error: '',
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateUserForClient: (state, action) => {
      state.value = action.payload;
    },
    updateUser: (state, action) => {
      state.value = action.payload;
      state.isSaveDB = false;
    },
    changeProfileData: (state, action) => {
      state.value.mu = action.payload.mu;
      state.value.heightTall = action.payload.heightTall;
      state.value.sex = action.payload.sex;
      state.isSaveDB = false;
    },
    setAllowGoogleFit: (state, action: PayloadAction<boolean>) => {
      state.value.AllowGoogleFit = action.payload;
    },
    setAllowHealthKit: (state, action: PayloadAction<boolean>) => {
      state.value.AllowHealthKit = action.payload;
    },
    setIsOnboarding: state => {
      state.value.isOnboarding = true;
      state.isSaveDB = false;
    },

    deleteInfoUser: state => {
      state.value = initialState.value;
      state.isSaveDB = true;
      state.loading = false;
      state.error = '';
      return;
    },
  },
  extraReducers: builder => {
    builder.addCase(signInAction.fulfilled, (state, action) => {
      if (action.payload?.isSuccess) {
        state.value.userId = action.payload.data?.user?.id || '';
        state.error = '';
        state.loading = false;
      } else {
        state.error = action.payload.error?.message || '';
        state.loading = false;
      }
    });
    builder.addCase(getUserAction.fulfilled, (state, action) => {
      if (action.payload.data && action.payload.data.length > 0) {
        const allowGoogleFit = state.value.AllowGoogleFit;
        const allowHealthKit = state.value.AllowHealthKit;
        state.value = action.payload.data[0];
        state.value.AllowGoogleFit = allowGoogleFit;
        state.value.AllowHealthKit = allowHealthKit;
        state.isSaveDB = true;
        state.error = '';
        state.loading = false;
      } else {
        if (action.payload.error) state.error = action.payload?.error?.message;
        state.loading = true;
      }
    });
    builder.addCase(signOutAction.fulfilled, (state, action) => {
      if (!action.payload) {
        state.value.userId = '';
        state.error = '';
        state.loading = false;
      } else {
        state.error = action.payload.message;
        state.loading = true;
      }
    });
    builder.addCase(setSessionLoginAction.fulfilled, (state, action) => {
      // if (action.payload?.user) {
      //   state.value.userId = action.payload?.user?.id || '';
      //   state.value.email = action.payload?.user?.email || '';
      //   state.error = '';
      //   state.loading = false;
      // } else {
      //   state.error = action.payload.error?.message || '';
      //   state.loading = false;
      // }
    });
    builder.addCase(setUserDataAction.fulfilled, (state, action) => {
      if (action?.payload?.data) {
        const allowGoogleFit = state.value.AllowGoogleFit;
        const allowHealthKit = state.value.AllowHealthKit;
        state.value = action.payload.data[0];
        state.value.AllowGoogleFit = allowGoogleFit;
        state.value.AllowHealthKit = allowHealthKit;
        state.error = '';
        state.loading = false;
        state.isSaveDB = true;
      } else {
        state.error = action.payload?.error?.message;
        state.loading = true;
      }
    });
  },
});
export const {
  changeProfileData,
  setAllowGoogleFit,
  setAllowHealthKit,
  updateUser,
  setIsOnboarding,
  deleteInfoUser,
  updateUserForClient,
} = userSlice.actions;
export default userSlice.reducer;

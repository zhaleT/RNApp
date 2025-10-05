import {createSlice} from '@reduxjs/toolkit';

export type dataUserVersionState = {
  userCardioHistory_Ver: boolean;
  weeklyChekin_Var: boolean;
  onboardingDiet_Var: boolean;
  userFavFood_Var: boolean;
  userSetCustomFood_Var: boolean;
  userCombo_Var: boolean;
  userMesocycle_Var: boolean;
  userMesocycleDays_Var: boolean;
  userMesocycleExercises_Var: boolean;
  userSetHistoryLogs_Var: boolean;
  userSettings_Var: boolean;
  userCustomExercises_Var: boolean;
};
const initialState: dataUserVersionState = {
  userCardioHistory_Ver: false,
  weeklyChekin_Var: false,
  onboardingDiet_Var: false,
  userFavFood_Var: false,
  userSetCustomFood_Var: false,
  userCombo_Var: false,
  userMesocycle_Var: false,
  userMesocycleDays_Var: false,
  userMesocycleExercises_Var: false,
  userSetHistoryLogs_Var: false,
  userSettings_Var: false,
  userCustomExercises_Var: false,
};
export const dataUserVersionSlice = createSlice({
  name: 'dataUserVersion',
  initialState,
  reducers: {
    setCardioHistoryVer: (state, action) => {
      state.userCardioHistory_Ver = action.payload;
    },
    setWeeklyChekinVer: (state, action) => {
      state.weeklyChekin_Var = action.payload;
    },
    setOnboardingDietVer: (state, action) => {
      state.onboardingDiet_Var = action.payload;
    },
    setUserFavFoodVer: (state, action) => {
      state.userFavFood_Var = action.payload;
    },
    setUserCustomFoodVer: (state, action) => {
      state.userSetCustomFood_Var = action.payload;
    },
    setUserComboVer: (state, action) => {
      state.userCombo_Var = action.payload;
    },
    setUserMesocycleVer: (state, action) => {
      state.userMesocycle_Var = action.payload;
    },
    setUserMesocycleDaysVer: (state, action) => {
      state.userMesocycleDays_Var = action.payload;
    },
    setUserMesocycleExercisesVer: (state, action) => {
      state.userMesocycleExercises_Var = action.payload;
    },
    setUserSetHistoryLogsVer: (state, action) => {
      state.userSetHistoryLogs_Var = action.payload;
    },
    setUserSettingsVer: (state, action) => {
      state.userSettings_Var = action.payload;
    },
    setUserCustomExercisesVer: (state, action) => {
      state.userCustomExercises_Var = action.payload;
    },
    setRestDataVer: state => {
      state.userCardioHistory_Ver = false;
      state.weeklyChekin_Var = false;
      state.onboardingDiet_Var = false;
      state.userFavFood_Var = false;
      state.userSetCustomFood_Var = false;
      state.userCombo_Var = false;
      state.userMesocycle_Var = false;
      state.userMesocycleDays_Var = false;
      state.userMesocycleExercises_Var = false;
      state.userSetHistoryLogs_Var = false;
      state.userSettings_Var = false;
      state.userCustomExercises_Var = false;
    },
  },
});
export const {
  setCardioHistoryVer,
  setWeeklyChekinVer,
  setOnboardingDietVer,
  setUserFavFoodVer,
  setUserCustomFoodVer,
  setUserComboVer,
  setUserMesocycleVer,
  setUserMesocycleDaysVer,
  setUserMesocycleExercisesVer,
  setUserSetHistoryLogsVer,
  setUserSettingsVer,
  setUserCustomExercisesVer,
  setRestDataVer,
} = dataUserVersionSlice.actions;
export default dataUserVersionSlice.reducer;

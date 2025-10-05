import {createSlice} from '@reduxjs/toolkit';
import {
  setOnboardingDietAction,
  getOnboardingDietAction,
  updateOnboardingDietAction,
} from './action';

export interface onboardingDietModel {
  id: string;
  bodyFat: number | null;
  weight: number | null;
  age: number | null;
  dietType: number | null;
  dietGoal: number | null;
  dietStartDate: string | null;
  dietEndDate: string | null;
  targetWeight: string | null;
  sleepTime: string | null;
  workoutTime: string | null;
  workoutDays: string[] | null;
  busyTime: string | null;
  activityLevel: string | null;
  meals: string | null;
  weigh_in: string[] | null;
  notoficationTime: string | null;
  BMR: string | null;
  protein: string | null;
  carbs: string | null;
  fat: string | null;
  diet: string | null;
  step: string | null;
  isSaveDB: boolean;
  created_at: string;
  updateDate: string;
}

export interface onboardingDietState {
  value: onboardingDietModel;
  loading: boolean;
  error: string;
  endDiet: string[];
}
const initialState: onboardingDietState = {
  value: {
    id: '',
    bodyFat: null,
    weight: null,
    age: null,
    dietType: null,
    dietGoal: null,
    dietStartDate: null,
    dietEndDate: null,
    targetWeight: null,
    sleepTime: null,
    workoutTime: null,
    workoutDays: null,
    busyTime: null,
    activityLevel: null,
    meals: null,
    weigh_in: null,
    notoficationTime: null,
    BMR: null,
    protein: null,
    carbs: null,
    fat: null,
    diet: null,
    step: 'OnBoardingScreenStep1',
    isSaveDB: true,
    created_at: '',
    updateDate: '',
  },
  loading: false,
  error: '',
  endDiet: [],
};

export const onboardingDietSlice = createSlice({
  name: 'onboardingDiet',
  initialState,
  reducers: {
    setStep1: (state, action) => {
      state.value.id = action.payload.id;
      state.value.bodyFat = action.payload.bodyFat;
      state.value.weight = action.payload.weight;
      state.value.age = action.payload.age;
      state.value.BMR = action.payload.BMR;
      state.value.protein = action.payload.protein;
      state.value.created_at = action.payload.created_at;
      state.value.isSaveDB = false;
      state.value.step = 'OnBoardingScreenStep2';
      state.value.updateDate = new Date().toISOString();
    },
    setStep2: (state, action) => {
      state.value.dietType = action.payload.dietType;
      state.value.dietGoal = null;
      state.value.dietStartDate = null;
      state.value.dietEndDate = null;
      state.value.targetWeight = null;
      state.value.step = 'OnBoardingScreenStep3';
    },
    setStep3: (state, action) => {
      state.value.dietGoal = action.payload.dietGoal;
      state.value.step = 'OnBoardingScreenStep4';
    },
    setStep4: (state, action) => {
      state.value.dietStartDate = action.payload.dietStartDate;
      state.value.dietEndDate = action.payload.dietEndDate;
      state.value.targetWeight = action.payload.targetWeight;
      state.value.fat = action.payload.fat;
      state.value.step = 'OnBoardingScreenStep5';
    },
    setStep5: (state, action) => {
      state.value.sleepTime = action.payload.sleepTime;
      state.value.step = 'OnBoardingScreenStep6';
    },
    setStep6: (state, action) => {
      state.value.workoutTime = action.payload.workoutTime;
      state.value.workoutDays = action.payload.workoutDays;
      state.value.step = 'OnBoardingScreenStep7';
    },
    setStep7: (state, action) => {
      state.value.busyTime = action.payload.busyTime;
      state.value.step = 'OnBoardingScreenStep8';
    },
    setStep8: (state, action) => {
      state.value.activityLevel = action.payload.activityLevel;
      state.value.carbs = action.payload.carbs;
      state.value.step = 'OnBoardingScreenStep9';
    },
    setStep9: (state, action) => {
      state.value.meals = action.payload.meals;
      state.value.step = 'OnBoardingScreenStep10';
    },
    setStep10: (state, action) => {
      state.value.notoficationTime = action.payload.notoficationTime;
      state.value.weigh_in = action.payload.weigh_in;
      state.value.diet = action.payload.diet;
    },
    setFinishOnBoardingDiet: state => {
      state.value.step = 'FinishOnBoardingDiet';
    },
    setEndDiet: (state, action) => {
      state.value = initialState.value;
      state.endDiet = [action.payload, ...state.endDiet];
    },
    setUpdateDate: state => {
      state.value.updateDate = new Date().toISOString();
      state.value.isSaveDB = false;
    },
    deleteOnboardingDiet: state => {
      state.value = initialState.value;
      state.endDiet = [];
      state.loading = false;
      state.error = '';
      return;
    },
  },
  extraReducers: builder => {
    builder.addCase(getOnboardingDietAction.fulfilled, (state, action) => {
      if (
        !action.payload.error &&
        action.payload.data &&
        action.payload.data.length > 0 &&
        state.value.id != action.payload.data[0]?.id
      ) {
        state.value = action.payload.data[0];
        state.value.isSaveDB = true;
        state.error = '';
        state.loading = false;
      } else {
        state.error = action.payload.error?.message || '';
        state.loading = false;
      }
    });
    builder.addCase(setOnboardingDietAction.fulfilled, (state, action) => {
      if (action.payload?.isSuccess && action.payload?.data) {
        state.value = action.payload.data[0];
        state.value.isSaveDB = true;
        state.error = '';
        state.loading = false;
      } else {
        state.error = action.payload.error?.message || '';
        state.loading = false;
      }
    });
    builder.addCase(updateOnboardingDietAction.fulfilled, (state, action) => {
      if (action.payload.isSuccess) {
        state.value.isSaveDB = true;
      }
    });
  },
});
export const {
  setStep1,
  setStep2,
  setStep3,
  setStep4,
  setStep5,
  setStep6,
  setStep7,
  setStep8,
  setStep9,
  setStep10,
  setFinishOnBoardingDiet,
  setEndDiet,
  deleteOnboardingDiet,
  setUpdateDate,
} = onboardingDietSlice.actions;
export default onboardingDietSlice.reducer;

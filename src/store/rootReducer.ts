import {persistCombineReducers} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import user from './user/userSlice';
import dataVersion from './dataVersion/dataVersionSlice';
import userCardioHistoryLogs from './userCardioHistoryLogs/userCardioHistoryLogsSlice';
import userSetHistoryLogs from './userSetHistoryLogs/userSetHistoryLogsSlice';
import alert from './alertToast/alertSlice';
import timerSetsAndReps from './timerSetsAndReps/timerSetsAndRepsSlice';
import intervalTimer from './intervalTimer/intervalTimerSlice';
import weeklyChekin from './weeklyChekin/weeklyChekinSlice';
import favFood from './favFood/favFoodSlice';
import customFoodTemp from './customFoodTemp/customFoodTempSlice';
import onboardingDiet from './onboardingDiet/onboardingDietSlice';
import diet from './diet/dietSlice';
import combo from './combo/comboSlice';
import userMesocycle from './userMesocycle/userMesocycleSlice';
import userMesocycleDays from './userMesocycleDays/userMesocycleDaysSlice';
import userMesocycleExercises from './userMesocycleExercises/userMesocycleExercisesSlice';
import userCustomExercise from './userCustomExercise/userCustomExerciseSlice';
import dataUserVersion from './dataUserVersion/dataUserVersionSlice';
import userMesocycleDraft from './userMesocycleDraft/userMesocycleDraftSlice';
import userLogSet from './userSetHistoryLogs/userLogSetSlice';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  blacklist: ['timerSetsAndReps', 'alert', 'userLogSet'],
  whitelist: [
    'user',
    'dataVersion',
    'userCardioHistoryLogs',
    'userSetHistoryLogs',
    'weeklyChekin',
    'favFood',
    'onboardingDiet',
    'customFoodTemp',
    'diet',
    'combo',
    'userMesocycle',
    'userMesocycleDays',
    'userMesocycleExercises',
    'userCustomExercise',
    'dataUserVersion',
    'userMesocycleDraft',
  ],
};

export const persistedReducer = persistCombineReducers(persistConfig, {
  user,
  dataVersion,
  userCardioHistoryLogs,
  userSetHistoryLogs,
  alert,
  intervalTimer,
  timerSetsAndReps,
  weeklyChekin,
  favFood,
  onboardingDiet,
  customFoodTemp,
  diet,
  combo,
  userMesocycle,
  userMesocycleDays,
  userMesocycleExercises,
  userCustomExercise,
  dataUserVersion,
  userMesocycleDraft,
  userLogSet,
});

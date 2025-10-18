import {
  createTable_All,
  insertDataEquipments,
  insertDataExercises_All,
  insertDataWorkoutPlans_Men,
  insertDataWorkoutPlans_Woman,
  insertDataUserMesocycles,
  insertDataUserMesocycleExercises,
  insertDataUserSetHistoryLogs,
  getDatadb,
  insertDataUserMesocycleDays,
  insertDataWeeklyChekin,
  syncAllData,
} from '~/services/sqllite/db';
import React, { useReducer, useState } from 'react';
import { replace } from '~/navigation/Methods';
import { useSelector, useDispatch } from 'react-redux';
import { useNetInfo } from '@react-native-community/netinfo';
import {
  setIsSyncDataVersionVer,
  setEquipmentsVer,
  setWorkoutPlan_menVer,
  setWorkoutPlan_womanVer,
  setExercise_allVer,
} from '~/store/dataVersion/dataVersionSlice';
import { getDataVersionAction } from '~/store/dataVersion/action';
import { getEquipmentsAction } from '~/store/equipments/action';
import { getUserCardioHistoryAction } from '~/store/userCardioHistoryLogs/action';
import { getUserSetHistoryLogsAction } from '~/store/userSetHistoryLogs/action';
import { getWeeklyChekinAction } from '~/store/weeklyChekin/action';
import { getOnboardingDietAction } from '~/store/onboardingDiet/action';
import { getDietAction } from '~/store/diet/action';
import { getComboAction } from '~/store/combo/action';
import { store } from '~/store';
import { getUserFavFoodAction } from '~/store/favFood/action';
import { getUserCustomFoodAction } from '~/store/customFoodTemp/action';
import { getWorkoutPlan_MenAction } from '~/store/workoutPlans_Men/action';
import { getWorkoutPlan_WomanAction } from '~/store/workoutPlans_Woman/action';
import { getExercises_AllAction } from '~/store/Exercises_All/action';
import { getUserMesocycleAction } from '~/store/userMesocycle/action';
import { getUserMesocycleDaysAction } from '~/store/userMesocycleDays/action';
import { getUserMesocycleExercisesAction } from '~/store/userMesocycleExercises/action';
import { getUserAction } from '~/store/user/action';
import { setIsOnboarding } from '~/store/user/userSlice';
import { RouteProp, useIsFocused, useRoute } from '@react-navigation/native';
import { filterDate, table } from '~/services/supabase/tableName';
import { getUserCustomExerciseAction } from '~/store/userCustomExercise/action';
import { updateCurrentUserMesocycleDays } from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import { updateCurrentUserMesocycleExercises } from '~/store/userMesocycleExercises/userMesocycleExercisesSlice';
import { updateCurrentSets } from '~/store/userSetHistoryLogs/userSetHistoryLogsSlice';
import {
  setCardioHistoryVer,
  setOnboardingDietVer,
  setUserComboVer,
  setUserCustomExercisesVer,
  setUserCustomFoodVer,
  setUserFavFoodVer,
  setUserMesocycleDaysVer,
  setUserMesocycleExercisesVer,
  setUserMesocycleVer,
  setUserSetHistoryLogsVer,
  setUserSettingsVer,
  setWeeklyChekinVer,
} from '~/store/dataUserVersion/dataUserVersionSlice';
import { AuthStackParamList } from '~/navigation/Stack/AuthStack';

type FetchDataScreenRouteProp = RouteProp<
  AuthStackParamList,
  'FetchDataScreen'
>;

export default function index() {
  const route = useRoute<FetchDataScreenRouteProp>();

  const changeUser = route?.params?.changeUser;
  const isFocused = useIsFocused();
  const dispatch = useDispatch();
  const netInfo = useNetInfo();

  const [isOffline, setOfflineStatus] = useState(false);
  const [persent, setPersent] = useState(0);

  const { userId } = useSelector((state: any) => state.user.value);
  const isSaveDBUser = useSelector((state: any) => state.user.isSaveDB);
  ////// new
  const cardioLogs = useSelector(
    (state: any) => state?.userCardioHistoryLogs?.value,
  );
  const userMesocycle = useSelector(state => state?.userMesocycle?.value);

  const customFoodTemp = useSelector(state => state?.customFoodTemp?.value);
  const favouritList = useSelector(state => state?.favFood.favList);
  const combo = useSelector(state => state?.combo.value);

  const onboardingDiet = useSelector(state => state?.onboardingDiet.value);

  const diet = useSelector(state => state?.diet.value);
  const userCustomExercises = useSelector(
    state => state?.userCustomExercise.value,
  );
  const {
    userCardioHistory_Ver,
    weeklyChekin_Var,
    onboardingDiet_Var,
    userFavFood_Var,
    userSetCustomFood_Var,
    userCombo_Var,
    userMesocycle_Var,
    userMesocycleDays_Var,
    userMesocycleExercises_Var,
    userSetHistoryLogs_Var,
    userSettings_Var,
    userCustomExercises_Var,
  } = useSelector(state => state?.dataUserVersion);
  /////
  const countTable = 17;
  const {
    equipmentsVer,
    isSyncDataVersionVer,
    workoutPlan_womanVer,
    exercise_allVer,
    workoutPlan_menVer,
  } = useSelector((state: any) => state.dataVersion.value);
  React.useEffect(() => {
    // const createTable = async () => {
    //   await createTable_All();
    // };
    createTable_All();
  }, []);
  const [Event, updateEvent] = useReducer(
    (
      prev: {
        isOfflineSync: boolean;
        syncing: boolean;
      },
      next: {
        isOfflineSync?: boolean;
        syncing?: boolean;
      },
    ) => {
      return { ...prev, ...next };
    },
    {
      isOfflineSync: false,
      syncing: false,
    },
  );
  React.useEffect(() => {
    if (
      persent == 1
      // &&
      // equipmentsData.length > 0 &&
      // workoutPlans_MenData.length > 0 &&
      // workoutPlans_WomanData.length > 0 &&
      // exercises_AllData.length > 0
    ) {
      // getExercisesdb();
      replace('MainStack');
    }
  }, [
    persent,
    // equipmentsData,
    // workoutPlans_MenData,
    // workoutPlans_WomanData,
    // exercises_AllData,
  ]);
  React.useEffect(() => {
    if (
      equipmentsVer > 0 &&
      workoutPlan_womanVer > 0 &&
      exercise_allVer > 0 &&
      workoutPlan_menVer > 0 &&
      !isSyncDataVersionVer
    ) {
      dispatch(setIsSyncDataVersionVer(true));
    }
  }, [
    equipmentsVer,
    isSyncDataVersionVer,
    workoutPlan_womanVer,
    exercise_allVer,
    workoutPlan_menVer,
  ]);
  //check net and fetch data
  React.useEffect(() => {
    if (
      // !isSyncDataVersionVer &&
      netInfo.isConnected == false ||
      netInfo.isInternetReachable == false
    ) {
      setOfflineStatus(true);
    } else {
      if (
        !Event.syncing &&
        !!(netInfo.isConnected && netInfo.isInternetReachable)
      ) {
        updateEvent({ isOfflineSync: false, syncing: true });
        fetchDataVersion();
      } else if (
        netInfo.isConnected == false &&
        netInfo.isInternetReachable == false
      ) {
        updateEvent({ isOfflineSync: true });
      }
    }
  }, [isSyncDataVersionVer, netInfo, Event.syncing]);
  async function exercise_all(version: number) {
    getExercises_AllAction().then(res => {
      if (res.data?.length > 0) {
        const dataRes = res.data.filter(
          p =>
            p['Alternative exercise'] != null ||
            p.targetMuscleGroup == 'Cardio',
        );
        insertDataExercises_All(dataRes);
      }
      dispatch(setExercise_allVer(version));
    });
  }
  async function workoutPlan_woman(version: number) {
    getWorkoutPlan_WomanAction().then(res => {
      insertDataWorkoutPlans_Woman(res.data);
      dispatch(setWorkoutPlan_womanVer(version));
    });
  }
  async function workoutPlan_men(version: number) {
    getWorkoutPlan_MenAction().then(res => {
      insertDataWorkoutPlans_Men(res.data);
      dispatch(setWorkoutPlan_menVer(version));
    });
  }
  async function equipments(version: number) {
    getEquipmentsAction().then(res => {
      insertDataEquipments(res.data);
      dispatch(setEquipmentsVer(version));
    });
  }
  async function userCardioHistory() {
    const cardioLogsIds = cardioLogs.map(item => {
      return `${item.id}`;
    });
    const input = {
      user_id: userId,
      excluded_ids: cardioLogsIds,
      name_filter: filterDate.userCardioHistoryLogs,
    };

    await store.dispatch(getUserCardioHistoryAction(input)).then(res => {
      dispatch(setCardioHistoryVer(true));
    });
  }
  async function userSetCustomFood() {
    const customFoodTempIds = customFoodTemp.map(item => {
      return `${item.id}`;
    });
    const input = {
      user_id: userId,
      excluded_ids: customFoodTempIds,
      name_filter: filterDate.userCustomFood,
    };
    await store.dispatch(getUserCustomFoodAction(input)).then(res => {
      dispatch(setUserCustomFoodVer(true));
    });
  }
  async function getWeeklyChekin() {
    const weeklyCheckindb = await getDatadb(`${table.weekly_checkin}`, null);
    const weeklyCheckinIds = weeklyCheckindb?.map(item => {
      return `${item.id}`;
    });
    const inputWeeklyCheckin = {
      user_id: userId,
      excluded_ids: weeklyCheckinIds,
      name_filter: filterDate.weekly_checkin,
    };

    getWeeklyChekinAction(inputWeeklyCheckin).then(async resUM => {
      if (resUM.data.length > 0) {
        await insertDataWeeklyChekin(resUM.data, 1);
      }
      dispatch(setWeeklyChekinVer(true));
    });
  }
  async function getOnboardingDiet() {
    const dietIds = diet.map(item => {
      return `${item.id}`;
    });
    if (!onboardingDiet.id) {
      await store.dispatch(getOnboardingDietAction(userId)).then(res => {
        if (res?.payload?.data.length > 0) {
          dispatch(setIsOnboarding());
          const resData = res?.payload?.data.filter(p => !p.endDiet);
          const input = {
            user_id: userId,
            onboarding_id: resData[0]?.id,
            excluded_ids: dietIds,
            name_filter: filterDate.diet,
          };
          store.dispatch(getDietAction(input)).then(res1 => {
            dispatch(setOnboardingDietVer(true));
          });
        } else {
          dispatch(setOnboardingDietVer(true));
        }
      });
    } else {
      const input = {
        user_id: userId,
        onboarding_id: onboardingDiet.id,
        excluded_ids: dietIds,
        name_filter: filterDate.diet,
      };
      store.dispatch(getDietAction(input)).then(res1 => {
        dispatch(setOnboardingDietVer(true));
      });
    }
  }
  async function getuserFavFood() {
    const favouritListIds = favouritList.map(item => {
      return `${item.id}`;
    });
    const input = {
      user_id: userId,
      excluded_ids: favouritListIds,
      name_filter: filterDate.userFavouriteFood,
    };
    await store.dispatch(getUserFavFoodAction(input)).then(res => {
      dispatch(setUserFavFoodVer(true));
    });
  }
  async function getuserCombo() {
    const comboIds = combo.map(item => {
      return `${item.id}`;
    });
    const input = {
      user_id: userId,
      excluded_ids: comboIds,
      name_filter: filterDate.combo,
    };
    await store.dispatch(getComboAction(input)).then(res => {
      dispatch(setUserComboVer(true));
    });
  }
  async function getUserMesocycle() {
    const userMesocycledb = await getDatadb(`${table.userMesocycle}`, null);
    const userMesocycleIds = userMesocycledb?.map(item => {
      return `${item.id}`;
    });
    const inputUserMesocycle = {
      user_id: userId,
      excluded_ids: userMesocycleIds,
      name_filter: filterDate.userMesocycle,
    };

    await store
      .dispatch(getUserMesocycleAction(inputUserMesocycle))
      .then(async resUM => {
        if (resUM.payload.data.length > 0) {
          insertDataUserMesocycles(resUM.payload.data, null, 1);
        }
        const startUserMesocycle = resUM.payload.data.find(p => p.start == 1);
        const userMesocycleId = startUserMesocycle
          ? startUserMesocycle?.id
          : userMesocycle?.id;
        await getUserMesocycleDays(userMesocycleId);
        await getUserMesocycleExercises(userMesocycleId);
        await getUserSetHistoryLogs(userMesocycleId);
        dispatch(setUserMesocycleVer(true));
      });
  }
  async function getUserMesocycleDays(userMesocycleId) {
    const userMesocycleDays = await getDatadb(
      `${table.userMesocycleDays}`,
      null,
    );
    const userMesocycleDaysIds = userMesocycleDays?.map(item => {
      return `${item.id}`;
    });
    const inputUserMesocycleDays = {
      user_id: userId,
      excluded_ids: userMesocycleDaysIds,
      name_filter: filterDate.userMesocycleDays,
    };
    await getUserMesocycleDaysAction(inputUserMesocycleDays).then(resUMD => {
      if (resUMD.data.length > 0) {
        insertDataUserMesocycleDays(resUMD.data, 1);
        dispatch(
          updateCurrentUserMesocycleDays(
            userMesocycleId
              ? resUMD.data.filter(p => p.userMesocycleId == userMesocycleId)
              : [],
          ),
        );
      }
      dispatch(setUserMesocycleDaysVer(true));
    });
  }
  async function getUserMesocycleExercises(userMesocycleId) {
    const userMesocycleExercises = await getDatadb(
      `${table.userMesocycleExercises}`,
      null,
    );
    const userMesocycleExercisesIds = userMesocycleExercises?.map(item => {
      return `${item.id}`;
    });
    const inputUserMesocycleExercises = {
      user_id: userId,
      excluded_ids: userMesocycleExercisesIds,
      name_filter: filterDate.userMesocycleExercises,
    };
    await getUserMesocycleExercisesAction(inputUserMesocycleExercises).then(
      resUME => {
        if (resUME.data.length > 0) {
          insertDataUserMesocycleExercises(resUME.data, 1);
          dispatch(
            updateCurrentUserMesocycleExercises(
              userMesocycleId
                ? resUME.data.filter(p => p.userMesocycleId == userMesocycleId)
                : [],
            ),
          );
        }
        dispatch(setUserMesocycleExercisesVer(true));
      },
    );
  }
  async function getUserSetHistoryLogs(userMesocycleId) {
    const userSetHistoryLogs = await getDatadb(
      `${table.userSetHistoryLogs}`,
      null,
    );

    const userSetHistoryLogsIds = userSetHistoryLogs?.map(item => {
      return `${item.id}`;
    });
    const inputUSH = {
      user_id: userId,
      excluded_ids: userSetHistoryLogsIds,
      name_filter: filterDate.userSetHistoryLogs,
    };

    await getUserSetHistoryLogsAction(inputUSH).then(resUSH => {
      if (resUSH.data.length > 0) {
        insertDataUserSetHistoryLogs(resUSH.data, 1);
        dispatch(
          updateCurrentSets(
            userMesocycleId
              ? resUSH.data.filter(p => p.userMesocycleId == userMesocycleId)
              : [],
          ),
        );
      }
      dispatch(setUserSetHistoryLogsVer(true));
    });
  }
  async function getUserCustomExercises() {
    const userCustomExercisesIds = userCustomExercises.map(item => {
      return `${item.id}`;
    });
    const input = {
      user_id: userId,
      excluded_ids: userCustomExercisesIds,
      name_filter: filterDate.userCustomExercise,
    };
    await store.dispatch(getUserCustomExerciseAction(input)).then(res => {
      dispatch(setUserCustomExercisesVer(true));
    });
  }
  async function getUserSetting() {
    debugger;
    if (isSaveDBUser && changeUser === undefined) {
      await store.dispatch(getUserAction(userId)).then(res => {
        dispatch(setUserSettingsVer(true));
      });
    } else {
      dispatch(setUserSettingsVer(true));
    }
  }
  async function fetchAllData(dataVersion: {
    equipments: number;
    workoutPlan_men: number;
    workoutPlan_woman: number;
    exercise_all: number;
  }) {
    debugger;
    if (!userCardioHistory_Ver) {
      await userCardioHistory();
    }
    if (!weeklyChekin_Var) {
      await getWeeklyChekin();
    }
    if (!onboardingDiet_Var) {
      await getOnboardingDiet();
    }
    if (!userFavFood_Var) {
      await getuserFavFood();
    }
    if (!userSetCustomFood_Var) {
      await userSetCustomFood();
    }
    if (!userCombo_Var) {
      await getuserCombo();
    }
    if (
      !userMesocycle_Var ||
      !userMesocycleDays_Var ||
      !userMesocycleExercises_Var ||
      !userSetHistoryLogs_Var
    ) {
      await getUserMesocycle();
    }
    if (!userSettings_Var) {
      await getUserSetting();
    }
    if (!userCustomExercises_Var) {
      await getUserCustomExercises();
    }
    // dispatch(cleanSelectEquip());
    if (dataVersion.equipments > equipmentsVer) {
      await equipments(dataVersion.equipments);
    }
    if (dataVersion.workoutPlan_men > workoutPlan_menVer) {
      await workoutPlan_men(dataVersion.workoutPlan_men);
    }
    if (dataVersion.workoutPlan_woman > workoutPlan_womanVer) {
      await workoutPlan_woman(dataVersion.workoutPlan_woman);
    }
    if (dataVersion.exercise_all > exercise_allVer) {
      await exercise_all(dataVersion.exercise_all);
    }
  }
  async function fetchDataVersion() {
    await store.dispatch(getDataVersionAction()).then(res => {
      if (
        res &&
        res.payload &&
        res.payload.data != null &&
        res.payload.data.length > 0
      ) {
        fetchAllData(res.payload.data[0]);
        syncAllData();
      } else {
        updateEvent({ isOfflineSync: true });
      }
    });
  }
  React.useEffect(() => {
    if (isFocused) {
      let count = 0;
      if (Event.isOfflineSync) {
        count = countTable;
      } else {
        count =
          (exercise_allVer > 0 ? 1 : 0) +
          (workoutPlan_womanVer > 0 ? 1 : 0) +
          (workoutPlan_menVer > 0 ? 1 : 0) +
          (equipmentsVer > 0 ? 1 : 0) +
          (userSettings_Var ? 1 : 0) +
          (userCardioHistory_Ver ? 1 : 0) +
          (weeklyChekin_Var ? 1 : 0) +
          (onboardingDiet_Var ? 1 : 0) +
          (userFavFood_Var ? 1 : 0) +
          (userCombo_Var ? 1 : 0) +
          (userSetCustomFood_Var ? 1 : 0) +
          (userMesocycle_Var ? 1 : 0) +
          (userMesocycleDays_Var ? 1 : 0) +
          (userMesocycleExercises_Var ? 1 : 0) +
          (userSetHistoryLogs_Var ? 1 : 0) +
          (userSettings_Var ? 1 : 0) +
          (userCustomExercises_Var ? 1 : 0);
      }

      const perent = count / countTable;
      setPersent(perent);
    }
  }, [
    Event,
    isFocused,
    exercise_allVer,
    workoutPlan_womanVer,
    workoutPlan_menVer,
    equipmentsVer,
    userSettings_Var,
    userCardioHistory_Ver,
    weeklyChekin_Var,
    onboardingDiet_Var,
    userFavFood_Var,
    userCombo_Var,
    userSetCustomFood_Var,
    userMesocycle_Var,
    userMesocycleDays_Var,
    userMesocycleExercises_Var,
    userSetHistoryLogs_Var,
    userCustomExercises_Var,
  ]);
  return { persent, isOffline, setOfflineStatus };
}

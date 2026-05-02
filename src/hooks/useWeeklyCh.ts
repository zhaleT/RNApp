import { useCallback, useEffect, useReducer, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import uuid from 'react-native-uuid';
import moment from 'moment';
import { formatDate3, groupBy } from '~/functions';
import { useCameraPermission } from 'react-native-vision-camera';
import { goBack, navigate } from '~/navigation/Methods';
import { update as updateUser } from '~/store/user/userSlice';
import { table } from '~/services/supabase/tableName';
import { getDatadb } from '~/services/sqllite/db';
import { RootState } from '~/store';
import { useNetInfo } from '@react-native-community/netinfo';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { weeklyChekinModel } from '~/store/weeklyChekin/weeklyChekinSlice';
import { S2WeeklyProps, SummaryItems, SummaryProps } from '~/types/weeklyCh';
import { Keyboard } from 'react-native';
import { dietModel, update as updateCarbDiet } from '~/store/diet/dietSlice';
import { setUpdateDate } from '~/store/onboardingDiet/onboardingDietSlice';
import { ajaustPlanDiet } from '~/functions/savaDataDiet';
import {
  updateSetsHistory,
  userSetHistoryLogsModel,
} from '~/store/userSetHistoryLogs/userSetHistoryLogsSlice';
import { userMesocycleDayModel } from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import { userMesocycleExercisesModel } from '~/store/userMesocycleExercises/userMesocycleExercisesSlice';
import syncDB from '~/middleware/syncDB';
import { syncManager } from '~/middleware/syncMiddleware';
var RNFS = require('react-native-fs');

const updateAllExercisesBodyWeight = async (
  weight: number,
  userMesocycleDays: userMesocycleDayModel[],
  userMesocycleExercises: userMesocycleExercisesModel[],
  userSetHistoryLogs: userSetHistoryLogsModel[],
  userId: string,
  dispatch: any,
  netInfo: any,
) => {
  const userMesocycleDaysStart = userMesocycleDays
    .filter(p => p.start && (!p.endTime || p.endTime === ''))
    .map(e => e.id);
  const bodyWeightExIds = userMesocycleExercises
    .filter(
      p =>
        p.bodyWeight === 8 &&
        userMesocycleDaysStart.includes(p.userMesocycleDayId) &&
        p.startTime,
    )
    .map(e => e.id);
  const sets = userSetHistoryLogs.filter(
    s => bodyWeightExIds.includes(s.userMesocycleExercisesId) && s.endTime,
  );
  let updateItemsSet: userSetHistoryLogsModel[] = [];
  sets.forEach(async element => {
    updateItemsSet.push({
      ...element,
      weight: weight.toString(),
      isSaveDB: false,
    });
  });
  if (updateItemsSet.length > 0) {
    dispatch(updateSetsHistory(updateItemsSet));
  }

  /////sqlite
  const userMesocycleDaysStartSqlite = (await getDatadb(
    table.userMesocycleDays,
    "WHERE start = 1 AND (endTime IS NULL OR endTime = '')",
  )) as userMesocycleDayModel[];

  const userMesocycleDaysStartIds = userMesocycleDaysStartSqlite.map(
    s => `'${s.id}'`,
  );
  const bodyWeightExSqlite = (await getDatadb(
    table.userMesocycleExercises,
    `WHERE userMesocycleDayId IN (${userMesocycleDaysStartIds.join(
      ',',
    )}) AND bodyWeight = 8 AND startTime AND startTime != ''`,
  )) as userMesocycleExercisesModel[];

  const bodyWeightExIdsSqlite = bodyWeightExSqlite.map(e => `'${e.id}'`);

  const setsSqlite = (await getDatadb(
    table.userSetHistoryLogs,
    `WHERE userMesocycleExercisesId IN (${bodyWeightExIdsSqlite.join(
      ',',
    )}) AND endTime AND endTime != ''`,
  )) as userSetHistoryLogsModel[];
  let updateItemsSetSqlite: userSetHistoryLogsModel[] = [];

  setsSqlite.forEach(element => {
    updateItemsSetSqlite.push({
      ...element,
      weight: weight.toString(), // Ensure `weight` is defined earlier in your code
    });
  });
  const allUpdateSets = [...updateItemsSet, ...updateItemsSetSqlite];

  if (allUpdateSets.length > 0) {
    syncDB
      .batchUpsert(
        table.userSetHistoryLogs,
        allUpdateSets.map(set => {
          return { ...set, weight: weight };
        }),
      )
      .then(() => {
        console.log('✅ Batch upsert successful');
      })
      .catch(() => {
        console.error('❌ Batch upsert failed');
      });
    // await updateDatasdb(
    //   table.userSetHistoryLogs,
    //   'weight = ?, isSaveDB = ? WHERE id = ?',
    //   allUpdateSets.map(set => [weight, 0, set.id]),
    // );
    // if (netInfo.isConnected && netInfo.isInternetReachable) {
    //   syncAddUserSetHistoryLogs(allUpdateSets, userId);
    // }
  }
};
export const useWeeklyCh = (onlyBodyWeight: boolean) => {
  const netInfo = useNetInfo();
  const [auto, setAuto] = useState(false);
  const [cameraPosition, setCameraPosition] = useState<'front' | 'back'>(
    'front',
  );
  const { sex } = useSelector((state: RootState) => state?.user?.value);
  const userMesocycleDays = useSelector(
    (state: RootState) => state.userMesocycleDays.value,
  );

  const userMesocycleExercises = useSelector(
    (state: RootState) => state.userMesocycleExercises.value,
  );

  const userSetHistoryLogs = useSelector(
    (state: RootState) => state.userSetHistoryLogs.value,
  );
  const { hasPermission } = useCameraPermission();
  const stepArray = ['Weight', 'Front pic', 'Side pic', 'Back pic'];
  const stepArrayF = [
    'Weight',
    'Body Cycle',
    'Front pic',
    'Side pic',
    'Back pic',
  ];
  const [Event, updateEvent] = useReducer(
    (
      prev: {
        step: number;
        mens: number;
        weight: string;
        frontImage: string;
        backImage: string;
        sideImage: string;
        showCamera: boolean;
      },
      next: {
        step?: number;
        mens?: number;
        weight?: string;
        frontImage?: string;
        backImage?: string;
        sideImage?: string;
        showCamera?: boolean;
      },
    ) => {
      return { ...prev, ...next };
    },
    {
      step: 0,
      mens: 0,
      weight: '',
      frontImage: '',
      backImage: '',
      sideImage: '',
      showCamera: false,
    },
  );
  const dispatch = useDispatch();
  const { userId, mu } = useSelector((state: RootState) => state?.user?.value);
  const { dietStartDate, id, targetWeight, updateDate } = useSelector(
    (state: RootState) => state?.onboardingDiet.value,
  );
  const userSetting = useSelector((state: RootState) => state?.user?.value); //sex

  const userMesocycle = useSelector(
    (state: RootState) => state?.userMesocycle.value,
  );
  const diff_weeks = useCallback((dt2: Date, dt1: Date) => {
    var diff = (dt2.getTime() - dt1.getTime()) / 1000;
    diff /= 60 * 60 * 24 * 7;
    return Math.abs(Math.round(diff));
  }, []);
  const checkNetwork = useCallback(
    (message = 'No internet connection!\nPlease try again when online.') => {
      if (!syncManager.isOnline) {
        dispatch(
          setAlertMsg({
            aType: 'danger',
            txtResultSave: message,
          }),
        );
        return false; // ❌ offline
      }
      return true; // ✅ online
    },
    [dispatch],
  );

  const submitChekin = useCallback(async () => {
    if (!checkNetwork()) {
      return;
    }
    let week;
    let groupWeek;
    const nowDate = moment(Date.now()).format('YYYY-MM-DD');
    if (dietStartDate) {
      const formatStartDate = formatDate3(dietStartDate);
      week =
        diff_weeks(
          new Date(
            parseInt(nowDate.split('-')[0], 10),
            parseInt(nowDate.split('-')[1], 10),
            parseInt(nowDate.split('-')[2], 10),
          ),
          new Date(
            parseInt(formatStartDate.split('-')[0], 10),
            parseInt(formatStartDate.split('-')[1], 10),
            parseInt(formatStartDate.split('-')[2], 10),
          ),
        ) + 1;
    } else {
      const weeklyChekindData = await getDatadb(
        `${table.weekly_checkin}`,
        `WHERE onboardingId = '${id}'`,
      );
      if (!Array.isArray(weeklyChekindData)) {
        return;
      }
      const data = weeklyChekindData.sort(
        (a, b) =>
          new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
      );
      if (
        data.length === 1 ||
        (data[data.length - 1].onboardingId != null &&
          data[data.length - 1].onboardingId !== '')
      ) {
        week = 1;
        groupWeek = uuid.v4();
      } else {
        week =
          diff_weeks(
            new Date(
              parseInt(nowDate.split('-')[0], 10),
              parseInt(nowDate.split('-')[1], 10),
              parseInt(nowDate.split('-')[2], 10),
            ),
            new Date(
              parseInt(data[data.length - 1].created_at.split('-')[0], 10),
              parseInt(data[data.length - 1].created_at.split('-')[1], 10),
              parseInt(data[data.length - 1].created_at.split('-')[2], 10),
            ),
          ) + parseInt(data[data.length - 1].week, 10);
        groupWeek = data[data.length - 1].groupWeek;
      }
    }

    if (mu === '1') {
      updateEvent({
        weight: Number((Number(Event.weight) * 2.20462).toFixed(2)).toString(),
      });
    }
    const obj = {
      id: uuid.v4().toString(),
      weight: Number(Event.weight),
      front_pic: Event.frontImage,
      mens: Event.mens,
      back_pic: Event.backImage,
      side_pic: Event.sideImage,
      userId: userId || '',
      created_at: nowDate,
      isSaveDB: false,
      week: week,
      onboardingId: id,
      userMesocycleId: userMesocycle?.id,
      groupWeek: groupWeek,
      diet: null,
      date: new Date(nowDate).getTime(),
    };
    const frontPic =
      obj.front_pic.split('/')[obj.front_pic.split('/').length - 1];
    const backPic = obj.back_pic.split('/')[obj.back_pic.split('/').length - 1];
    const sidePic = obj.side_pic.split('/')[obj.side_pic.split('/').length - 1];
    console.log('obj', obj);
    await RNFS.moveFile(
      obj.front_pic,
      `${RNFS.DocumentDirectoryPath}/sculp/${frontPic}`,
    );
    await RNFS.moveFile(
      obj.back_pic,
      `${RNFS.DocumentDirectoryPath}/sculp/${backPic}`,
    );
    await RNFS.moveFile(
      obj.side_pic,
      `${RNFS.DocumentDirectoryPath}/sculp/${sidePic}`,
    );
    obj.front_pic = frontPic;
    obj.back_pic = backPic;
    obj.side_pic = sidePic;

    updateAllExercisesBodyWeight(
      obj.weight,
      userMesocycleDays,
      userMesocycleExercises,
      userSetHistoryLogs,
      userSetting.userId,
      dispatch,
      netInfo,
    );
    const weight = Event.weight;
    dispatch(updateUser({ ...userSetting, weight }));
    syncDB
      .insert(table.weekly_checkin, obj)
      .then(() => {
        console.log('✅ Batch upsert successful');
      })
      .catch(() => {
        console.error('❌ Batch upsert failed');
      });
    // await syncDB.update(table.userSettings, { ...userSetting, weight });
    updateEvent({
      step: 0,
    });
    dispatch(
      setAlertMsg({
        aType: 'success',
        txtResultSave: 'Great Job on Logging Your Progress!',
      }),
    );
    obj.userId = userId;
    if (id && onlyBodyWeight === false) {
      let objUpdate = ajaustPlanDiet([obj], id, targetWeight, updateDate);

      if (objUpdate?.isAjust) {
        navigate('AdjustDietPlanRoot', {
          screen: 'AdjustDietPlanScreen', // Root screen in the stack
          params: {
            typePlan: objUpdate.typePlan, // Pass your parameters here
            typeIncreaseDecrease: objUpdate.typeIncreaseDecrease,
          },
        });
      } else {
        navigate('HomeStack', {
          screen: 'HomeRoot',
          params: {
            screen: 'HomeScreen',
          },
        });
      }
    }
  }, [
    Event.backImage,
    Event.frontImage,
    Event.mens,
    Event.sideImage,
    Event.weight,
    dietStartDate,
    diff_weeks,
    dispatch,
    id,
    mu,
    onlyBodyWeight,
    targetWeight,
    updateDate,
    userId,
    userMesocycle?.id,
    userSetting,
    checkNetwork,
  ]);
  return {
    Event,
    stepArray,
    stepArrayF,
    updateEvent,
    submitChekin,
    hasPermission,
    cameraPosition,
    setCameraPosition,
    auto,
    sex,
    setAuto,
  };
};

export const useS2Weekly = ({
  weight,
  onPress,
  onBack,
  onlyBodyWeight,
}: S2WeeklyProps) => {
  const schema = yup.object().shape({
    weight: yup
      .string()
      .matches(/^\d+(\.\d)?\d*$/, 'Must be only digits')
      .min(1)
      .required()
      .nullable(),
  });
  const netInfo = useNetInfo();
  const dispatch = useDispatch();
  const userSetting = useSelector((state: RootState) => state?.user?.value); //sex
  const onboardingDiet = useSelector(
    (state: RootState) => state?.onboardingDiet.value,
  );
  const userMesocycleDays = useSelector(
    (state: RootState) => state.userMesocycleDays.value,
  );

  const userMesocycleExercises = useSelector(
    (state: RootState) => state.userMesocycleExercises.value,
  );

  const userSetHistoryLogs = useSelector(
    (state: RootState) => state.userSetHistoryLogs.value,
  );
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [weeklyChekindData, setWeeklyChekindData] = useState<
    weeklyChekinModel[]
  >([]);

  const methods = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
  });
  const { handleSubmit, register, formState, setValue, getValues } = methods;
  const userMesocycle = useSelector(
    (state: RootState) => state?.userMesocycle.value,
  );
  useEffect(() => {
    const handleData = async () => {
      const weeklyCheckins = await getDatadb(`${table.weekly_checkin}`, null);
      if (Array.isArray(weeklyCheckins)) {
        setWeeklyChekindData(weeklyCheckins);
      }
    };
    handleData();
  }, []);
  useEffect(() => {
    setValue('weight', weight);
    function onKeyboardDidShow(e: KeyboardEvent) {
      // Remove type here if not using TypeScript
      setKeyboardHeight(e.endCoordinates.height);
    }

    function onKeyboardDidHide() {
      setKeyboardHeight(0);
    }

    const showSubscription = Keyboard.addListener(
      'keyboardDidShow',
      onKeyboardDidShow,
    );
    const hideSubscription = Keyboard.addListener(
      'keyboardDidHide',
      onKeyboardDidHide,
    );
    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, [setValue, weight]);

  const confirmStep = async (formData: { weight: string }) => {
    Keyboard.dismiss();
    onPress(formData?.weight);
  };
  const diff_weeks = (dt2: Date, dt1: Date) => {
    var diff = (dt2.getTime() - dt1.getTime()) / 1000;
    diff /= 60 * 60 * 24 * 7;
    return Math.abs(Math.round(diff));
  };
  const checkNetwork = useCallback(
    (message = 'No internet connection!\nPlease try again when online.') => {
      if (!syncManager.isOnline) {
        dispatch(
          setAlertMsg({
            aType: 'danger',
            txtResultSave: message,
          }),
        );
        return false; // ❌ offline
      }
      return true; // ✅ online
    },
    [dispatch],
  );

  const logWigth = useCallback(async () => {
    if (!checkNetwork()) {
      return;
    }
    const weightItem = getValues('weight');
    if (!weightItem || weightItem === '') {
      dispatch(
        setAlertMsg({
          aType: 'error',
          txtResultSave: "The weight cann't be empty!",
        }),
      );
      return;
    }
    let week;
    let groupWeek;
    const nowDate = moment(Date.now()).format('YYYY-MM-DD');
    if (onboardingDiet.dietStartDate) {
      const formatStartDate = formatDate3(onboardingDiet.dietStartDate);
      week =
        diff_weeks(
          new Date(
            parseInt(nowDate.split('-')[0], 10),
            parseInt(nowDate.split('-')[1], 10),
            parseInt(nowDate.split('-')[2], 10),
          ),
          new Date(
            parseInt(formatStartDate.split('-')[0], 10),
            parseInt(formatStartDate.split('-')[1], 10),
            parseInt(formatStartDate.split('-')[2], 10),
          ),
        ) + 1;
    } else {
      const data = weeklyChekindData
        .filter(p => p)
        .sort(
          (a, b) =>
            new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
        );
      if (
        data.length === 1 ||
        (data[data.length - 1].onboardingId != null &&
          data[data.length - 1].onboardingId !== '')
      ) {
        week = 1;
        groupWeek = uuid.v4();
      } else {
        week =
          diff_weeks(
            new Date(
              parseInt(nowDate.split('-')[0], 10),
              parseInt(nowDate.split('-')[1], 10),
              parseInt(nowDate.split('-')[2], 10),
            ),
            data[data.length - 1].created_at
              ? new Date(
                  parseInt(data[data.length - 1].created_at.split('-')[0], 10),
                  parseInt(data[data.length - 1].created_at.split('-')[1], 10),
                  parseInt(data[data.length - 1].created_at.split('-')[2], 10),
                )
              : new Date(
                  parseInt(data[data.length - 1].date.split('-')[0], 10),
                  parseInt(data[data.length - 1].date.split('-')[1], 10),
                  parseInt(data[data.length - 1].date.split('-')[2], 10),
                ),
          ) + (data[data.length - 1].week ?? 0);
        groupWeek = data[data.length - 1].groupWeek;
      }
    }

    const obj = {
      id: uuid.v4(),
      weight:
        userSetting.mu === '1'
          ? Number((weightItem * 2.20462).toFixed(2))
          : Number(weightItem),
      userId: userSetting.userId || '',
      week: week,
      onboardingId: onboardingDiet.id,
      userMesocycleId: userMesocycle?.id,
      groupWeek: groupWeek,
    };

    updateAllExercisesBodyWeight(
      obj.weight,
      userMesocycleDays,
      userMesocycleExercises,
      userSetHistoryLogs,
      userSetting.userId,
      dispatch,
      netInfo,
    );

    dispatch(updateUser({ ...userSetting, weight: weightItem }));
    syncDB
      .insert(table.weekly_checkin, obj)
      .then(() => {
        console.log('✅ Batch upsert successful');
      })
      .catch(() => {
        console.error('❌ Batch upsert failed');
      });
    // await syncDB.update(table.userSettings, {
    //   ...userSetting,
    //   weight: weightItem,
    // });
    dispatch(
      setAlertMsg({
        aType: 'success',
        txtResultSave: 'Great Job on Logging Your Progress!',
      }),
    );
    obj.userId = userSetting.userId;

    if (onboardingDiet.id && onlyBodyWeight === false) {
      let objUpdate = ajaustPlanDiet(
        [...weeklyChekindData, obj],
        onboardingDiet.id,
        onboardingDiet.targetWeight,
        onboardingDiet.updateDate,
      );

      if (objUpdate.isAjust) {
        navigate('AdjustDietPlanRoot', {
          screen: 'AdjustDietPlanScreen', // Root screen in the stack
          params: {
            typePlan: objUpdate.typePlan, // Pass your parameters here
            typeIncreaseDecrease: objUpdate.typeIncreaseDecrease,
          },
        });
      } else {
        onBack();
      }
    } else {
      onBack();
    }
  }, [
    dispatch,
    getValues,
    netInfo,
    onBack,
    onboardingDiet.dietStartDate,
    onboardingDiet.id,
    onboardingDiet.targetWeight,
    onboardingDiet.updateDate,
    onlyBodyWeight,
    userMesocycle?.id,
    userMesocycleDays,
    userMesocycleExercises,
    userSetHistoryLogs,
    userSetting,
    weeklyChekindData,
    checkNetwork,
  ]);

  return {
    methods,
    handleSubmit,
    register,
    formState,
    confirmStep,
    logWigth,
    keyboardHeight,
    userSetting,
  };
};
export const useSummary = ({
  dietPlanType,
  amountCarb,
  navigation,
}: SummaryProps) => {
  const netInfo = useNetInfo();
  const dispatch = useDispatch();
  const [plan, setPlan] = useState(1);
  const [data, setData] = useState<SummaryItems[]>([]);

  const [isBlur, setIsBlur] = useState(false);
  const diet = useSelector((state: RootState) => state.diet.value);
  const onboardingDiet = useSelector(
    (state: RootState) => state?.onboardingDiet.value,
  );
  const getNext7DaysData = useCallback((dataArray: dietModel[]) => {
    const today = moment();
    const next7Days = moment().add(7, 'days');
    return dataArray.filter(item => {
      const itemDate = moment(item.day, 'ddd MMM DD, YYYY');
      return itemDate.isBetween(today, next7Days, 'day', '[]');
    });
  }, []);
  useEffect(() => {
    const dataInSevenDays = getNext7DaysData(diet);
    const groupByDay = groupBy(dataInSevenDays, 'day');
    let dataItems: SummaryItems[] = [];
    Object.keys(groupByDay).forEach((item: string) => {
      const dataValue = groupByDay[item];
      let dataDiet: dietModel[] = [];
      dataValue.forEach((element: dietModel) => {
        const carbsT =
          dietPlanType.value === 2
            ? element.carbsT
            : dietPlanType.value === 1
            ? element.carbsT *
              (amountCarb === 0 ? 0.9 : amountCarb === 1 ? 0.85 : 0.8)
            : element.carbsT +
              (amountCarb === 0 ? 1.1 : amountCarb === 1 ? 1.15 : 1.2);
        if (plan === 1) {
          dataDiet.push({
            ...element,
            carbsT,
          });
        } else {
          dataDiet.push({
            ...element,
          });
        }
        // dispatch(updateCarbDiet(newItem));
      });
      const dataItem = item.split(',')[0];
      const dataItem1 = dataItem.split(' ');
      const dataItem2 = dataItem1[0] + ', ' + dataItem1[1] + ' ' + dataItem1[2];

      dataItems.push({ day: dataItem2, data: dataDiet });
    });

    setData(dataItems);
  }, [amountCarb, diet, dietPlanType.value, getNext7DaysData, plan]);
  const checkNetwork = useCallback(
    (message = 'No internet connection!\nPlease try again when online.') => {
      if (!syncManager.isOnline) {
        dispatch(
          setAlertMsg({
            aType: 'danger',
            txtResultSave: message,
          }),
        );
        return false; // ❌ offline
      }
      return true; // ✅ online
    },
    [dispatch],
  );
  const confirmPlanDiet = useCallback(() => {
    if (!checkNetwork()) {
      return;
    }
    data.forEach(item => {
      item.data.forEach(element => {
        dispatch(updateCarbDiet(element));
      });
    });

    if (data.length > 0) {
      dispatch(setUpdateDate());
    }
    navigation.pop(3);
    goBack();
  }, [checkNetwork, data, dispatch, navigation]);
  return {
    data,
    plan,
    setPlan,
    confirmPlanDiet,
    setIsBlur,
    dietPlanType,
    amountCarb,
    isBlur,
  };
};

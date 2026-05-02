import {
  Reducer,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { goBack, navigate } from '~/navigation/Methods';
import {
  deleteSetHistoryMesocycle,
  updateCurrentSets,
  updateSetHistory,
  updateSetsHistory,
  userSetHistoryLogsModel,
} from '~/store/userSetHistoryLogs/userSetHistoryLogsSlice';
import {
  updateCommentUserMesocycleExercise,
  updateCurrentUserMesocycleExercises,
  updateUserMesocycleExercises,
  userMesocycleExercisesModel,
} from '~/store/userMesocycleExercises/userMesocycleExercisesSlice';
import { verticalScale } from '~/utils/styles';
import { update as addAndUpdateUserMesocycle } from '~/store/userMesocycle/userMesocycleSlice';
import {
  updateCurrentUserMesocycleDays,
  updateUserMesocycleDay,
  userMesocycleDayModel,
} from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import { getDatadb } from '~/services/sqllite/db';
import { table } from '~/services/supabase/tableName';
import { useNetInfo } from '@react-native-community/netinfo';
import {
  EventActionFeedback,
  EventStateFeedback,
  Exercise,
  FeedbackProps,
} from '~/types/setsAndReps';
import { RootState } from '~/store';
import { checkShowFeedback } from '~/functions/saveDataMesocycle';
import { completeWorkout } from './useCompleteWorkout';
import uuid from 'react-native-uuid';
import {
  itemJointPain,
  itemPump,
  itemSoreness,
  itemWorkload,
  space_60,
  txtErrorConnection,
} from '~/constants';
import * as Sentry from '@sentry/react-native';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { userCustomExerciseModel } from '~/store/userCustomExercise/userCustomExerciseSlice';
import { Keyboard } from 'react-native';
import { batch } from 'react-redux';
import syncDB from '~/middleware/syncDB';
import { syncManager } from '~/middleware/syncMiddleware';

export const useSetsAndReps = (exerciseItem: userMesocycleExercisesModel) => {
  const dispatch = useDispatch();
  const netInfo = useNetInfo();
  const scrollViewRef = useRef(null);
  // const [isCloseModal, setIsCloseModal] = useState(true);
  const [indexSelectedSet, setIndexSelectedSet] = useState(-1);
  const [indexActiveSet, setIndexActiveSet] = useState(-1);
  const [showInfoMyorep, setShowInfoMyorep] = useState(false);
  const [showMesocycleDone, setShowMesocycleDone] = useState(false);
  const [showModalInfo, setShowModalInfo] = useState({
    show: false,
    txt: '',
    title: '',
  });
  const [showModalAddComment, setShowModalAddComment] = useState(false);
  const [showModalRIR, setShowModalRIR] = useState(false);
  const [removeSet, setRemoveSet] = useState({ show: false, id: '' });
  const [skipSet, setSkipSet] = useState({ show: false, id: '' });
  const [isBlur, setIsBlur] = useState(false);
  const [exerciseHistory, setExerciseHistory] = useState<
    userMesocycleExercisesModel[]
  >([]);
  const [dataExercise, setDataExercise] =
    useState<userMesocycleExercisesModel>(exerciseItem);
  const [setsData, setSetsData] = useState<userSetHistoryLogsModel[]>([]);
  const [exerciseData, setExerciseData] = useState<
    Exercise | userCustomExerciseModel
  >();
  const [showMoadlFeedback, setShowMoadlFeedback] = useState<{
    exercise: userMesocycleExercisesModel | null;
    show: boolean;
    type: number[];
    idSoreness: string | null;
    showBtn: boolean;
    clickInfoFeedback: boolean;
    indexSetActive: number;
  }>({
    exercise: null,
    show: false,
    type: [],
    idSoreness: null,
    showBtn: false,
    clickInfoFeedback: false,
    indexSetActive: -1,
  });
  const userSetting = useSelector((state: RootState) => state.user.value);
  const userMesocycle = useSelector(
    (state: RootState) => state.userMesocycle?.value,
  );
  const userMesocycleExercises = useSelector(
    (state: RootState) => state.userMesocycleExercises?.value,
  );

  const userSetHistoryLogs = useSelector(
    (state: RootState) => state.userSetHistoryLogs.value,
  );
  const userMesocycleDays = useSelector(
    (state: RootState) => state?.userMesocycleDays?.value,
  );
  const userCustomExercises = useSelector(
    (state: RootState) => state.userCustomExercise.value,
  );
  const activeUserMesocycleDays = userMesocycleDays.find(
    p => p.id === dataExercise.userMesocycleDayId,
  );
  useEffect(() => {
    return () => {
      setExerciseHistory([]);
      setSetsData([]);
    };
  }, []);
  useEffect(() => {
    const currentExercise = userMesocycleExercises.find(
      p => p.id === exerciseItem.id,
    );
    if (currentExercise) {
      setDataExercise(currentExercise);
    }
  }, [userMesocycleExercises, exerciseItem.id]);
  const setsPrevious = useMemo(() => {
    const currentDay = userMesocycleDays.find(
      p => p.id === dataExercise.userMesocycleDayId,
    );
    const dayIndexInWeek = currentDay?.indexInWeek;

    const previousWeekDay = userMesocycleDays.find(
      day =>
        day.indexInWeek === dayIndexInWeek &&
        exerciseHistory.some(
          ex =>
            ex.week === dataExercise.week - 1 &&
            ex.exerciseId === dataExercise.exerciseId &&
            ex.userMesocycleDayId === day.id,
        ),
    );

    const filteredExercises = exerciseHistory.find(
      ex =>
        ex.week === dataExercise.week - 1 &&
        ex.exerciseId === dataExercise.exerciseId &&
        ex.userMesocycleDayId === previousWeekDay?.id,
    );
    return userSetHistoryLogs
      .filter(p => p.userMesocycleExercisesId === filteredExercises?.id)
      .sort((a, b) => Number(b.reps) - Number(a.reps))
      .sort((a, b) => Number(b.weight) - Number(a.weight));
  }, [
    dataExercise.exerciseId,
    dataExercise.userMesocycleDayId,
    dataExercise.week,
    exerciseHistory,
  ]);
  const handleData = useCallback(async () => {
    const dataEx = await getDatadb(
      table.userMesocycleExercises,
      `WHERE exerciseId = '${dataExercise.exerciseId}' AND isDelete = 0 AND endTime AND userMesocycleId != '${dataExercise.userMesocycleId}'`,
    );

    if (Array.isArray(dataEx) && dataEx.length > 0) {
      const result = dataEx.sort((a, b) => b.endTime - a.endTime);

      return result;
    }
  }, [dataExercise]);
  const scrollToPosition = useCallback((yPosition: any) => {
    if (scrollViewRef.current && yPosition > 0) {
      scrollViewRef.current.scrollTo({
        y: yPosition * verticalScale(space_60),
        animated: true,
      });
      setIsBlur(true);
    }
  }, []);
  const getDataFeedback = useCallback(
    async (itemSets: userSetHistoryLogsModel[]) => {
      const indexActiveSetItem = itemSets?.findIndex(item => !item.endTime);
      const itemSetIds = itemSets.map(p => {
        return p.id;
      });
      const allSets = [
        ...userSetHistoryLogs.filter(p => !itemSetIds.includes(p.id)),
        ...itemSets,
      ];
      const userMesocycleDay = userMesocycleDays.find(
        p => p.id === dataExercise.userMesocycleDayId,
      );
      const resFeedback = checkShowFeedback(
        dataExercise,
        userMesocycleDay,
        userMesocycleExercises,
        allSets,
        // itemSets,
      );
      if (resFeedback && resFeedback.type.length > 0) {
        setShowMoadlFeedback({
          exercise: dataExercise,
          show: true,
          type: resFeedback.type,
          idSoreness: resFeedback.idSoreness,
          showBtn: true,
          clickInfoFeedback: false,
          indexSetActive: indexActiveSetItem,
        });
        setIndexSelectedSet(-1);
      }
      if (indexActiveSetItem > 0) {
        setTimeout(() => {
          scrollToPosition(indexActiveSetItem);
        }, 500);
      }
    },
    [
      dataExercise,
      scrollToPosition,
      userMesocycleDays,
      userMesocycleExercises,
      userSetHistoryLogs,
    ],
  );

  // useEffect(() => {
  //   const getDataBase = async () => {
  //     const exerciseItem = await getDatadb(
  //       table.Exercises_All,
  //       `WHERE id = '${dataExercise.exerciseId}'`,
  //     );
  //     if (Array.isArray(exerciseItem) && exerciseItem.length > 0) {
  //       setExerciseData(exerciseItem[0]);
  //     } else {
  //       setExerciseData(
  //         userCustomExercises.find(p => p.id === dataExercise?.exerciseId),
  //       );
  //     }
  //     let itemsHistory: userMesocycleExercisesModel[] = [];

  //     const currentUserMesocycleDaysUserMesocycle = userMesocycleDays.map(
  //       item => {
  //         return item.id;
  //       },
  //     );
  //     let exerciseHistoryItems = userMesocycleExercises
  //       .filter(
  //         p =>
  //           p.exerciseId === dataExercise.exerciseId &&
  //           // p.startTime != null &&
  //           p.endTime != null &&
  //           p.id !== dataExercise.id &&
  //           !p.isDelete &&
  //           currentUserMesocycleDaysUserMesocycle.includes(
  //             p.userMesocycleDayId,
  //           ) &&
  //           userSetHistoryLogs.filter(
  //             o => o.userMesocycleExercisesId === p.id && !o.isDelete,
  //           ).length > 0,
  //       )
  //       .sort((a, b) => Number(b.endTime) - Number(a.endTime));
  //     if (
  //       Array.isArray(exerciseHistoryItems) &&
  //       exerciseHistoryItems.length > 0
  //     ) {
  //       itemsHistory = exerciseHistoryItems;
  //     }
  //     const previousData = await handleData();
  //     if (Array.isArray(previousData)) {
  //       itemsHistory = [...itemsHistory, ...previousData];
  //     }
  //     itemsHistory.map((item, index) => ({
  //       ...item,
  //       showMesocycleName:
  //         index === 0
  //           ? true
  //           : itemsHistory[index - 1].userMesocycleId !== item.userMesocycleId,
  //     }));
  //     setExerciseHistory(itemsHistory);
  //   };
  //   getDataBase();
  // }, [dataExercise.id]);
  // مقادیر مورد نیاز را با useMemo ذخیره کنید
  const currentUserMesocycleDaysIds = useMemo(
    () => userMesocycleDays.map(item => item.id),
    [userMesocycleDays],
  );

  // فیلتر کردن تاریخچه از redux
  const reduxExerciseHistory = useMemo(
    () =>
      userMesocycleExercises
        .filter(
          p =>
            p.exerciseId === dataExercise.exerciseId &&
            p.endTime != null &&
            p.id !== dataExercise.id &&
            !p.isDelete &&
            currentUserMesocycleDaysIds.includes(p.userMesocycleDayId) &&
            userSetHistoryLogs.some(
              o => o.userMesocycleExercisesId === p.id && !o.isDelete,
            ),
        )
        .sort((a, b) => Number(b.endTime) - Number(a.endTime)),
    [dataExercise.id],
  );

  useEffect(() => {
    let isMounted = true; // برای جلوگیری از setState روی کامپوننت‌های unmounted

    const getDataBase = async () => {
      // ۱. موازی فراخوانی کنید: دریافت داده تمرین و تاریخچه خارجی

      const [exerciseItem, previousData] = await Promise.all([
        getDatadb(
          table.Exercises_All,
          `WHERE id = '${dataExercise.exerciseId}'`,
        ),
        handleData(), // دریافت تاریخچه از سایر mesocycle ها
      ]);

      if (!isMounted) {
        return;
      }

      // تنظیم داده exercise
      const currentExerciseData =
        Array.isArray(exerciseItem) && exerciseItem.length > 0
          ? exerciseItem[0]
          : userCustomExercises.find(p => p.id === dataExercise?.exerciseId);

      setExerciseData(currentExerciseData);

      // ترکیب داده‌های تاریخچه
      const combinedHistory = [
        ...reduxExerciseHistory,
        ...(Array.isArray(previousData) ? previousData : []),
      ];

      if (combinedHistory.length === 0) {
        setExerciseHistory([]);
        return;
      }

      const allIds = combinedHistory.map(item => `'${item.id}'`).join(',');

      const allSets = await getDatadb(
        table.userSetHistoryLogs,
        `WHERE userMesocycleExercisesId IN (${allIds}) AND isDelete = 0`,
      );

      if (!isMounted) {
        return;
      }

      // گروه‌بندی sets بر اساس userMesocycleExercisesId
      const setsMap = {};
      if (Array.isArray(allSets)) {
        allSets.forEach(set => {
          if (!setsMap[set.userMesocycleExercisesId]) {
            setsMap[set.userMesocycleExercisesId] = [];
          }
          setsMap[set.userMesocycleExercisesId].push(set);
        });
      }

      // جمع‌آوری همه userMesocycleDayIds که در redux نیستند
      const missingDayIds = new Set();
      combinedHistory.forEach(item => {
        const dataUME = userMesocycleExercises.find(p => p.id === item.id);
        if (!dataUME) {
          missingDayIds.add(item.id);
        }
      });

      // ۳. اگر اطلاعات روزها و mesocycle در redux نیست، آنها را دریافت کنید
      let dayInfoMap = {};
      let mesocycleInfoMap = {};

      if (missingDayIds.size > 0) {
        const missingIds = Array.from(missingDayIds)
          .map(id => `'${id}'`)
          .join(',');
        const umeData = await getDatadb(
          table.userMesocycleExercises,
          `WHERE id IN (${missingIds})`,
        );

        if (!isMounted) return;

        if (Array.isArray(umeData) && umeData.length > 0) {
          const dayIds = umeData
            .map(item => `'${item.userMesocycleDayId}'`)
            .join(',');
          const mesocycleIds = umeData
            .map(item => `'${item.userMesocycleId}'`)
            .join(',');

          const [umdData, umData] = await Promise.all([
            getDatadb(table.userMesocycleDays, `WHERE id IN (${dayIds})`),
            getDatadb(table.userMesocycle, `WHERE id IN (${mesocycleIds})`),
          ]);

          if (!isMounted) return;

          // ساخت map از اطلاعات روز و mesocycle
          if (Array.isArray(umdData)) {
            umdData.forEach(day => {
              dayInfoMap[day.id] = day;
            });
          }

          if (Array.isArray(umData)) {
            umData.forEach(meso => {
              mesocycleInfoMap[meso.id] = meso;
            });
          }

          // ارتباط بین exercise و day
          umeData.forEach(ume => {
            dayInfoMap[ume.id] = {
              userMesocycleDayId: ume.userMesocycleDayId,
              userMesocycleId: ume.userMesocycleId,
            };
          });
        }
      }

      // غنی‌سازی تاریخچه با همه اطلاعات مورد نیاز
      const enrichedHistory = combinedHistory.map((item, index) => {
        // 1. اطلاعات sets
        const itemSets =
          setsMap[item.id] ||
          userSetHistoryLogs.filter(
            p => p.userMesocycleExercisesId === item.id && !p.isDelete,
          );

        // 2. مرتب‌سازی sets
        const sortedSets = [
          ...itemSets.sort((a, b) => Number(a.index) - Number(b.index)),
          //   .filter(p => !p.skip)
          //   .sort((a, b) => Number(b.reps) - Number(a.reps))
          //   .sort((a, b) => Number(b.weight) - Number(a.weight)),
          // ...itemSets.filter(p => p.skip),
        ];

        // 3. اطلاعات هفته و mesocycle
        let weekInfo = '';
        let mesocycleName = '';
        let bodyweight: number | null = null;
        // ابتدا تلاش برای یافتن در redux
        const dataUME = userMesocycleExercises.find(p => p.id === item.id);
        const dataUMD = dataUME
          ? userMesocycleDays.find(p => p.id === dataUME.userMesocycleDayId)
          : null;

        if (dataUMD) {
          // اطلاعات از redux
          weekInfo = `Week ${dataUMD.week} - Day ${
            (dataUMD.indexInWeek || 0) + 1
          }`;

          const meso =
            userMesocycle?.id === item.userMesocycleId ? userMesocycle : null;
          mesocycleName = meso?.name || '';
        } else {
          // اطلاعات از دیتابیس
          const exerciseInfo = dayInfoMap[item.id];
          if (exerciseInfo) {
            const day = dayInfoMap[exerciseInfo.userMesocycleDayId];
            const meso = mesocycleInfoMap[exerciseInfo.userMesocycleId];

            if (day && meso) {
              weekInfo =
                Number(meso.weekReload) === Number(day.week)
                  ? `Deload - Day ${day.indexInWeek + 1}`
                  : `Week ${day.week} - Day ${day.indexInWeek + 1}`;

              mesocycleName = meso.name || '';
            }
          }
        }
        return {
          ...item,
          bodyweight: currentExerciseData.bodyweight,
          sortedSets,
          weekInfo,
          mesocycleName,
          showMesocycleName:
            index === 0
              ? true
              : combinedHistory[index - 1].userMesocycleId !==
                item.userMesocycleId,
        };
      });
      setExerciseHistory(enrichedHistory);
    };

    getDataBase();

    return () => {
      isMounted = false; // cleanup
    };
  }, [dataExercise.id, reduxExerciseHistory]);

  useEffect(() => {
    const getDataSets = async () => {
      const itemSets = userSetHistoryLogs
        .filter(
          p => p.userMesocycleExercisesId === dataExercise.id && !p.isDelete,
        )
        .sort((a, b) => (a.index || 0) - (b.index || 0));
      setSetsData(itemSets);
      const indexSet = itemSets?.findIndex(item => !item.endTime);
      setIndexSelectedSet(indexSet);
      setIndexActiveSet(-1);
      getDataFeedback(itemSets);
    };

    getDataSets();
  }, [dataExercise.id, scrollToPosition, userSetting.weight]);

  const userMesocycleExerciseSets = useMemo(
    () =>
      userSetHistoryLogs.filter(
        p =>
          p.userMesocycleExercisesId?.toString() ===
          dataExercise.id?.toString(),
      ),
    [userSetHistoryLogs, dataExercise.id],
  );

  const isMetric = useMemo(() => userSetting.mu !== '1', [userSetting.mu]);
  const conversionFactor = useMemo(() => (isMetric ? 1 : 2.20462), [isMetric]);
  const currentExerciseInfo = useMemo(() => {
    return userMesocycleExercises.find(
      p =>
        p.id === dataExercise.id &&
        p.week === dataExercise.week &&
        p.userMesocycleDayId === dataExercise.userMesocycleDayId,
    );
  }, [
    userMesocycleExercises,
    dataExercise.id,
    dataExercise.week,
    dataExercise.userMesocycleDayId,
  ]);

  const prepareUserMesocycleDayUpdate = (
    userMesocycleDaysC: userMesocycleDayModel[],
    userMesocycleDayId: string | undefined,
    currentTime: number,
  ): userMesocycleDayModel | null => {
    const activeUserMesocycleDay = userMesocycleDaysC.find(
      p => p.id === userMesocycleDayId && !p.isDelete,
    );

    if (activeUserMesocycleDay && activeUserMesocycleDay.startTime == null) {
      return {
        ...activeUserMesocycleDay,
        startTime: currentTime.toString(),
        isSaveDB: 0,
      };
    }

    return null;
  };

  const prepareExerciseUpdate = (
    currentExerciseInfoC: userMesocycleExercisesModel | null | undefined,
    userMesocycleExerciseSetsC: userSetHistoryLogsModel[],
    currentSetId: string,
    currentTime: number,
  ): userMesocycleExercisesModel | null => {
    if (!currentExerciseInfoC) {
      return null;
    }

    const anyActiveSet = userMesocycleExerciseSetsC.find(
      p => p.endTime == null && p.id !== currentSetId && !p.skip && !p.isDelete,
    );

    if (!anyActiveSet || currentExerciseInfoC.startTime == null) {
      return {
        ...currentExerciseInfoC,
        endTime: !anyActiveSet ? currentTime.toString() : null,
        startTime: currentExerciseInfoC.startTime ?? currentTime.toString(),
        isSaveDB: false,
      };
    }

    return null;
  };
  const prepareType2Updates = (
    sets: userSetHistoryLogsModel[],
    id: string,
    index: number,
    weightNew: string,
    reps: string,
    repsOffer: string,
    weightOffer: string,
  ): userSetHistoryLogsModel[] => {
    return sets
      ?.filter(p => p.id?.toString() !== id && Number(p.index) > Number(index))
      .sort((a, b) => Number(a.index) - Number(b.index))
      .reduce((acc: userSetHistoryLogsModel[], afterSet) => {
        if (afterSet?.setType === 2) {
          acc.push({
            ...afterSet,
            reps: reps,
            weight: weightNew,
            repsOffer:
              afterSet.repsOffer === '' || afterSet.repsOffer == null
                ? ''
                : repsOffer,
            weightOffer:
              afterSet.weightOffer === '' || afterSet.weightOffer == null
                ? ''
                : weightOffer,
            isSaveDB: false,
          });
        }
        return acc;
      }, []);
  };
  const prepareOtherUpdates = (
    sets: userSetHistoryLogsModel[],
    id: string,
    weightNew: string,
    reps: string,
    currentSet: userSetHistoryLogsModel,
    week: number,
    setsPreviousC: userSetHistoryLogsModel[],
    isMetricC: boolean,
    conversionFactorC: number,
  ): userSetHistoryLogsModel[] => {
    const changeWeight = currentSet.weight !== currentSet.baseWeight;
    const setPreviousMap = new Map(setsPreviousC.map((set, idx) => [idx, set]));

    return sets
      .filter(
        p =>
          p.id?.toString() !== id &&
          p.endTime == null &&
          p.setType !== 2 &&
          !p.skip,
      )
      .sort((a, b) => Number(a.index) - Number(b.index))
      .reduce((acc: userSetHistoryLogsModel[], element) => {
        // اگر شرایط ادامه برقرار نباشد
        if (
          element.reps !== '' &&
          element.weight !== '' &&
          element.reps &&
          element.weight &&
          !changeWeight
        ) {
          return acc;
        }

        let newValue =
          week > 1 ? (element.repsOffer ? element.repsOffer : reps) : '';

        const setPrevious = setPreviousMap.get(element?.index || 0);

        if (
          setPrevious &&
          Math.abs(
            Number(setPrevious.weight) * (isMetricC ? 1 : conversionFactorC) -
              Number(weightNew),
          ) < 0.01
        ) {
          newValue = (Number(setPrevious.reps) + 1).toString();
        } else if (week > 1 && element.repsOffer && element.repsOffer !== '') {
          const diff =
            parseFloat(weightNew ?? '') -
            parseFloat(element.weightOffer || '0');
          if (Math.abs(diff) >= 2.5) {
            const offset = Math.round(diff / 2.5);
            newValue = (parseInt(element.repsOffer, 10) - offset).toString();
          }
        }

        const repsInRange = !(Number(newValue) < 5 || Number(newValue) > 30);
        const shouldUpdateReps =
          repsInRange &&
          element.reps !== '' &&
          element.reps !== null &&
          changeWeight;

        acc.push({
          ...element,
          weight: weightNew,
          reps: shouldUpdateReps ? newValue : '',
          weightOffer:
            element.weightOffer === '' || element.weightOffer === null
              ? ''
              : weightNew,
          repsOffer:
            repsInRange &&
            element.repsOffer !== '' &&
            element.repsOffer !== null &&
            changeWeight
              ? newValue
              : '',
          isSaveDB: false,
        });

        return acc;
      }, []);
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

  const clickLog = useCallback(
    async (
      weight: string,
      reps: string,
      id: string,
      index: number,
      injuries: string,
      notes: string,
      weightOffer: string,
      repsOffer: string,
    ) => {
      try {
        if (!checkNetwork()) return;
        // بررسی اولیه داده‌ها
        const currentSet = userSetHistoryLogs?.find(p => p.id === id);
        if (!currentSet) {
          dispatch(
            setAlertMsg({
              aType: 'error',
              txtResultSave: 'Set not found',
            }),
          );
          return;
        }

        // اعتبارسنجی ورودی‌ها با پیام‌های خطای دقیق‌تر
        const hasValidWeightAndReps =
          weight !== '' &&
          reps !== '' &&
          Number(weight) > 0 &&
          Number(reps) > 0;
        if (!hasValidWeightAndReps) {
          if (Number(weight) <= 0) {
            dispatch(
              setAlertMsg({
                aType: 'error',
                txtResultSave: 'Weight cannot be 0 or negative',
              }),
            );
          } else if (Number(reps) <= 0) {
            dispatch(
              setAlertMsg({
                aType: 'error',
                txtResultSave: 'Reps cannot be 0 or negative',
              }),
            );
          } else {
            dispatch(
              setAlertMsg({
                aType: 'error',
                txtResultSave: 'Weight and reps are required',
              }),
            );
          }
          return;
        }

        try {
          // محاسبه weightNew
          const weightNew = isMetric
            ? weight
            : (Number(weight) * conversionFactor).toFixed(2).toString();

          // آماده‌سازی داده‌ها با error handling
          const mainSetData = {
            ...currentSet,
            id,
            weight: weightNew,
            reps,
            injuries,
            notes,
            weightOffer,
            repsOffer,
            endTime: Date.now(),
            startTime: Date.now(),
            isSelected: false,
            isSaveDB: false,
          };

          // آماده‌سازی به‌روزرسانی‌ها با try/catch جداگانه
          let type2Updates: userSetHistoryLogsModel[] = [];
          let otherUpdates: userSetHistoryLogsModel[] = [];
          let dayUpdate = null;
          let exerciseUpdate = null;

          try {
            type2Updates = prepareType2Updates(
              userMesocycleExerciseSets,
              id,
              index,
              weightNew,
              reps,
              repsOffer,
              weightOffer,
            );
          } catch (error) {
            if (error?.message !== txtErrorConnection) {
              Sentry.captureException(
                new Error(error?.message || 'Unknown error'),
              );
            }
          }

          try {
            otherUpdates = prepareOtherUpdates(
              userMesocycleExerciseSets,
              id,
              weightNew,
              reps,
              currentSet,
              dataExercise.week,
              setsPrevious,
              isMetric,
              conversionFactor,
            );
          } catch (error) {
            if (error?.message !== txtErrorConnection) {
              Sentry.captureException(
                new Error(error?.message || 'Unknown error'),
              );
            }
          }

          try {
            dayUpdate = prepareUserMesocycleDayUpdate(
              userMesocycleDays,
              currentExerciseInfo?.userMesocycleDayId,
              Date.now(),
            );
          } catch (error) {
            if (error?.message !== txtErrorConnection) {
              Sentry.captureException(
                new Error(error?.message || 'Unknown error'),
              );
            }
          }

          try {
            exerciseUpdate = prepareExerciseUpdate(
              currentExerciseInfo,
              userMesocycleExerciseSets,
              id,
              Date.now(),
            );
          } catch (error) {
            if (error?.message !== txtErrorConnection) {
              Sentry.captureException(
                new Error(error?.message || 'Unknown error'),
              );
            }
          }
          try {
            const dataSetsUpdates = [
              ...type2Updates,
              ...otherUpdates,
              mainSetData,
            ].filter(Boolean);

            batch(() => {
              if (dayUpdate) {
                dispatch(updateUserMesocycleDay(dayUpdate));
                syncDB
                  .update(table.userMesocycleDays, dayUpdate)
                  .then(() => {});
              }
              if (exerciseUpdate) {
                dispatch(updateUserMesocycleExercises(exerciseUpdate));
                syncDB
                  .update(table.userMesocycleExercises, exerciseUpdate)
                  .then(() => {});
              }
              if (dataSetsUpdates.length > 0) {
                dispatch(updateSetsHistory(dataSetsUpdates));
                syncDB
                  .batchUpsert(table.userSetHistoryLogs, dataSetsUpdates)
                  .then(() => {
                    // Handle success or failure
                  });
              }
            });

            if (dataSetsUpdates.length > 0) {
              const updatesMap = new Map(
                dataSetsUpdates.map(item => [item.id, item]),
              );
              const newItemsSet = setsData.map(
                item => updatesMap.get(item.id) || item,
              ) as userSetHistoryLogsModel[];
              setSetsData(newItemsSet);

              const indexActiveSetItem = userMesocycleExerciseSets
                ?.sort((a, b) => Number(a.index) - Number(b.index))
                .findIndex(item => !item?.endTime && item.id !== id);

              setIndexSelectedSet(indexActiveSetItem);
              setIndexActiveSet(-1);
              // اجرای feedback در background
              setTimeout(() => {
                getDataFeedback(newItemsSet);
              }, 0);
            }
          } catch (error) {
            if (error?.message !== txtErrorConnection) {
              Sentry.captureException(
                new Error(error?.message || 'Unknown error'),
              );
            }
            throw new Error('Failed to update application state');
          }
        } catch (error) {
          if (error?.message !== txtErrorConnection) {
            Sentry.captureException(
              new Error(error?.message || 'Unknown error'),
            );
            throw new Error('Failed to process log operation');
          }
        }
      } catch (error) {
        if (error?.message !== txtErrorConnection) {
          Sentry.captureException(new Error(error?.message || 'Unknown error'));
        }
        // پیام خطای مناسب بر اساس نوع خطا
        let errorMessage = 'An unexpected error occurred';
        if (error instanceof Error) {
          switch (error.message) {
            case 'Failed to process updates in native module':
              errorMessage = 'Failed to save data to database';
              break;
            case 'Failed to update application state':
              errorMessage = 'Failed to update application state';
              break;
            case 'Failed to process log operation':
              errorMessage = 'Failed to process the log operation';
              break;
            default:
              errorMessage = error.message;
          }
        }

        dispatch(
          setAlertMsg({
            aType: 'error',
            txtResultSave: errorMessage,
          }),
        );
      }
    },
    [
      conversionFactor,
      currentExerciseInfo,
      dataExercise.week,
      dispatch,
      getDataFeedback,
      isMetric,
      setsData,
      setsPrevious,
      userMesocycleDays,
      userMesocycleExerciseSets,
      userSetHistoryLogs,
      checkNetwork,
    ],
  );
  const updateWeightSet = useCallback(
    async (id: string, weight: string, repsOffer: string, reps: string) => {
      if (!checkNetwork()) return;
      const set = setsData.find(p => p.id === id);
      if (set && weight && weight !== '' && weight !== set.weight) {
        const newItemSet = {
          ...set,
          weight: weight,
          reps: reps,
          repsOffer:
            repsOffer !== '' && repsOffer !== null ? repsOffer : set.repsOffer,
          weightOffer:
            repsOffer !== '' && repsOffer !== null ? weight : set.weightOffer,
        };
        dispatch(updateSetHistory(newItemSet));
        setSetsData(prev => {
          return prev?.map((itemS: userSetHistoryLogsModel) =>
            itemS.id === newItemSet.id ? newItemSet : itemS,
          );
        });
        await syncDB.update(table.userSetHistoryLogs, newItemSet);
      }
    },
    [dispatch, setsData, checkNetwork],
  );
  const updateRepSet = useCallback(
    async (id: string, reps: string) => {
      if (!checkNetwork()) return;
      const set = setsData.find(p => p.id === id);
      if (set && reps && reps !== '' && reps !== set.reps) {
        const newItemSet = {
          ...set,
          reps: reps,
        };
        dispatch(updateSetHistory(newItemSet));
        setSetsData(prev => {
          return prev?.map((itemS: userSetHistoryLogsModel) =>
            itemS.id === newItemSet.id ? newItemSet : itemS,
          );
        });
        await syncDB.update(table.userSetHistoryLogs, newItemSet);
      }
    },
    [dispatch, setsData, checkNetwork],
  );
  const updateInjuriesSet = useCallback(
    async (id: string, injuries: string) => {
      if (!checkNetwork()) return;
      const set = setsData.find(p => p.id === id);
      if (set && injuries && injuries !== '' && injuries !== set.injuries) {
        const newItemSet = {
          ...set,
          injuries: injuries,
        };
        dispatch(updateSetHistory(newItemSet));
        setSetsData(prev => {
          return prev?.map((itemS: userSetHistoryLogsModel) =>
            itemS.id === newItemSet.id ? newItemSet : itemS,
          );
        });
        await syncDB.update(table.userSetHistoryLogs, newItemSet);
      }
    },
    [dispatch, setsData, checkNetwork],
  );
  const updateNotesSet = useCallback(
    async (id: string, notes: string) => {
      if (!checkNetwork()) return;
      const set = setsData.find(p => p.id === id);
      if (set && notes && notes !== '' && notes !== set.notes) {
        const newItemSet = {
          ...set,
          notes: notes,
        };
        dispatch(updateSetHistory(newItemSet));
        setSetsData(prev => {
          return prev?.map((itemS: userSetHistoryLogsModel) =>
            itemS.id === newItemSet.id ? newItemSet : itemS,
          );
        });
        await syncDB.update(table.userSetHistoryLogs, newItemSet);
      }
    },
    [dispatch, setsData, checkNetwork],
  );

  const onMenuAction = useCallback(
    async (menuAction: string, item: userSetHistoryLogsModel) => {
      if (!checkNetwork()) return;
      const allSetsExercise = userSetHistoryLogs.filter(
        p =>
          p.userMesocycleExercisesId === dataExercise.id &&
          !p.isDelete &&
          !p.skip,
      );
      if (menuAction === 'Edit') {
        setIndexActiveSet(item.index || 0);
        setIndexSelectedSet(item.index || 0);
      }
      if (menuAction === 'Delete') {
        setRemoveSet({ show: true, id: item.id?.toString() || '' });
      }
      if (menuAction === 'Straight') {
        const newItemSet = {
          ...item,
          isSaveDB: false,
          setType: 0,
        };
        dispatch(updateSetHistory(newItemSet));
        setSetsData(prev => {
          return prev?.map((itemS: userSetHistoryLogsModel) =>
            itemS.id === newItemSet.id ? newItemSet : itemS,
          );
        });
        // setIndexSelectedSet(item.index || 0);
        syncDB.update(table.userSetHistoryLogs, newItemSet).then(() => {});
      }
      if (menuAction === 'Myorep') {
        const newItemSet = {
          ...item,
          setType: 1,
        };
        dispatch(updateSetHistory(newItemSet));
        setSetsData(prev => {
          return prev?.map((itemS: userSetHistoryLogsModel) =>
            itemS.id === newItemSet.id ? newItemSet : itemS,
          );
        });
        // setIndexSelectedSet(item.index || 0);

        syncDB.update(table.userSetHistoryLogs, newItemSet).then(() => {});
      }
      if (menuAction === 'Myorep match') {
        const setAgo = allSetsExercise
          .filter(p => Number(p.index) < Number(item.index) && !p.isDelete)
          .sort((a, b) => Number(b.index) - Number(a.index))[0];

        const newItemSet = {
          ...item,
          setType: 2,
          reps: setAgo.reps,
          repsOffer: setAgo.repsOffer,
          weight: setAgo.weight,
          weightOffer: setAgo.weightOffer,
          startTime: item.startTime || Date.now().toString(),
          endTime: item.endTime || Date.now().toString(),
        };
        dispatch(updateSetHistory(newItemSet));
        setSetsData(prev => {
          return prev?.map((itemS: userSetHistoryLogsModel) =>
            itemS.id === newItemSet.id ? newItemSet : itemS,
          );
        });
        setIndexSelectedSet(item.index || 0);
        syncDB.update(table.userSetHistoryLogs, newItemSet).then(() => {});
      }
      if (menuAction === 'Skip') {
        setSkipSet({ show: true, id: item?.id?.toString() || '' });
      }
      if (menuAction === 'UnSkip') {
        const sets = userSetHistoryLogs.filter(
          p =>
            p.userMesocycleExercisesId === item.userMesocycleExercisesId &&
            Number(p.index) >= Number(item.index),
        );
        let updateItemsSetUnSkip: userSetHistoryLogsModel[] = [];
        sets.forEach(async element => {
          updateItemsSetUnSkip.push({
            ...element,
            skip: false,
            isSaveDB: false,
            endTime: null,
            startTime: null,
          });
        });
        if (updateItemsSetUnSkip.length > 0) {
          dispatch(updateSetsHistory(updateItemsSetUnSkip));
          const allSetsEx = userSetHistoryLogs.filter(
            p =>
              p.userMesocycleExercisesId === item.userMesocycleExercisesId &&
              !p.isDelete,
          );
          const updateItemsMap = new Map(
            updateItemsSetUnSkip.map(itemS => [itemS.id, itemS]),
          );
          const newItems = allSetsEx.map(itemS => {
            return updateItemsMap.get(itemS.id) ?? itemS;
          });

          setIndexSelectedSet(
            newItems
              .sort((a, b) => Number(a.index) - Number(b.index))
              .findIndex(itemS => !itemS?.endTime),
          );
          setIndexActiveSet(-1);
          setSetsData(prev => {
            return prev?.map((itemS: userSetHistoryLogsModel) =>
              updateItemsSetUnSkip.find(p => p.id === itemS.id)
                ? updateItemsSetUnSkip.find(p => p.id === itemS.id)
                : itemS,
            );
          });
          syncDB
            .batchUpsert(table.userSetHistoryLogs, updateItemsSetUnSkip)
            .then(() => {});
        }
        const currentEx = userMesocycleExercises.find(
          p => p.id === item.userMesocycleExercisesId,
        );
        let newItemSet = {
          ...currentEx,
          endTime: null,
        };
        if (item.index > 0) {
          newItemSet = {
            ...newItemSet,
            workload: '',
            jointPain: '',
            pumpRating: '',
          };
        } else {
          if (item.index === 0) {
            newItemSet = {
              ...newItemSet,
              workload: '',
              jointPain: '',
              pumpRating: '',
              soreness: '',
              idSoreness: '',
            };
          }
        }
        dispatch(updateUserMesocycleExercises(newItemSet));
        syncDB.update(table.userMesocycleExercises, newItemSet).then(() => {});
      }
    },
    [
      dataExercise.id,
      dispatch,
      userMesocycleExercises,
      userSetHistoryLogs,
      checkNetwork,
    ],
  );
  const deleteSet = useCallback(async () => {
    setRemoveSet({
      show: false,
      id: '',
    });
    // setIsCloseModal(false);
    if (!checkNetwork()) return;
    if (removeSet.id) {
      const sets = userSetHistoryLogs.filter(
        p =>
          p.id?.toString() !== removeSet.id &&
          !p.isDelete &&
          p.userMesocycleExercisesId === dataExercise.id &&
          !p.skip,
      );
      const indexSet = userSetHistoryLogs.findIndex(
        p => p.id?.toString() === removeSet.id,
      );
      let setDeleted = userSetHistoryLogs[indexSet];

      dispatch(deleteSetHistoryMesocycle([setDeleted.id]));
      const newItemsSet = setsData.filter(p => p.id !== setDeleted.id);
      setSetsData(newItemsSet);
      const indexASet = sets?.findIndex(
        item => !item?.endTime && item.id !== removeSet.id,
      );
      setIndexSelectedSet(indexASet);
      setIndexActiveSet(-1);
      syncDB.delete(table.userSetHistoryLogs, removeSet.id).then(() => {});
      if (sets.length > 0 && !sets.find(p => p.endTime == null)) {
        const currentExercise = userMesocycleExercises.find(
          p => p.id === dataExercise.id,
        );
        const endTime = sets[sets.length - 1]?.endTime?.toString();
        const startTime = sets[0]?.startTime?.toString();
        const newItemEx = {
          ...currentExercise,
          sets,
          endTime,
          startTime,
        };
        dispatch(updateUserMesocycleExercises(newItemEx));
        await syncDB.update(table.userMesocycleExercises, newItemEx);
      }
      setTimeout(() => {
        getDataFeedback(newItemsSet);
      }, 0);
    }
  }, [
    dataExercise,
    dispatch,
    getDataFeedback,
    removeSet.id,
    setsData,
    userSetHistoryLogs,
    userMesocycleExercises,
    checkNetwork,
  ]);
  const getIdSoreness = useCallback(
    (exercise: any, userMesocycleDay: userMesocycleDayModel | undefined) => {
      if (
        userMesocycleDay?.endTime != null &&
        userMesocycleDay?.endTime !== ''
      ) {
        return;
      }
      const userEx = userMesocycleExercises.find(p => p.id === exercise.id);

      let typeItem: number[] = [];

      const userMeExDayGroup = userMesocycleExercises
        .filter(
          p =>
            p.group === exercise.group &&
            p.userMesocycleId === exercise?.userMesocycleId &&
            p.endTime != null &&
            p.userMesocycleDayId !== exercise.userMesocycleDayId &&
            !p.isDelete &&
            (userEx?.endTime == null ||
              (userEx.endTime != null && userEx.endTime > p.endTime)),
        )
        .sort((a, b) => Number(b.endTime) - Number(a.endTime));
      //// Exercise های که در همین روز وجود دارد
      const userMeExDay = userMesocycleExercises.filter(
        p => p.userMesocycleDayId === userEx?.userMesocycleDayId && !p.isDelete,
      );
      /// Exercise که در همین روز از همین گروه هستند
      const userMeExDayGroup1 = userMeExDay.filter(
        p => p.group === userEx?.group && p.id !== userEx.id,
      );

      if (
        userMeExDayGroup.length > 0 &&
        !userMeExDayGroup1.find(p => p.soreness && p.soreness !== '')
      ) {
        if (userEx?.soreness === '' || !userEx?.soreness) {
          typeItem.push(2);
          return userMeExDayGroup[0].id;
        }
      }
    },
    [userMesocycleExercises],
  );
  const clickSkipSet = useCallback(async () => {
    setSkipSet({
      show: false,
      id: '',
    });
    if (!checkNetwork()) return;
    // setIsCloseModal(false);
    const item = userSetHistoryLogs.find(p => p.id?.toString() === skipSet.id);
    const activeUserMesocycleExercise = userMesocycleExercises.find(
      p => p.id === item?.userMesocycleExercisesId && !p.isDelete,
    );
    let infoFeedBack = {
      idSoreness: activeUserMesocycleExercise?.idSoreness,
      soreness: activeUserMesocycleExercise?.soreness,
      pumpRating: activeUserMesocycleExercise?.pumpRating,
      jointPain: activeUserMesocycleExercise?.jointPain,
      workload: activeUserMesocycleExercise?.workload,
    };
    const activeUserMesocycleDay = userMesocycleDays.find(
      p =>
        p.id === activeUserMesocycleExercise?.userMesocycleDayId && !p.isDelete,
    );
    let userMesocycleExercisesItems = userMesocycleExercises.filter(
      p => p.userMesocycleDayId === activeUserMesocycleDay?.id && !p.isDelete,
    );
    const sameGroupUserMesocycleExerciseReminder =
      userMesocycleExercisesItems.find(
        p =>
          p.group === activeUserMesocycleExercise?.group &&
          (p.endTime === null || p.endTime === '') &&
          p.id != activeUserMesocycleExercise.id,
      );
    if (item?.index === 0) {
      if (activeUserMesocycleExercise) {
        const sameGroupUserMesocycleExercise = userMesocycleExercisesItems.find(
          p =>
            p.group === activeUserMesocycleExercise.group &&
            p.idSoreness !== '' &&
            p.idSoreness !== null &&
            p.soreness !== '' &&
            p.soreness !== null,
        );

        const sorenessId = getIdSoreness(
          activeUserMesocycleExercise,
          activeUserMesocycleDay,
        );

        infoFeedBack.idSoreness = sameGroupUserMesocycleExercise
          ? sameGroupUserMesocycleExercise.idSoreness
          : sorenessId ?? null;
        infoFeedBack.soreness = sameGroupUserMesocycleExercise?.soreness
          ? sameGroupUserMesocycleExercise?.soreness
          : sorenessId
          ? itemSoreness[2].lable
          : '';
        infoFeedBack.jointPain = sameGroupUserMesocycleExercise?.jointPain
          ? sameGroupUserMesocycleExercise?.jointPain
          : itemJointPain[2].lable;
        if (!sameGroupUserMesocycleExerciseReminder) {
          infoFeedBack.pumpRating = sameGroupUserMesocycleExercise?.pumpRating
            ? sameGroupUserMesocycleExercise?.pumpRating
            : itemPump[2].lable;

          infoFeedBack.workload = sameGroupUserMesocycleExercise?.workload
            ? sameGroupUserMesocycleExercise?.workload
            : itemWorkload[2].lable;
        }
      }
    }
    const sets = userSetHistoryLogs.filter(
      p =>
        p.userMesocycleExercisesId === item?.userMesocycleExercisesId &&
        p.endTime === null &&
        Number(p.index) >= Number(item?.index),
    );
    const updateItemsSetSkip: userSetHistoryLogsModel[] = [];
    sets.forEach(async element => {
      updateItemsSetSkip.push({
        ...element,
        skip: true,
        isSaveDB: false,
        endTime: new Date().getTime(),
        startTime: element.startTime ? element.startTime : new Date().getTime(),
      });
    });
    if (updateItemsSetSkip.length > 0) {
      dispatch(updateSetsHistory(updateItemsSetSkip));
      const allSetsEx = userSetHistoryLogs.filter(
        p =>
          p.userMesocycleExercisesId === item?.userMesocycleExercisesId &&
          !p.isDelete,
      );
      const updateItemsMap = new Map(
        updateItemsSetSkip.map(itemS => [itemS.id, itemS]),
      );
      const newItems = allSetsEx.map(itemS => {
        return updateItemsMap.get(itemS.id) ?? itemS;
      });

      setIndexSelectedSet(
        newItems
          .sort((a, b) => Number(a.index) - Number(b.index))
          .findIndex(itemS => !itemS?.endTime),
      );
      setIndexActiveSet(-1);
      const newItemsSet = setsData?.map((itemS: userSetHistoryLogsModel) =>
        updateItemsSetSkip.find(p => p.id === itemS.id)
          ? updateItemsSetSkip.find(p => p.id === itemS.id)
          : itemS,
      ) as userSetHistoryLogsModel[];
      setSetsData(newItemsSet);
      await syncDB.batchUpsert(table.userSetHistoryLogs, updateItemsSetSkip);

      const newItemSet = {
        ...activeUserMesocycleExercise,
        isSaveDB: false,
        endTime: new Date().getTime().toString(),
        startTime: activeUserMesocycleExercise?.startTime
          ? activeUserMesocycleExercise.startTime
          : new Date().getTime().toString(),
        idSoreness:
          infoFeedBack.idSoreness !== '' ? infoFeedBack.idSoreness : null,
        soreness: infoFeedBack.soreness !== '' ? infoFeedBack.soreness : null,
        pumpRating:
          infoFeedBack.pumpRating !== '' ? infoFeedBack.pumpRating : null,
      };
      dispatch(updateUserMesocycleExercises(newItemSet));
      await syncDB.update(table.userMesocycleExercises, newItemSet);

      // let sameGroupUserMesocycleExercises = userMesocycleExercisesItems.filter(
      //   p =>
      //     p.group === activeUserMesocycleExercise?.group &&
      //     (p.idSoreness === '' || p.idSoreness === null) &&
      //     p.endTime !== null &&
      //     p.endTime !== '' &&
      //     p.id !== activeUserMesocycleExercise?.id,
      // );
      // if (activeUserMesocycleExercise) {
      //   sameGroupUserMesocycleExercises.push(activeUserMesocycleExercise);
      // }
      // const newItemsExercise: userMesocycleExercisesModel[] = [];
      // sameGroupUserMesocycleExercises.forEach(element => {
      //   newItemsExercise.push({
      //     ...element,
      //     isSaveDB: false,
      //     endTime: activeUserMesocycleExercise?.endTime
      //       ? activeUserMesocycleExercise?.endTime
      //       : new Date().getTime().toString(),
      //     startTime: activeUserMesocycleExercise?.startTime
      //       ? activeUserMesocycleExercise.startTime
      //       : new Date().getTime().toString(),
      //     idSoreness: infoFeedBack.idSoreness,
      //     soreness: infoFeedBack.soreness,
      //     pumpRating: infoFeedBack.pumpRating,
      //   });
      // });
      // dispatch(updateUserMesocycleExercisesItems(newItemsExercise));
      // await updateDatasdb(
      //   table.userMesocycleExercises,
      //   'startTime = ? , endTime = ? , idSoreness = ? , soreness = ? , pumpRating = ? , isSaveDB = ? WHERE id = ?',
      //   newItemsExercise.map(item => [
      //     item.startTime,
      //     item.endTime,
      //     item.idSoreness,
      //     item.soreness,
      //     item.pumpRating,
      //     0,
      //     item.id,
      //   ]),
      // );
      // if (netInfo.isConnected && netInfo.isInternetReachable) {
      //   syncAddUserMesocycleExercises(newItemsExercise, userSetting.userId);
      // }
      setTimeout(() => {
        getDataFeedback(newItemsSet);
      }, 0);
    }
  }, [
    dispatch,
    getDataFeedback,
    getIdSoreness,
    setsData,
    skipSet.id,
    userMesocycleDays,
    userMesocycleExercises,
    userSetHistoryLogs,
    checkNetwork,
  ]);
  const addSet = useCallback(async () => {
    if (!checkNetwork()) return;
    const setsItem = userSetHistoryLogs
      ?.filter(
        p => p.userMesocycleExercisesId === dataExercise.id && !p.isDelete,
      )
      .sort((a, b) => Number(b.index) - Number(a.index));
    const lastItem = setsItem.length > 0 ? setsItem[0] : null;
    const indexNew = lastItem ? Number(lastItem.index) + 1 : 0;
    const addSetItem = {
      id: uuid.v4().toString(),
      endTime: null,
      startTime: null,
      weight:
        exerciseData?.bodyweight === 8
          ? userSetting.weight
          : lastItem
          ? lastItem.weight
          : null,
      reps: lastItem && lastItem?.setType === 2 ? lastItem.reps : null,
      notes: null,
      injuries: null,
      weightOffer:
        exerciseData?.bodyweight === 8
          ? userSetting.weight
          : lastItem && lastItem?.setType === 2
          ? lastItem.weightOffer
          : null,
      repsOffer:
        lastItem && lastItem?.setType === 2 ? lastItem.repsOffer : null,
      userMesocycleExercisesId: dataExercise.id,
      isSaveDB: false,
      isDelete: false,
      index: indexNew,
      setType: lastItem?.setType || 0,
      skip: false,
      userId: userSetting.userId,
      userMesocycleId: dataExercise.userMesocycleId,
      steps: 0,
      baseWeight:
        exerciseData?.bodyweight === 8
          ? userSetting.weight
          : lastItem && lastItem?.setType === 2
          ? lastItem.weightOffer
          : null,
      baseReps: lastItem && lastItem?.setType === 2 ? lastItem.repsOffer : null,
    };
    dispatch(updateSetHistory(addSetItem));
    setSetsData(prev => {
      return [...prev, addSetItem];
    });
    const indexASet = setsItem
      ?.sort((a, b) => Number(a.index) - Number(b.index))
      .findIndex(item => !item?.endTime);
    if (indexASet === -1) {
      setTimeout(() => {
        setIndexSelectedSet(indexNew);
        setIndexActiveSet(-1);
      }, 1000);
    }

    await syncDB.update(table.userSetHistoryLogs, addSetItem);
    const userMesocycleEx = userMesocycleExercises.find(
      p => p.id === dataExercise.id,
    );
    const newEx = {
      ...userMesocycleEx,
      isSaveDB: false,
      isDelete: false,
      endTime: null,
      jointPain: '',
      pumpRating: '',
      workload: '',
    };
    dispatch(updateUserMesocycleExercises(newEx));
    await syncDB.update(table.userMesocycleExercises, newEx);
  }, [
    dataExercise.id,
    dataExercise.userMesocycleId,
    dispatch,
    exerciseData?.bodyweight,
    userMesocycleExercises,
    userSetHistoryLogs,
    userSetting.userId,
    userSetting.weight,
    checkNetwork,
  ]);
  const setsCurrentExercise = useMemo(() => {
    return userSetHistoryLogs.find(
      p =>
        p.userMesocycleExercisesId === dataExercise.id &&
        p.endTime == null &&
        !p.isDelete &&
        !p.skip,
    );
  }, [dataExercise.id, userSetHistoryLogs]);
  const setsCurrentDay = useMemo(() => {
    return userSetHistoryLogs.find(
      p =>
        userMesocycleExercises
          .filter(
            p =>
              p.userMesocycleDayId === dataExercise.userMesocycleDayId &&
              !p.isDelete,
          )
          .map(item => {
            return item.id;
          })
          .includes(p.userMesocycleExercisesId) &&
        !p.isDelete &&
        p.endTime == null &&
        !p.skip,
    );
  }, [
    dataExercise.userMesocycleDayId,
    userMesocycleExercises,
    userSetHistoryLogs,
  ]);
  const clickNextExercise = useCallback(async () => {
    const activeUserMesocycle = userMesocycle;
    let flag = true;
    const userMesocycleDay = userMesocycleDays.find(
      p => p.id === dataExercise.userMesocycleDayId,
    );
    if (
      dataExercise.week === activeUserMesocycle?.weekReload &&
      (userMesocycleDay?.endTime == null || userMesocycleDay?.endTime === '')
    ) {
      const itemsEx = userMesocycleExercises.filter(
        p =>
          p.userMesocycleDayId === dataExercise.userMesocycleDayId &&
          p.endTime != null,
      );
      // const allSets = userSetHistoryLogs
      //   .filter(
      //     p => p.userMesocycleExercisesId === dataExercise.id && !p.isDelete,
      //   )
      //   .sort((a, b) => (a.index || 0) - (b.index || 0));
      itemsEx?.forEach(element => {
        const res = checkShowFeedback(
          element,
          userMesocycleDay,
          userMesocycleExercises,
          userSetHistoryLogs,
          // allSets,
        );

        if (res && res?.type.length > 0) {
          flag = false;

          return navigate('SetsAndRepsRoot', {
            screen: 'SetsAndRepsScreen',
            params: {
              exercise: element,
            },
          });
        }
      });
    }
    if (flag) {
      // const activeUserMesocycleDays = userMesocycleDays.find(
      //   p => p.id == dataExercise.userMesocycleDayId && !p.isDelete,
      // );
      // const agoUserMesocycleDays = userMesocycleDays.filter(
      //   p =>
      //     p.week == dataExercise.week &&
      //     p.id != dataExercise.userMesocycleDayId &&
      //     p.index < activeUserMesocycleDays?.index &&
      //     p.endTime == null &&
      //     !p.isDelete,
      // );
      // let disableGroups = [];
      // agoUserMesocycleDays?.forEach(element => {
      //   const itemEXDisable = userMesocycleExercises
      //     .filter(
      //       p =>
      //         p.userMesocycleDayId == element.id &&
      //         p.endTime == null &&
      //         !p.isDelete,
      //     )
      //     .map(p => {
      //       return p.group;
      //     });
      //   disableGroups = [...disableGroups, ...itemEXDisable];
      // });
      const itemsEx = userMesocycleExercises
        .filter(
          p =>
            p.userMesocycleDayId === dataExercise.userMesocycleDayId &&
            !p.isDelete &&
            p.endTime == null,
          // disableGroups.indexOf(p.group) == -1 &&
        )
        .sort((a, b) => a.index - b.index);
      if (itemsEx.length > 0) {
        navigate('SetsAndRepsScreen', {
          exercise: itemsEx[0],
        });
      } else {
        goBack();
      }
    }
  }, [
    dataExercise.userMesocycleDayId,
    dataExercise.week,
    userMesocycle,
    userMesocycleDays,
    userMesocycleExercises,
    userSetHistoryLogs,
  ]);
  const clickCompleteWorkout = useCallback(async () => {
    const activeUserMesocycle = userMesocycle;
    let flag = true;
    const userMesocycleDay = userMesocycleDays.find(
      p => p.id === dataExercise.userMesocycleDayId,
    );
    if (
      dataExercise.week === activeUserMesocycle?.weekReload &&
      (userMesocycleDay?.endTime == null || userMesocycleDay?.endTime === '')
    ) {
      const itemsEx = userMesocycleExercises.filter(
        p =>
          p.userMesocycleDayId === dataExercise.userMesocycleDayId &&
          p.endTime != null &&
          !p.isDelete,
      );
      // const allSets = userSetHistoryLogs
      //   .filter(
      //     p => p.userMesocycleExercisesId === dataExercise.id && !p.isDelete,
      //   )
      //   .sort((a, b) => (a.index || 0) - (b.index || 0));
      itemsEx?.forEach(element => {
        const res = checkShowFeedback(
          element,
          userMesocycleDay,
          userMesocycleExercises,
          userSetHistoryLogs,
          // allSets,
        );

        if (res && res?.type.length > 0) {
          flag = false;

          return navigate('SetsAndRepsRoot', {
            screen: 'SetsAndRepsScreen',
            params: {
              exercise: element,
            },
          });
        }
      });
    }
    const idExerciseAll = userMesocycleExercises
      .map(p => `'${p.exerciseId}'`)
      .join(',');
    const exerciseAll = await getDatadb(
      `${table.Exercises_All}`,
      `WHERE id IN (${idExerciseAll})`,
    );

    if (flag && userMesocycle) {
      const res = completeWorkout(
        dispatch,
        userMesocycle,
        userMesocycleDays,
        userMesocycleExercises,
        userSetHistoryLogs,
        userCustomExercises,
        dataExercise,
        dataExercise.userMesocycleDayId,
        userSetting.userId,
        exerciseAll,
      );
      if (netInfo.isConnected && netInfo.isInternetReachable) {
        // syncAllData();
      }
      if (res === 'done') {
        setShowMesocycleDone(true);
      } else {
        // setTimeout(() => {
        navigate('HomeStack', {
          screen: 'HomeRoot',
          params: {
            screen: 'HomeScreen',
          },
        });
        // }, 100);
      }
    }
  }, [
    dataExercise,
    dispatch,
    netInfo.isConnected,
    netInfo.isInternetReachable,
    userCustomExercises,
    userMesocycle,
    userMesocycleDays,
    userMesocycleExercises,
    userSetHistoryLogs,
    userSetting.userId,
  ]);
  const doneMesocycle = useCallback(async () => {
    if (!checkNetwork()) return;
    dispatch(addAndUpdateUserMesocycle(null));
    dispatch(updateCurrentUserMesocycleDays([]));
    dispatch(updateCurrentUserMesocycleExercises([]));
    dispatch(updateCurrentSets([]));
    setShowMesocycleDone(false);
    navigate('MesocycleStack', {
      screen: 'MesocycleRoot',
      params: {
        screen: 'MesocycleScreen',
      },
    });
  }, [dispatch, checkNetwork]);
  const handleScroll = useCallback(
    event => {
      if (event.nativeEvent.contentOffset.y <= 0) {
        setIsBlur(false);
      } else {
        setIsBlur(true);
        if (event.nativeEvent.contentOffset.y > setsData.length * 100) {
          Keyboard.dismiss();
        }
      }
    },
    [setsData.length],
  );
  const isSkipAllSets = useMemo(() => {
    if (showMoadlFeedback.show && showMoadlFeedback.exercise) {
      return userSetHistoryLogs.find(
        p =>
          p.userMesocycleExercisesId === showMoadlFeedback.exercise?.id &&
          p.endTime != null &&
          !p.skip,
      ) ||
        userMesocycleExercises.find(
          p =>
            p.group === showMoadlFeedback?.exercise?.group &&
            p.userMesocycleDayId ===
              showMoadlFeedback.exercise.userMesocycleDayId &&
            p.soreness != null &&
            p.soreness !== '' &&
            p.workload != null &&
            p.workload !== '' &&
            p.jointPain != null &&
            p.jointPain !== '' &&
            p.pumpRating != null &&
            p.pumpRating !== '',
        )
        ? false
        : true;
    }
  }, [
    showMoadlFeedback.exercise,
    showMoadlFeedback.show,
    userMesocycleExercises,
    userSetHistoryLogs,
  ]);
  const onPressComment = useCallback(
    async (text: string) => {
      if (!checkNetwork()) return;
      dispatch(
        updateCommentUserMesocycleExercise({
          id: dataExercise.id,
          comment: text,
        }),
      );
      const newEx = {
        ...dataExercise,
        comment: text,
        isSaveDB: false,
      };
      await syncDB.update(table.userMesocycleExercises, newEx);
      setShowModalAddComment(false);
    },
    [dataExercise, dispatch, checkNetwork],
  );
  return {
    scrollViewRef,
    handleScroll,
    exerciseHistory,
    showModalRIR,
    exerciseData,
    setShowModalRIR,
    setShowMoadlFeedback,
    indexSelectedSet,
    showInfoMyorep,
    setShowInfoMyorep,
    removeSet,
    deleteSet,
    setRemoveSet,
    skipSet,
    clickSkipSet,
    setSkipSet,
    setsCurrentExercise,
    showMoadlFeedback,
    userMesocycleDays,
    setsCurrentDay,
    clickNextExercise,
    clickCompleteWorkout,
    showMesocycleDone,
    doneMesocycle,
    showModalInfo,
    setShowModalInfo,
    isBlur,
    userMesocycle,
    activeUserMesocycleDays,
    userSetting,
    setsData,
    setIndexSelectedSet,
    onMenuAction,
    setsPrevious,
    clickLog,
    addSet,
    setIndexActiveSet,
    indexActiveSet,
    updateWeightSet,
    updateRepSet,
    updateInjuriesSet,
    updateNotesSet,
    isSkipAllSets,
    showModalAddComment,
    setShowModalAddComment,
    onPressComment,
    dataExercise,
  };
};
export const useFeedback = ({
  exercise,
  type,
  idSoreness,
  close,
  clickInfoFeedback,
}: FeedbackProps) => {
  const dispatch = useDispatch();
  const [Event, updateEvent] = useReducer<
    Reducer<EventStateFeedback, EventActionFeedback>
  >(
    (prev, next) => {
      return { ...prev, ...next };
    },
    {
      pain: exercise.jointPain,
      pumpRatingQ: exercise.pumpRating,
      workloadQ: exercise.workload,
      sorenessQ: exercise.soreness,
      cancelFeedback: false,
      showDesc: {
        show: false,
        typeDesc: 1,
        title: '',
        data: [],
      },
    },
  );
  const userMesocycleExercises = useSelector(
    (state: RootState) => state?.userMesocycleExercises?.value,
  );
  const userSetting = useSelector((state: RootState) => state.user.value);
  useEffect(() => {
    const currentEx = userMesocycleExercises.find(p => p.id === exercise.id);
    if (currentEx) {
      updateEvent({
        pain: currentEx.jointPain,
        pumpRatingQ: currentEx.pumpRating,
        workloadQ: currentEx.workload,
        sorenessQ: currentEx.soreness,
      });
    }
  }, [exercise, userMesocycleExercises]);
  const removeEnter = useCallback((item: string) => {
    return item?.split('\n').join(' ');
  }, []);
  const clickItem = useCallback(
    (question: number, text: string) => {
      if (question === 1) {
        updateEvent({
          pain: removeEnter(text),
        });
      }
      if (question === 2) {
        updateEvent({
          sorenessQ: removeEnter(text),
        });
      }
      if (question === 3) {
        updateEvent({
          pumpRatingQ: removeEnter(text),
        });
      }
      if (question === 4) {
        updateEvent({
          workloadQ: removeEnter(text),
        });
      }
    },
    [removeEnter],
  );

  const checkDisable = useCallback(() => {
    return !(
      ((type.find(p => p === 1) && Event.pain !== '' && Event.pain) ||
        !type.find(p => p === 1)) &&
      ((type.find(p => p === 2) && Event.sorenessQ !== '' && Event.sorenessQ) ||
        !type.find(p => p === 2)) &&
      ((type.find(p => p === 3) &&
        Event.pumpRatingQ !== '' &&
        Event.pumpRatingQ) ||
        !type.find(p => p === 3)) &&
      ((type.find(p => p === 4) && Event.workloadQ !== '' && Event.workloadQ) ||
        !type.find(p => p === 4))
    );
  }, [Event.pain, Event.pumpRatingQ, Event.sorenessQ, Event.workloadQ, type]);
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

  const saveDataFeedback = useCallback(async () => {
    if (!checkNetwork()) return;
    if (
      Event.pain === '' &&
      Event.sorenessQ === '' &&
      Event.pumpRatingQ === '' &&
      Event.workloadQ === ''
    ) {
      close();
    } else if (clickInfoFeedback || !checkDisable()) {
      const workloadData = removeEnter(Event.workloadQ);
      const pumpRatingData = removeEnter(Event.pumpRatingQ);
      const jointPainData = removeEnter(Event.pain);
      const sorenessData = removeEnter(Event.sorenessQ);
      const workload = workloadData !== '' ? workloadData : null;
      const pumpRating = pumpRatingData !== '' ? pumpRatingData : null;
      const jointPain = jointPainData !== '' ? jointPainData : null;
      const soreness = sorenessData !== '' ? sorenessData : null;
      const isSaveDB = false;

      const userMesocycleExercisesSameGroup = userMesocycleExercises.filter(
        p =>
          p.userMesocycleDayId === exercise.userMesocycleDayId &&
          p.group === exercise.group,
      );
      let joinPaintAgo = userMesocycleExercisesSameGroup.find(
        p => p.jointPain != null && p.jointPain !== '',
      );
      userMesocycleExercisesSameGroup.forEach(async element => {
        const idSorenes =
          idSoreness != null && idSoreness !== ''
            ? idSoreness
            : element?.idSoreness;
        joinPaintAgo =
          element.endTime == null || element.endTime === ''
            ? null
            : element?.jointPain ?? jointPain ?? joinPaintAgo;

        if (element.id === exercise.id) {
          const newItemEx = {
            ...element,
            workload,
            pumpRating,
            jointPain,
            isSaveDB,
            soreness,
            idSoreness: idSorenes,
          };
          dispatch(updateUserMesocycleExercises(newItemEx));
          syncDB.update(table.userMesocycleExercises, newItemEx).then(() => {});
        } else {
          const newItemEx = {
            ...element,
            workload,
            pumpRating,
            isSaveDB,
            soreness,
            idSoreness: idSorenes,
            jointPain: joinPaintAgo,
          };
          dispatch(updateUserMesocycleExercises(newItemEx));
          syncDB.update(table.userMesocycleExercises, newItemEx).then(() => {});
        }
      });

      close();
    }
  }, [
    Event?.pain,
    Event.pumpRatingQ,
    Event.sorenessQ,
    Event.workloadQ,
    checkDisable,
    clickInfoFeedback,
    close,
    dispatch,
    exercise.group,
    exercise.id,
    exercise.userMesocycleDayId,
    idSoreness,
    removeEnter,
    userMesocycleExercises,
    checkNetwork,
  ]);

  return {
    checkDisable,
    Event,
    saveDataFeedback,
    removeEnter,
    clickItem,
    updateEvent,
  };
};

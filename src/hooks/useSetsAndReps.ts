import {
  Reducer,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {goBack, navigate} from '~/navigation/Methods';
import {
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
import {verticalScale} from '~/utils/styles';
import {addAndUpdateUserMesocycle} from '~/store/userMesocycle/userMesocycleSlice';
import {
  updateCurrentUserMesocycleDays,
  updateUserMesocycleDay,
  userMesocycleDayModel,
} from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import {
  getDatadb,
  insertDataUserSetHistoryLogs,
  syncAllData,
  updateDatadb,
  updateDatasdb,
} from '~/services/sqllite/db';
import {table} from '~/services/supabase/tableName';
import {useNetInfo} from '@react-native-community/netinfo';
import {
  EventActionFeedback,
  EventStateFeedback,
  Exercise,
  FeedbackProps,
} from '~/types/setsAndReps';
import {RootState} from '~/store';
import {
  checkShowFeedback,
  syncAddUserMesocycleExercises,
  syncAddUserSetHistoryLogs,
  syncDeletedUserSetHistoryLogs,
  syncUserMesocycleDay,
  syncUserMesocycleExercise,
  syncUserSetHistoryLogs,
} from '~/functions/saveDataMesocycle';
import {completeWorkout} from './useCompleteWorkout';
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
import {setAlertMsg} from '~/store/alertToast/alertSlice';
import {userCustomExerciseModel} from '~/store/userCustomExercise/userCustomExerciseSlice';
import {Keyboard} from 'react-native';
import {batch} from 'react-redux';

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
  const [removeSet, setRemoveSet] = useState({show: false, id: ''});
  const [skipSet, setSkipSet] = useState({show: false, id: ''});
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
      dispatch,
      scrollToPosition,
      userMesocycleDays,
      userMesocycleExercises,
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

      // تهیه آرایه‌ای از تمام آیدی‌ها برای انجام یک query گروهی
      const allIds = combinedHistory.map(item => `'${item.id}'`).join(',');

      // ۲. انجام یک query بزرگ به جای چندین query کوچک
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

  const updateUserSetHistoryLogsDB = useCallback(
    async (sets: userSetHistoryLogsModel[]) => {
      await updateDatasdb(
        table.userSetHistoryLogs,
        'reps = ?, weight = ?, repsOffer = ?, weightOffer = ?, isSaveDB = ? WHERE id = ?',
        sets.map(set => [
          set.reps,
          set.weight,
          set.repsOffer,
          set.weightOffer,
          0,
          set.id,
        ]),
      );
      if (netInfo.isConnected && netInfo.isInternetReachable) {
        syncAddUserSetHistoryLogs(sets, userSetting.userId);
      }
    },
    [netInfo.isConnected, netInfo.isInternetReachable, userSetting.userId],
  );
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
  const syncWithServer = async ({
    dayUpdate,
    mainSetData,
    exerciseUpdate,
    userId,
  }: {
    dayUpdate: userMesocycleDayModel | null;
    mainSetData: userSetHistoryLogsModel;
    exerciseUpdate: userMesocycleExercisesModel | null;
    userId: string;
  }): Promise<void> => {
    const syncPromises: Promise<any>[] = [];

    if (dayUpdate) {
      syncPromises.push(
        syncUserMesocycleDay({startTime: dayUpdate.startTime}, dayUpdate.id),
      );
    }

    if (mainSetData) {
      syncPromises.push(
        syncUserSetHistoryLogs(
          {
            weight: mainSetData.weight,
            reps: mainSetData.reps,
            injuries: mainSetData.injuries,
            notes: mainSetData.notes,
            weightOffer: mainSetData.weightOffer,
            repsOffer: mainSetData.repsOffer,
            endTime: mainSetData.endTime,
            startTime: mainSetData.startTime,
          },
          mainSetData.id,
          mainSetData,
          userId,
        ),
      );
    }

    if (exerciseUpdate) {
      syncPromises.push(
        syncUserMesocycleExercise(
          {
            endTime: exerciseUpdate.endTime,
            startTime: exerciseUpdate.startTime,
          },
          exerciseUpdate.id,
          exerciseUpdate,
          userId,
        ),
      );
    }

    try {
      await Promise.all(syncPromises);
    } catch (error) {
      if (error?.message !== txtErrorConnection) {
        debugger;
        Sentry.captureException(new Error(error?.message || 'Unknown error'));
        console.error('Error syncing with server:', error);
      }
    }
  };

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
              debugger;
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
              debugger;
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
              debugger;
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
              debugger;
              Sentry.captureException(
                new Error(error?.message || 'Unknown error'),
              );
            }
          }
          const dbPromises = [];
          if (type2Updates.length) {
            dbPromises.push(updateUserSetHistoryLogsDB(type2Updates));
          }
          if (otherUpdates.length) {
            dbPromises.push(updateUserSetHistoryLogsDB(otherUpdates));
          }
          if (dayUpdate) {
            dbPromises.push(
              updateDatadb(
                table.userMesocycleDays,
                'startTime = ?, isSaveDB = ? WHERE id = ?',
                [dayUpdate.startTime, 0, dayUpdate.id],
              ),
            );
          }
          if (mainSetData) {
            dbPromises.push(
              updateDatadb(
                table.userSetHistoryLogs,
                'weight = ?, reps = ?, injuries = ?, notes = ?, weightOffer = ?, repsOffer = ?, endTime = ?, startTime = ?, isSaveDB = ? WHERE id = ?',
                [
                  mainSetData.weight,
                  mainSetData.reps,
                  mainSetData.injuries,
                  mainSetData.notes,
                  mainSetData.weightOffer,
                  mainSetData.repsOffer,
                  mainSetData.endTime,
                  mainSetData.startTime,
                  0,
                  mainSetData.id,
                ],
              ),
            );
          }
          if (exerciseUpdate) {
            dbPromises.push(
              updateDatadb(
                table.userMesocycleExercises,
                'endTime = ?, startTime = ?, isSaveDB = ? WHERE id = ?',
                [
                  exerciseUpdate.endTime,
                  exerciseUpdate.startTime,
                  0,
                  exerciseUpdate.id,
                ],
              ),
            );
          }
          await Promise.all(dbPromises);
          try {
            const dataSetsUpdates = [
              ...type2Updates,
              ...otherUpdates,
              mainSetData,
            ].filter(Boolean);

            batch(() => {
              if (dayUpdate) {
                dispatch(updateUserMesocycleDay(dayUpdate));
              }
              if (exerciseUpdate) {
                dispatch(updateUserMesocycleExercises(exerciseUpdate));
              }
              if (dataSetsUpdates.length > 0) {
                dispatch(updateSetsHistory(dataSetsUpdates));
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

            // سینک با سرور در background
            if (netInfo.isConnected && netInfo.isInternetReachable) {
              setTimeout(() => {
                syncWithServer({
                  dayUpdate,
                  mainSetData,
                  exerciseUpdate,
                  userId: userSetting.userId,
                }).catch(error => {
                  if (error?.message !== txtErrorConnection) {
                    debugger;
                    Sentry.captureException(
                      new Error(error?.message || 'Unknown error'),
                    );
                  }
                });
              }, 0);
            }
          } catch (error) {
            if (error?.message !== txtErrorConnection) {
              debugger;
              Sentry.captureException(
                new Error(error?.message || 'Unknown error'),
              );
            }
            throw new Error('Failed to update application state');
          }
        } catch (error) {
          if (error?.message !== txtErrorConnection) {
            debugger;
            Sentry.captureException(
              new Error(error?.message || 'Unknown error'),
            );
            throw new Error('Failed to process log operation');
          }
        }
      } catch (error) {
        if (error?.message !== txtErrorConnection) {
          debugger;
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
      netInfo.isConnected,
      netInfo.isInternetReachable,
      setsData,
      setsPrevious,
      updateUserSetHistoryLogsDB,
      userMesocycleDays,
      userMesocycleExerciseSets,
      userSetHistoryLogs,
      userSetting.userId,
    ],
  );
  const updateWeightSet = useCallback(
    async (id: string, weight: string, repsOffer: string, reps: string) => {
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
        await updateDatadb(
          table.userSetHistoryLogs,
          'weight = ?, reps = ?, repsOffer = ?, weightOffer = ?, isSaveDB = ? WHERE id = ?',
          [
            newItemSet.weight,
            newItemSet.reps,
            newItemSet.repsOffer,
            newItemSet.weightOffer,
            0,
            newItemSet.id,
          ],
        );
        if (netInfo.isConnected && netInfo.isInternetReachable) {
          syncUserSetHistoryLogs(
            {
              weight: newItemSet.weight,
              reps: newItemSet.reps,
              weightOffer: newItemSet.weightOffer,
              repsOffer: newItemSet.repsOffer,
            },
            newItemSet.id,
            newItemSet,
            userSetting.userId,
          );
        }
      }
    },
    [
      dispatch,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      setsData,
      userSetting.userId,
    ],
  );
  const updateRepSet = useCallback(
    async (id: string, reps: string) => {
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
        await updateDatadb(
          table.userSetHistoryLogs,
          'reps = ?, isSaveDB = ? WHERE id = ?',
          [newItemSet.reps, 0, newItemSet.id],
        );
        if (netInfo.isConnected && netInfo.isInternetReachable) {
          syncUserSetHistoryLogs(
            {
              reps: newItemSet.reps,
            },
            newItemSet.id,
            newItemSet,
            userSetting.userId,
          );
        }
      }
    },
    [
      dispatch,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      setsData,
      userSetting.userId,
    ],
  );
  const updateInjuriesSet = useCallback(
    async (id: string, injuries: string) => {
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
        await updateDatadb(
          table.userSetHistoryLogs,
          'injuries = ?, isSaveDB = ? WHERE id = ?',
          [newItemSet.injuries, 0, newItemSet.id],
        );
        if (netInfo.isConnected && netInfo.isInternetReachable) {
          syncUserSetHistoryLogs(
            {
              injuries: newItemSet.injuries,
            },
            newItemSet.id,
            newItemSet,
            userSetting.userId,
          );
        }
      }
    },
    [
      dispatch,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      setsData,
      userSetting.userId,
    ],
  );
  const updateNotesSet = useCallback(
    async (id: string, notes: string) => {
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
        await updateDatadb(
          table.userSetHistoryLogs,
          'notes = ?, isSaveDB = ? WHERE id = ?',
          [newItemSet.notes, 0, newItemSet.id],
        );
        if (netInfo.isConnected && netInfo.isInternetReachable) {
          syncUserSetHistoryLogs(
            {
              notes: newItemSet.notes,
            },
            newItemSet.id,
            newItemSet,
            userSetting.userId,
          );
        }
      }
    },
    [
      dispatch,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      setsData,
      userSetting.userId,
    ],
  );

  const onMenuAction = useCallback(
    async (menuAction: string, item: userSetHistoryLogsModel) => {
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
        setRemoveSet({show: true, id: item.id?.toString() || ''});
      }
      if (menuAction === 'Straight') {
        const newItemSet = {
          ...item,
          isSaveDB: false,
          setType: 0,
          // reps:
          //   item.reps === '' || item.reps == null
          //     ? jsonSets.sets.find(
          //         (p: {id: string}) => item.id && p.id === item.id.toString(),
          //       )?.reps
          //     : item.reps,
          // repsOffer:
          //   item.repsOffer === '' || item.repsOffer == null
          //     ? jsonSets.sets.find(
          //         (p: {id: string}) => item.id && p.id === item.id.toString(),
          //       )?.repsOffer
          //     : item.repsOffer,
          // weight:
          //   item.weight === '' || item.weight == null
          //     ? jsonSets.sets.find(
          //         (p: {id: string}) => item.id && p.id === item.id.toString(),
          //       )?.weight
          //     : item.weight,
          // weightOffer:
          //   item.weightOffer === '' || item.weightOffer == null
          //     ? jsonSets.sets.find(
          //         (p: {id: string}) => item.id && p.id === item.id.toString(),
          //       )?.weightOffer
          //     : item.weightOffer,
        };
        dispatch(updateSetHistory(newItemSet));
        setSetsData(prev => {
          return prev?.map((itemS: userSetHistoryLogsModel) =>
            itemS.id === newItemSet.id ? newItemSet : itemS,
          );
        });
        setIndexSelectedSet(item.index || 0);

        await updateDatadb(
          table.userSetHistoryLogs,
          'setType = ?, weight = ?, reps = ?, weightOffer = ?, repsOffer = ?, isSaveDB = ? WHERE id = ?',
          [
            0,
            newItemSet.weight,
            newItemSet.reps,
            newItemSet.weightOffer,
            newItemSet.repsOffer,
            0,
            newItemSet.id,
          ],
        );
        if (netInfo.isConnected && netInfo.isInternetReachable) {
          syncUserSetHistoryLogs(
            {
              setType: 0,
              weight: newItemSet.weight,
              reps: newItemSet.reps,
              weightOffer: newItemSet.weightOffer,
              repsOffer: newItemSet.repsOffer,
            },
            newItemSet.id,
            newItemSet,
            userSetting.userId,
          );
        }
      }
      if (menuAction === 'Myorep') {
        const newItemSet = {
          ...item,
          setType: 1,
          isSaveDB: false,
          // reps:
          //   item.reps === '' || item.reps == null
          //     ? jsonSets.sets.find(
          //         (p: {id: string}) => item.id && p.id === item.id.toString(),
          //       )?.reps
          //     : item.reps,
          // repsOffer:
          //   item.repsOffer === '' || item.repsOffer == null
          //     ? jsonSets.sets.find(
          //         (p: {id: string}) => item.id && p.id === item.id.toString(),
          //       )?.repsOffer
          //     : item.repsOffer,
          // weight:
          //   item.weight === '' || item.weight == null
          //     ? jsonSets.sets.find(
          //         (p: {id: string}) => item.id && p.id === item.id.toString(),
          //       )?.weight
          //     : item.weight,
          // weightOffer:
          //   item.weightOffer === '' || item.weightOffer == null
          //     ? jsonSets.sets.find(
          //         (p: {id: string}) => item.id && p.id === item.id.toString(),
          //       )?.weightOffer
          //     : item.weightOffer,
        };
        dispatch(updateSetHistory(newItemSet));
        setSetsData(prev => {
          return prev?.map((itemS: userSetHistoryLogsModel) =>
            itemS.id === newItemSet.id ? newItemSet : itemS,
          );
        });
        setIndexSelectedSet(item.index || 0);
        await updateDatadb(
          table.userSetHistoryLogs,
          'setType = ?, weight = ?, reps = ?, weightOffer = ?, repsOffer = ?, isSaveDB = ? WHERE id = ?',
          [
            1,
            newItemSet.weight,
            newItemSet.reps,
            newItemSet.weightOffer,
            newItemSet.repsOffer,
            0,
            newItemSet.id,
          ],
        );
        if (netInfo.isConnected && netInfo.isInternetReachable) {
          syncUserSetHistoryLogs(
            {
              setType: 1,
              weight: newItemSet.weight,
              reps: newItemSet.reps,
              weightOffer: newItemSet.weightOffer,
              repsOffer: newItemSet.repsOffer,
            },
            newItemSet.id,
            newItemSet,
            userSetting.userId,
          );
        }
      }
      if (menuAction === 'Myorep match') {
        const setAgo = allSetsExercise
          .filter(p => Number(p.index) < Number(item.index) && !p.isDelete)
          .sort((a, b) => Number(b.index) - Number(a.index))[0];

        const newItemSet = {
          ...item,
          setType: 2,
          isSaveDB: false,
          reps: setAgo.reps,
          repsOffer: setAgo.repsOffer,
          weight: setAgo.weight,
          weightOffer: setAgo.weightOffer,
        };
        dispatch(updateSetHistory(newItemSet));
        setSetsData(prev => {
          return prev?.map((itemS: userSetHistoryLogsModel) =>
            itemS.id === newItemSet.id ? newItemSet : itemS,
          );
        });
        setIndexSelectedSet(item.index || 0);
        await updateDatadb(
          table.userSetHistoryLogs,
          'setType = ?, weight = ?, reps = ?, weightOffer = ?, repsOffer = ?, isSaveDB = ? WHERE id = ?',
          [
            2,
            newItemSet.weight,
            newItemSet.reps,
            newItemSet.weightOffer,
            newItemSet.repsOffer,
            0,
            newItemSet.id,
          ],
        );
        if (netInfo.isConnected && netInfo.isInternetReachable) {
          syncUserSetHistoryLogs(
            {
              setType: 2,
              weight: newItemSet.weight,
              reps: newItemSet.reps,
              weightOffer: newItemSet.weightOffer,
              repsOffer: newItemSet.repsOffer,
            },
            newItemSet.id,
            newItemSet,
            userSetting.userId,
          );
        }
      }
      if (menuAction === 'Skip') {
        setSkipSet({show: true, id: item?.id?.toString() || ''});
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
          await updateDatasdb(
            table.userSetHistoryLogs,
            'skip = ?, isSaveDB = ?, endTime = ? WHERE id = ?',
            updateItemsSetUnSkip.map(set => [0, 0, null, set.id]),
          );
          if (netInfo.isConnected && netInfo.isInternetReachable) {
            syncAddUserSetHistoryLogs(updateItemsSetUnSkip, userSetting.userId);
          }
        }
        const currentEx = userMesocycleExercises.find(
          p => p.id === item.userMesocycleExercisesId,
        );
        let newItemSet = {
          ...currentEx,
          isSaveDB: false,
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
        await updateDatadb(
          table.userMesocycleExercises,
          'endTime = ?, isSaveDB = ? WHERE id = ?',
          [null, 0, newItemSet.id],
        );
        if (netInfo.isConnected && netInfo.isInternetReachable) {
          syncUserMesocycleExercise(
            {
              endTime: null,
            },
            newItemSet.id?.toString() || '',
            newItemSet as userMesocycleExercisesModel,
            userSetting.userId,
          );
        }
      }
    },
    [
      dataExercise.id,
      dispatch,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      userMesocycleExercises,
      userSetHistoryLogs,
      userSetting.userId,
    ],
  );
  const deleteSet = useCallback(async () => {
    setRemoveSet({
      show: false,
      id: '',
    });
    // setIsCloseModal(false);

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
      const isDelete = true;
      const isSaveDB = false;
      const newItemSH = {...setDeleted, isDelete, isSaveDB};
      dispatch(updateSetHistory(newItemSH));
      const newItemsSet = setsData.filter(p => p.id !== newItemSH.id);
      setSetsData(newItemsSet);
      const indexASet = sets?.findIndex(
        item => !item?.endTime && item.id !== removeSet.id,
      );
      setIndexSelectedSet(indexASet);
      setIndexActiveSet(-1);
      await updateDatadb(
        table.userSetHistoryLogs,
        'isDelete = ?, isSaveDB = ? WHERE id = ?',
        [1, 0, newItemSH.id],
      );
      if (netInfo.isConnected && netInfo.isInternetReachable) {
        syncDeletedUserSetHistoryLogs([newItemSH]);
      }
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
          isSaveDB,
        };
        dispatch(updateUserMesocycleExercises(newItemEx));
        await updateDatadb(
          table.userMesocycleExercises,
          'endTime = ?, startTime = ?, isSaveDB = ? WHERE id = ?',
          [endTime, startTime, 0, newItemEx.id],
        );
        if (netInfo.isConnected && netInfo.isInternetReachable) {
          const newItemExItem = {...newItemEx, endTime, startTime};
          syncUserMesocycleExercise(
            {endTime: endTime, startTime: startTime},
            newItemEx.id,
            newItemExItem,
            userSetting.userId,
          );
        }
      }
      setTimeout(() => {
        getDataFeedback(newItemsSet);
      }, 0);
    }
  }, [
    dataExercise,
    dispatch,
    getDataFeedback,
    netInfo.isConnected,
    netInfo.isInternetReachable,
    removeSet.id,
    setsData,
    userSetHistoryLogs,
    userSetting.userId,
    userMesocycleExercises,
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
      await updateDatasdb(
        table.userSetHistoryLogs,
        'skip = ?, isSaveDB = ?, endTime = ? WHERE id = ?',
        updateItemsSetSkip.map(set => [set.skip, 0, null, set.id]),
      );
      if (netInfo.isConnected && netInfo.isInternetReachable) {
        syncAddUserSetHistoryLogs(updateItemsSetSkip, userSetting.userId);
      }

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
      await updateDatadb(
        table.userMesocycleExercises,
        'isSaveDB = ?, endTime = ?, startTime = ?, idSoreness = ?, soreness = ?, pumpRating = ? WHERE id = ?',
        [
          0,
          newItemSet.endTime,
          newItemSet.startTime,
          newItemSet.idSoreness,
          newItemSet.soreness,
          newItemSet.pumpRating,
          newItemSet.id,
        ],
      );
      if (netInfo.isConnected && netInfo.isInternetReachable && newItemSet) {
        syncUserMesocycleExercise(
          {
            endTime: newItemSet.endTime,
            startTime: newItemSet.startTime,
            idSoreness: newItemSet.idSoreness,
            soreness: newItemSet.soreness,
            pumpRating: newItemSet.pumpRating,
          },
          newItemSet.id?.toString() || '',
          newItemSet as userMesocycleExercisesModel,
          userSetting.userId,
        );
      }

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
    netInfo.isConnected,
    netInfo.isInternetReachable,
    setsData,
    skipSet.id,
    userMesocycleDays,
    userMesocycleExercises,
    userSetHistoryLogs,
    userSetting.userId,
  ]);
  const addSet = useCallback(async () => {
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

    await insertDataUserSetHistoryLogs([addSetItem], 0);
    if (netInfo.isConnected && netInfo.isInternetReachable) {
      syncAddUserSetHistoryLogs([addSetItem], userSetting.userId);
    }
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
    await updateDatadb(
      table.userMesocycleExercises,
      'pumpRating = ?, workload = ?, jointPain = ?, endTime = ?, isDelete = ?, isSaveDB = ? WHERE id = ?',
      [null, null, null, null, 0, 0, newEx.id],
    );
    if (netInfo.isConnected && netInfo.isInternetReachable && newEx) {
      syncUserMesocycleExercise(
        {
          endTime: null,
          jointPain: null,
          pumpRating: null,
          workload: null,
        },
        newEx.id?.toString() || '',
        newEx as userMesocycleExercisesModel,
        userSetting.userId,
      );
    }
  }, [
    dataExercise.id,
    dataExercise.userMesocycleId,
    dispatch,
    exerciseData?.bodyweight,
    netInfo.isConnected,
    netInfo.isInternetReachable,
    userMesocycleExercises,
    userSetHistoryLogs,
    userSetting.userId,
    userSetting.weight,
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
        syncAllData();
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
  }, [dispatch]);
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
      dispatch(
        updateCommentUserMesocycleExercise({
          id: dataExercise.id,
          comment: text,
        }),
      );
      await updateDatadb(
        table.userMesocycleExercises,
        'comment = ?, isSaveDB = ? WHERE id = ?',
        [text, 0, dataExercise.id],
      );
      const newEx = {
        ...dataExercise,
        comment: text,
        isSaveDB: false,
      };
      if (netInfo.isConnected && netInfo.isInternetReachable) {
        syncUserMesocycleExercise(
          {
            comment: text,
          },
          newEx.id?.toString() || '',
          newEx as userMesocycleExercisesModel,
          userSetting.userId,
        );
      }
      setShowModalAddComment(false);
    },
    [
      dataExercise,
      dispatch,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      userSetting.userId,
    ],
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
  const netInfo = useNetInfo();
  const [Event, updateEvent] = useReducer<
    Reducer<EventStateFeedback, EventActionFeedback>
  >(
    (prev, next) => {
      return {...prev, ...next};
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
  const saveDataFeedback = useCallback(async () => {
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
          await updateDatadb(
            table.userMesocycleExercises,
            'workload = ?, pumpRating = ?, jointPain = ?, isSaveDB = ?, soreness = ?, idSoreness = ? WHERE id = ?',
            [
              workload,
              pumpRating,
              jointPain,
              0,
              soreness,
              idSorenes,
              element?.id,
            ],
          );
          if (netInfo.isConnected && netInfo.isInternetReachable) {
            syncUserMesocycleExercise(
              {
                workload: workload,
                pumpRating: pumpRating,
                jointPain: jointPain,
                soreness: soreness,
                idSoreness: idSorenes === '' ? null : idSorenes,
              },
              element?.id,
              newItemEx,
              userSetting.userId,
            );
          }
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
          await updateDatadb(
            table.userMesocycleExercises,
            'jointPain = ?, workload = ?, pumpRating = ?, isSaveDB = ?, soreness = ?, idSoreness = ? WHERE id = ?',
            [
              joinPaintAgo,
              workload,
              pumpRating,
              0,
              soreness,
              idSorenes,
              element?.id,
            ],
          );
          if (netInfo.isConnected && netInfo.isInternetReachable) {
            syncUserMesocycleExercise(
              {
                workload: workload,
                pumpRating: pumpRating,
                soreness: soreness,
                idSoreness: idSorenes !== '' ? idSorenes : null,
                jointPain: joinPaintAgo,
              },
              element?.id,
              newItemEx,
              userSetting.userId,
            );
          }
        }
      });

      close();
    }
  }, [
    Event.pain,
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
    netInfo.isConnected,
    netInfo.isInternetReachable,
    removeEnter,
    userMesocycleExercises,
    userSetting.userId,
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

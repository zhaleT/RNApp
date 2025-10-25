import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { goBack, navigate, navigationRef } from '~/navigation/Methods';
import { useDispatch, useSelector } from 'react-redux';
import { useIsFocused } from '@react-navigation/native';
import {
  getDatadb,
  insertDataUserMesocycleDays,
  insertDataUserMesocycleExercises,
  insertDataUserMesocycles,
  insertDataUserSetHistoryLogs,
  syncAllData,
  updateDatadb,
  updateDatasdb,
} from '~/services/sqllite/db';
import { table } from '~/services/supabase/tableName';
import {
  addAndUpdateUserMesocycle,
  userMesocycleModel,
} from '~/store/userMesocycle/userMesocycleSlice';
import { useNetInfo } from '@react-native-community/netinfo';
import {
  updateCurrentUserMesocycleExercises,
  userMesocycleExercisesModel,
} from '~/store/userMesocycleExercises/userMesocycleExercisesSlice';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import {
  updateCurrentSets,
  userSetHistoryLogsModel,
} from '~/store/userSetHistoryLogs/userSetHistoryLogsSlice';
import {
  updateCurrentUserMesocycleDays,
  userMesocycleDayModel,
} from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import { RootState } from '~/store';
import { FlatList } from 'react-native';
import {
  CreateMesocycleItemProps,
  CreateMesocycleProps,
  Exercise,
  MesocycleListProps,
  MesocycleProps,
  planHandCraftedType,
  ProgressionProps,
  ShowDeleteMesocycleProps,
  ShowMoreMuscleProps,
  UserMesocyclesItem,
  WorkoutPlanType,
} from '~/types/mesocycle';
import {
  checkInternetAndSync,
  groupBy,
  initializeSets,
  Sets,
} from '~/functions';
import { daysMasocycle, emphasisItems, groupMasocycle } from '~/constants';
import { setUserMesocycleDarft } from '~/store/userMesocycleDraft/userMesocycleDraftSlice';
import uuid from 'react-native-uuid';
import moment from 'moment';
import { userCustomExerciseModel } from '~/store/userCustomExercise/userCustomExerciseSlice';
import {
  syncDeletedUserMesocycle,
  syncDeletedUserMesocycleDays,
  syncDeletedUserMesocycleExercises,
  syncDeletedUserSetHistoryLogs,
  syncUserMesocycle,
  syncUserMesocycleStart,
} from '~/functions/saveDataMesocycle';

export const useMesocycle = () => {
  const dispatch = useDispatch();
  const netInfo = useNetInfo();
  const isFocused = useIsFocused();
  const [showEditMesocycle, setShowEditMesocycle] = useState(false);
  const [showEditNameMesocycle, setShowEditNameMesocycle] = useState(false);
  const [showAddNotsMesocycle, setShowAddNotesMesocycle] = useState(false);
  const [showRemoveMesocycle, setShowRemoveMesocycle] = useState(false);
  const [showShareMesocycle, setShowShareMesocycle] = useState(false);

  const [data, setData] = useState<userMesocycleModel[]>([]);
  const [loading, setLoading] = useState(false);

  const [isBlur, setIsBlur] = useState(false);
  const [showItemMesocycle, setItemMesocycle] = useState<userMesocycleModel>();
  const userCustomExercises = useSelector(
    (state: RootState) => state.userCustomExercise.value,
  );
  const userMesocycle = useSelector(
    (state: RootState) => state.userMesocycle.value,
  );
  const userMesocycleDays = useSelector(
    (state: RootState) => state.userMesocycleDays.value,
  );

  const userMesocycleExercises = useSelector(
    (state: RootState) => state.userMesocycleExercises.value,
  );
  const { userId } = useSelector((state: RootState) => state.user.value);
  // React.useEffect(() => {
  //   checkInternetAndSync();
  // }, [route]);
  const getData = React.useCallback(async () => {
    setIsBlur(false);
    setLoading(true);
    setShowEditMesocycle(false);
    setShowEditNameMesocycle(false);
    setShowAddNotesMesocycle(false);
    setShowRemoveMesocycle(false);
    const userMesocycles = await getDatadb(
      `${table.userMesocycle}`,
      'WHERE isDelete = 0',
    );
    if (userMesocycles && Array.isArray(userMesocycles)) {
      setData(
        userMesocycles?.sort(
          (a, b) => new Date(b?.date).getTime() - new Date(a?.date).getTime(),
        ),
      );
    }
    setLoading(false);
  }, []);
  React.useEffect(() => {
    if (isFocused) {
      getData();
    }
  }, [isFocused]);
  const onPressPreview = useCallback(async () => {
    setShowEditMesocycle(false);
    let itemsArr: any[] = [];
    const itemUserMesocycle =
      userMesocycle?.id === showItemMesocycle?.id
        ? userMesocycle
        : data?.find(p => p.id === showItemMesocycle?.id);
    const userMesocycleDaysItems =
      userMesocycle?.id === showItemMesocycle?.id
        ? userMesocycleDays
        : ((await getDatadb(
            `${table.userMesocycleDays}`,
            `WHERE userMesocycleId = '${showItemMesocycle?.id}' AND week = 1 AND isDelete = 0`,
          )) as userMesocycleDayModel[]);
    if (!Array.isArray(userMesocycleDaysItems)) {
      return;
    }
    const itemUserMesocycleDays = [...userMesocycleDaysItems].sort(
      (a, b) => a.index - b.index,
    );

    const userMesocycleExercisesItems =
      userMesocycle?.id === showItemMesocycle?.id
        ? userMesocycleExercises
        : await getDatadb(
            `${table.userMesocycleExercises}`,
            `WHERE userMesocycleId = '${showItemMesocycle?.id}' AND week = 1 AND isDelete = 0`,
          );
    if (!Array.isArray(userMesocycleExercisesItems)) {
      return;
    }
    for (const [index, element] of itemUserMesocycleDays.entries()) {
      const itemsUserMesocycleExercises = userMesocycleExercisesItems
        ?.filter(p => p.userMesocycleDayId === element.id && p.week === 1)
        .sort((a, b) => a.index - b.index);

      // استفاده از Promise.all برای عملیات‌های async
      await Promise.all(
        itemsUserMesocycleExercises.map(async (item, indexEx) => {
          let exercise = userCustomExercises.find(
            p => p.id === item.exerciseId.toString(),
          );

          if (!exercise) {
            const exerciseData = await getDatadb(
              `${table.Exercises_All}`,
              `WHERE id = '${item.exerciseId}'`,
            );
            exercise = Array.isArray(exerciseData) ? exerciseData[0] : null;
          }

          itemsArr.push({
            id: parseInt(`${index + 1}${indexEx + 1}`, 10),
            day: element.day,
            groupEx: item.group,
            exerciseId: item.exerciseId,
            equipmentId: exercise?.equipmentId ?? 2,
            exerciseName: item.exerciseName,
            indexDay: index,
          });
        }),
      );
    }

    navigate('CreateMesocycleDaysRoot', {
      screen: 'CreateMesocycleDaysScreen',
      params: {
        plan: 3,
        present: itemUserMesocycle?.training,
        perWeekStyle: itemUserMesocycle?.perWeekStyle,
        day: itemsArr[0]?.day,
        items: itemsArr,
        nameMesocycle: itemUserMesocycle?.name,
      },
    });
  }, [
    userMesocycle,
    showItemMesocycle?.id,
    data,
    userMesocycleDays,
    userMesocycleExercises,
    userCustomExercises,
  ]);
  const playMesocycle = useCallback(
    async (item: userMesocycleModel) => {
      if (!item.start) {
        const updateItems = data.filter(p => p.start && !p.isDelete);
        const updateItemsUserMesocycle = updateItems.map(itemUpdate => [
          0,
          0,
          itemUpdate.id,
        ]);
        if (updateItems.length > 0) {
          await updateDatasdb(
            table.userMesocycle,
            'start = ?, isSaveDB = ? WHERE id = ?',
            updateItemsUserMesocycle,
          );
        }
      }

      const newItem = { ...item, isSaveDB: false, start: !item.start };
      if (!userMesocycle || userMesocycle.id === item.id || !item.start) {
        const currentUserMesocycleDays = await getDatadb(
          `${table.userMesocycleDays}`,
          `WHERE userMesocycleId = '${item.id}' AND isDelete = 0`,
        );

        const currentUserMesocycleExercises = await getDatadb(
          `${table.userMesocycleExercises}`,
          `WHERE userMesocycleId = '${item.id}' AND isDelete = 0`,
        );

        const currentUserSetHistoryLogs = await getDatadb(
          table.userSetHistoryLogs,
          `WHERE userMesocycleId = '${item.id}' AND isDelete = 0`,
        );
        dispatch(updateCurrentSets(currentUserSetHistoryLogs));
        dispatch(
          updateCurrentUserMesocycleExercises(currentUserMesocycleExercises),
        );
        dispatch(addAndUpdateUserMesocycle(newItem));
        dispatch(updateCurrentUserMesocycleDays(currentUserMesocycleDays));
      }
      await updateDatadb(
        table.userMesocycle,
        'start = ?, isSaveDB = ? WHERE id = ?',
        [1, 0, item.id],
      );

      if (netInfo.isConnected && netInfo.isInternetReachable) {
        syncUserMesocycleStart({ start: true }, item.id, userId);
      }
      // if (netInfo.isConnected && netInfo.isInternetReachable) {
      //   syncAllData();
      // }
      if (!item.start) {
        navigate('HomeStack', {
          screen: 'HomeRoot',
          params: {
            screen: 'HomeScreen',
          },
        });
      }

      getData();
    },
    [
      userMesocycle,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      getData,
      data,
      dispatch,
      userId,
    ],
  );
  const editeName = useCallback(
    async (item: userMesocycleModel, nameItem: string) => {
      if (nameItem !== '') {
        if (data.find(p => p.name === nameItem)) {
          dispatch(
            setAlertMsg({
              aType: 'danger',
              txtResultSave: 'The mesocycles name is repeated',
            }),
          );
        } else {
          const name = nameItem;
          const isSaveDB = false;
          const newItem = { ...item, name, isSaveDB };
          if (userMesocycle?.id === item.id) {
            dispatch(addAndUpdateUserMesocycle(newItem));
          }
          await updateDatadb(
            table.userMesocycle,
            'name = ?, isSaveDB = ? WHERE id = ?',
            [newItem.name, 0, newItem.id],
          );
          if (netInfo.isConnected && netInfo.isInternetReachable) {
            syncUserMesocycle({ name: newItem.name }, newItem.id);
          }
          setShowEditNameMesocycle(false);
          getData();
        }
      }
    },
    [
      data,
      dispatch,
      getData,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      userMesocycle?.id,
    ],
  );
  const deleteUserMesocycle = useCallback(
    async (item: userMesocycleModel) => {
      if (userMesocycle?.id === item.id) {
        dispatch(addAndUpdateUserMesocycle(null));
        dispatch(updateCurrentUserMesocycleDays([]));
        dispatch(updateCurrentUserMesocycleExercises([]));
        dispatch(updateCurrentSets([]));
      }
      await updateDatadb(
        table.userMesocycle,
        'isDelete = ?, isSaveDB = ? WHERE id = ?',
        [1, 0, item.id],
      );
      if (netInfo.isConnected && netInfo.isInternetReachable) {
        syncDeletedUserMesocycle(item);
      }
      const itemsDaysUser = await getDatadb(
        `${table.userMesocycleDays}`,
        `WHERE userMesocycleId = '${item.id}'`,
      );
      if (Array.isArray(itemsDaysUser) && itemsDaysUser.length > 0) {
        const itemsUpdateUMD = itemsDaysUser?.map(item => [1, 0, `${item.id}`]);
        await updateDatasdb(
          table.userMesocycleDays,
          'isDelete = ?, isSaveDB = ? WHERE id = ?',
          itemsUpdateUMD,
        );
      }
      if (netInfo.isConnected && netInfo.isInternetReachable) {
        syncDeletedUserMesocycleDays(itemsDaysUser as userMesocycleDayModel[]);
      }
      const itemsExUser = await getDatadb(
        `${table.userMesocycleExercises}`,
        `WHERE userMesocycleId = '${item.id}'`,
      );
      if (Array.isArray(itemsExUser) && itemsExUser.length > 0) {
        const itemsUpdateUME = itemsExUser?.map(item => [1, 0, `${item.id}`]);
        await updateDatasdb(
          table.userMesocycleExercises,
          'isDelete = ?, isSaveDB = ? WHERE id = ?',
          itemsUpdateUME,
        );
        if (netInfo.isConnected && netInfo.isInternetReachable) {
          syncDeletedUserMesocycleExercises(itemsExUser);
        }
      }
      const itemsSetUser = await getDatadb(
        `${table.userSetHistoryLogs}`,
        `WHERE userMesocycleId = '${item.id}'`,
      );
      if (Array.isArray(itemsSetUser) && itemsSetUser.length > 0) {
        const itemsUpdateUS = itemsSetUser?.map(item => [1, 0, `${item.id}`]);
        await updateDatasdb(
          table.userSetHistoryLogs,
          'isDelete = ?, isSaveDB = ? WHERE id = ?',
          itemsUpdateUS,
        );
      }
      if (netInfo.isConnected && netInfo.isInternetReachable) {
        syncDeletedUserSetHistoryLogs(
          itemsSetUser as userSetHistoryLogsModel[],
        );
      }
      setShowRemoveMesocycle(false);
      getData();
      if (netInfo.isConnected && netInfo.isInternetReachable) {
        syncAllData();
      }
    },
    [
      dispatch,
      getData,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      userMesocycle?.id,
    ],
  );

  return {
    deleteUserMesocycle,
    editeName,
    playMesocycle,
    onPressPreview,
    userCustomExercises,
    setItemMesocycle,
    showEditMesocycle,
    showEditNameMesocycle,
    showAddNotsMesocycle,
    showRemoveMesocycle,
    loading,
    isBlur,
    data,
    setShowEditMesocycle,
    setIsBlur,
    showItemMesocycle,
    setShowEditNameMesocycle,
    setShowRemoveMesocycle,
    setShowAddNotesMesocycle,
    showShareMesocycle,
    setShowShareMesocycle,
  };
};
export const usePlanMesocycle = () => {
  const ref = React.useRef<FlatList>(null);
  const [plan, setPlan] = useState(0);
  const [workoutPlansW, setWorkoutPlansW] = useState<WorkoutPlanType[]>([]);
  const [workoutPlansM, setWorkoutPlansM] = useState<WorkoutPlanType[]>([]);
  const [exercisesAll, setExercisesAll] = useState<Exercise[]>([]);
  const [userMesocycles, setUserMesocycles] = useState<userMesocycleModel[]>(
    [],
  );
  const [userMesocyclesItems, setUserMesocyclesItems] = useState<
    UserMesocyclesItem[]
  >([]);
  const [selecteUserMesocycles, setSelectedUserMesocycles] = useState('');
  const userMesocycle = useSelector(
    (state: RootState) => state.userMesocycle.value,
  );
  const userMesocycleDraft = useSelector(
    (state: RootState) => state.userMesocycleDraft?.value,
  );
  const userCustomExercises = useSelector(
    (state: RootState) => state.userCustomExercise.value,
  );
  const { sex } = useSelector((state: RootState) => state.user.value);
  const checkDisable = useMemo(() => {
    if (plan === 2 && selecteUserMesocycles === '') {
      return true;
    }
    return false;
  }, [plan, selecteUserMesocycles]);
  const handleData = useCallback(async () => {
    const workoutPlansWdb = await getDatadb(
      `${table.WorkoutPlans_Woman}`,
      null,
    );
    const workoutPlansMdb = await getDatadb(`${table.WorkoutPlans_Men}`, null);
    const exercisesAlldb = await getDatadb(`${table.Exercises_All}`, null);
    const userMesocyclesdb = await getDatadb(`${table.userMesocycle}`, null);

    if (Array.isArray(workoutPlansWdb)) {
      setWorkoutPlansW(workoutPlansWdb);
    }
    if (Array.isArray(workoutPlansMdb)) {
      setWorkoutPlansM(workoutPlansMdb);
    }
    if (Array.isArray(exercisesAlldb)) {
      setExercisesAll(exercisesAlldb);
    }
    if (Array.isArray(userMesocyclesdb)) {
      setUserMesocycles(userMesocyclesdb);
    }
  }, []);
  const isFirstPageLoadMesocyclePlan = React.useRef(true);
  useEffect(() => {
    if (isFirstPageLoadMesocyclePlan.current) {
      handleData();
      isFirstPageLoadMesocyclePlan.current = false;
    }
  }, [handleData]);
  useEffect(() => {
    const userMesocyclesItemsData = userMesocycles
      .filter(p => !p.isDelete)
      .sort(
        (a, b) =>
          (b.date ? new Date(b.date).getTime() : new Date().getTime()) -
          (a.date ? new Date(a.date).getTime() : new Date().getTime()),
      )
      .map(item => {
        return {
          value: item.id,
          label: item.name,
          item: item,
        };
      });
    if (userMesocyclesItemsData && Array.isArray(userMesocyclesItemsData)) {
      setUserMesocyclesItems(userMesocyclesItemsData);
    }
  }, [userMesocycles]);
  const rootState = navigationRef.current?.getRootState();
  const routes = rootState?.routes;
  const handleScroll = useCallback((event: any) => {
    const index = event.nativeEvent.contentOffset.x / 300;
    if (index >= 2) {
      setPlan(2);
    } else if (index >= 1) {
      setPlan(1);
    } else if (index >= 0) {
      setPlan(0);
    }
  }, []);
  const navigateMesocycle = React.useCallback(
    async (planHandCrafted: planHandCraftedType | null) => {
      if (
        workoutPlansW.length > 0 &&
        workoutPlansM.length > 0 &&
        exercisesAll.length > 0
      ) {
        debugger;
        const present =
          plan === 0
            ? planHandCrafted?.selectedPerWeekItem.toString()
            : plan === 1
            ? null
            : selecteUserMesocycles;
        let itemsArr: any[] = [];
        if (plan === 0) {
          const dataW =
            sex === '1'
              ? workoutPlansW.filter(
                  p =>
                    p.workoutperweek.toString() === present &&
                    p.titleofmesocycle === planHandCrafted?.perWeekStyleItem,
                )
              : workoutPlansM.filter(
                  p =>
                    p.workoutperweek.toString() === present &&
                    p.titleofmesocycle === planHandCrafted?.perWeekStyleItem,
                );
          const groupDay = groupBy(dataW, 'dayoftheweek');
          const arrDays = Object.keys(groupDay);
          let diff = parseInt((6 / arrDays.length).toString(), 10);
          for (let index = 0; index < arrDays.length; index++) {
            const element = arrDays[index];
            const daysMasocycleItems = daysMasocycle;

            let currentDayKey = 0;
            if (index === 0) {
              const daysMasocycleItem = daysMasocycleItems.find(
                p => p.value === planHandCrafted?.selectedDayItem,
              );
              currentDayKey = daysMasocycleItem
                ? parseInt(daysMasocycleItem?.value, 10)
                : 0;
            } else {
              const daysMasocycleItem = daysMasocycleItems.find(
                (p: { label: string }) =>
                  p.label === itemsArr[itemsArr.length - 1].day,
              );
              currentDayKey = daysMasocycleItem
                ? parseInt(daysMasocycleItem?.value, 10)
                : 0;
              currentDayKey = currentDayKey + diff;
            }

            const dayName = daysMasocycleItems.find(
              p =>
                p.value ===
                `${
                  currentDayKey > 7
                    ? Math.abs(7 - currentDayKey)
                    : currentDayKey === 7 && index !== 0
                    ? 1
                    : currentDayKey
                }`,
            )?.label;
            groupDay[element]?.forEach(
              (elementG: WorkoutPlanType, indexEx: number) => {
                itemsArr.push({
                  id: parseInt(`${index + 1}${indexEx + 1}`, 10),
                  day: dayName,
                  groupEx: elementG.bodypart.replace(/\s+/g, ''),
                  exerciseId: null,
                  equipmentId: null,
                  exerciseName: null,
                  indexDay: index,
                  index: indexEx,
                  progressionRate: elementG.progressionrate,
                });
              },
            );
          }
          navigate('CreateMesocycleDaysRoot', {
            screen: 'CreateMesocycleDaysScreen',
            params: {
              plan: plan,
              present: present,
              perWeekStyle: planHandCrafted?.perWeekStyleItem,
              day: planHandCrafted?.selectedDayItem,
              items: itemsArr,
            },
          });
        } else if (plan === 2) {
          const item = userMesocyclesItems.find(p => p.value === present);
          const userMesocycleJson =
            item?.item?.jsonData && JSON.parse(item?.item?.jsonData);

          const userMesocycleDaysItems = userMesocycleJson?.userMesocycleDays;
          const userMesocycleExercises =
            userMesocycleJson?.userMesocycleExercises;
          userMesocycleDaysItems?.forEach(
            (element: userMesocycleDayModel, index: number) => {
              const itemsUserMesocycleExercises = userMesocycleExercises
                .filter(
                  (p: { userMesocycleDayId: string }) =>
                    p.userMesocycleDayId === element.id,
                )
                .sort(
                  (a: { index: number }, b: { index: number }) =>
                    a.index - b.index,
                );
              itemsUserMesocycleExercises?.forEach(
                (itemEx: userMesocycleExercisesModel, indexEx: number) => {
                  const exercise = [
                    ...exercisesAll,
                    ...userCustomExercises,
                  ].find(p => p.id === itemEx.exerciseId.toString());
                  itemsArr.push({
                    id: parseInt(`${index + 1}${indexEx + 1}`, 10),
                    day: element.day,
                    groupEx: itemEx.group,
                    exerciseId: itemEx.exerciseId,
                    equipmentId: exercise?.equipmentId ?? 2,
                    exerciseName: itemEx.exerciseName,
                    indexDay: index,
                    index: indexEx,
                  });
                },
              );
            },
          );
          const beforUserMesocycles = userMesocycles.find(
            p => p.id === present,
          );
          debugger;
          navigate('CreateMesocycleDaysRoot', {
            screen: 'CreateMesocycleDaysScreen',
            params: {
              plan: plan,
              present: present,
              perWeekStyle: beforUserMesocycles?.name,
              day: '',
              items: itemsArr,
            },
          });
        } else if (plan === 1) {
          navigate('CreateMesocycleDaysRoot', {
            screen: 'CreateMesocycleDaysScreen',
            params: {
              plan: plan,
              present: present,
              perWeekStyle: '',
              day: '',
              items: itemsArr,
            },
          });
        }
      }
    },
    [
      workoutPlansW,
      workoutPlansM,
      exercisesAll,
      plan,
      selecteUserMesocycles,
      sex,
      userMesocyclesItems,
      userMesocycles,
      userCustomExercises,
    ],
  );
  const isBack = useMemo(() => {
    const isFirstPageLoad =
      routes?.[routes?.length - 1]?.state?.routes[0]?.state?.routes?.length > 1;
    return (
      isFirstPageLoad ||
      (userMesocycle
        ? [...userMesocycles, userMesocycle]
        : userMesocycles
      ).filter((p: { isDelete: any }) => !p.isDelete).length > 0
    );
  }, [routes, userMesocycle, userMesocycles]);
  const isSideBar = useMemo(() => {
    return (
      (userMesocycle
        ? [...userMesocycles, userMesocycle]
        : userMesocycles
      ).filter((p: { isDelete: any }) => !p.isDelete).length > 0
    );
  }, [userMesocycle, userMesocycles]);
  const clickMesocycleDraft = useCallback(() => {
    let itemsArr: any[] = [];
    const userMesocycleJson =
      userMesocycleDraft?.jsonData && JSON.parse(userMesocycleDraft.jsonData);

    const userMesocycleDaysItems = userMesocycleJson?.userMesocycleDays;
    const userMesocycleExercises = userMesocycleJson?.userMesocycleExercises;
    userMesocycleDaysItems?.forEach(
      (element: userMesocycleDayModel, index: number) => {
        const itemsUserMesocycleExercises = userMesocycleExercises
          .filter(
            (p: { userMesocycleDayId: string }) =>
              p.userMesocycleDayId === element.id,
          )
          .sort(
            (a: { index: number }, b: { index: number }) => a.index - b.index,
          );
        itemsUserMesocycleExercises?.forEach(
          (item: userMesocycleExercisesModel, indexEx: number) => {
            const exercise = [...exercisesAll, ...userCustomExercises].find(
              p => p.id === item.exerciseId.toString(),
            );
            itemsArr.push({
              id: parseInt(`${index + 1}${indexEx + 1}`, 10),
              day: element.day,
              groupEx: item.group,
              exerciseId: item.exerciseId,
              equipmentId: exercise?.equipmentId ?? 2,
              exerciseName: item.exerciseName,
              indexDay: index,
              index: indexEx,
            });
          },
        );
      },
    );

    navigate('CreateMesocycleDaysRoot', {
      screen: 'CreateMesocycleDaysScreen',
      params: {
        plan: 4,
        present: userMesocycleDraft,
        perWeekStyle: userMesocycleDraft?.perWeekStyle,
        day: '',
        items: itemsArr,
      },
    });
  }, [exercisesAll, userCustomExercises, userMesocycleDraft]);
  return {
    plan,
    userMesocycle,
    userMesocycles,
    setPlan,
    ref,
    userMesocycleDraft,
    handleScroll,
    workoutPlansM,
    workoutPlansW,
    isBack,
    isSideBar,
    clickMesocycleDraft,
    navigateMesocycle,
    setSelectedUserMesocycles,
    userMesocyclesItems,
    selecteUserMesocycles,
    checkDisable,
  };
};
export const useCreateMesocycle = (route: CreateMesocycleProps) => {
  const isFocused = useIsFocused();
  const netInfo = useNetInfo();
  const { present, plan, perWeekStyle, items } = route;
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [saveMesocycles, setSaveMesocycles] = useState(false);
  const [isSaveMesocycles, setIsSaveMesocycles] = useState(false);
  const [showTemplateMesocycles, setShowTemplateMesocycles] = useState(false);
  const [progressions, setProgressions] = useState<ProgressionProps[]>([]);
  const [showMoreMuscle, setShowMoreMuscle] = useState<ShowMoreMuscleProps>({
    show: false,
    id: 0,
  });
  const [udpateStartDay, setUpateStartDay] = useState(false);
  const [showProgressions, setShowProgressions] = useState(false);
  const [dayItems, setDayItems] = useState(items);
  const [showOptions, setShowOptions] = useState(false);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [userMesocycles, setUserMesocycles] = useState<userMesocycleModel[]>(
    [],
  );
  const [showDeleteMesocycle, setShowDeleteMesocycle] =
    useState<ShowDeleteMesocycleProps>({
      show: false,
      item: null,
      isDay: true,
    });
  const userMesocycleActive = useSelector(
    (state: any) => state.userMesocycle.value,
  );

  const { isOnboarding, userId } = useSelector(
    (state: any) => state.user.value,
  );
  const userCustomExercises = useSelector(
    (state: any) => state.userCustomExercise.value,
  );

  useEffect(() => {
    checkInternetAndSync();
  }, [route]);
  const handelData = useCallback(async () => {
    const dataEx = await getDatadb(`${table.Exercises_All}`, null);
    if (Array.isArray(dataEx)) {
      setExercises(dataEx);
    }
    const dataUM = await getDatadb(`${table.userMesocycle}`, null);
    if (Array.isArray(dataUM)) {
      setUserMesocycles(dataUM);
    }
  }, []);
  const isFirstPageLoadCreate = useRef(true);
  useEffect(() => {
    if (isFirstPageLoadCreate.current) {
      handelData();
      isFirstPageLoadCreate.current = false;
    }
  }, [handelData]);
  useEffect(() => {
    if (isFocused) {
      let itemsPro: any = [];
      groupMasocycle?.forEach(item => {
        itemsPro.push({
          group: item.label,
          primary:
            !items.find(p => p.groupEx === item.label) ||
            (items.find(p => p.groupEx === item.label) &&
              items.find(p => p.groupEx === item.label)?.progressionRate !==
                'Secondary'),
        });
      });
      setProgressions(itemsPro);
    }
  }, [isFocused, items]);
  const deleteItemExercise = useCallback(
    (id: number) => {
      setDayItems([...dayItems.filter(p => p.id !== id)]);
    },
    [dayItems],
  );
  const deletedItem = React.useCallback(() => {
    if (
      showDeleteMesocycle.isDay &&
      showDeleteMesocycle.item?.items.length > 0
    ) {
      const newDataWithoutDay = dayItems.filter(
        p => p.indexDay !== showDeleteMesocycle.item?.indexDay,
      );
      const newData = [
        ...newDataWithoutDay.filter(
          p => p.indexDay < showDeleteMesocycle.item.items[0].indexDay,
        ),
        ...newDataWithoutDay
          .filter(p => p.indexDay > showDeleteMesocycle.item.items[0].indexDay)
          .map(item => {
            return { ...item, indexDay: item.indexDay - 1 };
          }),
      ];
      setDayItems(newData.sort((a, b) => a.id - b.id));
    } else {
      deleteItemExercise(showDeleteMesocycle.item.id);
    }
    setShowDeleteMesocycle({ item: null, show: false, isDay: true });
  }, [
    dayItems,
    deleteItemExercise,
    showDeleteMesocycle.isDay,
    showDeleteMesocycle.item?.id,
    showDeleteMesocycle.item?.indexDay,
    showDeleteMesocycle.item?.items,
  ]);
  const addExercises = useCallback(
    ({ itemsVal, idItem, exist }: MesocycleProps) => {
      let newItems = exist ? dayItems.filter(p => p.id !== idItem) : dayItems;
      const value = dayItems.find(p => p.id === idItem);
      const groupDay = groupBy(newItems, 'indexDay');
      const arrDays = Object.keys(groupDay);
      itemsVal?.forEach(element => {
        const allItemsDay = newItems
          ?.filter(p => value && p.indexDay === value.indexDay)
          .sort((a, b) => a.id - b.id);
        const id =
          allItemsDay.length === 0
            ? parseInt(`${arrDays.length + 1}1`, 10)
            : allItemsDay[allItemsDay.length - 1].id + 1;
        newItems.push({
          id: exist ? idItem : id,
          day: value ? value.day : 'No Label',
          equipmentId: element.equipmentId ?? 2,
          groupEx: element.group || '',
          exerciseId: element.id,
          exerciseName: element.name,
          indexDay: value
            ? value.indexDay
            : arrDays.length === 0
            ? 1
            : Number(Math.max(...arrDays.map(Number))) + 1,
          index: newItems.length,
        });
      });

      const groupDayRes = groupBy(
        newItems.sort((a, b) => a.id - b.id),
        'indexDay',
      );
      const arrDaysRes = Object.keys(groupDayRes);
      const result: CreateMesocycleItemProps[] = [];
      arrDaysRes.forEach(indexDay => {
        const startId = Number(Number(indexDay) + 1 + '1');
        groupDayRes[indexDay].forEach((itemRes, idx) => {
          // Create a new object to avoid modifying the original
          const newItem = { ...itemRes };
          newItem.id = startId + idx;
          result.push(newItem);
        });
      });
      setDayItems(result.sort((a, b) => a.id - b.id));
      setShowMoreMuscle({
        show: false,
        id: 0,
      });
    },
    [dayItems],
  );
  const clicExercise = useCallback(
    (
      val: string,
      id: number,
      exist: boolean,
      selectOneItem: boolean,
      exerciseId: string | null,
    ) => {
      setShowMoreMuscle({
        show: false,
        id: 0,
      });

      navigate('ExerciseRoot', {
        screen: 'ExerciseScreen',
        params: {
          show: true,
          group: val,
          id: id,
          exist: exist,
          selectOneItem: selectOneItem,
          exerciseId: exerciseId,
          addExercises: (data: (Exercise | userCustomExerciseModel)[]) => {
            addExercises({
              itemsVal: data,
              idItem: id,
              exist: exist,
            });
          },
          closeModal: () => {
            setShowMoreMuscle({
              show: false,
              id: 0,
            });
          },
        },
      });
    },
    [addExercises],
  );
  const containsTest = (s: string): boolean => {
    return s.toLowerCase().includes('test');
  };

  const save = useCallback(
    async (value: string, selectedWeek: string, emphasis: string) => {
      /// TO DO: Refactor this code
      // if (!isOnboarding) {
      //   const isDelete = true;
      //   const isSaveDB = false;
      //   userMesocycles?.forEach(element => {
      //     const newItem = {
      //       ...element,
      //       isDelete,
      //       isSaveDB,
      //     };
      //     dispatch(updateUserMesocycle(newItem));
      //     if (netInfo.isConnected && netInfo.isInternetReachable)
      //       syncDeletedUserMesocycles(element);
      //   });
      //   userMesocycleDays?.forEach(element => {
      //     const newItem = {
      //       ...element,
      //       isDelete,
      //       isSaveDB,
      //     };
      //     dispatch(updateUserMesocycleDay(newItem));
      //   });
      //   userMesocycleExercises?.forEach(element => {
      //     const newItem = {
      //       ...element,
      //       isDelete,
      //       isSaveDB,
      //     };
      //     dispatch(updateUserMesocycleExercises(newItem));
      //   });
      // }
      if (isSaveMesocycles) {
        return;
      }
      if (value !== '') {
        if (userMesocycles.find(p => p.name === value && !p.isDelete)) {
          dispatch(
            setAlertMsg({
              aType: 'danger',
              txtResultSave: 'The mesocycle name is repeated',
            }),
          );
        } else {
          setIsSaveMesocycles(true);
          let userMesocycleDayData: userMesocycleDayModel[] = [];
          let userMesocycleExercisesData: userMesocycleExercisesModel[] = [];
          let userSetHistoryData: userSetHistoryLogsModel[] = [];
          if (dayItems && dayItems?.length > 0) {
            const groupDay = groupBy(dayItems, 'indexDay');
            const arrDays = Object.keys(groupDay);
            const idUserMesocycle = uuid.v4();
            let newItemUserMesocycle = {
              isSaveDB: false,
              id: idUserMesocycle,
              name: value,
              weekReload: selectedWeek,
              isDelete: false,
              notes: null,
              training:
                plan === 0
                  ? present
                  : plan === 2
                  ? [...userMesocycles, userMesocycleActive].find(
                      p => p.id === present,
                    ).training
                  : '',
              date: moment().format(),
              start: !userMesocycleActive,
              startWeek: 1,
              endTime: null,
              countDay: arrDays.length,
              groupProgressions: JSON.stringify(progressions),
              perWeekStyle:
                plan === 1
                  ? emphasisItems.find(p => p.value === emphasis)?.label
                  : perWeekStyle,
              userId: userId,
              jsonData: '',
            };
            [...Array(Number(selectedWeek)).keys()]?.forEach(elementWeek => {
              for (let index = 0; index < arrDays.length; index++) {
                let setsDay: userSetHistoryLogsModel[] = [];
                const element = arrDays[index];
                const idUserMesocycleDay = uuid.v4();
                const itemsEx = dayItems.filter(
                  p => p.indexDay.toString() === element,
                );
                let exercisesDay: userMesocycleExercisesModel[] = [];
                itemsEx?.forEach((elementItem, indexEx) => {
                  const currentExInfo = [
                    ...exercises,
                    ...userCustomExercises,
                  ].find(p => p.id == elementItem.exerciseId);
                  const agoSameGroup = userMesocycleExercisesData
                    .filter(p => p.group == elementItem.groupEx)
                    .sort((a, b) => b.index - a.index);
                  const idUserMesocycleExercises = uuid.v4();
                  const countSet = elementItem.groupEx
                    ? Sets(elementItem.groupEx)
                    : 0;
                  const newItemUserMesocycleExercises = {
                    isSaveDB: false,
                    id: idUserMesocycleExercises.toString(),
                    exerciseId: elementItem.exerciseId || '',
                    userMesocycleDayId: idUserMesocycleDay.toString(),
                    isDelete: false,
                    group: elementItem.groupEx,
                    date: new Date().getTime().toString(),
                    startTime:
                      elementWeek === 0 && containsTest(value)
                        ? new Date().getTime()
                        : null,
                    endTime:
                      elementWeek === 0 && containsTest(value)
                        ? new Date().getTime() +
                          100 +
                          userMesocycleDayData.length
                        : null,
                    jointPain: '',
                    pumpRating: '',
                    workload: '',
                    soreness: '',
                    week: elementWeek + 1,
                    userMesocycleId: idUserMesocycle.toString(),
                    index: indexEx,
                    exerciseName: currentExInfo?.name,
                    indexGroup:
                      agoSameGroup.length > 0
                        ? agoSameGroup[0].userMesocycleDayId ===
                          idUserMesocycleDay
                          ? agoSameGroup[0].indexGroup
                          : agoSameGroup[0].indexGroup + 1
                        : 0,
                    idSoreness: '',
                    userId: userId,
                    isGenerateSets: elementWeek + 1 === 1,
                    bodyWeight: currentExInfo?.bodyweight || null,
                  };
                  userMesocycleExercisesData = [
                    ...userMesocycleExercisesData,
                    newItemUserMesocycleExercises,
                  ];
                  exercisesDay = [
                    ...exercisesDay,
                    newItemUserMesocycleExercises,
                  ];
                  if (elementWeek === 0) {
                    const isPrimary = progressions.find(
                      p => p.group === elementItem.groupEx,
                    )?.primary;
                    const itemsSets = initializeSets(
                      isPrimary ? countSet : 1,
                      idUserMesocycleExercises,
                      idUserMesocycle,
                      userId,
                      containsTest(value),
                    );
                    setsDay = [...setsDay, ...itemsSets];
                    userSetHistoryData =
                      itemsSets.length > 0
                        ? [...userSetHistoryData, ...itemsSets]
                        : userSetHistoryData;
                  }
                });
                const newItemUserMesocycleDay = {
                  isSaveDB: 0,
                  id: idUserMesocycleDay.toString(),
                  userMesocycleId: idUserMesocycle.toString(),
                  day:
                    element === 'Not Lable' || element === 'No Label'
                      ? 'Day ' + index
                      : dayItems.find(p => p.indexDay.toString() === element)
                          ?.day || '',
                  isDelete: 0,
                  startTime: undefined,
                  endTime: undefined,
                  date: new Date().getTime().toString(),
                  index: userMesocycleDayData.length,
                  week: elementWeek + 1,
                  indexInWeek: index,
                  jsonSets: JSON.stringify({
                    sets: setsDay,
                    exercises: exercisesDay,
                  }),
                  userId: userId,
                  start: 0,
                };
                userMesocycleDayData = [
                  ...userMesocycleDayData,
                  newItemUserMesocycleDay,
                ];
              }
            });
            const jsonData = {
              userMesocycleDays: userMesocycleDayData
                .filter(p => p.week === 1)
                .map(p => ({
                  day: p.day,
                  id: p.id,
                })),
              userMesocycleExercises: userMesocycleExercisesData
                .filter(p => p.week === 1)
                .map(p => ({
                  exerciseId: p.exerciseId,
                  exerciseName: p.exerciseName,
                  group: p.group,
                  userMesocycleDayId: p.userMesocycleDayId,
                })),
            };
            newItemUserMesocycle.jsonData = JSON.stringify(jsonData);
            if (!userMesocycleActive) {
              dispatch(addAndUpdateUserMesocycle(newItemUserMesocycle));
            }
            await insertDataUserMesocycles([newItemUserMesocycle], null, 0);
            if (userMesocycleDayData.length > 0) {
              if (!userMesocycleActive) {
                dispatch(updateCurrentUserMesocycleDays(userMesocycleDayData));
              }
              await insertDataUserMesocycleDays(userMesocycleDayData, 0);
            }
            if (userMesocycleExercisesData.length > 0) {
              if (!userMesocycleActive) {
                dispatch(
                  updateCurrentUserMesocycleExercises(
                    userMesocycleExercisesData,
                  ),
                );
              }
              await insertDataUserMesocycleExercises(
                userMesocycleExercisesData,
                0,
              );
            }
            if (userSetHistoryData.length > 0) {
              if (!userMesocycleActive) {
                dispatch(updateCurrentSets(userSetHistoryData));
              }
              await insertDataUserSetHistoryLogs(userSetHistoryData, 0);
            }

            if (netInfo.isConnected && netInfo.isInternetReachable) {
              syncAllData();
            }
            setTimeout(() => {
              // if (!isOnboarding) {
              //   navigate('DietStack', {
              //     screen: 'OnBoardingScreenStep1',
              //   });
              // } else
              //  {
              if (!userMesocycleActive) {
                navigate('HomeStack', {
                  screen: 'HomeRoot',
                  params: {
                    screen: 'HomeScreen',
                  },
                });
              } else {
                navigate('MesocycleRoot', {
                  screen: 'MesocycleScreen',
                });
              }
              // }
            }, 500);
          }
          setTimeout(() => {
            setIsSaveMesocycles(false);
          }, 4000);
        }
      }
    },
    [
      dayItems,
      dispatch,
      exercises,
      isOnboarding,
      isSaveMesocycles,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      perWeekStyle,
      plan,
      present,
      progressions,
      userCustomExercises,
      userId,
      userMesocycleActive,
      userMesocycles,
    ],
  );
  const changeDay = useCallback(
    (item: MesocycleListProps, val: string) => {
      if (dayItems) {
        const day = daysMasocycle.find(p => p.value === val)?.label;
        const itemsSameDay = dayItems.filter(
          p => p.indexDay === item.items[0].indexDay,
        );
        const otherItems: any[] = dayItems.filter(
          p => p.indexDay !== item.items[0].indexDay,
        );
        let itemsDay: any = [];
        if (itemsSameDay.length > 0) {
          let newItems = dayItems
            .filter(p => p.indexDay === item.items[0].indexDay)
            .map(element => {
              return {
                ...element,
                day: day,
                indexDay: item.items[0].indexDay,
              };
            });
          itemsDay = [...otherItems, ...newItems];
        }
        setDayItems(
          itemsDay.sort((a: { id: number }, b: { id: number }) => a.id - b.id),
        );
      }
    },
    [dayItems],
  );

  const changeSortItem = useCallback((datas: MesocycleListProps[]) => {
    const datasSort = datas.reduce((acc: any[], dayGroup) => {
      const itemsData = dayGroup.items.map((item: any) => ({
        day: dayGroup.day,
        equipmentId: item.equipmentId,
        exerciseId: item.exerciseId,
        exerciseName: item.exerciseName,
        groupEx: item.groupEx,
        id: Number(dayGroup.id + `${item.index + 1}`),
        index: item.index,
        indexDay: Number(dayGroup.id) - 1,
        progressionRate: item.progressionRate,
      }));
      return [...acc, ...itemsData];
    }, []);
    const newDatasSort = datasSort.sort(
      (a: { id: number }, b: { id: number }) => a.id - b.id,
    );
    setDayItems(newDatasSort);
  }, []);
  const clearExercises = useCallback(() => {
    setDayItems(
      dayItems.map(item => {
        return {
          ...item,
          equipmentId: null,
          exerciseId: null,
          exerciseName: null,
        };
      }),
    );
  }, [dayItems]);
  const autofillExercises = useCallback(() => {
    let newItems: CreateMesocycleItemProps[] = [];
    dayItems?.forEach((element, index) => {
      const itemsEx = [...exercises, ...userCustomExercises].filter(
        p =>
          p.group === element.groupEx &&
          (newItems.length === 0 ||
            !newItems
              .map(p => {
                return p.exerciseId;
              })
              .includes(p.id)),
      );
      if (itemsEx.length > 0) {
        const item = itemsEx[0];
        newItems.push({
          id: element.id,
          day: element.day,
          equipmentId: item.equipmentId,
          groupEx: element.groupEx,
          exerciseId: item.id,
          exerciseName: item.name,
          indexDay: element.indexDay,
          index: index,
        });
      }
    });
    setDayItems(newItems.sort((a, b) => a.id - b.id));
    setUpateStartDay(false);
  }, [dayItems, exercises, userCustomExercises]);
  const saveDraftMesocycle = useCallback(async () => {
    if (dayItems && dayItems?.length > 0) {
      let userMesocycleDayData: any[] = [];
      let userMesocycleExercisesData: any[] = [];
      const idUserMesocycle = uuid.v4();
      const groupDay = groupBy(dayItems, 'indexDay');
      const arrDays = Object.keys(groupDay);
      for (let index = 0; index < arrDays.length; index++) {
        const element = arrDays[index];
        const idUserMesocycleDay = uuid.v4();
        const itemsEx = dayItems.filter(
          p => p.indexDay?.toString() === element,
        );
        itemsEx?.forEach(elementItem => {
          const idUserMesocycleExercises = uuid.v4();
          const newItemUserMesocycleExercises = {
            id: idUserMesocycleExercises,
            exerciseId: elementItem.exerciseId,
            userMesocycleDayId: idUserMesocycleDay,
            group: elementItem.groupEx,
            exerciseName: elementItem.exerciseName,
          };
          userMesocycleExercisesData = [
            ...userMesocycleExercisesData,
            newItemUserMesocycleExercises,
          ];
        });

        const newItemUserMesocycleDay = {
          id: idUserMesocycleDay,
          day:
            element === 'Not Lable' || element === 'No Label'
              ? 'Day ' + index
              : dayItems.find(p => p.indexDay?.toString() === element)?.day,
        };
        userMesocycleDayData = [
          ...userMesocycleDayData,
          newItemUserMesocycleDay,
        ];
      }

      let newItemUserMesocycle = {
        id: idUserMesocycle,
        perWeekStyle: perWeekStyle,
        groupProgressions: JSON.stringify(progressions),
        jsonData: JSON.stringify({
          userMesocycleDays: userMesocycleDayData.map(p => ({
            day: p.day,
            id: p.id,
          })),
          userMesocycleExercises: userMesocycleExercisesData.map(p => ({
            exerciseId: p.exerciseId,
            exerciseName: p.exerciseName,
            group: p.group,
            userMesocycleDayId: p.userMesocycleDayId,
          })),
        }),
      };
      dispatch(setUserMesocycleDarft(newItemUserMesocycle));
    }

    // dispatch(updateUserMesocycle(newItem));
    setShowTemplateMesocycles(false);
    goBack();
  }, [dayItems, dispatch, perWeekStyle, progressions]);
  const clickSaveMeso = useCallback(() => {
    if (dayItems.find(p => p.exerciseId == null)) {
      dispatch(
        setAlertMsg({
          aType: 'danger',
          txtResultSave:
            'All days must have muscle groups with exercises. Tap options to auto-fill your exercises.',
        }),
      );
    } else {
      setSaveMesocycles(true);
    }
  }, [dayItems, dispatch]);
  const updateDays = useCallback(
    (startDay: string, otherDays: string[]) => {
      let newItems: CreateMesocycleItemProps[] = [];
      dayItems?.forEach(element => {
        newItems.push({
          ...element,
          day:
            daysMasocycle.find(
              p =>
                p.label.slice(0, 3) ===
                (element.indexDay !== 0 && element.indexDay
                  ? otherDays[element.indexDay - 1]
                  : startDay),
            )?.label || '',
        });
      });
      setDayItems(newItems.sort((a, b) => a.id - b.id));
      setUpateStartDay(false);
    },
    [dayItems],
  );
  const clickBackMeso = useCallback(() => {
    if (dayItems.find(p => p.exerciseId == null)) {
      goBack();
    } else {
      saveDraftMesocycle();
    }
  }, [dayItems, saveDraftMesocycle]);
  return {
    userMesocycleActive,
    plan,
    perWeekStyle,
    clickBackMeso,
    dayItems,
    setShowOptions,
    clickSaveMeso,
    showOptions,
    setLoading,
    autofillExercises,
    clearExercises,
    setShowTemplateMesocycles,
    setUpateStartDay,
    setShowProgressions,
    saveMesocycles,
    setSaveMesocycles,
    save,
    showMoreMuscle,
    clicExercise,
    setShowMoreMuscle,
    udpateStartDay,
    updateDays,
    showProgressions,
    setProgressions,
    progressions,
    showDeleteMesocycle,
    setShowDeleteMesocycle,
    deletedItem,
    changeSortItem,
    loading,
    showTemplateMesocycles,
    changeDay,
    isSaveMesocycles,
  };
};

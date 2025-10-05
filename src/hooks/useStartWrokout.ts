import {
  updateUserMesocycleDay,
  updateUserMesocycleDays,
  userMesocycleDayModel,
} from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import {useNetInfo} from '@react-native-community/netinfo';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/core';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {RootState} from '~/store';
import {
  getDatadb,
  insertDataUserMesocycleDays,
  insertDataUserMesocycleExercises,
  insertDataUserSetHistoryLogs,
  syncAllData,
  updateDatadb,
  updateDatasdb,
} from '~/services/sqllite/db';
import {table} from '~/services/supabase/tableName';
import {
  addAndUpdateUserMesocycle,
  userMesocycleModel,
} from '~/store/userMesocycle/userMesocycleSlice';
import {
  addUserMesocycleDays,
  deleteUserMesocycleDays,
  updateCurrentUserMesocycleDays,
} from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import {
  addUserMesocycleExercises,
  deleteUserMesocycleExercises,
  updateCurrentUserMesocycleExercises,
  updateUserMesocycleExercises,
  updateUserMesocycleExercisesItems,
  userMesocycleExercisesModel,
} from '~/store/userMesocycleExercises/userMesocycleExercisesSlice';
import {
  addSetHistory,
  deleteSetHistoryMesocycle,
  deleteUserSetHistory,
  updateCurrentSets,
  updateSetHistory,
  updateSetsHistory,
  userSetHistoryLogsModel,
} from '~/store/userSetHistoryLogs/userSetHistoryLogsSlice';
import uuid from 'react-native-uuid';
import {initializeSets, Sets} from '~/functions';
import {setAlertMsg} from '~/store/alertToast/alertSlice';
import {navigate} from '~/navigation/Methods';
import {Exercise, ItemStartWorkout, OptionProps} from '~/types/startWorkout';
import {
  groupMasocycle,
  itemJointPain,
  itemPump,
  itemSoreness,
  itemWorkload,
} from '~/constants';
import {userCustomExerciseModel} from '~/store/userCustomExercise/userCustomExerciseSlice';
import {
  addSetsCompleteWorkout,
  calculationJsonSets,
  calculationSets,
  completeWorkout,
  updateJsonSetsCompleteWorkout,
} from './useCompleteWorkout';
import {
  checkShowFeedback,
  syncAddUserMesocycleExercise,
  syncAddUserMesocycleExercises,
  syncAddUserSetHistoryLogs,
  syncDeletedUserMesocycleExercises,
  syncDeletedUserSetHistoryLogs,
  syncUserMesocycle,
  syncUserMesocycleDay,
  syncUserMesocycleExercise,
  syncUserSetHistoryLogs,
} from '~/functions/saveDataMesocycle';

export const useStartWorkoutData = (item: userMesocycleDayModel) => {
  const isFocused = useIsFocused();
  const dispatch = useDispatch();
  const netInfo = useNetInfo();
  const [loaded, setLoaded] = useState(true);
  const [isBlur, setIsBlur] = useState(false);
  const [exerciseIdMove, setExerciseIdMove] = useState<string | null>(null);
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
  const [dropZoneIndex, setDropZoneIndex] = useState<number | null>(null);

  const [feedbackExercise, setFeedbackExercise] = useState<any[]>([]);

  const [showModalCalender, setShowModalCalender] = useState(false);

  const [userMesocycleDayCurrent, setUserMesocycleDayCurrent] =
    useState<userMesocycleDayModel>(item);
  const [data, setData] = useState<ItemStartWorkout[]>([]);
  const [move, setMove] = useState<OptionProps>({
    show: false,
    type: '',
    item: null,
    dropIndex: null,
    dragIndex: null,
  });
  const [options, setOptions] = useState<OptionProps>({
    show: false,
    type: '',
  });
  const [showMesocycleDone, setShowMesocycleDone] = useState(false);
  const [cancelMove, setCancelMove] = useState(false);

  const [activeExercise, setActiveExercise] = useState<ItemStartWorkout>();

  const userMesocycleDays = useSelector(
    (state: RootState) => state.userMesocycleDays.value,
  );
  const activeUserMesocycleDays = userMesocycleDays.find(p => p.id === item.id);

  const userMesocycleExercises = useSelector(
    (state: RootState) => state.userMesocycleExercises.value,
  );
  const userMesocycle = useSelector((state: any) => state.userMesocycle.value);
  const userSetHistoryLogs = useSelector(
    (state: RootState) => state.userSetHistoryLogs.value,
  );
  const userCustomExercises = useSelector(
    (state: RootState) => state.userCustomExercise.value,
  );
  const {userId, weight} = useSelector((state: RootState) => state.user.value);

  useEffect(() => {
    syncAllData();
  }, []);
  useEffect(() => {
    const handelData = async () => {
      if (showModalCalender) {
        return;
      }
      setLoaded(false);
      const userMesocycleDayCurrentItem = userMesocycleDays.find(
        p => p.id === userMesocycleDayCurrent.id,
      );
      const exerciseItems = userMesocycleExercises.filter(
        p => p.userMesocycleDayId == userMesocycleDayCurrent.id && !p.isDelete,
      );
      const idsPlaceholder = exerciseItems
        .map(p => `'${p.exerciseId}'`)
        .join(',');
      const exercisesAll = (await getDatadb(
        `${table.Exercises_All}`,
        `WHERE id IN (${idsPlaceholder})`,
      )) as Exercise[];
      let dataEx: ItemStartWorkout[] = [];

      exerciseItems?.forEach(element => {
        const exercise = [...exercisesAll, ...userCustomExercises].find(
          p => p.id === element.exerciseId.toString(),
        ) as Exercise;
        dataEx.push({
          name:
            element.exerciseName && element.exerciseName !== ''
              ? element.exerciseName
              : exercise?.name
              ? exercise?.name
              : exercise?.exerciseName ?? '',
          group: element.group,
          equipmentId: exercise?.equipmentId ?? 2,
          exerciseId: element.exerciseId.toString(),
          userMesocycleDayId: element.userMesocycleDayId,
          id: element.id,
          description: exercise?.description ?? '',
          date: element.date,
          jointPain: element.jointPain,
          pumpRating: element.pumpRating,
          workload: element.workload,
          soreness: element.soreness,
          startTime: element.startTime,
          endTime: element.endTime,
          week: element?.week,
          index: element.index,
          userMesocycleId: userMesocycle?.id,
          frist: element.index === 0,
          last: exerciseItems.length - 1 === element.index,
          count: exerciseItems.length,
          indexGroup: element.indexGroup,
          idSoreness: element.idSoreness,
          isGenerateSets: element.isGenerateSets,
          isSelectedMode: false,
          comment: element.comment ?? '',
          bodyWeight: element?.bodyWeight ?? null,
        });
      });
      const dataExSort = dataEx.sort((a, b) => a.index - b.index);
      setData(dataExSort);

      if (Array.isArray(dataExSort) && dataExSort.length > 0) {
        setActiveExercise(dataExSort?.find(p => p.endTime == null));
      }
      if (userMesocycleDayCurrentItem) {
        setUserMesocycleDayCurrent(userMesocycleDayCurrentItem);
        setTimeout(() => {
          setLoaded(true);
        }, 200);
      }
    };
    if (isFocused || cancelMove) {
      handelData();
    }
  }, [
    userMesocycleExercises,
    userMesocycleDayCurrent,
    isFocused,
    showModalCalender,
    userMesocycleDays,
    userCustomExercises,
    userMesocycle?.id,
    cancelMove,
  ]);

  const rootSetAndRepsScreen = useCallback(
    (itemEx: ItemStartWorkout) => {
      const currentExercise = data.find(p => p.id === itemEx.id);
      const newItem = {
        ...itemEx,
        name: currentExercise?.name,
        group: itemEx.group,
        equipmentId: currentExercise?.equipmentId ?? 2,
        exerciseId: itemEx.exerciseId,
        userMesocycleDayId: itemEx.userMesocycleDayId,
        id: itemEx.id,
        description: currentExercise?.description ?? '',
        date: itemEx.date,
        jointPain: itemEx.jointPain,
        pumpRating: itemEx.pumpRating,
        workload: itemEx.workload,
        soreness: itemEx.soreness,
        startTime: itemEx.startTime,
        endTime: itemEx.endTime,
        week: itemEx.week,
        userMesocycleId: itemEx.userMesocycleId,
        index: itemEx.index,
        exerciseName: currentExercise?.name,
        indexGroup: itemEx.indexGroup,
        idSoreness: itemEx.idSoreness,
        isGenerateSets: itemEx.isGenerateSets,
        comment: itemEx?.comment || '',
        bodyWeight: currentExercise?.bodyWeight,
      };
      return navigate('SetsAndRepsRoot', {
        screen: 'SetsAndRepsScreen',
        params: {
          exercise: newItem,
        },
      });
    },
    [data],
  );
  const clickCompleteWorkout = useCallback(async () => {
    const activeUserMesocycle = userMesocycle;
    let flag = true;
    const userMesocycleDay = userMesocycleDays.find(
      p => p.id === data[0].userMesocycleDayId,
    );
    if (
      data[0].week === activeUserMesocycle?.weekReload &&
      (userMesocycleDay?.endTime == null || userMesocycleDay.endTime === '')
    ) {
      const itemsEx = userMesocycleExercises.filter(
        p => p.userMesocycleDayId === data[0].userMesocycleDayId && !p.isDelete,
      );

      if (flag) {
        itemsEx?.forEach(element => {
          // const allSets = userSetHistoryLogs
          //   .filter(
          //     p => p.userMesocycleExercisesId === element.id && !p.isDelete,
          //   )
          //   .sort((a, b) => (a.index || 0) - (b.index || 0));
          const res = checkShowFeedback(
            element,
            userMesocycleDay,
            userMesocycleExercises,
            userSetHistoryLogs,
          );

          if (res && res?.type.length > 0) {
            flag = false;
            return rootSetAndRepsScreen(element);
          }
        });
      }
    }
    const idExerciseAll = userMesocycleExercises
      .map(p => `'${p.exerciseId}'`)
      .join(',');
    const exerciseAll = await getDatadb(
      `${table.Exercises_All}`,
      `WHERE id IN (${idExerciseAll})`,
    );

    if (flag) {
      const res = completeWorkout(
        dispatch,
        userMesocycle,
        userMesocycleDays,
        userMesocycleExercises,
        userSetHistoryLogs,
        userCustomExercises,
        userMesocycleDayCurrent,
        data[0].userMesocycleDayId,
        userId,
        exerciseAll,
      );
      if (netInfo.isConnected && netInfo.isInternetReachable) {
        syncAllData();
      }
      if (res === 'done') {
        setShowMesocycleDone(true);
      } else {
        setTimeout(() => {
          navigate('HomeStack', {
            screen: 'HomeRoot',
            params: {
              screen: 'HomeScreen',
            },
          });
        }, 1000);
      }
    }
  }, [
    userMesocycle,
    userMesocycleDays,
    data,
    userMesocycleExercises,
    rootSetAndRepsScreen,
    dispatch,
    userSetHistoryLogs,
    userCustomExercises,
    userMesocycleDayCurrent,
    userId,
    netInfo.isConnected,
    netInfo.isInternetReachable,
  ]);

  const changeUserMesocycleDay = useCallback(
    async (itemDay: userMesocycleDayModel) => {
      const userMesocycleDayCurrentItem = userMesocycleDays.find(
        p => p.id === itemDay.id,
      );
      if (userMesocycleDayCurrentItem) {
        setUserMesocycleDayCurrent(userMesocycleDayCurrentItem);
        setShowModalCalender(false);
      }
    },
    [userMesocycleDays],
  );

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

  const addEx = useCallback(
    async (itemAdd: Exercise, check: boolean) => {
      if (
        userMesocycleExercises.find(
          p =>
            p.exerciseId.toString() === itemAdd.id &&
            p.userMesocycleDayId === userMesocycleDayCurrent.id &&
            !p.isDelete,
        )
      ) {
        dispatch(
          setAlertMsg({
            aType: 'danger',
            txtResultSave: 'Can’t choose two exercises that are the same',
          }),
        );
      } else {
        const groupName = itemAdd.group;

        const userMesocycleActive = userMesocycle;

        const exerciseItems = userMesocycleExercises.filter(
          p => p.userMesocycleDayId === userMesocycleDayCurrent.id,
        );
        const agoSameGroup = exerciseItems
          .filter(p => p.group === groupName)
          .sort((a, b) => b.index - a.index);
        const idUserMesocycleExercises = uuid.v4();
        const newItemUserMesocycleExercises = {
          isSaveDB: false,
          id: idUserMesocycleExercises,
          exerciseId: itemAdd.id,
          userMesocycleDayId: userMesocycleDayCurrent.id,
          isDelete: false,
          group: groupName,
          date: Date.now(),
          startTime: null,
          endTime: null,
          jointPain: '',
          pumpRating: '',
          workload: '',
          soreness: '',
          week: userMesocycleDayCurrent.week,
          userMesocycleId: userMesocycleActive.id,
          index:
            exerciseItems.length > 0
              ? exerciseItems.sort((a, b) => b.index - a.index)[0].index + 1
              : 0,
          exerciseName: itemAdd.name,
          indexGroup:
            agoSameGroup.length > 0
              ? agoSameGroup[0].userMesocycleDayId ===
                userMesocycleDayCurrent.id
                ? agoSameGroup[0].indexGroup
                : agoSameGroup[0].indexGroup + 1
              : 0,
          idSoreness: null,
          isGenerateSets: false,
          bodyWeight: itemAdd.bodyweight || null,
        };
        dispatch(addUserMesocycleExercises([newItemUserMesocycleExercises]));
        await insertDataUserMesocycleExercises(
          [newItemUserMesocycleExercises],
          0,
        );
        if (netInfo.isConnected && netInfo.isInternetReachable) {
          syncAddUserMesocycleExercise(newItemUserMesocycleExercises, userId);
        }

        let isPrimary;
        if (
          Array.isArray(userMesocycleActive.groupProgressions) &&
          userMesocycleActive.groupProgressions.length > 0
        ) {
          isPrimary = userMesocycleActive.groupProgressions.find(
            (p: {group: string}) => p.group === groupName,
          ).primary;
        } else {
          const jsonGroupProgressions = JSON.parse(
            userMesocycleActive.groupProgressions,
          );
          if (
            Array.isArray(jsonGroupProgressions) &&
            jsonGroupProgressions.length > 0
          ) {
            isPrimary = jsonGroupProgressions.find(
              p => p.group === groupName,
            ).primary;
          } else {
            JSON.parse(jsonGroupProgressions).find(
              (p: {group: string}) => p.group === groupName,
            ).primary;
          }
        }

        const itemsSets = initializeSets(
          isPrimary ? Sets(groupName) : 1,
          idUserMesocycleExercises,
          userMesocycleActive.id,
          userId,
        );
        dispatch(addSetHistory(itemsSets));
        await insertDataUserSetHistoryLogs(itemsSets, 0);
        if (netInfo.isConnected && netInfo.isInternetReachable) {
          syncAddUserSetHistoryLogs(itemsSets, userId);
        }
        const userMesocycleExercisesBefor = userMesocycleExercises
          .filter(
            p =>
              p.group === groupName &&
              p.endTime != null &&
              p.userMesocycleDayId !== userMesocycleDayCurrent.id &&
              p.userMesocycleId === userMesocycleActive.id,
          )
          .sort((a, b) => Number(b.endTime) - Number(a.endTime));
        if (userMesocycleExercisesBefor.length > 0) {
          const previousExercise = userMesocycleExercisesBefor[0];
          const previousDay = userMesocycleDays.find(
            day => day.id === previousExercise.userMesocycleDayId,
          );
          const afterUserMesocycleExercises = userMesocycleExercises
            .filter(
              p =>
                p.userMesocycleId === userMesocycleActive.id &&
                p.group === previousExercise.group &&
                p.endTime == null &&
                p.week === previousExercise.week + 1 &&
                p.userMesocycleDayId ===
                  userMesocycleDays.find(
                    p =>
                      p.week === previousExercise.week + 1 &&
                      p.userMesocycleId === previousExercise.userMesocycleId &&
                      p.indexInWeek === previousDay?.indexInWeek,
                  )?.id,
            )
            .sort((a, b) => a.index - b.index);
          const sets = userSetHistoryLogs.filter(p =>
            afterUserMesocycleExercises
              .map(item => {
                return item.id;
              })
              .includes(p.userMesocycleExercisesId),
          );
          const setIds = sets.map(itemSet => {
            return itemSet.id;
          });
          dispatch(deleteSetHistoryMesocycle(setIds));
          if (setIds.length > 0) {
            await updateDatasdb(
              table.userSetHistoryLogs,
              'isDelete = ?, isSaveDB = ? WHERE id = ?',
              setIds.map(item => [1, 0, item]),
            );
            if (netInfo.isConnected && netInfo.isInternetReachable) {
              syncDeletedUserSetHistoryLogs(sets);
            }
          }
        }
        if (check) {
          const userMesocycleDaysAfter = userMesocycleDays.filter(
            p =>
              p.userMesocycleId == userMesocycleActive.id &&
              p.index > userMesocycleDayCurrent.index &&
              p.indexInWeek == userMesocycleDayCurrent.indexInWeek,
          );
          userMesocycleDaysAfter.forEach(async element => {
            const exerciseItemsMD = userMesocycleExercises.filter(
              p => p.userMesocycleDayId == element.id,
            );
            const agoSameGroupMD = exerciseItemsMD
              .filter(p => p.group == groupName)
              .sort((a, b) => b.index - a.index);
            const idUserMesocycleExercisesMD = uuid.v4();
            const newItemUserMesocycleExercisesMD = {
              isSaveDB: false,
              id: idUserMesocycleExercisesMD,
              exerciseId: itemAdd.id,
              userMesocycleDayId: element.id,
              isDelete: false,
              group: groupName,
              date: Date.now(),
              startTime: null,
              endTime: null,
              jointPain: '',
              pumpRating: '',
              workload: '',
              soreness: '',
              week: element.week,
              userMesocycleId: element.userMesocycleId,
              index:
                exerciseItemsMD.length > 0
                  ? exerciseItemsMD.sort((a, b) => b.index - a.index)[0].index +
                    1
                  : 0,
              exerciseName: itemAdd.name,
              indexGroup:
                agoSameGroupMD.length > 0
                  ? agoSameGroupMD[0].userMesocycleDayId === element.id
                    ? agoSameGroupMD[0].indexGroup
                    : agoSameGroupMD[0].indexGroup + 1
                  : 0,
              idSoreness: null,
              isGenerateSets: false,
              bodyWeight: itemAdd.bodyweight || null,
            };
            dispatch(
              addUserMesocycleExercises([newItemUserMesocycleExercisesMD]),
            );
            await insertDataUserMesocycleExercises(
              [newItemUserMesocycleExercisesMD],
              0,
            );
            if (netInfo.isConnected && netInfo.isInternetReachable) {
              syncAddUserMesocycleExercise(
                newItemUserMesocycleExercisesMD,
                userId,
              );
            }
          });
        }
      }
    },
    [
      dispatch,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      userId,
      userMesocycle,
      userMesocycleDayCurrent.id,
      userMesocycleDayCurrent.index,
      userMesocycleDayCurrent.indexInWeek,
      userMesocycleDayCurrent.week,
      userMesocycleDays,
      userMesocycleExercises,
      userSetHistoryLogs,
    ],
  );
  const actionRemoveAndReplace = useCallback(
    async (
      isRemove: boolean,
      repeatAll: boolean,
      itemStartWorkout: ItemStartWorkout,
    ) => {
      let sets: userSetHistoryLogsModel[] = [];
      const activeUserMesocycle = userMesocycle;
      const userMesocycleExercisesActive = userMesocycleExercises.filter(
        p => p.userMesocycleId === itemStartWorkout.userMesocycleId,
      );
      const currentUserMeso = userMesocycleDays.find(
        p => p.id === itemStartWorkout.userMesocycleDayId,
      );
      if (!currentUserMeso) {
        return;
      }
      const userMesocycleDaysAfter = userMesocycleDays
        .filter(
          p =>
            p.indexInWeek === currentUserMeso.indexInWeek &&
            p.userMesocycleId === currentUserMeso.userMesocycleId &&
            p.id !== itemStartWorkout.userMesocycleDayId &&
            p.endTime == null,
        )
        .sort((a, b) => a.index - b.index)[0];

      if (userMesocycleDaysAfter === undefined) {
        return;
      }
      const afterUserMesocycleExercises = userMesocycleExercisesActive.find(
        p =>
          p.group === itemStartWorkout.group &&
          p.endTime == null &&
          p.userMesocycleDayId === userMesocycleDaysAfter.id &&
          p.exerciseId.toString() === itemStartWorkout.exerciseId,
      );
      if (!repeatAll && afterUserMesocycleExercises) {
        let itemCountSet: any[] = [];

        const activeUserSetHistoryLogs = userSetHistoryLogs.filter(
          p =>
            p.userMesocycleExercisesId === itemStartWorkout.id &&
            !p.isDelete &&
            !p.skip,
        );
        itemCountSet.push({
          id: afterUserMesocycleExercises.id,
          countSet:
            userMesocycle.week === userMesocycle.weekReload
              ? 2
              : activeUserSetHistoryLogs.length,
          group: afterUserMesocycleExercises.group,
        });

        const elementUMX = afterUserMesocycleExercises;

        const isPrimary = Array.isArray(userMesocycle.groupProgressions)
          ? userMesocycle.groupProgressions.find(
              (p: {group: string}) => p.group === elementUMX.group,
            ).primary
          : JSON.parse(userMesocycle.groupProgressions).find(
              (p: {group: string}) => p.group === elementUMX.group,
            ).primary;

        const countSet = isPrimary
          ? itemCountSet.find(p => p.id === elementUMX.id).countSet
          : 1;
        let exerciseSets = [];
        for (let i = 0; i < countSet; i++) {
          let ـsetHistory = {
            id: uuid.v4().toString(),
            endTime: null,
            startTime: null,
            weight: activeUserSetHistoryLogs[i]?.weight || '',
            reps: activeUserSetHistoryLogs[i]?.reps || '',
            isSelected: i === 0,
            notes: null,
            injuries: null,
            weightOffer: activeUserSetHistoryLogs[i]?.weightOffer || '',
            repsOffer: activeUserSetHistoryLogs[i]?.repsOffer || '',
            userMesocycleExercisesId: elementUMX.id,
            isSaveDB: false,
            isDelete: false,
            index: i,
            userMesocycleId: elementUMX.userMesocycleId,
            setType: 0,
            skip: false,
            baseWeight: activeUserSetHistoryLogs[i]?.weightOffer || '',
            baseReps: activeUserSetHistoryLogs[i]?.repsOffer || '',
            userId: userId,
            steps: 0,
          };
          exerciseSets.push(ـsetHistory);
        }

        const orderItems = exerciseSets
          .sort(
            (a, b) =>
              Number(b.weight) - Number(a.weight) ||
              Number(b.reps) - Number(a.reps),
          )
          .map((obj, index) => ({...obj, index: index}));
        sets.push(...orderItems);
      }

      const userMesocycleExercisesBefor = userMesocycleExercisesActive
        .filter(
          p =>
            p.group === itemStartWorkout.group &&
            p.endTime != null &&
            p.userMesocycleDayId !== itemStartWorkout.userMesocycleDayId,
        )
        .sort((a, b) => Number(b.endTime) - Number(a.endTime));
      if (userMesocycleExercisesBefor.length > 0) {
        const previousExercise = userMesocycleExercisesBefor[0];
        const previousDay = userMesocycleDays.find(
          day => day.id === previousExercise.userMesocycleDayId,
        );

        const afterUserMesocycleExercisesSameDayAgo =
          userMesocycleExercisesActive
            .filter(
              p =>
                p.group === userMesocycleExercisesBefor[0].group &&
                p.endTime == null &&
                p.week === userMesocycleExercisesBefor[0].week + 1 &&
                p.userMesocycleDayId ===
                  userMesocycleDays.find(
                    p =>
                      p.week === previousExercise.week + 1 &&
                      p.userMesocycleId === previousExercise.userMesocycleId &&
                      p.indexInWeek === previousDay?.indexInWeek,
                  )?.id,
            )
            .sort((a, b) => Number(a.date) - Number(b.date));
        const betweenEx = userMesocycleExercisesActive.filter(
          p =>
            p.group === userMesocycleExercisesBefor[0].group &&
            p.index > userMesocycleExercisesBefor[0].index &&
            p.index < afterUserMesocycleExercisesSameDayAgo[0].index &&
            p.id !== itemStartWorkout.id &&
            p.endTime == null &&
            !p.isDelete,
        );
        if (betweenEx.length === 0) {
          const idExerciseAll = userMesocycleExercises
            .map(p => `'${p.exerciseId}'`)
            .join(',');
          const exerciseAll = await getDatadb(
            `${table.Exercises_All}`,
            `WHERE id IN (${idExerciseAll})`,
          );

          const res = calculationSets(
            activeUserMesocycle,
            userMesocycleExercises,
            userMesocycleDays,
            userSetHistoryLogs,
            userCustomExercises,
            userMesocycleExercisesBefor[0],
            true,
            userId,
            exerciseAll as any,
          );
          if (res) {
            sets = [...sets, ...res];
          }
        }
      }
      if (sets.length > 0) {
        dispatch(addSetHistory(sets));
        addSetsCompleteWorkout(sets, userId);
        const resJsonSets = calculationJsonSets(
          null,
          sets,
          userMesocycleExercises,
          userMesocycleDays,
          userSetHistoryLogs,
        );

        if (Array.isArray(resJsonSets)) {
          dispatch(updateUserMesocycleDays(resJsonSets));
          updateJsonSetsCompleteWorkout(resJsonSets);
        }
      }
    },
    [
      dispatch,
      userCustomExercises,
      userId,
      userMesocycle,
      userMesocycleDays,
      userMesocycleExercises,
      userSetHistoryLogs,
    ],
  );
  const updateSet = useCallback(
    async (id: string) => {
      const userSetHistoryLogsEx = userSetHistoryLogs.filter(
        p => p.userMesocycleExercisesId == id,
      );
      let newItemsSet: userSetHistoryLogsModel[] = [];
      userSetHistoryLogsEx?.forEach(async (element, i) => {
        newItemsSet.push({
          ...element,
          id: element.id,
          endTime: null,
          startTime: null,
          weight: null,
          reps: null,
          isSelected: i === 0,
          notes: null,
          injuries: null,
          weightOffer: null,
          repsOffer: null,
          userMesocycleExercisesId: element.userMesocycleExercisesId,
          isSaveDB: false,
          isDelete: false,
          index: i,
          setType: 0,
          skip: false,
          userId: userId,
          userMesocycleId: element.userMesocycleId,
          baseWeight: null,
          baseReps: null,
        });
      });
      dispatch(updateSetsHistory(newItemsSet));
      await updateDatasdb(
        table.userSetHistoryLogs,
        'endTime = ?, startTime = ?, weight = ?, reps = ?, notes = ?, injuries = ?, weightOffer = ?, repsOffer = ?, isSaveDB = ?, isDelete = ?, "index" = ?, setType = ?, skip = ?, userMesocycleExercisesId = ?, baseWeight = ?, baseReps = ? WHERE id = ?',
        newItemsSet.map(item => [
          null,
          null,
          weight,
          null,
          null,
          null,
          null,
          null,
          0,
          0,
          item.index,
          0,
          0,
          item.userMesocycleExercisesId,
          item.id,
          null,
          null,
        ]),
      );
      if (netInfo.isConnected && netInfo.isInternetReachable) {
        syncAddUserSetHistoryLogs(newItemsSet, userId);
      }
    },
    [
      dispatch,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      userId,
      userSetHistoryLogs,
      weight,
    ],
  );
  const replaceClick = useCallback(
    async ({
      exercise,
      itemReplace,
      repeatAll,
    }: {
      exercise: Exercise;
      itemReplace: ItemStartWorkout | null;
      repeatAll: boolean;
    }) => {
      if (
        userMesocycleExercises.find(
          p =>
            p.exerciseId.toString() === exercise.id &&
            p.userMesocycleDayId === userMesocycleDayCurrent.id &&
            !p.isDelete,
        )
      ) {
        dispatch(
          setAlertMsg({
            aType: 'danger',
            txtResultSave: 'Can’t choose two exercises that are the same',
          }),
        );
      } else {
        const endTime = null;
        const startTime = null;
        const isSaveDB = false;
        const exerciseId = exercise.id;
        const exerciseName = exercise?.name;
        const group = exercise.group;
        const newItemEx = {
          ...itemReplace,
          exerciseId,
          exerciseName,
          isSaveDB,
          endTime,
          startTime,
          group,
          bodyWeight: exercise.bodyweight || null,
        };
        dispatch(updateUserMesocycleExercises(newItemEx));
        await updateDatadb(
          table.userMesocycleExercises,
          'exerciseId = ?, exerciseName = ?, isSaveDB = ?, endTime = ?, startTime = ?, "group" = ? WHERE id = ?',
          [
            exerciseId,
            exerciseName,
            0,
            endTime,
            startTime,
            group,
            newItemEx.id,
          ],
        );
        if (netInfo.isConnected && netInfo.isInternetReachable) {
          syncUserMesocycleExercise(
            {
              exerciseId: exerciseId,
              exerciseName: exerciseName,
              endTime: endTime,
              startTime: startTime,
              group: group,
              bodyWeight: exercise.bodyweight || null,
            },
            newItemEx.id,
            newItemEx,
            userId,
          );
        }
        if (newItemEx && newItemEx.id) {
          updateSet(newItemEx.id);
        }
        if (repeatAll) {
          const afterUserMesocycleDay = userMesocycleDays.filter(
            p =>
              p.week > userMesocycleDayCurrent.week &&
              p.indexInWeek === userMesocycleDayCurrent.indexInWeek &&
              p.userMesocycleId === userMesocycleDayCurrent.userMesocycleId &&
              !p.isDelete,
          );
          afterUserMesocycleDay?.forEach(async element => {
            const exercises = userMesocycleExercises.filter(
              p =>
                p.userMesocycleDayId === element.id &&
                p.userMesocycleId === element.userMesocycleId,
            );
            const dataOther = exercises.find(
              p =>
                p.exerciseId.toString() === itemReplace?.exerciseId &&
                p.group === itemReplace.group,
            );
            if (dataOther) {
              const newItemExAll = {
                ...dataOther,
                exerciseId,
                exerciseName,
                isSaveDB,
                endTime,
                startTime,
                group,
                bodyWeight: exercise.bodyweight || null,
              };
              dispatch(updateUserMesocycleExercises(newItemExAll));
              await updateDatadb(
                table.userMesocycleExercises,
                'exerciseId = ?, exerciseName = ?, isSaveDB = ?, endTime = ?, startTime = ?, "group" = ? WHERE id = ?',
                [
                  exerciseId,
                  exerciseName,
                  0,
                  endTime,
                  startTime,
                  group,
                  newItemExAll.id,
                ],
              );
              if (netInfo.isConnected && netInfo.isInternetReachable) {
                syncUserMesocycleExercise(
                  {
                    exerciseId: exerciseId,
                    exerciseName: exerciseName,
                    endTime: endTime,
                    startTime: startTime,
                    group: group,
                    bodyWeight: exercise.bodyweight || null,
                  },
                  newItemExAll.id,
                  newItemExAll,
                  userId,
                );
              }
            }
          });
        }
        if (itemReplace && group !== itemReplace.group) {
          actionRemoveAndReplace(false, repeatAll, itemReplace);
        }
        /////
        const userMesocycleExercisesBefor = userMesocycleExercises
          .filter(
            p =>
              p.group === group &&
              p.endTime != null &&
              p.userMesocycleDayId !== itemReplace?.userMesocycleDayId &&
              p.userMesocycleId === itemReplace?.userMesocycleId,
          )
          .sort((a, b) => Number(b.endTime) - Number(a.endTime));
        if (userMesocycleExercisesBefor.length > 0) {
          const previousExercise = userMesocycleExercisesBefor[0];
          const previousDay = userMesocycleDays.find(
            day => day.id === previousExercise.userMesocycleDayId,
          );
          const afterUserMesocycleExercises = userMesocycleExercises
            .filter(
              p =>
                p.userMesocycleId === itemReplace?.userMesocycleId &&
                p.group === previousExercise.group &&
                p.endTime == null &&
                p.week === previousExercise.week + 1 &&
                p.id !== newItemEx.id &&
                p.userMesocycleDayId ===
                  userMesocycleDays.find(
                    p =>
                      p.week === previousExercise.week + 1 &&
                      p.userMesocycleId === previousExercise.userMesocycleId &&
                      p.indexInWeek === previousDay?.indexInWeek,
                  )?.id,
            )
            .sort((a, b) => a.index - b.index);
          const sets = userSetHistoryLogs.filter(p =>
            afterUserMesocycleExercises
              .map(item => {
                return item.id;
              })
              .includes(p.userMesocycleExercisesId),
          );
          const setIds = sets.map(itemSet => {
            return itemSet.id;
          });
          dispatch(deleteSetHistoryMesocycle(setIds));
          if (setIds.length > 0) {
            await updateDatasdb(
              table.userSetHistoryLogs,
              'isDelete = ?, isSaveDB = ? WHERE id = ?',
              setIds.map(item => [1, 0, item]),
            );
            if (netInfo.isConnected && netInfo.isInternetReachable) {
              syncDeletedUserSetHistoryLogs(sets);
            }
          }
        }
      }
    },
    [
      actionRemoveAndReplace,
      dispatch,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      updateSet,
      userId,
      userMesocycleDayCurrent.id,
      userMesocycleDayCurrent.indexInWeek,
      userMesocycleDayCurrent.userMesocycleId,
      userMesocycleDayCurrent.week,
      userMesocycleDays,
      userMesocycleExercises,
      userSetHistoryLogs,
    ],
  );
  const clicExercise = useCallback(
    ({
      val,
      type,
      itemEx,
    }: {
      val: string;
      type: string;
      itemEx: ItemStartWorkout | null;
    }) => {
      navigate('MesocycleStack', {
        screen: 'ExerciseRoot',
        params: {
          screen: 'ExerciseScreen',
          params: {
            show: true,
            group: val,
            exist: false,
            selectOneItem: type !== 'add',
            exerciseId: itemEx?.exerciseId,
            showRepeat: true,
            addExercises: (
              dataSelected: (Exercise | userCustomExerciseModel)[],
              check: boolean,
            ) => {
              dataSelected?.forEach(item => {
                if (type === 'add') {
                  addEx(item, check);
                } else {
                  replaceClick({
                    exercise: item,
                    itemReplace: itemEx,
                    repeatAll: check,
                  });
                }
              });
            },
            closeModal: () => {
              setOptions({
                show: false,
                type: '',
              });
            },
          },
        },
      });
      setOptions({
        show: false,
        type: '',
      });
    },
    [addEx, replaceClick],
  );
  const plusWeek = useCallback(async () => {
    const newItemMesocycle = {
      ...userMesocycle,
      weekReload: userMesocycle.weekReload + 1,
    };

    const dataMesocycle = JSON.parse(userMesocycle.jsonData);
    let userMesocycleDayData: userMesocycleDayModel[] = [];
    let userMesocycleExerciseData: userMesocycleExercisesModel[] = [];
    dataMesocycle.userMesocycleDays.forEach(
      (element: userMesocycleDayModel, index: number) => {
        const idUserMesocycleDay = uuid.v4();
        dataMesocycle.userMesocycleExercises
          .filter(
            (p: {userMesocycleDayId: string}) =>
              p.userMesocycleDayId === element.id,
          )
          .forEach(
            (elementEx: userMesocycleExercisesModel, indexEx: number) => {
              const agoSameGroup = userMesocycleExerciseData
                .filter(p => p.group == elementEx.group)
                .sort((a, b) => b.index - a.index);
              userMesocycleExerciseData.push({
                isSaveDB: false,
                id: uuid.v4().toString(),
                exerciseId: elementEx.exerciseId,
                userMesocycleDayId: idUserMesocycleDay.toString(),
                isDelete: false,
                group: elementEx.group,
                date: Date.now().toString(),
                startTime: null,
                endTime: null,
                jointPain: '',
                pumpRating: '',
                workload: '',
                soreness: '',
                week: newItemMesocycle.weekReload,
                userMesocycleId: userMesocycle.id,
                index: indexEx,
                exerciseName: elementEx?.exerciseName,
                indexGroup:
                  agoSameGroup.length > 0
                    ? agoSameGroup[0].userMesocycleDayId === idUserMesocycleDay
                      ? agoSameGroup[0].indexGroup
                      : agoSameGroup[0].indexGroup + 1
                    : 0,
                idSoreness: '',
                userId: userId,
                isGenerateSets: false,
              });
            },
          );
        const jsonData = {
          userMesocycleDays: [],
          userMesocycleExercises: userMesocycleExerciseData
            .filter(
              p =>
                newItemMesocycle.weekReload &&
                p.userMesocycleDayId === idUserMesocycleDay,
            )
            .map(p => ({
              exerciseId: p.exerciseId,
              exerciseName: p.exerciseName,
              group: p.group,
              userMesocycleDayId: idUserMesocycleDay,
            })),
        };
        userMesocycleDayData.push({
          isSaveDB: 0,
          id: uuid.v4().toString(),
          userMesocycleId: userMesocycle.id,
          day: element.day,
          isDelete: 0,
          startTime: '',
          endTime: '',
          date: Date.now().toString(),
          index: userMesocycleDays.length + index,
          week: newItemMesocycle.weekReload,
          indexInWeek: index,
          jsonSets: JSON.stringify(jsonData),
          userId: userId,
          start: 0,
        });
      },
    );
    dispatch(addAndUpdateUserMesocycle(newItemMesocycle));
    await updateDatadb(
      table.userMesocycle,
      'weekReload = ?, isSaveDB = ? WHERE id = ?',
      [newItemMesocycle.weekReload, 0, userMesocycle.id],
    );
    if (netInfo.isConnected && netInfo.isInternetReachable) {
      syncUserMesocycle(
        {
          weekReload: newItemMesocycle.weekReload,
        },
        userMesocycle.id,
      );
    }
    if (userMesocycleDayData.length > 0) {
      dispatch(addUserMesocycleDays(userMesocycleDayData));
      await insertDataUserMesocycleDays(userMesocycleDayData, 0);
    }
    if (userMesocycleExerciseData.length > 0) {
      dispatch(addUserMesocycleExercises(userMesocycleExerciseData));
      await insertDataUserMesocycleExercises(userMesocycleExerciseData, 0);
    }
    if (netInfo.isConnected && netInfo.isInternetReachable) {
      syncAllData();
    }
  }, [
    dispatch,
    netInfo.isConnected,
    netInfo.isInternetReachable,
    userId,
    userMesocycle,
    userMesocycleDays.length,
  ]);
  const minusWeek = useCallback(async () => {
    const newItemMesocycle = {
      ...userMesocycle,
      weekReload: userMesocycle.weekReload - 1,
    };
    dispatch(addAndUpdateUserMesocycle(newItemMesocycle));
    await updateDatadb(
      table.userMesocycle,
      'weekReload = ?, isSaveDB = ? WHERE id = ?',
      [newItemMesocycle.weekReload, 0, userMesocycle.id],
    );
    if (netInfo.isConnected && netInfo.isInternetReachable) {
      syncUserMesocycle(
        {
          weekReload: newItemMesocycle.weekReload,
        },
        userMesocycle.id,
      );
    }

    const idsUserMesocycleDays = userMesocycleDays
      .filter(p => p.week === userMesocycle.weekReload)
      .map(p => {
        return p.id;
      });
    const idsUserMesocycleExercises = userMesocycleExercises
      .filter(p => p.week === userMesocycle.weekReload)
      .map(p => {
        return p.id;
      });
    if (idsUserMesocycleDays.length > 0) {
      dispatch(deleteUserMesocycleDays(idsUserMesocycleDays));
      await updateDatasdb(
        table.userMesocycleDays,
        'isDelete = ?, isSaveDB = ? WHERE id = ?',
        idsUserMesocycleDays.map(item => [1, 0, item]),
      );
    }
    if (idsUserMesocycleExercises.length > 0) {
      dispatch(
        deleteUserMesocycleExercises(
          userMesocycleExercises.filter(
            p => p.week == userMesocycle.weekReload,
          ),
        ),
      );
      await updateDatasdb(
        table.userMesocycleExercises,
        'isDelete = ?, isSaveDB = ? WHERE id = ?',
        idsUserMesocycleExercises.map(item => [1, 0, item]),
      );
    }
    if (netInfo.isConnected && netInfo.isInternetReachable) {
      syncAllData();
    }
  }, [
    dispatch,
    netInfo.isConnected,
    netInfo.isInternetReachable,
    userMesocycle,
    userMesocycleDays,
    userMesocycleExercises,
  ]);
  const getHeaderTitle = useCallback(() => {
    return userMesocycleDayCurrent?.day === 'Not Lable' ||
      userMesocycleDayCurrent?.day === 'No Label'
      ? `Week ${userMesocycleDayCurrent?.week} - Day ${
          userMesocycleDayCurrent?.indexInWeek + 1
        }`
      : `Week ${userMesocycleDayCurrent?.week} - Day ${
          userMesocycleDayCurrent?.indexInWeek + 1
        } - ${userMesocycleDayCurrent?.day}`;
  }, [
    userMesocycleDayCurrent?.day,
    userMesocycleDayCurrent?.indexInWeek,
    userMesocycleDayCurrent?.week,
  ]);
  const checkComplateWorkout = useMemo(() => {
    const isComplateExercise =
      loaded &&
      !data.find(p => p.endTime == null) &&
      userMesocycleDayCurrent?.endTime == null;
    const itemsEx = userMesocycleExercises.filter(
      p =>
        p.userMesocycleDayId === userMesocycleDayCurrent.id &&
        p.endTime != null &&
        !p.isDelete,
    );
    let feedbackEx: any[] = [];
    itemsEx?.forEach(element => {
      // const allSets = userSetHistoryLogs
      //   .filter(p => p.userMesocycleExercisesId === element.id && !p.isDelete)
      //   .sort((a, b) => (a.index || 0) - (b.index || 0));
      const res = checkShowFeedback(
        element,
        userMesocycleDayCurrent,
        userMesocycleExercises,
        userSetHistoryLogs,
      );

      if (res && res?.type.length > 0) {
        feedbackEx.push({
          ...res,
          exerciseId: element.exerciseId,
          userMesocycleDayId: element.userMesocycleDayId,
        });
      }
    });
    setFeedbackExercise(feedbackEx);
    return isComplateExercise;
  }, [
    data,
    loaded,
    userMesocycleDayCurrent,
    userMesocycleExercises,
    userSetHistoryLogs,
  ]);
  const updateExerciseIndexes = useCallback(
    async (repeatAll: boolean) => {
      const newExercises = [...data];
      if (
        move.dragIndex !== null &&
        move.dropIndex !== null &&
        move.dragIndex !== undefined &&
        move.dropIndex !== undefined
      ) {
        const draggedItem = newExercises[move.dragIndex];
        newExercises.splice(move.dragIndex, 1);
        newExercises.splice(move.dropIndex, 0, draggedItem);
      }
      setData(newExercises);

      const updatedExercises = newExercises.map((item, index) => ({
        ...item,
        index: index,
        isSaveDB: false,
      }));

      await updateDatasdb(
        table.userMesocycleExercises,
        '"index" = ?, isSaveDB = ? WHERE id = ?',
        updatedExercises.map(async exercise => [
          exercise.index,
          0,
          exercise.id,
        ]),
      );

      dispatch(updateUserMesocycleExercisesItems(updatedExercises));

      if (netInfo.isConnected && netInfo.isInternetReachable) {
        updatedExercises.forEach(item => {
          const itemEx = {
            id: item.id,
            exerciseId: item.exerciseId,
            userMesocycleDayId: item.userMesocycleDayId,
            isSaveDB: item.isSaveDB,
            isDelete: false,
            group: item.group,
            date: item.date,
            startTime: item.startTime,
            endTime: item.endTime,
            jointPain: item.jointPain,
            pumpRating: item.pumpRating,
            workload: item.workload,
            soreness: item.soreness,
            week: item.week,
            userMesocycleId: item.userMesocycleId,
            index: item.index,
            exerciseName: item.name,
            indexGroup: item.indexGroup,
            idSoreness: item.idSoreness,
            userId: userId,
            isGenerateSets: item.isGenerateSets,
            comment: item.comment || '',
          };
          syncUserMesocycleExercise(
            {index: item.index},
            item.id,
            itemEx,
            // {...item, isDelete: false, exerciseName: item.name},
            userId,
          );
        });
      }
      if (repeatAll) {
        const currentUserMesocycleDay = userMesocycleDays.find(
          p => p.id === move.item.userMesocycleDayId,
        );
        const afterUserMesocycleDay = userMesocycleDays.filter(
          p =>
            currentUserMesocycleDay &&
            p.week > currentUserMesocycleDay.week &&
            p.indexInWeek === currentUserMesocycleDay.indexInWeek &&
            p.userMesocycleId === currentUserMesocycleDay.userMesocycleId &&
            !p.isDelete,
        );
        const newUserMesocycleExercises: userMesocycleExercisesModel[] = [];
        afterUserMesocycleDay?.forEach(async element => {
          const exercises = userMesocycleExercises.filter(
            p =>
              p.userMesocycleDayId === element.id &&
              p.userMesocycleId === element.userMesocycleId,
          );
          exercises.forEach(async exercise => {
            const itemEx = updatedExercises.find(
              p =>
                p.group === exercise.group &&
                p.exerciseId === exercise.exerciseId,
            );
            newUserMesocycleExercises.push({
              ...exercise,
              index: itemEx?.index ?? exercise.index,
              isSaveDB: false,
            });
          });
        });
        dispatch(updateUserMesocycleExercisesItems(newUserMesocycleExercises));
        if (newUserMesocycleExercises.length > 0) {
          if (netInfo.isConnected && netInfo.isInternetReachable) {
            syncAddUserMesocycleExercises(newUserMesocycleExercises, userId);
          }
        }
      }
      setMove({
        show: false,
        item: null,
        type: '',
        dropIndex: null,
        dragIndex: null,
      });
      setDraggingIndex(null);
      setExerciseIdMove(null);
      setDropZoneIndex(null);
    },
    [
      data,
      dispatch,
      move.dragIndex,
      move.dropIndex,
      move.item?.userMesocycleDayId,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      userId,
      userMesocycleDays,
      userMesocycleExercises,
    ],
  );
  const moveClick = useCallback(
    (repeat: boolean) => {
      updateExerciseIndexes(repeat);
    },
    [updateExerciseIndexes],
  );

  const handleDragStart = useCallback((index: number) => {
    setDraggingIndex(index);
  }, []);

  const handleDragDrop = useCallback(
    (dragIndex: number, dropIndex: number) => {
      if (dragIndex === dropIndex) {
        return;
      }

      const userMesocycleExercise = userMesocycleExercises.find(
        p => p.id === exerciseIdMove,
      );
      if (userMesocycleExercise) {
        setMove({
          show: true,
          item: userMesocycleExercise,
          type: 'rearrange',
          dropIndex: dropIndex,
          dragIndex: dragIndex,
        });
      }
    },
    [exerciseIdMove, userMesocycleExercises],
  );
  const cancelMoveExe = useCallback(() => {
    setMove({
      show: false,
      item: null,
      type: '',
      dropIndex: null,
      dragIndex: null,
    });
    setDraggingIndex(null);
    setExerciseIdMove(null);
    setDropZoneIndex(null);
    setExerciseIdMove(null);
    setCancelMove(true);
  }, []);
  return {
    userMesocycleDayCurrent,
    setShowModalCalender,
    loaded,
    data,
    activeExercise,
    clicExercise,
    setMove,
    setIsBlur,
    clickCompleteWorkout,
    activeUserMesocycleDays,
    rootSetAndRepsScreen,
    options,
    setOptions,
    move,
    showMesocycleDone,
    showModalCalender,
    isBlur,
    doneMesocycle,
    userMesocycle,
    changeUserMesocycleDay,
    userMesocycleDays,
    userMesocycleExercises,
    plusWeek,
    minusWeek,
    getHeaderTitle,
    checkComplateWorkout,
    feedbackExercise,
    moveClick,
    exerciseIdMove,
    draggingIndex,
    handleDragDrop,
    handleDragStart,
    setExerciseIdMove,
    setDropZoneIndex,
    dropZoneIndex,
    cancelMoveExe,
    setDraggingIndex,
  };
};
export const useDismissWorkout = (itemId: string, close: () => void) => {
  const dispatch = useDispatch();
  const netInfo = useNetInfo();

  const userMesocycleExercises = useSelector(
    (state: RootState) => state.userMesocycleExercises.value,
  );
  const userMesocycleDays = useSelector(
    (state: RootState) => state.userMesocycleDays.value,
  );
  const userSetHistoryLogs = useSelector(
    (state: RootState) => state.userSetHistoryLogs.value,
  );
  const userMesocycle = useSelector(
    (state: RootState) => state.userMesocycle.value,
  );
  const userCustomExercises = useSelector(
    (state: RootState) => state.userCustomExercise.value,
  );
  const {userId} = useSelector((state: RootState) => state.user.value);

  const dismissEx = useCallback(async () => {
    const activeUserMesocycleDay = userMesocycleDays.find(p => p.id === itemId);
    const exercisesActiveDay = userMesocycleExercises.filter(
      p => p.userMesocycleDayId === activeUserMesocycleDay?.id && !p.isDelete,
    );
    const startTime = null;
    const isSaveDB = false;
    const start = false;

    const newItem = {
      ...activeUserMesocycleDay,
      startTime,
      isSaveDB,
      start,
    };
    dispatch(updateUserMesocycleDay(newItem));

    await updateDatadb(
      table.userMesocycleDays,
      'startTime = ? , isSaveDB = ? , start = ? WHERE id = ?',
      [startTime, 0, start, newItem.id],
    );
    if (netInfo.isConnected && netInfo.isInternetReachable) {
      syncUserMesocycleDay({startTime: startTime, start: start}, newItem.id);
    }
    const userMesocycleDaysAfter = userMesocycleDays.filter(
      o =>
        o.userMesocycleId === activeUserMesocycleDay?.userMesocycleId &&
        o.indexInWeek === activeUserMesocycleDay?.indexInWeek &&
        o.index >= activeUserMesocycleDay?.index,
    );
    let ItemMDArray: userMesocycleDayModel[] = [];
    const newItemsSet: userSetHistoryLogsModel[] = [];
    const newItemsExercise: userMesocycleExercisesModel[] = [];
    const prevItemsSet: userSetHistoryLogsModel[] = [];
    const prevItemsExercise: userMesocycleExercisesModel[] = [];
    userMesocycleDaysAfter.forEach(async element => {
      const exercises = userMesocycleExercises.filter(
        p => p.userMesocycleDayId === element.id && !p.isDelete,
      );
      const exerciseIds = exercises.map(item => {
        return item.id;
      });
      const sets = userSetHistoryLogs.filter(p =>
        exerciseIds.includes(p.userMesocycleExercisesId),
      );

      const dataJson = JSON.parse(element.jsonSets);
      const setsItems = element.id === itemId ? dataJson.sets : [];
      const exercisesItems = dataJson.exercises;
      prevItemsSet.push(...sets);
      prevItemsExercise.push(...exercises);

      const isDelete = 0;
      const isGenerateSets = true;
      const newItemsSetJson: userSetHistoryLogsModel[] = [];
      const newItemsExerciseJosn: userMesocycleExercisesModel[] = [];
      exercisesItems.forEach(elementExercise => {
        let id = uuid.v4();
        const userMesocycleId = activeUserMesocycleDay?.userMesocycleId;
        const userMesocycleDayId = element.id;
        newItemsExercise.push({
          ...elementExercise,
          id,
          userMesocycleId,
          userMesocycleDayId,
          isDelete,
          isSaveDB,
          userId,
          isGenerateSets,
        });
        newItemsExerciseJosn.push({
          ...elementExercise,
          id,
          userMesocycleId,
          userMesocycleDayId,
          isDelete,
          isSaveDB,
          userId,
          isGenerateSets,
        });
        const userMesocycleExercisesId = id;
        if (element.id === itemId) {
          setsItems
            .filter(
              (p: {userMesocycleExercisesId: any; isDelete: any}) =>
                p.userMesocycleExercisesId === elementExercise.id &&
                !p.isDelete,
            )
            .forEach(elementSet => {
              id = uuid.v4();
              newItemsSet.push({
                ...elementSet,
                userId,
                id,
                userMesocycleId,
                userMesocycleExercisesId,
                isDelete,
                isSaveDB,
              });
              newItemsSetJson.push({
                ...elementSet,
                userId,
                id,
                userMesocycleId,
                userMesocycleExercisesId,
                isDelete,
                isSaveDB,
              });
            });
        }
      });

      const jsonData = JSON.stringify({
        sets: newItemsSetJson,
        exercises: newItemsExerciseJosn,
      });

      const newItemMD = {
        ...element,
        isSaveDB: 0,
        jsonSets: jsonData,
        start: 0,
        startTime: '',
      };
      ItemMDArray.push(newItemMD);
    });

    dispatch(deleteUserMesocycleExercises(prevItemsExercise));
    dispatch(deleteUserSetHistory(prevItemsSet));
    const exerciseIds = prevItemsExercise.map(item => {
      return item.id;
    });
    const setsIds = prevItemsSet.map(item => {
      return item.id;
    });
    if (exerciseIds.length > 0) {
      await updateDatasdb(
        table.userMesocycleExercises,
        'isDelete = ?, isSaveDB = ? WHERE id = ?',
        exerciseIds.map(item => [1, 0, item]),
      );
      syncDeletedUserMesocycleExercises(prevItemsExercise);
    }
    if (setsIds.length > 0) {
      await updateDatasdb(
        table.userSetHistoryLogs,
        'isDelete = ?, isSaveDB = ? WHERE id = ?',
        setsIds.map(item => [1, 0, item]),
      );
      syncDeletedUserSetHistoryLogs(prevItemsSet);
    }
    if (newItemsExercise.length > 0) {
      dispatch(addUserMesocycleExercises(newItemsExercise));
      await insertDataUserMesocycleExercises(newItemsExercise, 0);
      if (netInfo.isConnected && netInfo.isInternetReachable) {
        syncAddUserMesocycleExercises(newItemsExercise, userId);
      }
    }
    if (newItemsSet.length > 0) {
      dispatch(addSetHistory(newItemsSet));
      await insertDataUserSetHistoryLogs(newItemsSet, 0);
      if (netInfo.isConnected && netInfo.isInternetReachable) {
        syncAddUserSetHistoryLogs(newItemsSet, userId);
      }
    }
    dispatch(updateUserMesocycleDays(ItemMDArray));
    updateJsonSetsCompleteWorkout(ItemMDArray);

    const dataJsonActiveDay =
      activeUserMesocycleDay && JSON.parse(activeUserMesocycleDay.jsonSets);

    const exercisesItemsActiveDay = dataJsonActiveDay.exercises;
    exercisesItemsActiveDay.forEach(async element => {
      const beforExSameGroup = userMesocycleExercises
        .filter(
          p =>
            p.userMesocycleId === activeUserMesocycleDay?.userMesocycleId &&
            p.group === element.group &&
            p.endTime != null &&
            !p.isDelete,
        )
        .sort((a, b) => Number(b.endTime) - Number(a.endTime));
      if (beforExSameGroup.length > 0) {
        const previousExerciseSameGroup = beforExSameGroup[0];
        const previousDay = userMesocycleDays.find(
          p => p.id === previousExerciseSameGroup.userMesocycleDayId,
        );
        const afterUserMesocycleExercisesSameDayAgo = userMesocycleExercises
          .filter(
            p =>
              p.userMesocycleId === activeUserMesocycleDay?.userMesocycleId &&
              p.group === beforExSameGroup[0].group &&
              p.endTime == null &&
              p.week === beforExSameGroup[0].week + 1 &&
              p.userMesocycleDayId ===
                userMesocycleDays.find(
                  p =>
                    p.week === previousExerciseSameGroup.week + 1 &&
                    p.userMesocycleId ==
                      previousExerciseSameGroup.userMesocycleId &&
                    p.indexInWeek == previousDay?.indexInWeek,
                )?.id,
          )
          .sort((a, b) => Number(a.date) - Number(b.date));
        const betweenEx = userMesocycleExercises
          .filter(
            p =>
              p.userMesocycleId === activeUserMesocycleDay?.userMesocycleId &&
              p.group === beforExSameGroup[0].group &&
              p.id !== element.id &&
              p.endTime == null &&
              !p.isDelete,
          )
          .sort((a, b) => Number(a.date) - Number(b.date));
        if (
          betweenEx.length === 0 ||
          (afterUserMesocycleExercisesSameDayAgo.length > 0 &&
            betweenEx[0].id === afterUserMesocycleExercisesSameDayAgo[0].id)
        ) {
          const setItems = userSetHistoryLogs.filter(
            p =>
              p.userMesocycleExercisesId ===
              afterUserMesocycleExercisesSameDayAgo[0].id,
          );
          setItems.forEach(item => {
            item.isDelete = true;
            item.isSaveDB = false;
          });
          const setIds = setItems.map(p => p.id);
          dispatch(deleteUserSetHistory(setItems));
          if (setIds.length > 0) {
            await updateDatasdb(
              table.userSetHistoryLogs,
              'isDelete = ?, isSaveDB = ? WHERE id = ?',
              setIds.map(item => [1, 0, item]),
            );
            if (netInfo.isConnected && netInfo.isInternetReachable) {
              syncDeletedUserSetHistoryLogs(setItems);
            }
          }
        }
      }
    });
    const itemExAdd = exercisesActiveDay.filter(
      p =>
        !exercisesItemsActiveDay
          .map(item => {
            return item.group;
          })
          .includes(p.group),
    );
    itemExAdd.forEach(async element => {
      const beforExSameGroup = userMesocycleExercises
        .filter(
          p =>
            p.userMesocycleId === activeUserMesocycleDay?.userMesocycleId &&
            p.group === element.group &&
            !p.isDelete &&
            p.endTime != null,
        )
        .sort((a, b) => Number(b.endTime) - Number(a.endTime));
      if (beforExSameGroup.length > 0) {
        const previousExerciseSameGroup = beforExSameGroup[0];
        const previousDay = userMesocycleDays.find(
          p => p.id === previousExerciseSameGroup.userMesocycleDayId,
        );

        const afterUserMesocycleExercisesSameDayAgo = userMesocycleExercises
          .filter(
            p =>
              p.userMesocycleId === activeUserMesocycleDay?.userMesocycleId &&
              p.group === previousExerciseSameGroup.group &&
              p.endTime == null &&
              p.week === previousExerciseSameGroup.week + 1 &&
              p.userMesocycleDayId ===
                userMesocycleDays.find(
                  p =>
                    p.week === previousExerciseSameGroup.week + 1 &&
                    p.userMesocycleId ==
                      previousExerciseSameGroup.userMesocycleId &&
                    p.indexInWeek == previousDay?.indexInWeek,
                )?.id,
          )
          .sort((a, b) => Number(a.date) - Number(b.date));
        const betweenEx = userMesocycleExercises
          .filter(
            p =>
              p.userMesocycleId === activeUserMesocycleDay?.userMesocycleId &&
              p.group === beforExSameGroup[0].group &&
              p.id !== element.id &&
              p.endTime == null &&
              !p.isDelete,
          )
          .sort((a, b) => Number(a.date) - Number(b.date));
        if (
          (betweenEx.length === 0 ||
            (afterUserMesocycleExercisesSameDayAgo.length > 0 &&
              betweenEx[0].id ===
                afterUserMesocycleExercisesSameDayAgo[0].id)) &&
          userMesocycle
        ) {
          // const res = await calculationSets(beforExSameGroup[0], false);
          const idExerciseAll = userMesocycleExercises
            .map(p => `'${p.exerciseId}'`)
            .join(',');
          const exerciseAll = await getDatadb(
            `${table.Exercises_All}`,
            `WHERE id IN (${idExerciseAll})`,
          );

          const res = calculationSets(
            userMesocycle,
            userMesocycleExercises,
            userMesocycleDays,
            userSetHistoryLogs,
            userCustomExercises,
            beforExSameGroup[0],
            true,
            userId,
            exerciseAll as any,
          );

          if (res && res.length > 0) {
            // dispatch(addSetHistory(res));
            // await insertDataUserSetHistoryLogs(res, 0);
            dispatch(addSetHistory(res));
            addSetsCompleteWorkout(res, userId);
            const resJsonSets = calculationJsonSets(
              null,
              res,
              userMesocycleExercises,
              userMesocycleDays,
              userSetHistoryLogs,
            );

            if (Array.isArray(resJsonSets)) {
              dispatch(updateUserMesocycleDays(resJsonSets));
              updateJsonSetsCompleteWorkout(resJsonSets);
            }
          }
        }
      }
    });

    if (netInfo.isConnected && netInfo.isInternetReachable) {
      syncAllData();
    }
    setTimeout(() => {
      navigate('HomeStack', {
        screen: 'HomeRoot',
        params: {
          screen: 'HomeScreen',
        },
      });
    }, 500);

    close();
  }, [
    close,
    dispatch,
    itemId,
    netInfo.isConnected,
    netInfo.isInternetReachable,
    userCustomExercises,
    userId,
    userMesocycle,
    userMesocycleDays,
    userMesocycleExercises,
    userSetHistoryLogs,
  ]);
  return {dismissEx};
};
export const useMesocycleStatus = (userMesocycleId: string) => {
  const [showMuscleGroup, setShowMuscleGroup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeUserMesocycle, setActiveUserMesocycle] =
    useState<userMesocycleModel>();
  const [activeUserMesocycleDays, setActiveUserMesocycleDays] = useState<
    userMesocycleDayModel[]
  >([]);
  const [activeUserMesocycleExercises, setActiveUserMesocycleExercises] =
    useState<userMesocycleExercisesModel[]>([]);

  const userMesocycleExercises = useSelector(
    (state: any) => state.userMesocycleExercises.value,
  );
  const userMesocycleDays = useSelector(
    (state: any) => state.userMesocycleDays.value,
  );

  const userMesocycle = useSelector((state: any) => state.userMesocycle.value);
  const handleData = useCallback(async () => {
    if (userMesocycle.id !== userMesocycleId) {
      const dataUME = await getDatadb(
        table.userMesocycleExercises,
        `WHERE userMesocycleId = '${userMesocycleId}'`,
      );
      if (Array.isArray(dataUME) && dataUME.length > 0) {
        setActiveUserMesocycleExercises(dataUME);
      }
      const dataUMD = await getDatadb(
        table.userMesocycleDays,
        `WHERE userMesocycleId = '${userMesocycleId}'`,
      );
      if (Array.isArray(dataUMD) && dataUMD.length > 0) {
        setActiveUserMesocycleDays(dataUMD);
      }

      const dataUM = await getDatadb(
        table.userMesocycle,
        `WHERE id = '${userMesocycleId}'`,
      );
      if (Array.isArray(dataUM) && dataUM.length > 0) {
        setActiveUserMesocycle(dataUM[0]);
      }
    } else {
      setActiveUserMesocycle(userMesocycle);
      setActiveUserMesocycleDays(userMesocycleDays);
      setActiveUserMesocycleExercises(userMesocycleExercises);
    }
    setLoading(false);
  }, [
    userMesocycle,
    userMesocycleDays,
    userMesocycleExercises,
    userMesocycleId,
  ]);
  useEffect(() => {
    setLoading(true);
    handleData();
  }, [handleData]);
  return {
    showMuscleGroup,
    setShowMuscleGroup,
    loading,
    activeUserMesocycle,
    activeUserMesocycleDays,
    activeUserMesocycleExercises,
  };
};
export const useMesocycleCalender = (userMesocycle: userMesocycleModel) => {
  const dispatch = useDispatch();
  const [showModalMinusWeek, setShowModalMinusWeek] = useState(false);
  const userMesocycleDays = useSelector(
    (state: RootState) => state.userMesocycleDays.value,
  );
  const handlePlusWeek = useCallback(
    (plusWeekFn?: () => void) => {
      const userMesocycleDayCurrent = userMesocycleDays.find(
        p =>
          p.userMesocycleId === userMesocycle.id &&
          p.week === userMesocycle.weekReload,
      );
      if (
        (userMesocycle.weekReload - userMesocycle.startWeek <= 1 &&
          userMesocycleDayCurrent?.start) ||
        userMesocycle.weekReload >= 8
      ) {
        dispatch(
          setAlertMsg({
            aType: 'warning',
            txtResultSave:
              'To add a week you must have no more than 8 weeks and an unstarted deload week',
          }),
        );
        return;
      }
      userMesocycle.weekReload < 8 && plusWeekFn?.();
    },
    [
      dispatch,
      userMesocycle?.id,
      userMesocycle?.startWeek,
      userMesocycle?.weekReload,
      userMesocycleDays,
    ],
  );

  const handleMinusWeek = useCallback(() => {
    const userMesocycleDayCurrent = userMesocycleDays.find(
      p =>
        p.userMesocycleId === userMesocycle.id &&
        p.week === userMesocycle.weekReload,
    );
    if (
      (userMesocycle.weekReload - userMesocycle.startWeek <= 1 &&
        userMesocycleDayCurrent?.start) ||
      userMesocycle.weekReload <= 4
    ) {
      dispatch(
        setAlertMsg({
          aType: 'warning',
          txtResultSave:
            'To remove a week you must have at least 4 weeks and on unstarted accumulation week',
        }),
      );
      return;
    }
    setShowModalMinusWeek(true);
  }, [
    userMesocycleDays,
    userMesocycle?.weekReload,
    userMesocycle?.startWeek,
    userMesocycle?.id,
    dispatch,
  ]);

  return {
    handlePlusWeek,
    handleMinusWeek,
    showModalMinusWeek,
    setShowModalMinusWeek,
  };
};
export const useOptionsExercise = (item, type, data, close) => {
  const netInfo = useNetInfo();
  const {userId, weight} = useSelector((state: any) => state.user.value);
  const dispatch = useDispatch();

  const userMesocycleExercises = useSelector(
    (state: RootState) => state.userMesocycleExercises.value,
  );
  const userMesocycleDays = useSelector(
    (state: RootState) => state.userMesocycleDays.value,
  );
  const userSetHistoryLogs = useSelector(
    (state: RootState) => state.userSetHistoryLogs.value,
  );
  const userMesocycle = useSelector(
    (state: RootState) => state?.userMesocycle?.value,
  );
  const userCustomExercises = useSelector(
    (state: RootState) => state.userCustomExercise.value,
  );

  const actionRemoveAndReplace = useCallback(
    async (
      isRemove: boolean,
      repeatAll: boolean,
      itemStartWorkout: ItemStartWorkout,
    ) => {
      let sets: userSetHistoryLogsModel[] = [];
      const userMesocycleExercisesActive = userMesocycleExercises.filter(
        p => p.userMesocycleId == item.userMesocycleId,
      );
      const currentUserMeso = userMesocycleDays.find(
        p => p.id === itemStartWorkout.userMesocycleDayId,
      );
      const userMesocycleDaysAfter = userMesocycleDays
        .filter(
          p =>
            p.indexInWeek === currentUserMeso?.indexInWeek &&
            p.userMesocycleId === currentUserMeso?.userMesocycleId &&
            p.id !== itemStartWorkout.userMesocycleDayId &&
            p.endTime == null,
        )
        .sort((a, b) => a.index - b.index)[0];

      if (userMesocycleDaysAfter === undefined) {
        return;
      }
      const afterUserMesocycleExercises = userMesocycleExercisesActive.find(
        p =>
          p.group === itemStartWorkout.group &&
          p.endTime == null &&
          p.userMesocycleDayId === userMesocycleDaysAfter.id &&
          p.exerciseId.toString() === itemStartWorkout.exerciseId,
      );
      if (!repeatAll && afterUserMesocycleExercises) {
        let itemCountSet: any[] = [];

        const activeUserSetHistoryLogs = userSetHistoryLogs.filter(
          p =>
            p.userMesocycleExercisesId === itemStartWorkout.id &&
            !p.isDelete &&
            !p.skip,
        );
        itemCountSet.push({
          id: afterUserMesocycleExercises.id,
          countSet:
            userMesocycle?.startWeek === userMesocycle?.weekReload
              ? 2
              : activeUserSetHistoryLogs.length,
          group: afterUserMesocycleExercises.group,
        });

        const elementUMX = afterUserMesocycleExercises;

        const isPrimary = Array.isArray(userMesocycle?.groupProgressions)
          ? userMesocycle.groupProgressions.find(
              p => p.group === elementUMX.group,
            ).primary
          : userMesocycle?.groupProgressions &&
            JSON.parse(userMesocycle?.groupProgressions).find(
              (p: {group: string}) => p.group === elementUMX.group,
            ).primary;

        const countSet = isPrimary
          ? itemCountSet.find(p => p.id === elementUMX.id).countSet
          : 1;
        let exerciseSets = [];
        for (let i = 0; i < countSet; i++) {
          let ـsetHistory = {
            id: uuid.v4(),
            endTime: null,
            startTime: null,
            weight: activeUserSetHistoryLogs[i]?.weight || '',
            reps: activeUserSetHistoryLogs[i]?.reps || '',
            isSelected: i == 0,
            notes: null,
            injuries: null,
            weightOffer: activeUserSetHistoryLogs[i]?.weightOffer || '',
            repsOffer: activeUserSetHistoryLogs[i]?.repsOffer || '',
            userMesocycleExercisesId: elementUMX.id,
            isSaveDB: false,
            isDelete: false,
            index: i,
            userMesocycleId: elementUMX.userMesocycleId,
            setType: 0,
            skip: false,
            userId: userId,
            baseWeight: activeUserSetHistoryLogs[i]?.weightOffer || '',
            baseReps: activeUserSetHistoryLogs[i]?.repsOffer || '',
          };
          exerciseSets.push(ـsetHistory);
        }

        const orderItems = exerciseSets
          .sort(
            (a, b) =>
              Number(b.weight) - Number(a.weight) ||
              Number(b.reps) - Number(a.reps),
          )
          .map((obj, index) => ({...obj, index: index}));
        sets.push(...orderItems);
      }

      const userMesocycleExercisesBefor = userMesocycleExercisesActive
        .filter(
          p =>
            p.group === itemStartWorkout.group &&
            p.endTime != null &&
            p.userMesocycleDayId !== itemStartWorkout.userMesocycleDayId,
        )
        .sort((a, b) => Number(b.endTime) - Number(a.endTime));
      if (userMesocycleExercisesBefor.length > 0) {
        const previousExercise = userMesocycleExercisesBefor[0];
        const previousDay = userMesocycleDays.find(
          p => p.id === previousExercise.userMesocycleDayId,
        );

        const afterUserMesocycleExercisesSameDayAgo =
          userMesocycleExercisesActive
            .filter(
              p =>
                p.group === previousExercise.group &&
                p.endTime == null &&
                p.week === previousExercise.week + 1 &&
                p.userMesocycleDayId ===
                  userMesocycleDays.find(
                    p =>
                      p.week === previousExercise.week + 1 &&
                      p.userMesocycleId == previousExercise.userMesocycleId &&
                      p.indexInWeek == previousDay?.indexInWeek,
                  )?.id,
            )
            .sort((a, b) => Number(a.date) - Number(b.date));
        const betweenEx = userMesocycleExercisesActive.filter(
          p =>
            p.group === userMesocycleExercisesBefor[0].group &&
            p.index > userMesocycleExercisesBefor[0].index &&
            p.index < afterUserMesocycleExercisesSameDayAgo[0].index &&
            p.id !== itemStartWorkout.id &&
            p.endTime == null &&
            !p.isDelete,
        );
        const idExerciseAll = userMesocycleExercises
          .map(p => `'${p.exerciseId}'`)
          .join(',');
        const exerciseAll = await getDatadb(
          `${table.Exercises_All}`,
          `WHERE id IN (${idExerciseAll})`,
        );
        if (betweenEx.length === 0 && userMesocycle) {
          const res = calculationSets(
            userMesocycle,
            userMesocycleExercises,
            userMesocycleDays,
            userSetHistoryLogs,
            userCustomExercises,
            userMesocycleExercisesBefor[0],
            true,
            userId,
            exerciseAll as any,
          );
          if (res && res.length > 0) {
            sets = [...sets, ...res];
          }
        }
      }
      if (sets.length > 0) {
        dispatch(addSetHistory(sets));
        addSetsCompleteWorkout(sets, userId);
        const resJsonSets = calculationJsonSets(
          null,
          sets,
          userMesocycleExercises,
          userMesocycleDays,
          userSetHistoryLogs,
        );

        if (Array.isArray(resJsonSets)) {
          dispatch(updateUserMesocycleDays(resJsonSets));
          updateJsonSetsCompleteWorkout(resJsonSets);
        }
      }
    },
    [
      dispatch,
      item.userMesocycleId,
      userCustomExercises,
      userId,
      userMesocycle,
      userMesocycleDays,
      userMesocycleExercises,
      userSetHistoryLogs,
    ],
  );
  const updateSet = useCallback(
    async (id: string) => {
      const userSetHistoryLogsEx = userSetHistoryLogs.filter(
        p => p.userMesocycleExercisesId === id,
      );
      userSetHistoryLogsEx?.forEach(async (element, i) => {
        let ـsetHistory = {
          id: element.id,
          endTime: null,
          startTime: null,
          weight: null,
          reps: null,
          isSelected: i === 0,
          notes: null,
          injuries: null,
          weightOffer: null,
          repsOffer: null,
          userMesocycleExercisesId: element.userMesocycleExercisesId,
          isSaveDB: false,
          isDelete: false,
          index: i,
          setType: 0,
          skip: false,
          userId: userId,
          userMesocycleId: element.userMesocycleId,
          baseWeight: null,
          baseReps: null,
        };
        dispatch(updateSetHistory(ـsetHistory));
        await updateDatadb(
          table.userSetHistoryLogs,
          'endTime = ?, startTime = ?, weight = ?, reps = ?, notes = ?, injuries = ?, weightOffer = ?, repsOffer = ?, isSaveDB = ?, isDelete = ?, "index" = ?, setType = ?, skip = ?, userMesocycleExercisesId = ?, baseWeight = ?, baseReps = ? WHERE id = ?',
          [
            null,
            null,
            weight,
            null,
            null,
            null,
            null,
            null,
            0,
            0,
            i,
            0,
            0,
            element.userMesocycleExercisesId,
            element.id,
            null,
            null,
          ],
        );
        if (netInfo.isConnected && netInfo.isInternetReachable) {
          syncUserSetHistoryLogs(
            {
              endTime: null,
              startTime: null,
              weight: null,
              reps: null,
              notes: null,
              injuries: null,
              weightOffer: null,
              repsOffer: null,
              index: i,
              setType: 0,
              skip: false,
              baseWeight: null,
              baseReps: null,
            },
            element.id,
            element,
            userId,
          );
        }
      });
    },
    [
      dispatch,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      userId,
      userSetHistoryLogs,
      weight,
    ],
  );
  const replaceClick = useCallback(
    async (exercise, groupId, repeatAll) => {
      if (item) {
        if (data.find(p => p.exerciseId == exercise.id)) {
          dispatch(
            setAlertMsg({
              aType: 'danger',
              txtResultSave: 'Can’t choose two exercises that are the same',
            }),
          );
        } else {
          const endTime = null;
          const startTime = null;
          const isSaveDB = false;
          const exerciseId = exercise.id;
          const group =
            groupMasocycle.find(p => p.value === groupId)?.label ||
            groupMasocycle[0].label;
          const currentUserMesocycleDay = userMesocycleDays.find(
            p => p.id === item.userMesocycleDayId,
          );

          const exerciseName = exercise?.name;
          const newItemEx = {
            ...item,
            exerciseId,
            exerciseName,
            isSaveDB,
            endTime,
            startTime,
            group,
          };
          dispatch(updateUserMesocycleExercises(newItemEx));
          await updateDatadb(
            table.userMesocycleExercises,
            'exerciseId = ?, exerciseName = ?, isSaveDB = ?, endTime = ?, startTime = ?, "group" = ? WHERE id = ?',
            [
              exerciseId,
              exerciseName,
              0,
              endTime,
              startTime,
              group,
              newItemEx.id,
            ],
          );
          if (netInfo.isConnected && netInfo.isInternetReachable) {
            syncUserMesocycleExercise(
              {
                exerciseId: exerciseId,
                exerciseName: exerciseName,
                endTime: endTime,
                startTime: startTime,
                group: group,
              },
              newItemEx.id,
              newItemEx,
              userId,
            );
          }
          updateSet(newItemEx.id);
          if (repeatAll && currentUserMesocycleDay) {
            const afterUserMesocycleDay = userMesocycleDays.filter(
              p =>
                p.week > currentUserMesocycleDay?.week &&
                p.indexInWeek === currentUserMesocycleDay.indexInWeek &&
                p.userMesocycleId === currentUserMesocycleDay.userMesocycleId &&
                !p.isDelete,
            );
            afterUserMesocycleDay?.forEach(async element => {
              const exercises = userMesocycleExercises.filter(
                p =>
                  p.userMesocycleDayId === element.id &&
                  p.userMesocycleId === element.userMesocycleId,
              );
              const dataOther = exercises.find(
                p =>
                  p.exerciseId === item?.exerciseId && p.group === item.group,
              );
              if (dataOther) {
                const newItemExAll = {
                  ...dataOther,
                  exerciseId,
                  exerciseName,
                  isSaveDB,
                  endTime,
                  startTime,
                  group,
                };
                dispatch(updateUserMesocycleExercises(newItemExAll));
                await updateDatadb(
                  table.userMesocycleExercises,
                  'exerciseId = ?, exerciseName = ?, isSaveDB = ?, endTime = ?, startTime = ?, "group" = ? WHERE id = ?',
                  [
                    exerciseId,
                    exerciseName,
                    0,
                    endTime,
                    startTime,
                    group,
                    newItemExAll.id,
                  ],
                );
                if (netInfo.isConnected && netInfo.isInternetReachable) {
                  syncUserMesocycleExercise(
                    {
                      exerciseId: exerciseId,
                      exerciseName: exerciseName,
                      endTime: endTime,
                      startTime: startTime,
                      group: group,
                    },
                    newItemExAll.id,
                    newItemExAll,
                    userId,
                  );
                }
              }
            });
          }
          if (group !== item.group) {
            actionRemoveAndReplace(false, repeatAll, item);
          }
          ///////
          const userMesocycleExercisesBefor = userMesocycleExercises
            .filter(
              p =>
                p.group === group &&
                p.endTime !== null &&
                p.userMesocycleDayId !== item.userMesocycleDayId &&
                p.userMesocycleId === item.userMesocycleId,
            )
            .sort((a, b) => Number(b.endTime) - Number(a.endTime));
          if (userMesocycleExercisesBefor.length > 0) {
            const previousExercise = userMesocycleExercisesBefor[0];
            const previousDay = userMesocycleDays.find(
              day => day.id === previousExercise.userMesocycleDayId,
            );
            const afterUserMesocycleExercises = userMesocycleExercises
              .filter(
                p =>
                  p.userMesocycleId === item.userMesocycleId &&
                  p.group === previousExercise.group &&
                  p.endTime == null &&
                  p.week === previousExercise.week + 1 &&
                  p.userMesocycleDayId ===
                    userMesocycleDays.find(
                      p =>
                        p.week === previousExercise.week + 1 &&
                        p.userMesocycleId ===
                          previousExercise.userMesocycleId &&
                        p.indexInWeek === previousDay?.indexInWeek,
                    )?.id,
              )
              .sort((a, b) => Number(a.date) - Number(b.date));
            const sets = userSetHistoryLogs.filter(p =>
              afterUserMesocycleExercises
                .map(item => {
                  return item.id;
                })
                .includes(p.userMesocycleExercisesId),
            );
            const setIds = sets.map(itemSet => {
              return itemSet.id;
            });
            dispatch(deleteSetHistoryMesocycle(setIds));
            if (setIds.length > 0) {
              await updateDatasdb(
                table.userSetHistoryLogs,
                'isDelete = ?, isSaveDB = ? WHERE id = ?',
                setIds.map(item => [1, 0, item]),
              );
              if (netInfo.isConnected && netInfo.isInternetReachable) {
                syncDeletedUserSetHistoryLogs(sets);
              }
            }
          }
        }
      }
      close();
    },
    [
      actionRemoveAndReplace,
      close,
      data,
      dispatch,
      item,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      updateSet,
      userId,
      userMesocycleDays,
      userMesocycleExercises,
      userSetHistoryLogs,
    ],
  );
  const removeClick = useCallback(
    async (repeat: boolean) => {
      if (item) {
        const isSaveDB = false;
        const isDelete = true;
        const newItemEx = {...item, isSaveDB, isDelete};

        actionRemoveAndReplace(true, repeat, item);
        dispatch(updateUserMesocycleExercises(newItemEx));

        await updateDatadb(
          table.userMesocycleExercises,
          'isSaveDB = ?, isDelete = ? WHERE id = ?',
          [0, 1, newItemEx.id],
        );
        if (netInfo.isConnected && netInfo.isInternetReachable) {
          syncDeletedUserMesocycleExercises([newItemEx]);
        }
        if (repeat) {
          const currentUserMeso = userMesocycleDays.find(
            p => p.id === item.userMesocycleDayId,
          );
          const userMesocycleDaysAfter = userMesocycleDays
            .filter(
              p =>
                p.indexInWeek === currentUserMeso?.indexInWeek &&
                p.userMesocycleId === currentUserMeso.userMesocycleId &&
                p.id !== item.userMesocycleDayId &&
                p.endTime == null,
            )
            .sort((a, b) => Number(a.date) - Number(b.date));
          userMesocycleDaysAfter.forEach(async element => {
            const userEMD = userMesocycleExercises.find(
              p =>
                p.group === item.group &&
                p.endTime == null &&
                p.userMesocycleDayId === element.id &&
                p.exerciseId === item.exerciseId,
            );
            const newItemExMD = {...userEMD, isSaveDB, isDelete};
            dispatch(updateUserMesocycleExercises(newItemExMD));
            await updateDatadb(
              table.userMesocycleExercises,
              'isSaveDB = ?, isDelete = ? WHERE id = ?',
              [0, 1, newItemExMD.id],
            );
            if (netInfo.isConnected && netInfo.isInternetReachable) {
              syncDeletedUserMesocycleExercises([newItemExMD]);
            }
          });
        }
        const setItems = userSetHistoryLogs.filter(
          p => p.userMesocycleExercisesId === item.id,
        );
        const setIds = setItems.map(p => p.id);
        dispatch(deleteSetHistoryMesocycle(setIds));
        if (setIds.length > 0) {
          await updateDatasdb(
            table.userSetHistoryLogs,
            'isDelete = ?, isSaveDB = ? WHERE id = ?',
            setIds.map(item => [1, 0, item]),
          );
          if (netInfo.isConnected && netInfo.isInternetReachable) {
            syncDeletedUserSetHistoryLogs(setItems);
          }
        }
      }
      close();
    },
    [
      actionRemoveAndReplace,
      close,
      dispatch,
      item,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      userMesocycleDays,
      userMesocycleExercises,
      userSetHistoryLogs,
    ],
  );
  return {replaceClick, removeClick};
};
export const useSkipWorkout = (itemId: string, close: () => void) => {
  const dispatch = useDispatch();
  const netInfo = useNetInfo();

  const userMesocycleExercises = useSelector(
    (state: RootState) => state?.userMesocycleExercises.value,
  );
  const userMesocycleDays = useSelector(
    (state: RootState) => state.userMesocycleDays.value,
  );
  const userSetHistoryLogs = useSelector(
    (state: RootState) => state.userSetHistoryLogs.value,
  );
  const {userId} = useSelector((state: RootState) => state.user.value);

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
  const skipClick = useCallback(async () => {
    const activeUserMesocycleDay = userMesocycleDays.find(p => p.id === itemId);

    const nowDate = Date.now();
    const isSaveDB = false;

    const newItemsSet: userSetHistoryLogsModel[] = [];
    const newItemsExercise: userMesocycleExercisesModel[] = [];
    const userMesocycleExercisesItems = userMesocycleExercises.filter(
      p => p.userMesocycleDayId === activeUserMesocycleDay?.id && !p.isDelete,
    );
    const userMesocycleExercisesIds = userMesocycleExercisesItems.map(item => {
      return item.id;
    });
    const userSetHistoryLogsItems = userSetHistoryLogs.filter(p =>
      userMesocycleExercisesIds.includes(p.userMesocycleExercisesId),
    );

    userMesocycleExercisesItems.forEach(elementExercise => {
      const isDoneSet = userSetHistoryLogsItems.find(
        p =>
          p.userMesocycleExercisesId === elementExercise.id &&
          p.endTime != null &&
          !p.skip &&
          !p.isDelete,
      );
      const sameGroupUserMesocycleExercise = userMesocycleExercisesItems.find(
        p =>
          p.group === elementExercise.group &&
          p.idSoreness !== '' &&
          p.idSoreness !== null &&
          p.soreness !== '' &&
          p.soreness !== null,
      );

      const sorenessId = getIdSoreness(elementExercise, activeUserMesocycleDay);
      if (!isDoneSet) {
        newItemsExercise.push({
          ...elementExercise,
          startTime:
            elementExercise?.startTime ||
            elementExercise?.startTime == null ||
            elementExercise?.startTime === ''
              ? nowDate.toString()
              : elementExercise?.startTime,
          endTime:
            elementExercise?.endTime ||
            elementExercise?.endTime == null ||
            elementExercise?.endTime === ''
              ? nowDate.toString()
              : elementExercise?.endTime,
          idSoreness: sameGroupUserMesocycleExercise
            ? sameGroupUserMesocycleExercise.idSoreness
            : sorenessId ?? null,
          soreness: sameGroupUserMesocycleExercise?.soreness
            ? sameGroupUserMesocycleExercise?.soreness
            : sorenessId
            ? itemSoreness[2].lable
            : '',
          pumpRating: sameGroupUserMesocycleExercise?.pumpRating
            ? sameGroupUserMesocycleExercise?.pumpRating
            : itemPump[2].lable,
          jointPain: sameGroupUserMesocycleExercise?.jointPain
            ? sameGroupUserMesocycleExercise?.jointPain
            : itemJointPain[2].lable,
          workload: sameGroupUserMesocycleExercise?.workload
            ? sameGroupUserMesocycleExercise?.workload
            : itemWorkload[2].lable,

          isSaveDB,
        });
      } else {
        newItemsExercise.push({
          ...elementExercise,
          startTime:
            elementExercise?.startTime ||
            elementExercise?.startTime == null ||
            elementExercise?.startTime === ''
              ? nowDate.toString()
              : elementExercise?.startTime,
          endTime:
            elementExercise?.endTime ||
            elementExercise?.endTime == null ||
            elementExercise?.endTime === ''
              ? nowDate.toString()
              : elementExercise?.endTime,
          idSoreness: sameGroupUserMesocycleExercise
            ? sameGroupUserMesocycleExercise.idSoreness
            : sorenessId ?? null,
          soreness: sameGroupUserMesocycleExercise?.soreness
            ? sameGroupUserMesocycleExercise?.soreness
            : sorenessId
            ? itemSoreness[2].lable
            : '',
          isSaveDB,
        });
      }
    });
    if (newItemsExercise.length > 0) {
      await updateDatasdb(
        table.userMesocycleExercises,
        'startTime = ? , endTime = ? , idSoreness = ? , soreness = ? , pumpRating = ? , isSaveDB = ? WHERE id = ?',
        newItemsExercise.map(item => [
          item.startTime,
          item.endTime,
          item.idSoreness,
          item.soreness,
          item.pumpRating,
          0,
          item.id,
        ]),
      );
    }

    userSetHistoryLogsItems.forEach(elementSet => {
      newItemsSet.push({
        ...elementSet,
        startTime: elementSet?.startTime ?? nowDate,
        endTime: elementSet?.endTime ?? nowDate,
        skip: elementSet?.endTime ? elementSet.skip : true,
        isSaveDB,
      });
    });
    if (newItemsSet.length > 0) {
      await updateDatasdb(
        table.userSetHistoryLogs,
        'startTime = ? , endTime = ? , isSaveDB = ? , skip = ? WHERE id = ?',
        newItemsSet.map(item => [
          item.startTime,
          item.endTime,
          0,
          item.skip,
          item.id,
        ]),
      );
    }
    dispatch(updateSetsHistory(newItemsSet));
    dispatch(updateUserMesocycleExercisesItems(newItemsExercise));
    if (newItemsExercise.length > 0) {
      if (netInfo.isConnected && netInfo.isInternetReachable) {
        syncAddUserMesocycleExercises(newItemsExercise, userId);
      }
    }
    if (newItemsSet.length > 0) {
      if (netInfo.isConnected && netInfo.isInternetReachable) {
        syncAddUserSetHistoryLogs(newItemsSet, userId);
      }
    }
    if (netInfo.isConnected && netInfo.isInternetReachable) {
      syncAllData();
    }
    close();
  }, [
    close,
    dispatch,
    getIdSoreness,
    itemId,
    netInfo.isConnected,
    netInfo.isInternetReachable,
    userId,
    userMesocycleDays,
    userMesocycleExercises,
    userSetHistoryLogs,
  ]);
  return {skipClick};
};

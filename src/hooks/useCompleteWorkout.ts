import {
  addAndUpdateUserMesocycle,
  userMesocycleModel,
} from '~/store/userMesocycle/userMesocycleSlice';
import {
  updateUserMesocycleDay,
  updateUserMesocycleDays,
  userMesocycleDayModel,
} from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import {
  endMesocycleExercisesInMesocycleDay,
  updateIsGenerateSetsUserMesocycleExercise,
  updateIsGenerateSetsUserMesocycleExercises,
  userMesocycleExercisesModel,
} from '~/store/userMesocycleExercises/userMesocycleExercisesSlice';
import {
  addSetHistory,
  userSetHistoryLogsModel,
} from '~/store/userSetHistoryLogs/userSetHistoryLogsSlice';
import * as Sentry from '@sentry/react-native';
import NetInfo from '@react-native-community/netinfo';
import {updateEndTimeUserMesocycleExercisesAction} from '~/store/userMesocycleExercises/action';
import {groupBy} from '~/functions';
import {itemPump, itemSoreness, txtErrorConnection} from '~/constants';
import {userCustomExerciseModel} from '~/store/userCustomExercise/userCustomExerciseSlice';
import uuid from 'react-native-uuid';
import {updateJsonSetsUserMesocycleDayAction} from '~/store/userMesocycleDays/action';
import {
  insertDataUserSetHistoryLogs,
  updateDatadb,
  updateDatasdb,
} from '~/services/sqllite/db';
import {UPDATE_DATA_ID} from '~/services/supabase/getSetData';
import {table} from '~/services/supabase/tableName';
import {
  syncAddUserSetHistoryLogs,
  syncUserMesocycle,
  syncUserMesocycleDay,
} from '~/functions/saveDataMesocycle';

const syncUserMesocycleExercise = async (input: any, id: string) => {
  const res = await UPDATE_DATA_ID(table.userMesocycleExercises, input, id);
  if (res.isSuccess) {
    await updateDatadb(
      table.userMesocycleExercises,
      'isSaveDB = ? WHERE id = ?',
      [1, `${id}`],
    );
  }
  return res;
};

const updateUserMesocycleDaycCompleteWorkout = async (
  mesocycleDayCurrentId: string,
  endTime: number,
) => {
  await updateDatadb(
    table.userMesocycleDays,
    'endTime = ? , isSaveDB = ? WHERE id = ?',
    [endTime, 0, mesocycleDayCurrentId],
  );
  NetInfo.fetch().then(state => {
    if (state.isConnected && state.isInternetReachable) {
      syncUserMesocycleDay({endTime: endTime}, mesocycleDayCurrentId);
    }
  });
};
const updateUserMesocycleExercisesCompleteWorkout = async (
  relevantExercises: userMesocycleExercisesModel[],
  userMesocycleDayId: string,
) => {
  await updateDatasdb(
    table.userMesocycleExercises,
    'endTime = ? , isSaveDB = ? WHERE id = ?',
    relevantExercises.map(item => [
      item.endTime ?? Date.now().toString(),
      0,
      item.id,
    ]),
  );

  NetInfo.fetch().then(state => {
    if (state.isConnected && state.isInternetReachable) {
      updateEndTimeUserMesocycleExercisesAction(userMesocycleDayId);
    }
  });
};
const updateUserMesocycleCompleteWorkout = async (
  startWeek: number,
  endTime: number | null,
  start: boolean,
  mesocycleId: string,
) => {
  await updateDatadb(
    table.userMesocycle,
    'startWeek = ?, endTime = ?, isSaveDB = ?, start = ? WHERE id = ?',
    [startWeek, endTime, 0, start, mesocycleId],
  );
  NetInfo.fetch().then(state => {
    if (state.isConnected && state.isInternetReachable) {
      syncUserMesocycle(
        {
          startWeek: startWeek,
          endTime: endTime,
          start: start,
        },
        mesocycleId,
      );
    }
  });
};
const updateIsGenerateSetsUserMesocycleEx = async (
  userMesocycleExercise: string,
) => {
  await updateDatadb(
    table.userMesocycle,
    'isGenerateSets = ?, isSaveDB = ? WHERE id = ?',
    [1, 0, userMesocycleExercise],
  );
  NetInfo.fetch().then(state => {
    if (state.isConnected && state.isInternetReachable) {
      syncUserMesocycleExercise(
        {
          isGenerateSets: true,
        },
        userMesocycleExercise,
      );
    }
  });
};

export const updateUserMesocycleExercises = async (
  userMesocycleExerciseIds: string[],
) => {
  await updateDatasdb(
    table.userMesocycleExercises,
    'isGenerateSets = ?, isSaveDB = ? WHERE id = ?',
    userMesocycleExerciseIds.map(item => [1, 0, item]),
  );
  NetInfo.fetch().then(state => {
    if (state.isConnected && state.isInternetReachable) {
      userMesocycleExerciseIds.forEach(item => {
        syncUserMesocycleExercise(
          {
            isGenerateSets: true,
          },
          item,
        );
      });
    }
  });
};
export const addSetsCompleteWorkout = async (
  sets: userSetHistoryLogsModel[],
  userId: string,
) => {
  await insertDataUserSetHistoryLogs(sets, 0);
  NetInfo.fetch().then(state => {
    if (state.isConnected && state.isInternetReachable) {
      syncAddUserSetHistoryLogs(sets, userId);
    }
  });
};
const syncUserMesocycleDayDb = async (resJsonSets: userMesocycleDayModel[]) => {
  const res = await updateJsonSetsUserMesocycleDayAction(
    resJsonSets?.map(item => {
      return {jsonSets: item.jsonSets, id: item.id};
    }),
  );
  if (res.isSuccess) {
    await updateDatasdb(
      table.userMesocycleDays,
      'isSaveDB = ? WHERE id = ?',
      resJsonSets?.map(item => [1, item.id]),
    );
  }
};
export const updateJsonSetsCompleteWorkout = async (
  resJsonSets: userMesocycleDayModel[],
) => {
  await updateDatasdb(
    table.userMesocycleDays,
    'jsonSets = ? , isSaveDB = ? WHERE id = ?',
    resJsonSets?.map(item => [item.jsonSets, 0, item.id]),
  );
  NetInfo.fetch().then(state => {
    if (state.isConnected && state.isInternetReachable) {
      syncUserMesocycleDayDb(resJsonSets);
    }
  });
};
export const completeWorkout = (
  dispatch: any,
  userMesocycle: userMesocycleModel,
  userMesocycleDays: userMesocycleDayModel[],
  userMesocycleExercises: userMesocycleExercisesModel[],
  userSetHistoryLogs: userSetHistoryLogsModel[],
  userCustomExercises: userCustomExerciseModel[],
  exercise: any,
  userMesocycleDayId: string,
  userId: string,
  exerciseAll: any,
) => {
  try {
    let sets: userSetHistoryLogsModel[] = [];
    const activeUserMesocycle = userMesocycle;
    const mesocycleDayCurrent = userMesocycleDays.find(
      p => p.id === userMesocycleDayId,
    );
    const isSaveDB = false;
    let endTime = Date.now();
    const newItemDay = {...mesocycleDayCurrent, isSaveDB, endTime};
    dispatch(updateUserMesocycleDay(newItemDay));
    updateUserMesocycleDaycCompleteWorkout(
      mesocycleDayCurrent?.id || '',
      newItemDay.endTime,
    );
    const relevantExercises = userMesocycleExercises.filter(
      p => p.userMesocycleDayId === userMesocycleDayId && !p.isDelete,
    );
    dispatch(endMesocycleExercisesInMesocycleDay(userMesocycleDayId));
    updateUserMesocycleExercisesCompleteWorkout(
      relevantExercises,
      userMesocycleDayId,
    );

    ///روزهای که هنوز ورزش های آنها تمام نشده اند در هفته جاری
    const userMesocycleDaysSameWeek = userMesocycleDays.find(
      p =>
        p.id !== userMesocycleDayId &&
        p.endTime == null &&
        p.week === exercise.week &&
        p.userMesocycleId === exercise.userMesocycleId &&
        !p.isDelete,
    );
    //اگر تمام روزها در هفته جاری پایان خورده باشند
    if (!userMesocycleDaysSameWeek) {
      const startWeek =
        exercise.week < activeUserMesocycle?.weekReload
          ? exercise.week + 1
          : activeUserMesocycle?.weekReload;
      const newEndTime =
        exercise.week < activeUserMesocycle?.weekReload ? null : endTime;
      const start = exercise.week !== activeUserMesocycle?.weekReload;
      const newMesocycle = {
        ...activeUserMesocycle,
        startWeek,
        endTime: newEndTime,
        isSaveDB,
        start,
      };
      dispatch(addAndUpdateUserMesocycle(newMesocycle));
      updateUserMesocycleCompleteWorkout(
        startWeek,
        newEndTime,
        start,
        newMesocycle.id,
      );
    }
    ///تمام روز ها پایان خورده اند
    const isDone = !userMesocycleDays.find(
      p =>
        p.id !== userMesocycleDayId &&
        p.userMesocycleId === exercise.userMesocycleId &&
        (p.endTime == null || p.endTime === ''),
    );

    if (exercise.week <= activeUserMesocycle?.weekReload) {
      /// دریافت تمام ورزش های که در روز جاری هستند
      const mesocycleExercises = userMesocycleExercises.filter(
        p =>
          p.userMesocycleId === activeUserMesocycle?.id &&
          p.userMesocycleDayId === userMesocycleDayId &&
          !p.isDelete,
      );
      ///دسته بندی آنها براساس گروه
      const uniqueMesocycleExercises: userMesocycleExercisesModel[] =
        mesocycleExercises
          .sort((a, b) => a.index - b.index)
          .filter(p => !p.isDelete)
          .reduce<userMesocycleExercisesModel[]>((dataItem, current) => {
            if (!dataItem.find(item => item.group === current.group)) {
              dataItem.push(current);
            }
            return dataItem;
          }, []);

      uniqueMesocycleExercises.map(element => {
        /// آیا در هفته چاری فقط همین یک گروه وجود دارد
        const isUniqInWeek =
          userMesocycleExercises.filter(
            p =>
              p.userMesocycleId === activeUserMesocycle?.id &&
              p.week === element.week &&
              p.group === element.group &&
              p.userMesocycleDayId !== element.userMesocycleDayId,
          ).length === 0;
        /// انها خالی نیستندsorenessدربافت تمام ورزش های که از همین گروه هستند و در روز جاری هستند و
        const elementSoreness = mesocycleExercises
          .filter(p => p.group === element.group)
          .find(p => p.soreness && p.soreness !== '');

        if (isUniqInWeek || elementSoreness) {
          const res = calculationSets(
            activeUserMesocycle,
            userMesocycleExercises,
            userMesocycleDays,
            userSetHistoryLogs,
            userCustomExercises,
            {...element, isUniqInWeek},
            false,
            userId,
            exerciseAll,
            dispatch,
          );
          sets = [...sets, ...res];
        }
        const sameMesocycleExercisesGroup = mesocycleExercises.filter(
          p => p.group === element?.group && !p.isDelete,
        );
        const isNOtAllSkipSets = userSetHistoryLogs.find(
          s =>
            mesocycleExercises
              .filter(p => p.group === element?.group && !p.isDelete)
              .map(item => {
                return item.id;
              })
              .includes(s.userMesocycleExercisesId) &&
            !s.isDelete &&
            !s.skip,
        );
        if (!isNOtAllSkipSets) {
          const newSetsSkips: userSetHistoryLogsModel[] = [];
          sameMesocycleExercisesGroup.forEach(elementEx => {
            const nextDayUserMesocycleExercise = userMesocycleExercises.find(
              p =>
                p.week == elementEx.week + 1 &&
                p.exerciseId == elementEx.exerciseId,
            );
            const isSetsForNextDayUserMesocycleExercise = [
              ...userSetHistoryLogs,
              ...sets,
            ].find(
              p =>
                p.userMesocycleExercisesId === nextDayUserMesocycleExercise?.id,
            );
            if (
              nextDayUserMesocycleExercise &&
              !isSetsForNextDayUserMesocycleExercise
            ) {
              const setsSkips = userSetHistoryLogs.filter(
                p => p.userMesocycleExercisesId == elementEx.id,
              );
              setsSkips.forEach((elementExSet, index) => {
                newSetsSkips.push({
                  id: uuid.v4().toString(),
                  endTime: null,
                  startTime: null,
                  weight: elementExSet.weight,
                  reps: elementExSet.reps,
                  isSelected: index === 0,
                  notes: null,
                  injuries: null,
                  weightOffer: elementExSet.weightOffer,
                  repsOffer: elementExSet.repsOffer,
                  userMesocycleExercisesId: nextDayUserMesocycleExercise.id,
                  isSaveDB: false,
                  isDelete: false,
                  index: index,
                  userMesocycleId: nextDayUserMesocycleExercise.userMesocycleId,
                  setType: 0,
                  idParentMM: '',
                  skip: false,
                  userId: userId,
                  steps: 0,
                  baseWeight: elementExSet.baseWeight,
                  baseReps: elementExSet.baseReps,
                });
              });
            }
          });
          sets = [...sets, ...newSetsSkips];
        }
      });

      if (sets.length > 0) {
        dispatch(addSetHistory(sets));
        addSetsCompleteWorkout(sets, userId);
        const exIds = sets.map(p => {
          return p.userMesocycleExercisesId;
        });
        dispatch(updateIsGenerateSetsUserMesocycleExercises(exIds));
        updateUserMesocycleExercises(exIds);
        const resJsonSets = calculationJsonSets(
          exercise,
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
    }
    // if (netInfo.isConnected && netInfo.isInternetReachable) {
    //   syncAllData(); // همگام‌سازی تمام داده‌ها
    // }
    return isDone && exercise.week === activeUserMesocycle?.weekReload
      ? 'done'
      : 'navigate';
  } catch (error) {
    if (error?.message !== txtErrorConnection) {
      Sentry.captureException(new Error(error?.message || 'Unknown error')); // Log errors to Sentry
    }
  }
};
const getFilteredLogs = (
  userSetHistoryLogs,
  elementAUMX,
  includeSkipCondition = true,
) => {
  return userSetHistoryLogs
    .filter(p => {
      const baseCondition =
        p.userMesocycleExercisesId === elementAUMX.id && !p.isDelete;
      return includeSkipCondition ? baseCondition && !p.skip : baseCondition;
    })
    .sort((a, b) => (a.index || 0) - (b.index || 0));
};
export const calculationSets = (
  userMesocycle: userMesocycleModel,
  userMesocycleExercises: userMesocycleExercisesModel[],
  userMesocycleDays: userMesocycleDayModel[],
  userSetHistoryLogs: userSetHistoryLogsModel[],
  userCustomExercises: userCustomExerciseModel[],
  element: any,
  isReplaceOrRemove: boolean,
  userId: string,
  exercisesAll: any[],
  dispatch: any,
) => {
  debugger;
  let itemCountSet: {
    id: string;
    countSet: number;
    group: string;
    lastWeek: boolean;
    isFirstWeek: boolean | undefined;
  }[] = [];
  let sets: userSetHistoryLogsModel[] = [];
  const activeUserMesocycle = userMesocycle;

  const userMesocycleExercisesActive = userMesocycleExercises.filter(
    p => p.userMesocycleId === activeUserMesocycle?.id && !p.isDelete,
  );
  let beforSorenessUserMesocycleExercises = userMesocycleExercisesActive.find(
    p => p.id === element.idSoreness,
  );

  beforSorenessUserMesocycleExercises =
    !isReplaceOrRemove &&
    beforSorenessUserMesocycleExercises &&
    !element.isUniqInWeek
      ? beforSorenessUserMesocycleExercises
      : element;

  ///   در هفته بعدی در همان روز Exercise که مربوط به آن گروه و
  const indexInWeekDay =
    userMesocycleDays.find(
      o => o.id === beforSorenessUserMesocycleExercises?.userMesocycleDayId,
    )?.indexInWeek || 0;
  let afterUserMesocycleExercises = userMesocycleExercisesActive
    .filter(
      p =>
        p.group === beforSorenessUserMesocycleExercises?.group &&
        p.endTime == null &&
        p.week === beforSorenessUserMesocycleExercises.week + 1 &&
        p.userMesocycleDayId ===
          userMesocycleDays.find(
            m =>
              m.week === beforSorenessUserMesocycleExercises?.week + 1 &&
              m.indexInWeek === indexInWeekDay,
          )?.id,
    )
    .sort((a, b) => a.index - b.index);
  ///در هفته بعدی Exercise که مربوط به آن گروه و
  const afterUserMesocycleExercisesSameGroup = userMesocycleExercisesActive
    .filter(
      p =>
        p.group === beforSorenessUserMesocycleExercises?.group &&
        p.endTime == null &&
        p.week === beforSorenessUserMesocycleExercises.week + 1,
    )
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  ///در همان روز از هفته بعدی وجود نداشته باشد ولی در هفته بعدی موجود باشد اولین آنرا میگیرید Exercise اگر
  if (
    afterUserMesocycleExercisesSameGroup.length > 0 &&
    afterUserMesocycleExercises.length === 0
  ) {
    afterUserMesocycleExercises = [afterUserMesocycleExercisesSameGroup[0]];
  }

  if (afterUserMesocycleExercises.length > 0) {
    ///Exercises قبلی از همان  گروه را در همان روز میگرید
    let sameGroupAgoExercises = userMesocycleExercisesActive
      .filter(
        p =>
          p.group === element.group &&
          p.endTime != null &&
          p.userMesocycleDayId ===
            beforSorenessUserMesocycleExercises?.userMesocycleDayId,
      )
      .sort((a, b) => Number(b.endTime) - Number(b.date));
    if (sameGroupAgoExercises.length === 0) {
      sameGroupAgoExercises = [element];
    }
    ///دریافت روز اول از هفته اول
    const allUserMesocycleExercisesInDay = userMesocycleDays
      .filter(p => p.week === 1)
      .sort((a, b) => a.index - b.index);
    ////حسین آقا
    const afterAllUserMesocycleExercisesInDayCount = Math.round(
      allUserMesocycleExercisesInDay.length / 2,
    );

    ///اگر ستی برای ورزشهای بعدی وجود نداشته باید میرود برای محاسبه ست ها
    afterUserMesocycleExercises?.forEach(elementEx => {
      if (
        userSetHistoryLogs.filter(
          p =>
            p.userMesocycleExercisesId === elementEx.id &&
            !p.isDelete &&
            !p.skip,
        ).length === 0
      ) {
        const exerciseIdAgo = sameGroupAgoExercises.find(
          p => p.exerciseId === elementEx.exerciseId && !p.isDelete,
        );
        const activeUserSetHistoryLogs = userSetHistoryLogs.filter(
          p =>
            p.userMesocycleExercisesId ===
              (exerciseIdAgo
                ? exerciseIdAgo.id
                : sameGroupAgoExercises.find(
                    p => p.exerciseId === elementEx.exerciseId,
                  )?.id) &&
            !p.isDelete &&
            !p.skip,
        );
        const activeUserSetHistoryLogsWithoutSkip = userSetHistoryLogs.filter(
          p =>
            p.userMesocycleExercisesId ===
              (exerciseIdAgo
                ? exerciseIdAgo.id
                : sameGroupAgoExercises.find(
                    p => p.exerciseId === elementEx.exerciseId,
                  )?.id) && !p.isDelete,
        );
        const isLastWeek = elementEx.week === activeUserMesocycle.weekReload;
        const userMesocycleDayEx = userMesocycleDays.find(
          p => p.id === elementEx.userMesocycleDayId,
        );
        const isSkipAllGroup = userSetHistoryLogs.find(
          p =>
            sameGroupAgoExercises
              .map(item => {
                return item.id;
              })
              .includes(p.userMesocycleExercisesId) &&
            !p.isDelete &&
            !p.skip,
        );
        const countSet =
          elementEx.week === activeUserMesocycle.weekReload
            ? 2
            : activeUserSetHistoryLogs.length
            ? activeUserSetHistoryLogs.length
            : isSkipAllGroup && activeUserSetHistoryLogs.length === 0
            ? 0
            : activeUserSetHistoryLogsWithoutSkip.length;
        // if (countSet > 0) {
        itemCountSet.push({
          id: elementEx.id,
          countSet: countSet,
          group: elementEx.group,
          lastWeek: isLastWeek,
          isFirstWeek: isLastWeek
            ? userMesocycleDayEx &&
              userMesocycleDayEx.indexInWeek <=
                afterAllUserMesocycleExercisesInDayCount
            : false,
        });
        // } else {
        //   dispatch(updateIsGenerateSetsUserMesocycleExercise(elementEx.id));
        //   updateIsGenerateSetsUserMesocycleEx(elementEx.id);
        // }
      }
    });

    const sorenessEx = element.soreness;
    const pumpRatingEx = element.pumpRating;
    let sorenessValue = 1; // مقدار پیش‌فرض

    if (sorenessEx && sorenessEx !== '') {
      const aaa = itemSoreness;
      const sorenessItem = aaa.find(
        p =>
          p.lable.split('\n').join(' ') === sorenessEx ||
          p.lable === sorenessEx,
      );
      if (sorenessItem) {
        sorenessValue = sorenessItem.value; // مقدار را از itemSoreness می‌گیریم
      }
    }

    let pumpRatingValue = 0;
    if (pumpRatingEx && pumpRatingEx !== '') {
      const pumpItem = itemPump.find(
        p =>
          p.lable.split('\n').join(' ') === pumpRatingEx ||
          p.lable === pumpRatingEx,
      );
      if (pumpItem) {
        pumpRatingValue = pumpItem.value;
      }
    }

    let countSet = sorenessValue + pumpRatingValue;
    if (itemCountSet.length > 0) {
      if (countSet > 0) {
        if (element.isUniqInWeek) {
          countSet = 1;
        }
        let remainingCountSet = countSet || 0;
        let minItem: {
          id: string;
          countSet: number;
          group: string;
          lastWeek: boolean;
          isFirstWeek: boolean | undefined;
        };
        while (remainingCountSet > 0) {
          minItem = itemCountSet.reduce(function (prev, curr) {
            return prev.countSet <= curr.countSet ? prev : curr;
          });
          const index = itemCountSet.findIndex(
            p => p.id === minItem.id && !p.lastWeek,
          );
          if (index >= 0) {
            itemCountSet[index].countSet = itemCountSet[index].countSet + 1;
            remainingCountSet = remainingCountSet - 1;
          } else {
            remainingCountSet = 0;
          }
        }
      }
      if (countSet < 0) {
        let remainingCountSet = countSet || 0;
        let groupSetMax: {
          id: string;
          countSet: number;
          group: string;
          lastWeek: boolean;
          isFirstWeek: boolean | undefined;
        };
        while (remainingCountSet < 0) {
          groupSetMax = itemCountSet.reduce(function (prev, curr) {
            return prev.countSet > curr.countSet ? prev : curr;
          });
          const index = itemCountSet.findIndex(
            p => p.id === groupSetMax.id && !p.lastWeek,
          );
          if (index >= 0) {
            itemCountSet[index].countSet =
              itemCountSet[index].countSet - 1 === 0
                ? itemCountSet[index].countSet
                : itemCountSet[index].countSet - 1;
            remainingCountSet = remainingCountSet + 1;
          } else {
            remainingCountSet = 0;
          }
        }
      }
      for (let index = 0; index < afterUserMesocycleExercises.length; index++) {
        const elementUMX = afterUserMesocycleExercises[index];
        const itemCountSetValue = itemCountSet.find(
          p => p.id === elementUMX.id,
        );
        if (itemCountSetValue) {
          const elementAUMX = sameGroupAgoExercises.find(
            p => p.exerciseId === elementUMX.exerciseId,
          );

          let elementExercisesAll = exercisesAll.filter(
            p => p.id === elementAUMX?.exerciseId,
          );
          const isPrimary = Array.isArray(activeUserMesocycle.groupProgressions)
            ? activeUserMesocycle.groupProgressions.find(
                p => p.group === elementUMX.group,
              ).primary
            : JSON.parse(activeUserMesocycle.groupProgressions || '').find(
                p => p.group === elementUMX.group,
              ).primary;

          const countSetItem = isPrimary ? itemCountSetValue.countSet : 1;
          let exerciseSets = [];
          for (let i = 0; i < countSetItem; i++) {
            let we: string = '';
            let re: string = '';
            if (elementAUMX) {
              const elementAUSH =
                getFilteredLogs(userSetHistoryLogs, elementAUMX, true).length >
                0
                  ? getFilteredLogs(userSetHistoryLogs, elementAUMX, true)
                  : getFilteredLogs(userSetHistoryLogs, elementAUMX, false);

              if (
                Array.isArray(elementExercisesAll) &&
                elementExercisesAll.length === 0
              ) {
                elementExercisesAll = userCustomExercises.filter(
                  p => p.id === elementAUMX.exerciseId,
                );
              }
              if (elementExercisesAll.length === 0) {
                return sets;
              }
              let idParentMM: string = '';
              if (elementAUSH[i] && Array.isArray(elementExercisesAll)) {
                we =
                  elementExercisesAll[0].bodyweight !== 8
                    ? elementAUSH[i]
                      ? elementExercisesAll[0].bodyweight === 6
                        ? elementAUSH[i].weight
                          ? (
                              Math.round(
                                (itemCountSetValue.lastWeek
                                  ? itemCountSetValue.isFirstWeek
                                    ? parseFloat(elementAUSH[i].weight || '') *
                                      0.9
                                    : parseFloat(elementAUSH[i].weight || '') *
                                      0.5
                                  : elementAUMX.week === 1
                                  ? parseFloat(elementAUSH[i].weight || '') *
                                    0.975
                                  : elementAUMX.week === 2
                                  ? parseFloat(elementAUSH[i].weight || '') *
                                    0.97561
                                  : elementAUMX.week === 3
                                  ? parseFloat(elementAUSH[i].weight || '') *
                                    0.97619
                                  : parseFloat(elementAUSH[i].weight || '') *
                                    0.97674) / 2.5,
                              ) * 2.5
                            ).toString()
                          : ''
                        : elementAUSH[i].weight?.toString() || ''
                        ? (
                            Math.round(
                              (itemCountSetValue.lastWeek
                                ? itemCountSetValue.isFirstWeek
                                  ? parseFloat(elementAUSH[i].weight || '') *
                                    0.9
                                  : parseFloat(elementAUSH[i].weight || '') *
                                    0.5
                                : elementAUMX.week === 1
                                ? parseFloat(elementAUSH[i].weight || '') *
                                  1.025
                                : elementAUMX.week === 2
                                ? parseFloat(elementAUSH[i].weight || '') *
                                  1.02439
                                : elementAUMX.week === 3
                                ? parseFloat(elementAUSH[i].weight || '') *
                                  1.02381
                                : parseFloat(elementAUSH[i].weight || '') *
                                  1.02326) / 2.5,
                            ) * 2.5
                          ).toString()
                        : ''
                      : ''
                    : elementAUSH[0].weight?.toString() || '';
                re =
                  elementUMX.week === activeUserMesocycle.weekReload
                    ? Math.round(
                        parseFloat(elementAUSH[i].reps || '') / 2,
                      ).toString()
                    : (elementAUSH[i]?.weight &&
                        Number(elementAUSH[i]?.weight) < Number(we)) ||
                      elementAUSH.length > countSet
                    ? elementAUSH[i].reps?.toString() || ''
                    : elementAUSH[i]
                    ? elementAUSH[i].reps
                      ? (parseFloat(elementAUSH[i].reps || '') + 1).toString()
                      : ''
                    : '';
                if (
                  we &&
                  we !== '' &&
                  re != null &&
                  Number(we) > Number(elementAUSH[i].weight)
                ) {
                  re = parseFloat(elementAUSH[i].reps || '').toString();
                } else if (
                  we &&
                  we !== '' &&
                  re != null &&
                  we === elementAUSH[i].weight &&
                  re === elementAUSH[i].reps
                ) {
                  re = (parseFloat(elementAUSH[i].reps || '') + 1).toString();
                }

                if (
                  ((!elementAUSH[i] &&
                    elementAUSH[elementAUSH.length - 1].setType === 2) ||
                    (elementAUSH[i] && elementAUSH[i].setType === 2)) &&
                  i !== 0
                ) {
                  const setsCurrentsEx = exerciseSets
                    .filter(p => p.userMesocycleExercisesId === elementUMX.id)
                    .sort((a, b) => (a.index || 0) - (b.index || 0));
                  const setAgo = setsCurrentsEx.find(p => p.index === i - 1);
                  if (
                    setAgo?.weight !== '' &&
                    setAgo?.weight !== null &&
                    setAgo?.reps !== '' &&
                    setAgo?.reps !== null
                  ) {
                    if (elementAUSH[i]) {
                      re = parseFloat(setAgo?.reps || '').toString();
                      we = parseFloat(setAgo?.weight || '').toString();
                      idParentMM = setAgo?.id?.toString() || '';
                    } else {
                      re = parseFloat(
                        setsCurrentsEx[setsCurrentsEx.length - 1].reps || '',
                      ).toString();
                      we = parseFloat(
                        setsCurrentsEx[setsCurrentsEx.length - 1].weight || '',
                      ).toString();
                      idParentMM =
                        setsCurrentsEx[
                          setsCurrentsEx.length - 1
                        ]?.id?.toString() || '';
                    }
                  }
                }
                let ـsetHistory = {
                  id: uuid.v4().toString(),
                  endTime: null,
                  startTime: null,
                  weight:
                    (Number(re) < 5 || Number(re) > 30) &&
                    elementExercisesAll[0].bodyweight !== 8
                      ? ''
                      : we === '' || !we
                      ? null
                      : we,
                  reps:
                    Number(re) < 5 || Number(re) > 30
                      ? ''
                      : re === '' || !re
                      ? null
                      : re,
                  isSelected: i === 0,
                  notes: null,
                  injuries: null,
                  weightOffer:
                    Number(re) < 5 || Number(re) > 30
                      ? ''
                      : we === '' || !we
                      ? null
                      : we,
                  repsOffer:
                    Number(re) < 5 || Number(re) > 30
                      ? ''
                      : re === '' || !re
                      ? null
                      : re,
                  userMesocycleExercisesId: elementUMX.id,
                  isSaveDB: false,
                  isDelete: false,
                  index: i,
                  userMesocycleId: elementUMX.userMesocycleId,
                  setType: elementAUSH[i]
                    ? elementAUSH[i].setType
                    : elementAUSH[elementAUSH.length - 1].setType,
                  idParentMM: idParentMM,
                  skip: false,
                  userId: userId,
                  steps: 0,
                  baseWeight:
                    Number(re) < 5 || Number(re) > 30
                      ? ''
                      : we === '' || !we
                      ? null
                      : we,
                  baseReps:
                    Number(re) < 5 || Number(re) > 30
                      ? ''
                      : re === '' || !re
                      ? null
                      : re,
                };
                exerciseSets.push(ـsetHistory);
              } else {
                let ـsetHistory = {
                  id: uuid.v4().toString(),
                  endTime: null,
                  startTime: null,
                  weight: '',
                  reps: '',
                  isSelected: i === 0,
                  notes: null,
                  injuries: null,
                  weightOffer: '',
                  repsOffer: '',
                  userMesocycleExercisesId: elementUMX.id,
                  isSaveDB: false,
                  isDelete: false,
                  index: i,
                  userMesocycleId: elementUMX.userMesocycleId,
                  setType: 0,
                  idParentMM: '',
                  skip: false,
                  userId: userId,
                  steps: 0,
                  baseWeight: '',
                  baseReps: '',
                };
                exerciseSets.push(ـsetHistory);
              }
            } else {
              let ـsetHistory = {
                id: uuid.v4().toString(),
                endTime: null,
                startTime: null,
                weight: '',
                reps: '',
                isSelected: i === 0,
                notes: null,
                injuries: null,
                weightOffer: '',
                repsOffer: '',
                userMesocycleExercisesId: elementUMX.id,
                isSaveDB: false,
                isDelete: false,
                index: i,
                userMesocycleId: elementUMX.userMesocycleId,
                setType: 0,
                idParentMM: '',
                skip: false,
                userId: userId,
                steps: 0,
                baseWeight: '',
                baseReps: '',
              };
              exerciseSets.push(ـsetHistory);
            }
          }

          const orderItems1 = exerciseSets
            .filter(p => p.setType !== 2)
            .sort(
              (a, b) =>
                Number(b.weight) - Number(a.weight) ||
                Number(b.reps) - Number(a.reps),
            );
          const orderItems2 = exerciseSets
            .filter(p => p.setType === 2)
            .sort((a, b) => Number(b.idParentMM) - Number(a.idParentMM));
          const orderItems = [...orderItems1, ...orderItems2]
            .sort(
              (a, b) =>
                Number(b.weight) - Number(a.weight) ||
                Number(b.reps) - Number(a.reps),
            )
            .map((obj, indexSet) => ({...obj, index: indexSet}));
          sets.push(...orderItems);
        }
      }
    }
  }

  return sets as userSetHistoryLogsModel[];
};
export const calculationJsonSets = (
  exercise: any,
  sets: userSetHistoryLogsModel[],
  userMesocycleExercises: userMesocycleExercisesModel[],
  userMesocycleDays: userMesocycleDayModel[],
  userSetHistoryLogs: userSetHistoryLogsModel[],
) => {
  try {
    const groupByEx = groupBy(sets, 'userMesocycleExercisesId');
    const groupKeys = Object.keys(groupByEx);
    const itemsMDIds = userMesocycleExercises
      .filter(p => groupKeys.includes(p.id) && !p.isDelete)
      .map(p => {
        return p.userMesocycleDayId;
      });
    let ItemMDArray: userMesocycleDayModel[] = [];
    if (sets.length > 0) {
      itemsMDIds
        .filter((item, index) => itemsMDIds.indexOf(item) === index)
        .forEach(element => {
          const itemMD = userMesocycleDays.find(p => p.id === element);
          const itemsExM = userMesocycleExercises.filter(
            p => p.userMesocycleDayId === element && !p.isDelete,
          );
          const itemsExMIds = itemsExM.map(p => p.id);

          const itemsMSets = sets.filter(p =>
            itemsExMIds.includes(p.userMesocycleExercisesId),
          );
          const itemsSetsIds = itemsMSets.map(p => p.id);
          let beforSets = itemsMSets;
          if (itemMD?.jsonSets) {
            const jsonSets = JSON.parse(itemMD.jsonSets).sets.filter(
              p => !itemsSetsIds.includes(p.id),
            );
            beforSets = [...beforSets, ...jsonSets];
          }
          const jsonData = JSON.stringify({
            sets: beforSets,
            exercises: itemsExM,
          });
          if (itemMD) {
            const newItemMD = {
              ...itemMD,
              isSaveDB: 0,
              jsonSets: jsonData,
            };
            ItemMDArray.push(newItemMD);
          }
        });
    }
    if (exercise) {
      const mesocycleDayCurrent = userMesocycleDays.find(
        p => p.id === exercise.userMesocycleDayId,
      );
      //روزهای از هفته های بعدی دقیقا با همان index در هفته
      const afterUserMesocycleDays = userMesocycleDays.filter(
        p =>
          p.userMesocycleId === mesocycleDayCurrent?.userMesocycleId &&
          !itemsMDIds.includes(p.id) &&
          p.indexInWeek === mesocycleDayCurrent.indexInWeek &&
          p.id !== mesocycleDayCurrent.id &&
          p.week > mesocycleDayCurrent.week,
      );
      if (afterUserMesocycleDays.length > 0) {
        afterUserMesocycleDays.forEach(element => {
          const setsAfterDay = userSetHistoryLogs.filter(
            p =>
              !p.isDelete &&
              !p.skip &&
              userMesocycleExercises
                .filter(m => m.userMesocycleDayId === element.id)
                .map(o => {
                  return o.id;
                })
                .includes(p.userMesocycleExercisesId),
          );
          const newItemMD = {
            ...element,
            isSaveDB: 0,
            jsonSets: JSON.stringify({
              sets: setsAfterDay, //JSON.parse(element.jsonSets).sets,
              exercises: userMesocycleExercises.filter(
                p => p.userMesocycleDayId === element.id,
              ),
            }),
          };
          ItemMDArray.push(newItemMD);
        });
      }
    }
    return ItemMDArray;
  } catch (error) {
    if (error?.message !== txtErrorConnection) {
      Sentry.captureException(new Error(error?.message || 'Unknown error')); // Log errors to Sentry
    }
  }
};

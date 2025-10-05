import {
  deleteDatadb,
  getAllDataNotDelete,
  getAllDataNotDeleteMesocycle,
  getAllDataNotUpdate,
  getAllDataNotUpdateMesocycle,
  updateDatadb,
} from '~/services/sqllite/db';
import {
  UPDATE_DATA_ID,
  CREATE_UPDATE_DATA_S,
  UPDATE_DATA_STOP_USERMESOCYCLE,
} from '~/services/supabase/getSetData';
import {table} from '~/services/supabase/tableName';
import {userMesocycleExercisesModel} from '~/store/userMesocycleExercises/userMesocycleExercisesSlice';
import {userMesocycleDayModel} from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import {userSetHistoryLogsModel} from '~/store/userSetHistoryLogs/userSetHistoryLogsSlice';
import {deleteUserSetHistoryLogsAction} from '~/store/userSetHistoryLogs/action';
import {deleteUserMesocycleDayAction} from '~/store/userMesocycleDays/action';
import {deleteUserMesocycleAction} from '~/store/userMesocycle/action';
import {userMesocycleModel} from '~/store/userMesocycle/userMesocycleSlice';
import {deleteUserMesocycleExercisesAction} from '~/store/userMesocycleExercises/action';
import * as Sentry from '@sentry/react-native';
import {store} from '~/store';
import {userCustomExerciseModel} from '~/store/userCustomExercise/userCustomExerciseSlice';
import {setUserCustomExerciseAction} from '~/store/userCustomExercise/action';
import {txtErrorConnection} from '~/constants';

// UserMesocycleExercisessSync
export const syncUserMesocycleExercise = async (
  input: any,
  id: string,
  newItem: userMesocycleExercisesModel,
  userId: string,
) => {
  const res = await UPDATE_DATA_ID(table.userMesocycleExercises, input, id);
  if (res.isSuccess && res.data?.length == 0) {
    syncAddUserMesocycleExercise(newItem, userId);
  }
  if (res.isSuccess) {
    await updateDatadb(
      table.userMesocycleExercises,
      'isSaveDB = ? WHERE id = ?',
      [1, `${id}`],
    );
  }
  return res;
};
// UserMesocycleExercisessSync
export const syncAddUserMesocycleExercise = async (
  input: any,
  userId: string,
) => {
  /* eslint-disable @typescript-eslint/no-unused-vars */
  const {
    isSaveDB,
    isDelete,
    sets,
    description,
    equipmentId,
    name,
    frist,
    last,
    count,
    isSelectedMode,
    ...rest
  } = input;
  rest.userId = userId;
  rest.idSoreness = rest.idSoreness || null;
  const res = await CREATE_UPDATE_DATA_S(table.userMesocycleExercises, rest);
  if (res.isSuccess) {
    await updateDatadb(
      table.userMesocycleExercises,
      'isSaveDB = ? WHERE id = ?',
      [1, `${input.id}`],
    );
  }
  return res;
};
// show feedback
export const checkShowFeedback = (
  exercise: any,
  userMesocycleDay: userMesocycleDayModel | undefined,
  userMesocycleExercises: userMesocycleExercisesModel[],
  userSetHistoryLogs: userSetHistoryLogsModel[],
) => {
  if (userMesocycleDay?.endTime != null && userMesocycleDay?.endTime !== '') {
    return;
  }
  const userEx = userMesocycleExercises.find(p => p.id === exercise.id);

  let typeItem: number[] = [];
  let idSoreness = '';
  const setsEx = userSetHistoryLogs.filter(
    p => p.userMesocycleExercisesId === userEx?.id && !p.isDelete && !p.skip,
  );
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
    p =>
      p.userMesocycleDayId === userEx?.userMesocycleDayId &&
      !p.isDelete &&
      p.group === userEx?.group &&
      p.id !== userEx.id,
  );
  const userMeExDayIds = userMeExDay.map(item => {
    return item.id;
  });
  const activeSets = userSetHistoryLogs.filter(
    s =>
      userMeExDayIds.includes(s.userMesocycleExercisesId) &&
      !s.isDelete &&
      !s.skip,
  );

  // ایجاد مجموعه‌ای از شناسه‌های تمرین‌هایی که ست فعال دارند
  const exerciseIdsWithActiveSets = new Set(
    activeSets.map(s => s.userMesocycleExercisesId),
  );

  // فیلتر کردن تمرین‌های userMeExDay که حداقل یک ست فعال دارند
  const userMeExDayGroup1 = userMeExDay.filter(exercise =>
    exerciseIdsWithActiveSets.has(exercise.id),
  );

  ///Exercise های از همین از همین گروه که انجام شده اند بعد از تمرین پایان یافته است یا اینکه هنوز پایان نیافته اند
  const userMeExDayGroup2 = userMeExDayGroup1.filter(
    p =>
      p.endTime == null ||
      (p.endTime != null &&
        setsEx.length > 0 &&
        new Date(p.endTime).getTime() >
          new Date(
            setsEx.sort((a, b) => a.index || 0 - (b.index || 0))[
              setsEx.length - 1
            ].endTime || 0,
          ).getTime()),
  );
  if (
    userMeExDayGroup.length > 0 &&
    !userMeExDayGroup1.find(p => p.soreness && p.soreness != '') &&
    setsEx.filter(p => p.endTime != null).length >= 1
  ) {
    const setsActive = userSetHistoryLogs.find(
      p =>
        p.userMesocycleExercisesId === userMeExDayGroup[0].id &&
        !p.isDelete &&
        !p.skip,
    );
    if ((userEx?.soreness === '' || !userEx?.soreness) && setsActive) {
      typeItem.push(2);
      idSoreness = userMeExDayGroup[0].id;
    }
  }
  if (setsEx.length > 0 && !setsEx.find(p => p.endTime == null)) {
    if (userEx?.jointPain === '' || !userEx?.jointPain) {
      typeItem.push(1);
    }

    if (
      userMeExDayGroup1.length === 0 ||
      (userMeExDayGroup1.length > 0 && userMeExDayGroup2.length === 0)
    ) {
      if (
        ((userEx?.pumpRating === '' || !userEx?.pumpRating) &&
          (userEx?.workload === '' || !userEx?.workload) &&
          userMeExDayGroup1.length === 0) ||
        (userMeExDayGroup1.length > 0 &&
          (userEx?.pumpRating === '' || !userEx?.pumpRating) &&
          (userEx?.workload === '' || !userEx?.workload) &&
          userMeExDayGroup1.find(
            p =>
              (p.pumpRating === '' || !p.pumpRating) &&
              (p.workload === '' || !p.workload),
          ))
      ) {
        typeItem.push(3, 4);
      }
    }
  }
  return {
    type: typeItem,
    idSoreness: idSoreness.toString(),
  };
};
export const syncAddUserSetHistoryLogs = async (
  inputs: any,
  userId: string,
) => {
  let flag = true;
  const processedData = inputs.map(item => ({
    ...item,
    weight: item.weight === '' ? null : item.weight,
    reps: item.reps === '' ? null : item.reps,
    weightOffer: item.weightOffer === '' ? null : item.weightOffer,
    repsOffer: item.repsOffer === '' ? null : item.repsOffer,
    idParentMM: item.idParentMM === '' ? null : item.idParentMM,
    // Add any other numeric fields that need similar treatment
  }));
  processedData.forEach(async (input: any) => {
    const {isSaveDB, isDelete, isSelected, idParentMM, steps, ...rest} = input;
    rest.userId = userId;

    const res = await CREATE_UPDATE_DATA_S(table.userSetHistoryLogs, rest);

    if (res.isSuccess) {
      await updateDatadb(
        table.userSetHistoryLogs,
        'isSaveDB = ? WHERE id = ?',
        [1, `${input.id}`],
      );
    } else {
      flag = false;
    }
  });
  return flag;
};
export const syncAddUserMesocycleExercises = async (
  inputs: any,
  userId: string,
) => {
  let flag = true;
  if (userId === undefined || userId === null) {
    debugger;
  }
  inputs.forEach(async (input: any) => {
    const {
      isSaveDB,
      isDelete,
      sets,
      description,
      equipmentId,
      name,
      frist,
      last,
      count,
      isSelectedMode,
      ...rest
    } = input;
    rest.userId = userId;
    rest.idSoreness = rest.idSoreness || null;
    const res = await CREATE_UPDATE_DATA_S(table.userMesocycleExercises, rest);
    if (res.isSuccess) {
      await updateDatadb(
        table.userMesocycleExercises,
        'isSaveDB = ? WHERE id = ?',
        [1, `${input.id}`],
      );
    } else {
      flag = false;
    }
  });
  return flag;
};
export const syncUserSetHistoryLogs = async (
  input: any,
  id: string,
  newItem: userSetHistoryLogsModel,
  userId: string,
) => {
  input.weight = input.weight === '' ? null : input.weight;
  input.reps = input.reps === '' ? null : input.reps;
  input.weightOffer = input.weightOffer === '' ? null : input.weightOffer;
  input.repsOffer = input.repsOffer === '' ? null : input.repsOffer;
  input.idParentMM = input.idParentMM === '' ? null : input.idParentMM;
  const res = await UPDATE_DATA_ID(table.userSetHistoryLogs, input, id);
  if (res.isSuccess && res.data?.length == 0) {
    syncAddUserSetHistoryLogs([newItem], userId);
  }
  if (res.isSuccess) {
    await updateDatadb(table.userSetHistoryLogs, 'isSaveDB = ? WHERE id = ?', [
      1,
      `${id}`,
    ]);
  }
  return res;
};
export const syncUserMesocycleDay = async (input: any, id: string) => {
  const res = await UPDATE_DATA_ID(table.userMesocycleDays, input, id);
  if (res.isSuccess) {
    await updateDatadb(table.userMesocycleDays, 'isSaveDB = ? WHERE id = ?', [
      1,
      `${id}`,
    ]);
  }
  return res;
};
export const syncDeletedUserSetHistoryLogs = async (
  items: userSetHistoryLogsModel[],
) => {
  const res = await deleteUserSetHistoryLogsAction(
    items.map(item => `${item.id}`),
  );
  if (res.isSuccess) {
    await deleteDatadb(
      table.userSetHistoryLogs,
      items.map(item => `"${item.id}"`),
    );
  }
  return res;
};
export const syncDeletedUserMesocycleExercises = async (
  items: userMesocycleExercisesModel[],
) => {
  const res = await deleteUserMesocycleExercisesAction(
    items.map(item => `"${item.id}"`),
  );
  if (res.isSuccess) {
    await deleteDatadb(
      table.userMesocycleExercises,
      items.map(item => `"${item.id}"`),
    );
  }
  return res;
};
export const syncDeletedUserMesocycle = async (item: userMesocycleModel) => {
  const res = await deleteUserMesocycleAction(item.id);
  if (res.isSuccess) {
    await deleteDatadb(table.userMesocycle, [item.id]);
  }
  return res;
};
// UserMesocycleDaysSync
export const syncDeletedUserMesocycleDays = async (
  items: userMesocycleDayModel[],
) => {
  const res = await deleteUserMesocycleDayAction(
    items.map(item => `"${item.id}"`),
  );
  if (res.isSuccess) {
    await deleteDatadb(
      table.userMesocycleDays,
      items.map(item => `"${item.id}"`),
    );
  }
  return res;
};
// UserMesocycleSync
export const syncUserMesocycle = async (input: any, id: string) => {
  const res = await UPDATE_DATA_ID(table.userMesocycle, input, id);

  if (res.isSuccess) {
    await updateDatadb(table.userMesocycle, 'isSaveDB = ? WHERE id = ?', [
      1,
      `${id}`,
    ]);
  }
  return res;
};
// UserMesocycleSync
export const syncUserMesocycleStart = async (
  input: any,
  id: string,
  userId: string,
) => {
  const res = await UPDATE_DATA_ID(table.userMesocycle, input, id);
  if (res.isSuccess) {
    await UPDATE_DATA_STOP_USERMESOCYCLE(table.userMesocycle, id, userId);
    await updateDatadb(table.userMesocycle, 'isSaveDB = ? WHERE id = ?', [
      1,
      `${id}`,
    ]);
  }
  return res;
};
export const syncMesocycleDelete = async (reject: any) => {
  try {
    const resDelete = await getAllDataNotDelete();
    return resDelete;
  } catch (error) {
    reject(error);
    console.error('Error in getAllDataNotDelete:', error);
    if (error?.message !== txtErrorConnection) {
      debugger;
      Sentry.captureException(
        new Error('MyFunction Mesocycle failed: ' + error?.message),
      );
    }
  }
  return false;
};
export const syncMesocycleDeleteMesocycle = async (reject: any) => {
  try {
    const resDelete = await getAllDataNotDeleteMesocycle();
    return resDelete;
  } catch (error) {
    reject(error);
    console.error('Error in getAllDataNotDelete:', error);
    if (error?.message !== txtErrorConnection) {
      debugger;
      Sentry.captureException(
        new Error('MyFunction Mesocycle failed: ' + error?.message),
      );
    }
  }
  return false;
};
export const syncMesocycleNotUpdate = async (reject: any) => {
  try {
    const resUpsrt = await getAllDataNotUpdate();
    return resUpsrt;
  } catch (error) {
    reject(error);
    console.error('Error in getAllDataNotUpdate:', error);
    if (error?.message !== txtErrorConnection) {
      debugger;
      Sentry.captureException(
        new Error('MyFunction Mesocycle failed: ' + error?.message),
      );
    }
  }
  return false;
};
export const syncMesocycleNotUpdateMesocycle = async (reject: any) => {
  try {
    const resUpsrt = await getAllDataNotUpdateMesocycle();
    return resUpsrt;
  } catch (error) {
    reject(error);
    console.error('Error in getAllDataNotUpdate:', error);
    if (error?.message !== txtErrorConnection) {
      debugger;
      Sentry.captureException(
        new Error('MyFunction Mesocycle failed: ' + error?.message),
      );
    }
  }
  return false;
};
export const saveCustomExercises = async (reject: any) => {
  try {
    const userCustomExercises = store.getState().userCustomExercise.value; // Access the Redux store directly
    const {userId} = store.getState().user.value; // Access the Redux store directly

    const userCustomExercisesNotSave = userCustomExercises?.filter(
      p => !p.isSaveDB,
    );
    userCustomExercisesNotSave?.forEach(element => {
      syncCustomExercise(element, userId);
    });
  } catch (error) {
    reject && reject(error);
    console.error('Error in syncCardioHistoryLog:', error);
    if (error?.message !== txtErrorConnection) {
      debugger;
      Sentry.captureException(
        new Error('MyFunction syncCardioHistoryLog failed: ' + error?.message),
      );
    }
  }
};
/// User Custom Exercise
export const syncCustomExercise = async (
  item: userCustomExerciseModel,
  userId: string,
) => {
  const {isSaveDB, ...rest} = item;
  rest.userId = userId;
  const res = await store.dispatch(setUserCustomExerciseAction(rest));
  return res;
};

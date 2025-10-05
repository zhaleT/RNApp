import {store} from '~/store';
import moment from 'moment';
import {setUserMesocycleAllAction} from '~/store/userMesocycle/action';
import {updateDatasdb} from './sqllite/db';
import {table} from './supabase/tableName';
import * as Sentry from '@sentry/react-native';
import {txtErrorConnection} from '~/constants';

export const saveUserMesocycleAllDB = async () => {
  const userMesocycle = store.getState().userMesocycle.value; // Access the Redux store directly
  const userMesocycleDays = store.getState().userMesocycleDays.value; // Access the Redux store directly
  const userMesocycleExercises = store.getState().userMesocycleExercises.value; // Access the Redux store directly
  const userSetHistoryLogs = store.getState().userSetHistoryLogs.value; // Access the Redux store directly
  const user = store.getState().user.value; // Access the Redux store directly
  const userId = user.userId;
  const data = {
    userMesocycle_data: [userMesocycle].map((item, index) => {
      return {
        id: item?.id,
        userId: userId,
        name: item?.name,
        weekReload: item?.weekReload,
        notes: item?.notes,
        training: item?.training,
        start: item?.start,
        date: moment().format(),
        startWeek: item?.startWeek,
        endTime: item?.endTime,
        countDay: item?.countDay,
        groupProgressions: item && JSON.parse(item?.groupProgressions),
        perWeekStyle: item?.perWeekStyle,
        jsonData: item?.jsonData,
      };
    }),
    userMesocycleDays_data: userMesocycleDays.map((item, index) => {
      return {
        id: item?.id,
        userId: userId,
        day: item?.day,
        userMesocycleId: item?.userMesocycleId,
        date: moment().format(),
        index: item?.index,
        startTime: item?.startTime,
        endTime: item?.endTime,
        week: item?.week,
        start: item?.start,
        indexInWeek: item?.indexInWeek,
        jsonSets: item?.jsonSets,
      };
    }),
    userMesocycleExercises_data: userMesocycleExercises.map((item, index) => {
      return {
        id: item?.id,
        userId: userId,
        exerciseId: item?.exerciseId,
        userMesocycleDayId: item?.userMesocycleDayId,
        group: item?.group,
        date: moment().format(),
        startTime: item?.startTime,
        endTime: item?.endTime,
        jointPain: item?.jointPain,
        pumpRating: item?.pumpRating,
        workload: item?.workload,
        soreness: item?.soreness,
        week: item?.week,
        userMesocycleId: item?.userMesocycleId,
        index: item?.index,
        exerciseName: item?.exerciseName,
        idSoreness: item?.idSoreness,
        indexGroup: item?.indexGroup,
        isGenerateSets: item?.isGenerateSets,
      };
    }),
    sets_data: userSetHistoryLogs.map((item, index) => {
      return {
        id: item?.id,
        endTime: item?.endTime,
        startTime: item?.startTime,
        reps: item?.reps == '' ? null : item?.reps,
        weight: item?.weight === '' ? null : item?.weight,
        notes: item?.notes,
        injuries: item?.injuries,
        userId: userId,
        userMesocycleExercisesId: item?.userMesocycleExercisesId,
        weightOffer: item?.weightOffer == '' ? null : item?.weightOffer,
        repsOffer: item?.repsOffer == '' ? null : item?.repsOffer,
        index: item?.index,
        userMesocycleId: item?.userMesocycleId,
        setType: item?.setType,
        skip: item?.skip,
        baseWeight: item?.baseWeight,
        baseReps: item?.baseReps,
      };
    }),
  };
  if (
    data.userMesocycle_data.length > 0 ||
    data.userMesocycleDays_data.length > 0 ||
    data.userMesocycleExercises_data.length > 0 ||
    data.sets_data.length > 0
  ) {
    const res = await setUserMesocycleAllAction(data);
    if (res?.isSuccess) {
      await updateDatasdb(
        table.userMesocycle,
        'isSaveDB = ? WHERE id = ?',
        data.userMesocycle_data.map(item => [1, 0, item?.id]),
      );
      await updateDatasdb(
        table.userMesocycleDays,
        'isSaveDB = ? WHERE id = ?',
        data.userMesocycleDays_data.map(item => [1, 0, item?.id]),
      );
      await updateDatasdb(
        table.userMesocycleExercises,
        'isSaveDB = ? WHERE id = ?',
        data.userMesocycleExercises_data.map(item => [1, 0, item?.id]),
      );
      await updateDatasdb(
        table.userSetHistoryLogs,
        'isSaveDB = ? WHERE id = ?',
        data.sets_data.map(item => [1, 0, item?.id]),
      );
      return true;
    } else {
      if (res?.error?.message === txtErrorConnection) {
        return await saveUserMesocycleAllDB();
      } else {
        debugger;
        Sentry.captureException(
          new Error(res.error?.message || 'Unknown error'),
        );
        return false;
      }
    }
  } else {
    return true;
  }
};

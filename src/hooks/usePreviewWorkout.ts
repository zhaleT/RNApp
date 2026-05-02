import { useNetInfo } from '@react-native-community/netinfo';
import { useState, useCallback, useMemo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { syncDB } from '~/middleware/syncDB';
import { syncManager } from '~/middleware/syncMiddleware';
import { navigate } from '~/navigation/Methods';
import { getDatadb } from '~/services/sqllite/db';
import { table } from '~/services/supabase/tableName';
import { RootState } from '~/store';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { updateUserMesocycleDay } from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import { Exercise, RouteParams } from '~/types/previewWorkout';

export const useWorkoutData = (props: RouteParams) => {
  const netInfo = useNetInfo();
  const dispatch = useDispatch();
  const [exercisesAll, setExercisesAll] = useState<any[]>([]);
  const userMesocycle = useSelector(
    (state: RootState) => state.userMesocycle.value,
  );
  const userMesocycleExercises = useSelector(
    (state: RootState) => state.userMesocycleExercises.value,
  );
  const userMesocycleDays = useSelector(
    (state: RootState) => state.userMesocycleDays.value,
  );
  const userCustomExercises = useSelector(
    (state: RootState) => state.userCustomExercise.value,
  );
  const userSetHistoryLogs = useSelector(
    (state: RootState) => state.userSetHistoryLogs.value,
  );
  const [loaded, setLoaded] = useState(true);
  const [isBlur, setIsBlur] = useState(false);
  const [data, setData] = useState<Exercise[]>([]);

  const fetchExercises = useCallback(async () => {
    const exerciseItems = userMesocycleExercises.filter(
      p => p.userMesocycleDayId === props.previewWorkout.id && !p.isDelete,
    );
    const idsPlaceholder = exerciseItems
      .filter(p => p.exerciseId != null)
      .map(p => `'${p.exerciseId}'`)
      .join(',');
    const data = await getDatadb(
      `${table.Exercises_All}`,
      `WHERE id IN (${idsPlaceholder})`,
    );
    if (Array.isArray(data) && data.length > 0) {
      setExercisesAll(data);
    }
  }, [props.previewWorkout.id, userMesocycleExercises]);

  const processedData = useMemo(() => {
    if (exercisesAll.length === 0) return [];

    const exerciseItems = userMesocycleExercises.filter(
      p => p.userMesocycleDayId === props.previewWorkout.id && !p.isDelete,
    );
    const dataEx = exerciseItems.map(element => {
      const exercise = [...exercisesAll, ...userCustomExercises].find(
        p => p.id === element.exerciseId,
      ) as Exercise;
      return {
        name: exercise?.name ?? '',
        group: element.group,
        equipmentId: exercise?.equipmentId ?? 2,
        exerciseId: element.exerciseId.toString(),
        userMesocycleDayId: element.userMesocycleDayId,
        id: element.id,
        description: exercise?.description ?? '',
        date: element.date,
        week: element.week,
        index: element.index,
        start: false,
        isGenerateSets: element.isGenerateSets,
      };
    });
    return dataEx.sort((a, b) => a.index - b.index);
  }, [
    exercisesAll,
    userMesocycleExercises,
    props.previewWorkout.id,
    userCustomExercises,
  ]);
  useEffect(() => {
    if (exercisesAll.length > 0) return;
    fetchExercises();
  }, [exercisesAll, fetchExercises]);

  useEffect(() => {
    setLoaded(false);
    setData(processedData);
    setTimeout(() => setLoaded(true), 200);
  }, [processedData]);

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

  const startWorkout = useCallback(async () => {
    if (!checkNetwork()) return;
    const userMesocycleStartId = userMesocycle?.id;
    const userMesocycleDayStartId = userMesocycleDays.find(
      (p: any) =>
        p.start &&
        p.userMesocycleId === userMesocycleStartId &&
        (p.endTime == null || p.endTime === ''),
    );

    if (
      userMesocycleDayStartId?.id === props.previewWorkout.id ||
      !userMesocycleDayStartId
    ) {
      const currentUserMesocycleExercises = userMesocycleExercises.filter(
        (p: any) =>
          p.userMesocycleDayId === props.previewWorkout.id &&
          !p.isDelete &&
          !p.isGenerateSets,
      );
      const allExercisesProgrammed = currentUserMesocycleExercises.every(
        (element: any) =>
          userSetHistoryLogs.some(
            (p: any) =>
              p.userMesocycleExercisesId === element.id &&
              !p.isDelete &&
              !p.skip,
          ),
      );

      if (
        currentUserMesocycleExercises.length === 0 ||
        allExercisesProgrammed
      ) {
        const newItemDay = {
          ...props.previewWorkout,
          start: true,
        };
        dispatch(updateUserMesocycleDay(newItemDay));
        syncDB.update(table.userMesocycleDays, newItemDay).then(() => {});
        navigate('StartedWorkoutRoot', {
          screen: 'StartedWorkoutScreen',
          params: { name: props.name, item: props.previewWorkout },
        });
      } else {
        dispatch(
          setAlertMsg({
            aType: 'danger',
            txtResultSave:
              'Can’t start a new workout while number exercises has not been programed yet',
          }),
        );
      }
    } else {
      dispatch(
        setAlertMsg({
          aType: 'danger',
          txtResultSave:
            'Can’t start a new workout while another workout is in progress',
        }),
      );
    }
  }, [
    dispatch,
    netInfo.isConnected,
    netInfo.isInternetReachable,
    props.name,
    props.previewWorkout,
    userMesocycle?.id,
    userMesocycleDays,
    userMesocycleExercises,
    userSetHistoryLogs,
  ]);
  return { loaded, data, setIsBlur, isBlur, startWorkout };
};

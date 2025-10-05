import React, {useCallback, useMemo, useState} from 'react';
import {useIsFocused} from '@react-navigation/native';
import {getDatadb} from '~/services/sqllite/db';
import {navigate} from '~/navigation/Methods';
import {table} from '~/services/supabase/tableName';
import {userMesocycleModel} from '~/store/userMesocycle/userMesocycleSlice';
import {userMesocycleDayModel} from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import {userMesocycleExercisesModel} from '~/store/userMesocycleExercises/userMesocycleExercisesSlice';
import {WorkoutHistoryDetailProps} from '~/types/workoutHistory';
import {userSetHistoryLogsModel} from '~/store/userSetHistoryLogs/userSetHistoryLogsSlice';

export const useWorkoutHistory = () => {
  const isFocused = useIsFocused();
  const [loading, setLoading] = useState(false);

  const [isBlur, setBlur] = useState(false);

  const [data, setData] = useState<userMesocycleModel[]>([]);
  const matchString = useCallback(
    (string: string, words: string[]) =>
      words.some(word => string.toLowerCase().includes(word)),
    [],
  );
  const getData = React.useCallback(async () => {
    setBlur(false);
    setLoading(true);
    const userMesocycles = await getDatadb(
      `${table.userMesocycle}`,
      'WHERE isDelete = 0',
    );
    const userSetHistoryLogs = await getDatadb(
      `${table.userSetHistoryLogs}`,
      'WHERE isDelete = 0 AND endTime AND endTime!= ""',
    );
    if (
      userMesocycles &&
      Array.isArray(userMesocycles) &&
      userSetHistoryLogs &&
      Array.isArray(userSetHistoryLogs)
    ) {
      const mesocycleIdsWithLogs = new Set(
        userSetHistoryLogs.map(log => log.userMesocycleId),
      );

      const filteredMesocycles = userMesocycles.filter(meso =>
        mesocycleIdsWithLogs.has(meso.id),
      );

      setData(
        filteredMesocycles.sort(
          (a, b) => new Date(b?.date).getTime() - new Date(a?.date).getTime(),
        ),
      );
    }

    setLoading(false);
  }, []);
  const search = useCallback(
    (searchString: string) => {
      if (searchString.trim() !== '') {
        const searchWords = searchString
          .toLowerCase()
          .split(' ')
          .filter((x: string) => x !== '');
        const filteredByUserMesocycleName = data.filter(item =>
          matchString(item.name.toLowerCase(), searchWords),
        );
        setData(filteredByUserMesocycleName);
      } else {
        getData();
      }
    },
    [data, getData, matchString],
  );
  const showDetails = React.useCallback((itemKey: userMesocycleModel) => {
    navigate('TrainingStack', {
      screen: 'WorkoutHistoryDetailRoot',
      params: {
        screen: 'WorkoutHistoryDetailScreen',
        params: {
          userMesocycle: itemKey,
        },
      },
    });
  }, []);

  React.useEffect(() => {
    if (isFocused) {
      getData();
    }
  }, [isFocused]);
  return {
    loading,
    showDetails,
    search,
    isBlur,
    setBlur,
    data,
  };
};
interface UserDataState {
  userMesocycleDays: userMesocycleDayModel[];
  userMesocycleExercises: userMesocycleExercisesModel[];
  userSetHistoryLogs: userSetHistoryLogsModel[];
}
export const useWorkoutHistoryDetail = ({
  userMesocycle,
}: WorkoutHistoryDetailProps) => {
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState<UserDataState>({
    userMesocycleDays: [],
    userMesocycleExercises: [],
    userSetHistoryLogs: [],
  });

  const [showMoadlFeedback, setShowMoadlFeedback] = useState<{
    exercise: userMesocycleExercisesModel | null;
    show: boolean;
    type: number[];
  }>({
    exercise: null,
    show: false,
    type: [],
  });
  const [showModalInfo, setShowModalInfo] = useState({
    show: false,
    txt: '',
    title: '',
  });
  const [showModalCalender, setShowModalCalender] = useState(false);
  const [isBlur, setBlur] = useState(false);

  const [userMesocycleDayCurrent, setUserMesocycleDayCurrent] =
    useState<userMesocycleDayModel>();
  const [showMesocycleStatus, setShowMesocycleStatus] = useState(false);
  const [userMesocycleExercisesCurrent, setUserMesocycleExercisesCurrent] =
    useState<userMesocycleExercisesModel[]>();

  const changeUserMesocycleDay = React.useCallback(
    (item: userMesocycleDayModel, userDataItem?: UserDataState) => {
      const allData = userDataItem ?? userData;
      const userMesocycleDayCurrentItems = allData.userMesocycleDays.find(
        p => p.id === item.id,
      );
      const userMesocycleExercisesCurrentItems = allData.userMesocycleExercises
        .filter(p => p.userMesocycleDayId === item.id && p.endTime != null)
        .sort((a, b) => Number(a.startTime) - Number(b.startTime));
      setUserMesocycleDayCurrent(userMesocycleDayCurrentItems);
      setUserMesocycleExercisesCurrent(userMesocycleExercisesCurrentItems);
      setShowModalCalender(false);
    },
    [userData],
  );
  const handleData = useCallback(async () => {
    // Fetch all data in parallel
    const [
      userMesocycleDaysdb,
      userMesocycleExercisesdb,
      userSetHistoryLogsdb,
    ] = await Promise.all([
      getDatadb(
        table.userMesocycleDays,
        `WHERE isDelete = 0 AND userMesocycleId=="${userMesocycle.id}"`,
      ),
      getDatadb(
        table.userMesocycleExercises,
        `WHERE isDelete = 0 AND userMesocycleId=="${userMesocycle.id}"`,
      ),
      getDatadb(
        table.userSetHistoryLogs,
        `WHERE isDelete = 0 AND endTime AND userMesocycleId=="${userMesocycle.id}"`,
      ),
    ]);
    const newData = {
      userMesocycleDays: userMesocycleDaysdb as userMesocycleDayModel[],
      userMesocycleExercises:
        userMesocycleExercisesdb as userMesocycleExercisesModel[],
      userSetHistoryLogs: userSetHistoryLogsdb as userSetHistoryLogsModel[],
    };
    setUserData(newData);
    const userSetHistoryLogsLast = newData.userSetHistoryLogs.sort(
      (a, b) => b.endTime - a.endTime,
    );
    const userMesocycleExercisesLast = newData.userMesocycleExercises.find(
      p => p.id === userSetHistoryLogsLast[0].userMesocycleExercisesId,
    );
    const userMesocycleDaysLast = newData.userMesocycleDays.find(
      p => p.id === userMesocycleExercisesLast?.userMesocycleDayId,
    );
    if (userMesocycleDaysLast) {
      changeUserMesocycleDay(userMesocycleDaysLast, newData);
    }
    setLoading(false);
  }, [changeUserMesocycleDay, userMesocycle.id]);
  React.useEffect(() => {
    setLoading(true);
    handleData();
  }, []);
  const clickFeedback = React.useCallback(
    (item: userMesocycleExercisesModel) => {
      setShowMoadlFeedback({
        exercise: item,
        show: true,
        type: [1, 2, 3, 4],
      });
    },
    [],
  );

  const isSkipAllSets = useMemo(() => {
    if (showMoadlFeedback.exercise) {
      return userData.userSetHistoryLogs.find(
        p =>
          p.userMesocycleExercisesId === showMoadlFeedback.exercise?.id &&
          p.endTime != null &&
          !p.skip,
      )
        ? false
        : true;
    }
  }, [showMoadlFeedback.exercise, userData.userSetHistoryLogs]);

  return {
    showMoadlFeedback,
    setShowMoadlFeedback,
    showModalInfo,
    setShowModalInfo,
    showModalCalender,
    setShowModalCalender,
    isBlur,
    userMesocycleDayCurrent,
    userMesocycleExercisesCurrent,
    clickFeedback,
    changeUserMesocycleDay,
    showMesocycleStatus,
    setShowMesocycleStatus,
    setBlur,
    isSkipAllSets,
    userData,
    loading,
  };
};

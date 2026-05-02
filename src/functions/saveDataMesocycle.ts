import { userMesocycleExercisesModel } from '~/store/userMesocycleExercises/userMesocycleExercisesSlice';
import { userMesocycleDayModel } from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import { userSetHistoryLogsModel } from '~/store/userSetHistoryLogs/userSetHistoryLogsSlice';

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

  const exerciseIdsWithActiveSets = new Set(
    activeSets.map(s => s.userMesocycleExercisesId),
  );

  const userMeExDayGroup1 = userMeExDay.filter(exercise =>
    exerciseIdsWithActiveSets.has(exercise.id),
  );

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

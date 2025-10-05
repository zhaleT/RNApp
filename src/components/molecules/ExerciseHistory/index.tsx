import React, {memo} from 'react';
import {View, StyleSheet, Text} from 'react-native';
import {useSelector} from 'react-redux';
import {
  ContainerCardMain,
  ExerciseDetailInfo,
  ExerciseHistoryInfo,
} from '~/components';
import {scale, verticalScale} from '~/utils/styles';
import {space_12, space_20, space_4, space_8} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {getDatadb} from '~/services/sqllite/db';
import {table} from '~/services/supabase/tableName';
import {
  Exercise,
  ExerciseHeaderProps,
  ExerciseHistoryProps,
} from '~/types/setsAndReps';
import {userSetHistoryLogsModel} from '~/store/userSetHistoryLogs/userSetHistoryLogsSlice';
import {userCustomExerciseModel} from '~/store/userCustomExercise/userCustomExerciseSlice';
import {RootState} from '~/store';
// ExerciseHeader.tsx

const ExerciseHeader: React.FC<ExerciseHeaderProps> = memo(
  ({nameMesocycle, week, showHistory, userSetHistoryLogsEx}) => {
    if (userSetHistoryLogsEx.length === 0) {
      return null;
    }

    return (
      <View style={styles.mainTitle}>
        {!showHistory && (
          <Text style={Gstyles.txt_14_Gray_100}>{nameMesocycle}</Text>
        )}
        <Text style={Gstyles.txt_14_Gray_100}>{week}</Text>
      </View>
    );
  },
);
// ExerciseInfo.tsx

const ExerciseHistory: React.FC<ExerciseHistoryProps> = memo(
  ({
    itemExercise,
    showHistory,
    clickBodyWight,
    clickAssistant,
    clickFeedback,
    showMesocycleName,
    indexSelected,
  }) => {
    const [exercisedb, setExercisedb] = React.useState<
      Exercise | userCustomExerciseModel
    >();
    const [userSetHistoryLogsEx, setUserSetHistoryLogsEx] = React.useState<
      userSetHistoryLogsModel[]
    >([]);
    const [week, setWeek] = React.useState<string>('');
    const [nameMesocycle, setNameMesocycle] = React.useState();

    const userMesocycleDays = useSelector(
      (state: RootState) => state.userMesocycleDays.value,
    );
    const userMesocycleExercises = useSelector(
      (state: RootState) => state.userMesocycleExercises.value,
    );
    const userSetHistoryLogs = useSelector(
      (state: RootState) => state?.userSetHistoryLogs.value,
    );
    const userCustomExercises = useSelector(
      (state: RootState) => state.userCustomExercise.value,
    );
    const handleData = React.useCallback(async () => {
      const dataEx = await getDatadb(
        `${table.Exercises_All}`,
        `WHERE id = '${itemExercise.exerciseId}'`,
      );
      if (Array.isArray(dataEx) && dataEx.length > 0) {
        setExercisedb(dataEx[0]);
      } else {
        const customExercise = userCustomExercises.find(
          p => p.id === itemExercise.exerciseId.toString(),
        );
        setExercisedb(customExercise);
      }
      let itemsHistorySets = userSetHistoryLogs.filter(
        p => p.userMesocycleExercisesId === itemExercise.id && !p.isDelete,
      );
      if (itemsHistorySets.length === 0) {
        itemsHistorySets = (await getDatadb(
          `${table.userSetHistoryLogs}`,
          `WHERE userMesocycleExercisesId = '${itemExercise.id}' AND isDelete = 0`,
        )) as userSetHistoryLogsModel[];
        const dataUME = await getDatadb(
          table.userMesocycleExercises,
          `WHERE id = '${itemExercise.id}'`,
        );

        if (Array.isArray(dataUME) && dataUME.length > 0) {
          const dataUMD = await getDatadb(
            table.userMesocycleDays,
            `WHERE id = '${dataUME[0].userMesocycleDayId}'`,
          );

          const dataUM = await getDatadb(
            table.userMesocycle,
            `WHERE id = '${itemExercise.userMesocycleId}'`,
          );

          if (
            Array.isArray(dataUM) &&
            Array.isArray(dataUMD) &&
            dataUMD.length > 0 &&
            dataUM.length > 0
          ) {
            setWeek(
              Number(dataUM[0].weekReload) === Number(dataUMD[0]?.week)
                ? `Deload - Day ${dataUMD[0]?.indexInWeek + 1}`
                : `Week ${dataUMD[0]?.week} - Day ${
                    dataUMD[0]?.indexInWeek + 1
                  }`,
            );
            setNameMesocycle(showMesocycleName ? dataUM[0]?.name : '  ');
          }
        }
      } else {
        const dataUME = userMesocycleExercises.find(
          p => p.id === itemExercise.id,
        );

        const dataUMD = userMesocycleDays.find(
          p => p.id === dataUME?.userMesocycleDayId,
        );
        setWeek(
          `Week ${dataUMD?.week} - Day ${(dataUMD?.indexInWeek || 0) + 1}`,
        );
      }
      const newItemSet = [
        ...itemsHistorySets.sort((a, b) => Number(a.index) - Number(b.index)),
        //   .filter(p => !p.skip)
        //   .sort((a, b) => Number(b.reps) - Number(a.reps))
        //   .sort((a, b) => Number(b.weight) - Number(a.weight)),
        // // .sort((a, b) => a.setType - b.setType),
        // ...itemsHistorySets.filter(p => p.skip),
      ];
      setUserSetHistoryLogsEx(newItemSet);
    }, [
      itemExercise.exerciseId,
      itemExercise.id,
      itemExercise.userMesocycleId,
      showMesocycleName,
      userCustomExercises,
      userMesocycleDays,
      userMesocycleExercises,
      userSetHistoryLogs,
    ]);
    React.useEffect(() => {
      handleData();
    }, [itemExercise]);
    return (
      <View style={styles.container}>
        <ExerciseHeader
          nameMesocycle={nameMesocycle}
          week={week}
          showHistory={showHistory}
          userSetHistoryLogsEx={userSetHistoryLogsEx}
        />
        <ContainerCardMain disable={true}>
          <View style={styles.content}>
            <ExerciseHistoryInfo
              exercisedb={exercisedb}
              showHistory={showHistory}
              itemExercise={itemExercise}
              clickFeedback={clickFeedback}
              clickBodyWight={clickBodyWight}
              clickAssistant={clickAssistant}
              userSetHistoryLogsEx={userSetHistoryLogsEx}
            />
            {userSetHistoryLogsEx.map((item, index) => {
              const isSelected =
                indexSelected === index ||
                (indexSelected &&
                  indexSelected > index &&
                  userSetHistoryLogsEx.length - 1 === index) ||
                showHistory;
              return (
                <View key={Math.random() + ''}>
                  <ExerciseDetailInfo
                    item={item}
                    index={index}
                    selected={isSelected}
                  />
                </View>
              );
            })}
          </View>
        </ContainerCardMain>
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.clickFeedback === nextProps.clickFeedback &&
    prevProps.itemExercise === nextProps.itemExercise &&
    prevProps.showHistory === nextProps.showHistory &&
    prevProps.clickBodyWight === nextProps.clickBodyWight &&
    prevProps.clickAssistant === nextProps.clickAssistant,
);
export default ExerciseHistory;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: scale(space_20),
    marginBottom: verticalScale(space_12),
  },
  content: {
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_8),
  },
  mainTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: verticalScale(space_4),
    width: '100%',
  },
});

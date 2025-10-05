import {Text, Platform, View} from 'react-native';
import React, {memo} from 'react';
import {useSelector} from 'react-redux';
import {ExerciseCard} from '~/components';
import {Gstyles} from '~/style/Gstyles';
import {RootState} from '~/store';
import {Exercise} from '~/types/previewWorkout';

var RNFS = require('react-native-fs');

const ShowExerciseCard: React.FC<{exercise: Exercise}> = memo(
  ({exercise}) => {
    const userSetHistoryLogs = useSelector(
      (state: RootState) => state.userSetHistoryLogs.value,
    );
    const itemSets = userSetHistoryLogs.filter(
      p => p.userMesocycleExercisesId === exercise.id && !p.isDelete && !p.skip,
    );
    const countSets = itemSets.filter(
      (p, index) => index === itemSets.findIndex(t => t.id === p.id),
    ).length;
    const getImage = () => {
      return {
        uri:
          (Platform.OS === 'ios' ? '' : 'file:') +
          `${RNFS.DocumentDirectoryPath}/sculp/${exercise?.equipmentId}.webp`,
      };
    };
    return (
      <ExerciseCard
        key={Math.random()}
        iconSource={getImage()}
        group={exercise.group}
        sets={countSets}
        onLine={true}
        isGenerateSets={exercise.isGenerateSets}
        fromPrev={true}>
        <Text style={Gstyles.txt_13_bold_Green_100}>{exercise.name}</Text>
        <View style={{width: '100%'}}>
          <Text
            style={[Gstyles.txt_10_Gray_100]}
            numberOfLines={8}
            ellipsizeMode="tail">
            {exercise.description}
          </Text>
        </View>
      </ExerciseCard>
    );
  },
  (prevProps, nextProps) => prevProps.exercise === nextProps.exercise,
);
export default ShowExerciseCard;

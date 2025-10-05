import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  Platform,
} from 'react-native';
import React, {memo, useCallback, useMemo} from 'react';
import {SetsRIR} from '~/components';
import {Colors} from '~/style';
import {scale, verticalScale} from '~/utils/styles';
import {Gstyles} from '~/style/Gstyles';
import {space_12, space_4, space_8} from '~/constants';
import {useSelector} from 'react-redux';
import {ExerciseInfoParams} from '~/types/setsAndReps';
import {RootState} from '~/store';
var RNFS = require('react-native-fs');

const ExerciseInfo: React.FC<ExerciseInfoParams> = memo(
  ({exerciseMeso, exercise, showModalRIR, addComment}) => {
    const userSetHistoryLogs = useSelector(
      (state: RootState) => state.userSetHistoryLogs.value,
    );
    const countSet = useMemo(() => {
      return userSetHistoryLogs.filter(
        p => !p.isDelete && p.userMesocycleExercisesId === exerciseMeso?.id,
      ).length;
    }, [exerciseMeso?.id, userSetHistoryLogs]);

    const getImage = useCallback((equipmentId: string) => {
      return {
        uri:
          (Platform.OS === 'ios' ? '' : 'file:') +
          `${RNFS.DocumentDirectoryPath}/sculp/${equipmentId}.webp`,
      };
    }, []);

    return (
      <View style={[styles.background, styles.main]}>
        <View style={[styles.background, styles.rowing]}>
          <Image
            style={styles.imageStyle}
            source={getImage(exercise?.equipmentId?.toString() || '2')}
            resizeMode="contain"
          />
          <View style={{width: '75%'}}>
            <ScrollView
              style={styles.viewDescription}
              nestedScrollEnabled={true}>
              <Text
                style={[Gstyles.txt_10_Gray_200, styles.exerciseDescription]}>
                {exercise?.description}
              </Text>
            </ScrollView>
            <View style={styles.rir}>
              <SetsRIR
                sets={countSet}
                group={exercise?.group || ''}
                showModalRIR={showModalRIR}
                addComment={addComment}
              />
              {exerciseMeso?.comment && exerciseMeso?.comment != null && (
                <Text style={Gstyles.txt_12_Blue_100}>
                  {exerciseMeso?.comment}
                </Text>
              )}
            </View>
          </View>
        </View>
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.exerciseMeso === nextProps.exerciseMeso &&
    prevProps.showModalRIR === nextProps.showModalRIR &&
    prevProps.exercise === nextProps.exercise,
);

export default ExerciseInfo;
const styles = StyleSheet.create({
  main: {},
  scrollView: {maxWidth: '90%'},

  rir: {marginTop: verticalScale(space_4), marginHorizontal: scale(space_8)},
  background: {
    backgroundColor: Colors.GRAY_1000,
  },
  exerciseDescription: {
    marginHorizontal: scale(space_8),
  },
  rowing: {
    display: 'flex',
    marginHorizontal: scale(space_8),
    marginVertical: verticalScale(space_12),
    flexDirection: 'row',
  },
  imageStyle: {
    width: '25%',
    aspectRatio: 1,
  },
  viewDescription: {
    flexGrow: 1,
    height: verticalScale(84),
  },
});

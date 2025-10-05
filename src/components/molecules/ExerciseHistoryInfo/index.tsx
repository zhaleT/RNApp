import React, {memo, useCallback} from 'react';
import {View, StyleSheet, Text, TouchableOpacity, Platform} from 'react-native';
import {Colors} from '~/style';
import {scale, verticalScale} from '~/utils/styles';
import FastImage from 'react-native-fast-image';
import {space_12, space_48, space_60} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {ExerciseInfoProps} from '~/types/setsAndReps';
import {RootState} from '~/store';
import {useSelector} from 'react-redux';
var RNFS = require('react-native-fs');

// ExerciseHeader.tsx

const ExerciseHistoryInfo: React.FC<ExerciseInfoProps> = memo(
  ({
    exercisedb,
    showHistory,
    itemExercise,
    clickFeedback,
    clickBodyWight,
    clickAssistant,
    userSetHistoryLogsEx,
  }) => {
    const {mu, weight} = useSelector((state: RootState) => state.user.value);

    const getImage = useCallback(() => {
      let equipmentId = exercisedb?.equipmentId;

      return {
        uri:
          (Platform.OS === 'ios' ? '' : 'file:') +
          `${RNFS.DocumentDirectoryPath}/sculp/${equipmentId}.webp`,
      };
    }, [exercisedb]);
    return (
      <View style={styles.viewTitile}>
        <View style={styles.main}>
          {showHistory && (
            <FastImage
              resizeMode={FastImage.resizeMode.contain}
              style={[styles.imageStyle]}
              source={getImage()}
            />
          )}

          <View style={showHistory && styles.content}>
            {showHistory && (
              <View style={styles.viewExercise}>
                <View
                  style={{
                    width: '85%',
                  }}>
                  <Text style={[Gstyles.txt_13_Green_100]}>
                    {itemExercise.exerciseName}
                  </Text>
                  <Text style={[Gstyles.txt_10_Gray_100]}>
                    {itemExercise.group}
                  </Text>
                </View>
                {showHistory && (
                  <TouchableOpacity
                    onPress={() => clickFeedback(itemExercise, false)}>
                    <Text
                      style={[
                        Gstyles.txt_13_Gray_600,
                        {color: Colors.GRAY_200},
                      ]}>
                      Feedback
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
            {(exercisedb?.bodyweight === 8 ||
              exercisedb?.bodyweight === 9 ||
              exercisedb?.bodyweight === 6) && (
              <TouchableOpacity
                onPress={() =>
                  exercisedb?.bodyweight === 8 || exercisedb?.bodyweight === 9
                    ? clickBodyWight()
                    : clickAssistant()
                }>
                <Text
                  style={[
                    Gstyles.txt_13_Gray_600,
                    showHistory && {textAlign: 'left'},
                  ]}>
                  {exercisedb?.bodyweight === 8 || exercisedb?.bodyweight === 9
                    ? 'Bodyweight'
                    : `Assistant machine @${
                        mu === '1'
                          ? (Number(weight) / 2.20462).toFixed(2).toString()
                          : weight
                      } ${mu === '1' ? 'kg' : 'lbs'}`}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
        {!showHistory && userSetHistoryLogsEx.length > 0 && (
          <TouchableOpacity onPress={() => clickFeedback(itemExercise, false)}>
            <Text
              style={[
                Gstyles.txt_13_Gray_600,
                showHistory && {color: Colors.GRAY_200},
              ]}>
              Feedback
            </Text>
          </TouchableOpacity>
        )}
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.exercisedb === nextProps.exercisedb &&
    prevProps.showHistory === nextProps.showHistory &&
    prevProps.itemExercise === nextProps.itemExercise &&
    prevProps.clickFeedback === nextProps.clickFeedback &&
    prevProps.clickBodyWight === nextProps.clickBodyWight &&
    prevProps.clickAssistant === nextProps.clickAssistant &&
    prevProps.userSetHistoryLogsEx === nextProps.userSetHistoryLogsEx,
);

export default ExerciseHistoryInfo;

const styles = StyleSheet.create({
  main: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  viewTitile: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  imageStyle: {
    height: verticalScale(space_60),
    width: scale(space_48),
    justifyContent: 'center',
    alignContent: 'center',
    borderRadius: 10,
    zIndex: 5,
  },
  viewExercise: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  content: {
    width: '80%',
    marginLeft: scale(space_12),
  },
});

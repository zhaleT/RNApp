import {StyleSheet, Text, View} from 'react-native';
import React, {memo} from 'react';
import {Gstyles} from '~/style/Gstyles';
import {verticalScale} from '~/utils/styles';
import {HistoryItemWorkoutProps} from '~/types/workoutHistory';

const HistoryItemWorkout: React.FC<HistoryItemWorkoutProps> = memo(
  ({data}: HistoryItemWorkoutProps) => {
    return (
      <View style={styles.main}>
        <View key={Math.random()} style={styles.container}>
          <Text
            style={[Gstyles.txt_13_Green_100, styles.textAlignLeft]}
            key={Math.random() + ''}>
            {data?.exerciseName}
          </Text>
          <Text style={[Gstyles.txt_16_Gray_100, styles.textAlignRight]}>
            {data?.sets + ' sets'}
          </Text>
        </View>
      </View>
    );
  },
  (prevProps, nextProps) => {
    return prevProps.data === nextProps.data;
  },
);
export default HistoryItemWorkout;
const styles = StyleSheet.create({
  main: {
    width: '100%',
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: verticalScale(20),
  },
  textAlignLeft: {
    textAlign: 'left',
  },
  textAlignRight: {
    textAlign: 'right',
  },
});

import React from 'react';
import {View, StyleSheet, Text} from 'react-native';
import {
  space_12,
  space_16,
  space_20,
  space_36,
  space_8,
  timeSelectMonk,
} from '~/constants';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';

export interface HistoryLogProps {
  timeMin: string | null;
  time: string;
  name: string | null;
  iconSource: React.ReactNode;
  timeSelect: number;
}
const HistoryLog: React.FC<HistoryLogProps> = React.memo(
  ({timeMin, time, name, iconSource, timeSelect}: HistoryLogProps) => {
    return (
      <View key={Math.random() + '-'} style={[styles.container]}>
        {iconSource && iconSource}
        <View style={[styles.rightContainer]}>
          <View style={styles.title}>
            <Text style={Gstyles.txt_11_Gray_300}>
              {timeSelectMonk[timeSelect || 0]}
            </Text>
            <Text style={Gstyles.txt_11_Gray_300}>{time}</Text>
          </View>
          <View style={styles.styleRunning}>
            <Text style={Gstyles.txt_16_Gray_200}>
              {name}
              {name ? ':' : ''}
            </Text>
            <Text style={Gstyles.txt_13_bold_Green_100}>
              {timeMin} {name !== 'Steps' && 'Min'}
            </Text>
          </View>
        </View>
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.timeMin === nextProps.timeMin &&
    prevProps.time === nextProps.time &&
    prevProps.name === nextProps.name &&
    prevProps.iconSource === nextProps.iconSource &&
    prevProps.timeSelect === nextProps.timeSelect,
);
export default HistoryLog;
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.GRAY_1000,
    flexDirection: 'row',
    marginBottom: verticalScale(space_8),
    borderRadius: space_8,
    height: verticalScale(110),
  },
  rightContainer: {
    width: scale(250),
    paddingRight: scale(space_8),
    paddingLeft: scale(space_20),
    paddingTop: verticalScale(space_12),
  },
  title: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: verticalScale(space_20),
  },
  styleRunning: {
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
    backgroundColor: Colors.WHITE,
    borderRadius: 18,
    justifyContent: 'space-between',
    paddingLeft: scale(space_8),
    paddingRight: scale(space_16),
    height: verticalScale(space_36),
  },
});

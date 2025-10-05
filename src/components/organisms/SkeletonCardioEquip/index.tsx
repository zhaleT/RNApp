import React, {useMemo} from 'react';
import {View, StyleSheet} from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {space_12, space_4} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';

export default function SkeletonCardioEquip() {
  const item = useMemo(() => {
    return <View style={styles.item}></View>;
  }, []);

  return (
    <View style={[styles.main]}>
      <View style={styles.container}>
        <SkeletonPlaceholder borderRadius={10}>{item}</SkeletonPlaceholder>
      </View>
      <View style={styles.container}>
        <SkeletonPlaceholder borderRadius={10}>{item}</SkeletonPlaceholder>
      </View>
      <View style={styles.container}>
        <SkeletonPlaceholder borderRadius={10}>{item}</SkeletonPlaceholder>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  main: {
    justifyContent: 'center',
    alignItems: 'flex-start',
    width: '100%',
    height: '40%',
    flexDirection: 'row',
    marginTop: verticalScale(space_12),
  },
  container: {
    width: '30%',
    height: verticalScale(150),
    marginHorizontal: scale(space_4),
  },
  item: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
  },
});

import React, {useMemo} from 'react';
import {View, StyleSheet, Platform} from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {Colors} from '~/style';
import {scale, verticalScale} from '~/utils/styles';
import {Gstyles} from '~/style/Gstyles';
import {
  heightSize,
  space_16,
  space_20,
  space_4,
  space_56,
  space_8,
} from '~/constants';

export default function SkeletonMesocycle() {
  const item = useMemo(() => {
    return (
      <View style={styles.main1}>
        <View style={styles.mainItem}>
          <View style={styles.item} />
          <View style={styles.item2} />
        </View>
        <View style={styles.item3} />
      </View>
    );
  }, []);
  const card = useMemo(() => {
    return (
      <View style={[Gstyles.shadowL2T1, styles.container]}>
        <View style={[Gstyles.shadowL1T1, styles.skeletonItem]}>
          <SkeletonPlaceholder borderRadius={4}>{item}</SkeletonPlaceholder>
        </View>
      </View>
    );
  }, [item]);

  return (
    <View
      style={[
        styles.main,
        {
          marginTop: verticalScale(
            Platform.OS == 'android' ? heightSize : heightSize - space_20,
          ),
        },
      ]}>
      {card}
      {card}
      {card}
      {card}
      {card}
      {card}
      {card}
      {card}
      {card}
      {card}
      {card}
    </View>
  );
}
const styles = StyleSheet.create({
  main: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: '100%',
    height: '100%',
    paddingHorizontal: scale(space_16),
  },
  container: {
    width: '100%',
    height: verticalScale(space_56),
    alignItems: 'center',
    marginBottom: verticalScale(space_16),
  },
  main1: {
    width: '100%',
    height: '100%',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    marginTop: verticalScale(space_4),
  },
  skeletonItem: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    width: '100%',
    height: '100%',
    borderRadius: 10,
    backgroundColor: Colors.GRAY_1000,
  },
  mainItem: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    flexDirection: 'column',
    width: '85%',
    height: '90%',
  },
  item: {
    width: '25%',
    height: '20%',
    borderRadius: 10,
    marginHorizontal: scale(space_4),
  },
  item2: {
    width: '70%',
    height: '15%',
    borderRadius: 10,
    marginHorizontal: scale(space_4),
    marginTop: verticalScale(space_8),
  },
  item3: {
    width: '13%',
    height: '30%',
    borderRadius: 10,
    marginTop: verticalScale(space_16),
  },
});

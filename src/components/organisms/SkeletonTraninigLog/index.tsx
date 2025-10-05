import React, {memo, useMemo} from 'react';
import {View, StyleSheet, Platform} from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {Colors} from '~/style';
import {scale, verticalScale} from '~/utils/styles';
import {Gstyles} from '~/style/Gstyles';
import {heightSize, space_16, space_20, space_4} from '~/constants';

function SkeletonTraninigLog() {
  const item = useMemo(() => {
    return (
      <View style={styles.main1}>
        <View style={styles.main}>
          <View style={styles.item3} />
          <View style={styles.mainItem1}>
            <View style={styles.mainItem}>
              <View style={styles.item} />
              <View style={styles.item} />
              <View style={styles.item} />
              <View style={styles.item} />
            </View>
            <View style={styles.mainItem}>
              <View style={styles.item} />
              <View style={styles.item} />
              <View style={styles.item} />
              <View style={styles.item} />
            </View>
          </View>
        </View>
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
  }, []);
  return (
    <View
      style={[
        Gstyles.mainCard,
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
    </View>
  );
}
export default memo(SkeletonTraninigLog);
const styles = StyleSheet.create({
  main: {
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    width: '80%',
    height: '100%',
  },
  container: {
    width: '100%',
    height: verticalScale(150),
    alignItems: 'center',
    marginBottom: verticalScale(space_16),
  },
  main1: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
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
    flexDirection: 'column',
    width: '30%',
    paddingHorizontal: scale(space_20),
  },
  mainItem1: {
    flexDirection: 'row',
    width: '90%',
    justifyContent: 'space-between',
  },
  item: {
    width: '100%',
    height: '15%',
    borderRadius: 10,
    marginHorizontal: scale(space_4),
    marginTop: verticalScale(space_4),
  },
  item3: {
    width: '100%',
    height: '25%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: verticalScale(space_16),
    borderRadius: 7,
  },
});

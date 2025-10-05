import React, {useMemo} from 'react';
import {View, StyleSheet, Platform} from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {
  heightSize,
  space_12,
  space_20,
  space_24,
  space_4,
  space_48,
  space_8,
} from '~/constants';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';

export default function SkeletonPreviewWorkout() {
  const item = useMemo(() => {
    return (
      <View style={styles.main}>
        <View style={styles.main1}>
          <View style={styles.image}>
            <View style={styles.image1} />
          </View>
          <View style={styles.mainItem}>
            <View style={styles.containerItem} />
            <View style={styles.containerItem} />
            <View style={styles.containerItem} />
            <View style={styles.containerItem} />
            <View style={styles.containerItem} />
          </View>
        </View>
        <View style={styles.content}>
          <View style={styles.item} />
          <View style={styles.item} />
          <View style={styles.item} />
        </View>
      </View>
    );
  }, []);
  const card = useMemo(() => {
    return (
      <View style={[styles.container]}>
        <View style={styles.skeletonItem}>
          <SkeletonPlaceholder borderRadius={4}>{item}</SkeletonPlaceholder>
        </View>
      </View>
    );
  }, [item]);

  return (
    <View
      style={[
        Gstyles.mainCard,
        {
          marginTop: verticalScale(
            Platform.OS == 'android' ? heightSize : heightSize - space_24,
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
const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: verticalScale(150),
    alignItems: 'center',
    marginBottom: verticalScale(space_12),
  },
  main: {
    width: '100%',
    height: '100%',
  },
  main1: {
    width: '100%',
    height: '70%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  skeletonItem: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    height: '100%',
    borderRadius: 10,
    backgroundColor: Colors.GRAY_1000,
    width: '100%',
  },
  mainItem: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'column',
    width: '60%',
    height: '100%',
    marginTop: verticalScale(space_20),
  },
  containerItem: {
    width: '100%',
    height: '13%',
    borderRadius: 10,
    marginTop: verticalScale(space_4),
  },
  image: {
    width: '30%',
    height: '100%',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    marginTop: verticalScale(space_48),
  },
  image1: {
    width: '60%',
    height: '50%',
    borderRadius: 10,
    // marginHorizontal: 4,
  },
  item: {
    width: '25%',
    height: '100%',
    borderRadius: 10,
    marginHorizontal: scale(space_4),
    marginVertical: verticalScale(space_4),
    marginTop: verticalScale(space_8),
  },
  content: {
    flexDirection: 'row',
    width: '90%',
    height: '10%',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
});

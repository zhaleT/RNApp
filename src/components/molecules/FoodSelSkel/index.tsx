import React, {useMemo} from 'react';
import {View, StyleSheet, ScrollView} from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {Colors} from '~/style';
import {scale, verticalScale} from '~/utils/styles';
import {Gstyles} from '~/style/Gstyles';
import {
  space_12,
  space_16,
  space_20,
  space_24,
  space_4,
  space_48,
  space_52,
  space_72,
  space_80,
} from '~/constants';

interface Props {
  marginTop?: number;
}
export default function FoodSelSkel(props: Props) {
  const item = useMemo(() => {
    return (
      <View style={styles.mainCon}>
        <View style={styles.main1}>
          <View style={styles.allLeft}>
            <View style={styles.image} />
            <View style={styles.mainItem}>
              <View style={styles.containerItem} />
              <View style={styles.item} />
              <View style={styles.item} />
            </View>
          </View>
          <View style={styles.FavItem} />
        </View>
      </View>
    );
  }, []);
  const card = useMemo(() => {
    return (
      <View style={[styles.container]}>
        <View
          style={[styles.skeletonItem, Gstyles.shadowL1T1, Gstyles.shadowL2T1]}>
          <SkeletonPlaceholder borderRadius={4}>{item}</SkeletonPlaceholder>
        </View>
      </View>
    );
  }, []);

  return (
    <ScrollView horizontal={false}>
      <View
        style={[
          styles.main,
          props.marginTop && {
            marginTop: verticalScale(props.marginTop),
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
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  main: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: '100%',
    height: '100%',
    paddingTop: verticalScale(85),
  },
  container: {
    width: '95%',
    height: verticalScale(space_72),
    alignItems: 'center',
    marginTop: verticalScale(space_12),
    justifyContent: 'center',
  },
  main1: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  allLeft: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '80%',
  },
  skeletonItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    width: '100%',
    height: '100%',
    borderRadius: 10,
    paddingHorizontal: scale(space_20),
    backgroundColor: Colors.GRAY_1000,
  },
  mainItem: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    width: '80%',
    height: '90%',
    paddingLeft: scale(space_12),
    paddingTop: verticalScale(space_4),
  },
  FavItem: {
    width: '7%',
    height: '40%',
    borderRadius: 10,
  },
  containerItem: {
    width: '70%',
    height: '30%',
    borderRadius: 10,
  },
  image: {
    width: scale(space_48),
    height: verticalScale(space_52),
    borderRadius: 10,
  },
  item: {
    width: '45%',
    height: '20%',
    borderRadius: 10,
    marginTop: verticalScale(space_12),
  },
  item1: {
    width: '25%',
    height: '10%',
    marginTop: verticalScale(space_12),
  },
  portion: {
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  portionItem: {
    width: scale(space_80),
    height: verticalScale(space_24),
  },
  mainCon: {
    paddingHorizontal: scale(space_16),
  },
});

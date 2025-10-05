// SkeletonExercises.tsx
import React, {useMemo} from 'react';
import {View, StyleSheet, Platform} from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {Colors} from '~/style';
import {scale, verticalScale} from '~/utils/styles';
import {Gstyles} from '~/style/Gstyles';
import {
  heightSize,
  space_12,
  space_16,
  space_20,
  space_4,
  space_80,
} from '~/constants';

// Types
interface SkeletonExercisesProps {
  marginTop?: number;
}

const useMarginTop = (customMarginTop?: number) => {
  return useMemo(
    () =>
      customMarginTop ||
      verticalScale(
        Platform.OS === 'android' ? heightSize : heightSize - space_20,
      ),
    [customMarginTop],
  );
};

const SkeletonCard: React.FC = React.memo(() => (
  <View style={[Gstyles.shadowL2T1, styles.container]}>
    <View style={[Gstyles.shadowL1T1, styles.skeletonItem]}>
      <SkeletonPlaceholder borderRadius={4}>
        <View style={styles.main1}>
          <View style={styles.image} />
          <View style={styles.mainItem}>
            <View style={styles.containerItem} />
            <View style={styles.item} />
          </View>
        </View>
      </SkeletonPlaceholder>
    </View>
  </View>
));

const SkeletonCards: React.FC = React.memo(() => {
  return (
    <>
      {Array(8)
        .fill(null)
        .map((_, index) => (
          <SkeletonCard key={`skeleton-card-${index}`} />
        ))}
    </>
  );
});

// Main Component
const SkeletonExercises: React.FC<SkeletonExercisesProps> = React.memo(
  ({marginTop}) => {
    const calculatedMarginTop = useMarginTop(marginTop);

    return (
      <View style={[styles.main, {marginTop: calculatedMarginTop}]}>
        <SkeletonCards />
      </View>
    );
  },
  (prevProps, nextProps) => prevProps.marginTop === nextProps.marginTop,
);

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
    height: verticalScale(space_80),
    alignItems: 'center',
    marginBottom: verticalScale(space_16),
  },
  main1: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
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
    width: '70%',
    height: '90%',
  },
  containerItem: {
    width: '100%',
    height: '30%',
    borderRadius: 10,
  },
  image: {
    width: '20%',
    height: '75%',
    borderRadius: 10,
    marginHorizontal: scale(space_4),
  },
  item: {
    width: '25%',
    height: '20%',
    borderRadius: 10,
    marginHorizontal: scale(space_4),
    marginVertical: verticalScale(space_4),
    marginTop: verticalScale(space_12),
  },
});

export default SkeletonExercises;

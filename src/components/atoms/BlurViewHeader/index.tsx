import React from 'react';
import {View, StyleSheet, Platform} from 'react-native';
import {BlurView} from '@react-native-community/blur';
import {headerSize, space_8} from '~/constants';
import {verticalScale} from '~/utils/styles';
import {Colors} from '~/style';

// Constants
const BLUR_CONFIG = {
  RADIUS: 20,
  AMOUNT: 10,
  TYPE: 'xlight',
  DEFAULT_HEIGHT: verticalScale(90),
};

const SHADOW_CONFIG = {
  L1: {
    OFFSET: {width: 0, height: 1},
    OPACITY: 0.12,
    RADIUS: 1,
    ELEVATION: 1,
  },
  L2: {
    OFFSET: {width: 0, height: 1.5},
    OPACITY: 0.24,
    RADIUS: 1,
    ELEVATION: 2,
  },
  BORDER_RADIUS: 10,
};

// Types
interface BlurViewHeaderProps {
  height?: number;
}

const BlurViewHeader: React.FC<BlurViewHeaderProps> = React.memo(({height}) => {
  const calculatedHeight = verticalScale(
    height ?? (Platform.OS === 'android' ? headerSize : headerSize - space_8),
  );

  return (
    <View
      style={[styles.shadowL2T1, styles.blurView, {height: calculatedHeight}]}>
      <View style={styles.shadowL1T1}>
        <BlurView
          blurRadius={BLUR_CONFIG.RADIUS}
          blurType={'xlight'}
          blurAmount={BLUR_CONFIG.AMOUNT}
          overlayColor=""
          style={[styles.blurView, {height: calculatedHeight}]}
        />
      </View>
    </View>
  );
});

// Styles
const styles = StyleSheet.create({
  blurView: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
    height: BLUR_CONFIG.DEFAULT_HEIGHT,
  },
  shadowL1T1: {
    shadowColor: Colors.BLACK,
    shadowOffset: SHADOW_CONFIG.L1.OFFSET,
    shadowOpacity: SHADOW_CONFIG.L1.OPACITY,
    shadowRadius: SHADOW_CONFIG.L1.RADIUS,
    elevation: SHADOW_CONFIG.L1.ELEVATION,
    borderRadius: SHADOW_CONFIG.BORDER_RADIUS,
  },
  shadowL2T1: {
    shadowColor: Colors.BLACK,
    shadowOffset: SHADOW_CONFIG.L2.OFFSET,
    shadowOpacity: SHADOW_CONFIG.L2.OPACITY,
    shadowRadius: SHADOW_CONFIG.L2.RADIUS,
    elevation: SHADOW_CONFIG.L2.ELEVATION,
    borderRadius: SHADOW_CONFIG.BORDER_RADIUS,
  },
});

// Add display name for debugging
BlurViewHeader.displayName = 'BlurViewHeader';

export default BlurViewHeader;

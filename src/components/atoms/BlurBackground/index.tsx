import {BlurView} from '@react-native-community/blur';
import React from 'react';
import {StyleSheet} from 'react-native';

const BlurBackground = () => {
  return (
    <BlurView
      style={styles.blurViewBottomStyle}
      blurRadius={20}
      blurType={'xlight'}
      blurAmount={10}
      overlayColor=""
    />
  );
};
export default BlurBackground;

const styles = StyleSheet.create({
  blurViewBottomStyle: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
  },
});

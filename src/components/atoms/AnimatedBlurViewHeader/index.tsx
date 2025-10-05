import React from 'react';
import {View, StyleSheet, Platform, Animated} from 'react-native';
import {Gstyles} from '~/style/Gstyles';
import {BlurView} from '@react-native-community/blur';
import {headerSize, space_8} from '~/constants';
import {verticalScale} from '~/utils/styles';

function AnimatedBlurViewHeader({
  height,
  forceRender,
}: {
  height?: number;
  forceRender: any;
}) {
  const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

  return (
    <View
      style={[
        Gstyles.shadowL2T1,
        styles.blurView,
        {
          height: verticalScale(height ? height : headerSize),
        },
      ]}>
      <View style={[Gstyles.shadowL1T1]}>
        <AnimatedBlurView
          style={[
            styles.blurView,
            {
              ...StyleSheet.absoluteFill,

              opacity: forceRender.interpolate({
                inputRange: [-300, 0], // 😢 you can play with these values
                outputRange: [1, 2], // 😓 this is the only way I made opacity work
                // it should only accept values between 0 and 1, but otherwise it doesn't give me the result I expect
              }),
            },
            {
              height: verticalScale(
                height
                  ? height
                  : Platform.OS == 'android'
                  ? headerSize
                  : headerSize - space_8,
              ),
            },
          ]}
          blurRadius={20}
          blurType={'xlight'}
          blurAmount={10}
          overlayColor=""
          // blurType="dark"
          // reducedTransparencyFallbackColor="black"
        />
      </View>
    </View>
  );
}

export default React.memo(AnimatedBlurViewHeader);
const styles = StyleSheet.create({
  blurView: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
    height: verticalScale(90),
  },
});

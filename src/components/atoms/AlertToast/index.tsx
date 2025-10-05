import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import {
  PanGestureHandler,
  PanGestureHandlerGestureEvent,
} from 'react-native-gesture-handler';
import Animated, {
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  Layout,
  withSpring,
  withTiming,
  runOnJS,
  FadeInUp,
  Easing,
} from 'react-native-reanimated';
import {Colors} from '~/style';
import {AlertSvg} from '~/assets/icons';
import {verticalScale, width, scale} from '~/utils/styles';
import {useSelector} from 'react-redux';
import {space_12, space_16, space_20, space_44} from '~/constants';
import {Gstyles} from '~/style/Gstyles';

const CONSTANTS = {
  SWIPE_THRESHOLD: 100,
  ANIMATION_DURATION: 500,
  HORIZONTAL_OPACITY_DIVISOR: 200,
  VERTICAL_OPACITY_DIVISOR: 150,
  SCALE_FACTOR: 0.2,
  MIN_OPACITY: 0.3,
  MIN_SCALE: 0.8,
  INITIAL_SCALE: 1,
  SWIPE_UP_SCALE: 0.7,
  SWIPE_DISTANCE: -100,
  GESTURE_OFFSET: 10,
  FADE_IN_DURATION: 400,
  LAYOUT_DURATION: 200,
  AUTO_HIDE_DURATION: 3000,
} as const;

type ContextType = {
  startX: number;
  startY: number;
};

interface ToastProps {
  hide: () => void;
  fromLogin?: boolean;
}

const Toast: React.FC<ToastProps> = React.memo(({hide}) => {
  const alert = useSelector((state: any) => state.alert.value);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(CONSTANTS.INITIAL_SCALE);
  const scaleAlert = useSharedValue(CONSTANTS.INITIAL_SCALE);

  const dismissWithAnimation = React.useCallback(
    (direction: 'up' | 'left' | 'right') => {
      const duration =
        direction === 'up'
          ? CONSTANTS.ANIMATION_DURATION / 2
          : CONSTANTS.ANIMATION_DURATION;

      opacity.value = withTiming(0, {
        duration,
        easing: Easing.out(Easing.ease),
      });

      scaleAlert.value = withTiming(
        direction === 'up' ? CONSTANTS.SWIPE_UP_SCALE : CONSTANTS.MIN_SCALE,
        {
          duration,
          easing: Easing.out(Easing.ease),
        },
      );

      const translationValue =
        direction === 'up'
          ? CONSTANTS.SWIPE_DISTANCE
          : direction === 'left'
          ? -width
          : width;

      const translationTarget = direction === 'up' ? translateY : translateX;

      translationTarget.value = withTiming(
        translationValue,
        {
          duration,
          easing: Easing.out(Easing.ease),
        },
        () => {
          runOnJS(hide)();
        },
      );
    },
    [hide, opacity, scaleAlert, translateX, translateY],
  );

  const panGestureEvent = useAnimatedGestureHandler<
    PanGestureHandlerGestureEvent,
    ContextType
  >({
    onStart: (_, context) => {
      context.startX = translateX.value;
      context.startY = translateY.value;
    },
    onActive: (event, context) => {
      const isHorizontalMovement =
        Math.abs(event.translationX) > Math.abs(event.translationY);

      if (isHorizontalMovement) {
        translateX.value = event.translationX + context.startX;
        translateY.value = context.startY;

        const horizontalOpacity =
          Math.abs(event.translationX) / CONSTANTS.HORIZONTAL_OPACITY_DIVISOR;
        opacity.value = withSpring(
          Math.max(1 - horizontalOpacity, CONSTANTS.MIN_OPACITY),
        );
      } else {
        translateY.value = event.translationY + context.startY;
        translateX.value = context.startX;

        if (event.translationY < 0) {
          const verticalOpacity =
            Math.abs(event.translationY) / CONSTANTS.VERTICAL_OPACITY_DIVISOR;
          opacity.value = withSpring(
            Math.max(1 - verticalOpacity, CONSTANTS.MIN_OPACITY),
          );
          scaleAlert.value = withSpring(
            Math.max(
              1 - verticalOpacity * CONSTANTS.SCALE_FACTOR,
              CONSTANTS.MIN_SCALE,
            ),
          );
        }
      }
    },
    onEnd: event => {
      const isSwipeLeft = event.translationX < -CONSTANTS.SWIPE_THRESHOLD;
      const isSwipeRight = event.translationX > CONSTANTS.SWIPE_THRESHOLD;
      const isSwipeUp = event.translationY < -CONSTANTS.SWIPE_THRESHOLD;

      if (isSwipeUp) {
        opacity.value = withTiming(0, {
          duration: CONSTANTS.ANIMATION_DURATION / 2,
          easing: Easing.out(Easing.ease),
        });
        scaleAlert.value = withTiming(CONSTANTS.SWIPE_UP_SCALE, {
          duration: CONSTANTS.ANIMATION_DURATION / 2,
          easing: Easing.out(Easing.ease),
        });
        translateY.value = withTiming(
          CONSTANTS.SWIPE_DISTANCE,
          {
            duration: CONSTANTS.ANIMATION_DURATION / 2,
            easing: Easing.out(Easing.ease),
          },
          () => {
            runOnJS(hide)();
          },
        );
      } else if (isSwipeLeft) {
        runOnJS(dismissWithAnimation)('left');
      } else if (isSwipeRight) {
        runOnJS(dismissWithAnimation)('right');
      } else {
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
        opacity.value = withSpring(CONSTANTS.INITIAL_SCALE);
        scaleAlert.value = withSpring(CONSTANTS.INITIAL_SCALE);
      }
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {translateX: translateX.value},
      {translateY: translateY.value},
      {scale: scaleAlert.value},
    ],
    opacity: opacity.value,
  }));

  const getColors = React.useCallback(() => {
    const backgroundColor =
      alert.aType === 'success'
        ? Colors.GREEN_900
        : alert.aType === 'warning'
        ? Colors.YELLOW_800
        : Colors.RED_800;

    const textColor =
      alert.aType === 'success'
        ? Colors.GREEN_100
        : alert.aType === 'warning'
        ? Colors.YELLOW_100
        : Colors.RED_100;

    return {backgroundColor, textColor};
  }, [alert.aType]);

  const Dialog = React.useCallback(() => {
    const {backgroundColor, textColor} = getColors();

    return (
      <PanGestureHandler
        onGestureEvent={panGestureEvent}
        activeOffsetX={[-CONSTANTS.GESTURE_OFFSET, CONSTANTS.GESTURE_OFFSET]}
        activeOffsetY={[-CONSTANTS.GESTURE_OFFSET, CONSTANTS.GESTURE_OFFSET]}>
        <Animated.View
          entering={FadeInUp.duration(CONSTANTS.FADE_IN_DURATION)}
          layout={Layout.duration(CONSTANTS.LAYOUT_DURATION)}
          style={[styles.swipCont, animatedStyle]}>
          <View style={[styles.container, {backgroundColor, width: '100%'}]}>
            <AlertSvg aType={alert.aType} />
            <View>
              <Text
                style={[
                  Gstyles.txt_13_Gray_100,
                  styles.message,
                  {color: textColor},
                ]}>
                {alert.txtResultSave}
              </Text>
            </View>
          </View>
        </Animated.View>
      </PanGestureHandler>
    );
  }, [alert, panGestureEvent, animatedStyle, getColors]);

  React.useEffect(() => {
    const timer = setTimeout(
      () => dismissWithAnimation('up'),
      CONSTANTS.AUTO_HIDE_DURATION,
    );
    return () => clearTimeout(timer);
  }, [dismissWithAnimation]);

  if (!alert?.txtResultSave || alert.txtResultSave.length === 0) {
    return null;
  }

  return (
    <View style={styles.main}>
      <Dialog />
    </View>
  );
});

const styles = StyleSheet.create({
  main: {
    backgroundColor: 'transparent',
    position: 'absolute',
    zIndex: 9999,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    top: verticalScale(space_44),
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    borderRadius: 10,
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_16),
  },
  swipCont: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '90%',
  },
  message: {
    textAlign: 'left',
    paddingLeft: scale(space_12),
    paddingRight: scale(space_20),
  },
});

export default Toast;

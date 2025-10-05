import React, {useRef, useEffect, memo, useCallback} from 'react';
import {Easing, Animated, ImageBackground, StyleSheet} from 'react-native';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {background} from '~/constants';

// Constants
const ANIMATION_CONSTANTS = {
  TIMING: {
    NORMAL_DURATION: 1000,
    EXIT_DURATION: 10000,
  },
  POSITION: {
    INITIAL: 100,
    FINAL: 0,
  },
  OPACITY: {
    HIDDEN: 0,
    VISIBLE: 1,
  },
} as const;

// Types
interface FadeInViewProps {
  children: React.ReactNode;
}

interface ImageBackgroundFadeProps {
  children: React.ReactNode;
}

// Animation configurations
const animationConfig = {
  useNativeDriver: true,
  easing: Easing.ease,
};

// Custom Hook for animations
const useViewAnimation = () => {
  const opacity = useRef(
    new Animated.Value(ANIMATION_CONSTANTS.OPACITY.HIDDEN),
  ).current;
  const positionX = useRef(
    new Animated.Value(ANIMATION_CONSTANTS.POSITION.INITIAL),
  ).current;
  const isFocused = useIsFocused();
  const navigation = useNavigation();

  const createAnimation = useCallback(
    (opacityValue: number, positionValue: number, duration: number) => {
      return Animated.parallel([
        Animated.timing(opacity, {
          toValue: opacityValue,
          duration,
          ...animationConfig,
          useNativeDriver: true,
        }),
        Animated.timing(positionX, {
          toValue: positionValue,
          duration,
          ...animationConfig,
          useNativeDriver: true,
        }),
      ]);
    },
    [opacity, positionX],
  );

  useEffect(() => {
    if (isFocused) {
      createAnimation(
        ANIMATION_CONSTANTS.OPACITY.VISIBLE,
        ANIMATION_CONSTANTS.POSITION.FINAL,
        ANIMATION_CONSTANTS.TIMING.NORMAL_DURATION,
      ).start();
    } else {
      createAnimation(
        ANIMATION_CONSTANTS.OPACITY.HIDDEN,
        ANIMATION_CONSTANTS.POSITION.INITIAL,
        ANIMATION_CONSTANTS.TIMING.NORMAL_DURATION,
      ).start();
    }
  }, [createAnimation, isFocused]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', () => {
      Animated.timing(opacity, {
        toValue: ANIMATION_CONSTANTS.OPACITY.HIDDEN,
        duration: ANIMATION_CONSTANTS.TIMING.EXIT_DURATION,
        ...animationConfig,
        useNativeDriver: true,
      }).start();
    });

    return unsubscribe;
  }, [navigation, opacity]);

  return {opacity, positionX};
};

// Components
const FadeInView = memo(({children}: FadeInViewProps) => {
  const {opacity, positionX} = useViewAnimation();

  return (
    <Animated.View
      style={[
        styles.fadeContainer,
        {
          opacity,
          transform: [{translateX: positionX}],
        },
      ]}>
      {children}
    </Animated.View>
  );
});

const ImageBackgroundFade = memo(({children}: ImageBackgroundFadeProps) => {
  return (
    <ImageBackground
      source={background}
      resizeMode="cover"
      style={styles.backgroundImage}>
      {children}
    </ImageBackground>
  );
});

// Styles
const styles = StyleSheet.create({
  fadeContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backgroundImage: {
    flex: 1,
    alignItems: 'center',
    width: '100%',
  },
});

// Props comparison functions
const areFadeInViewPropsEqual = (
  prevProps: FadeInViewProps,
  nextProps: FadeInViewProps,
): boolean => {
  return prevProps.children === nextProps.children;
};

const areImageBackgroundPropsEqual = (
  prevProps: ImageBackgroundFadeProps,
  nextProps: ImageBackgroundFadeProps,
): boolean => {
  return prevProps.children === nextProps.children;
};

// Component display names
FadeInView.displayName = 'FadeInView';
ImageBackgroundFade.displayName = 'ImageBackgroundFade';

// Memoized components with prop comparison
const MemoizedFadeInView = memo(FadeInView, areFadeInViewPropsEqual);
const MemoizedImageBackgroundFade = memo(
  ImageBackgroundFade,
  areImageBackgroundPropsEqual,
);

export {MemoizedFadeInView as FadeInView};
export default MemoizedImageBackgroundFade;

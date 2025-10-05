import React, {memo, useCallback, useMemo} from 'react';
import {
  ScrollView,
  Platform,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import {heightSize, space_24} from '~/constants';
import {verticalScale} from '~/utils/styles';

// Constants
const SCROLL_CONSTANTS = {
  THROTTLE: 16,
  OFFSET: {
    TOP: 0,
  },
  PLATFORM: {
    ANDROID: 'android',
  },
} as const;

// Types
interface ScrollViewBlurProps {
  setBlur: (isBlurred: boolean) => void;
  children: React.ReactNode;
  paddinBottom?: number;
  marginTop?: number;
  showScrollbar?: boolean;
  funOnScroll?: () => void;
}

interface ContentContainerStyle {
  marginTop: number;
  paddingBottom?: number;
}

// Utility functions
const getContentContainerStyle = (
  marginTop?: number,
  paddinBottom?: number,
): ContentContainerStyle => {
  const defaultMarginTop =
    Platform.OS === SCROLL_CONSTANTS.PLATFORM.ANDROID
      ? heightSize
      : heightSize - space_24;

  return {
    marginTop: verticalScale(marginTop ?? defaultMarginTop),
    ...(paddinBottom && {paddingBottom: verticalScale(paddinBottom)}),
  };
};

// Main Component
const ScrollViewBlurComponent = ({
  setBlur,
  children,
  paddinBottom,
  marginTop,
  showScrollbar = true,
  funOnScroll,
}: ScrollViewBlurProps) => {
  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const isAtTop =
        event.nativeEvent.contentOffset.y <= SCROLL_CONSTANTS.OFFSET.TOP;
      setBlur(!isAtTop);
      funOnScroll?.();
    },
    [setBlur, funOnScroll],
  );

  const contentContainerStyle = useMemo(
    () => getContentContainerStyle(marginTop, paddinBottom),
    [marginTop, paddinBottom],
  );

  const scrollViewProps = useMemo(
    () => ({
      scrollEventThrottle: SCROLL_CONSTANTS.THROTTLE,
      showsVerticalScrollIndicator: showScrollbar,
      showsHorizontalScrollIndicator: showScrollbar,
      contentContainerStyle,
      onScroll: handleScroll,
    }),
    [showScrollbar, contentContainerStyle, handleScroll],
  );

  return <ScrollView {...scrollViewProps}>{children}</ScrollView>;
};

// Props comparison function
const arePropsEqual = (
  prevProps: ScrollViewBlurProps,
  nextProps: ScrollViewBlurProps,
): boolean => {
  return (
    prevProps.setBlur === nextProps.setBlur &&
    prevProps.paddinBottom === nextProps.paddinBottom &&
    prevProps.marginTop === nextProps.marginTop &&
    prevProps.showScrollbar === nextProps.showScrollbar &&
    prevProps.funOnScroll === nextProps.funOnScroll &&
    prevProps.children === nextProps.children
  );
};

ScrollViewBlurComponent.displayName = 'ScrollViewBlur';

export default memo(ScrollViewBlurComponent, arePropsEqual);

import React, {useState} from 'react';
import {View, TouchableWithoutFeedback, StyleSheet} from 'react-native';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {scale} from '~/utils/styles';

interface ContainerModalMainProps {
  children: React.ReactNode;
  backgroundColor?: string;
  height?: number | string;
  width?: number;
  disable?: boolean;
  isActive?: boolean;
  onPress?: () => void;
  onLongPress?: () => void;
  isMissingFeedback?: boolean;
}
const ContainerModalMain: React.FC<ContainerModalMainProps> = React.memo(
  ({
    onPress,
    onLongPress,
    children,
    height,
    width,
    disable,
    isActive,
    backgroundColor,
    isMissingFeedback,
  }: ContainerModalMainProps) => {
    const [onClick, setOnClick] = useState(false);
    return (
      <TouchableWithoutFeedback
        onLongPress={() => !disable && onLongPress && onLongPress()}
        onPressIn={() => setOnClick(true)}
        onPressOut={() => setOnClick(false)}
        onPress={() => !disable && onPress && onPress()}>
        <View
          style={[
            !onClick && !disable ? Gstyles.shadowL2T1 : {},
            isActive && !disable
              ? [styles.activeStyle, Gstyles.borderRadius]
              : {},
          ]}>
          <View
            style={[
              width ? {width: scale(width)} : {width: '100%'},
              height
                ? {
                    height: height,
                  }
                : {},
              !onClick && !disable ? Gstyles.shadowL1T1 : Gstyles.borderRadius,
              !onClick && !disable
                ? {
                    backgroundColor: backgroundColor
                      ? backgroundColor
                      : Colors.GRAY_1000,
                  }
                : {
                    backgroundColor: Colors.GRAY_1100,
                  },
              isMissingFeedback && {
                backgroundColor: Colors.RED_1000,
              },
            ]}>
            {children}
          </View>
        </View>
      </TouchableWithoutFeedback>
    );
  },
);
// Add display name for debugging
ContainerModalMain.displayName = 'ContainerModalMain';

// Export memoized component with custom comparison
export default React.memo(ContainerModalMain, (prevProps, nextProps) => {
  return (
    prevProps.backgroundColor === nextProps.backgroundColor &&
    prevProps.children === nextProps.children &&
    prevProps.disable === nextProps.disable &&
    prevProps.isActive === nextProps.isActive &&
    prevProps.height === nextProps.height &&
    prevProps.width === nextProps.width &&
    prevProps.onPress === nextProps.onPress &&
    prevProps.onLongPress === nextProps.onLongPress &&
    prevProps.isMissingFeedback === nextProps.isMissingFeedback
  );
});
const styles = StyleSheet.create({
  activeStyle: {
    borderWidth: scale(0.5),
    borderRadius: scale(10),
    borderColor: Colors.GREEN_100,
  },
});

import React, {memo, useCallback} from 'react';
import {View, StyleSheet} from 'react-native';
import {scale, verticalScale} from '~/utils/styles';
import {CustomButton} from '~/components';
import {space_20, space_24} from '~/constants';

// Constants
const INPUT_CONSTANTS = {
  TYPES: {
    Back: 'back',
  },
  BUTTON: {
    TYPE: 'medium-primary',
    TEXTS: {
      BACK: 'Back',
      NEXT: 'Next Exercise',
    },
  },
} as const;

// Types
interface InputCardProps {
  type: string;
  setClick: () => void;
}

// Utility functions
const getButtonText = (type: string): string => {
  return type === INPUT_CONSTANTS.TYPES.Back
    ? INPUT_CONSTANTS.BUTTON.TEXTS.BACK
    : INPUT_CONSTANTS.BUTTON.TEXTS.NEXT;
};

// Main Component
const InputCardComponent = ({type, setClick}: InputCardProps) => {
  const buttonText = getButtonText(type);

  const handlePress = useCallback(() => {
    setClick();
  }, [setClick]);

  return (
    <View style={styles.containerStyle}>
      <CustomButton
        type={INPUT_CONSTANTS.BUTTON.TYPE}
        text={buttonText}
        onPress={handlePress}
      />
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  containerStyle: {
    position: 'absolute',
    bottom: verticalScale(space_24),
    right: scale(space_20),
  },
});

// Props comparison function
const arePropsEqual = (
  prevProps: InputCardProps,
  nextProps: InputCardProps,
): boolean => {
  return (
    prevProps.type === nextProps.type &&
    prevProps.setClick === nextProps.setClick
  );
};

InputCardComponent.displayName = 'InputCard';

export default memo(InputCardComponent, arePropsEqual);

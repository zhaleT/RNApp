import React, {useState, useMemo, useCallback} from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  TouchableWithoutFeedback,
  ViewStyle,
  StyleProp,
  TextStyle,
} from 'react-native';
import {Colors} from '~/style';
import {fontFamily, scale, verticalScale} from '~/utils/styles';
import {Gstyles} from '~/style/Gstyles';
import {space_16, space_4, space_56} from '~/constants';

// Enums & Types
enum ButtonSize {
  XLARGE = 'xlarge',
  LARGE = 'large',
  MEDIUM = 'medium',
  SMALL = 'small',
}

enum ButtonColor {
  PRIMARY = 'primary',
  SECONDARY = 'secondary',
  TERTIARY = 'tertiary',
  ATTENTION = 'attention',
  DANGER = 'danger',
  DISABLED = 'disabled',
  ERROR = 'error',
  SIMPLE = 'simple',
  FILTER = 'filter',
  DISABLED2 = 'disabled2',
}

interface CustomButtonProps {
  styleContainer?: StyleProp<ViewStyle>;
  type?: string;
  text: string;
  onPress: () => void;
  buttonStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  disabled?: boolean;
  toggle?: boolean;
  leftIcon?: boolean;
  rightIconComponent?: React.ReactNode;
  leftIconComponent?: React.ReactNode;
  paddingLeftLeftIcon?: number;
  rightIcon?: boolean;
  width?: number;
  height?: number;
  loading?: boolean;
  noShadow?: boolean;
  children?: React.ReactNode;
}

// Constants
const BUTTON_SIZES = {
  [ButtonSize.XLARGE]: {
    height: verticalScale(space_56),
    width: '100%',
  },
  [ButtonSize.LARGE]: {
    height: verticalScale(space_56),
    width: scale(350),
  },
  [ButtonSize.MEDIUM]: {
    height: verticalScale(44),
    width: scale(165),
  },
  [ButtonSize.SMALL]: {
    height: verticalScale(44),
    width: scale(143),
  },
} as const;

const BUTTON_CONFIG = {
  BORDER: {
    RADIUS: 10,
    WIDTH: 0.5,
  },
  ICON: {
    PADDING: 5,
    WIDTH: '20%',
  },
  SIZES: {
    INDICATOR: 50,
    FILTER_FONT: 13,
  },
  TIMING: {
    PRESS_DELAY: 50,
  },
} as const;
const TEXT_SIZES = {
  [ButtonSize.XLARGE]: {
    fontSize: scale(20),
  },
  [ButtonSize.LARGE]: {
    fontSize: scale(20),
  },
  [ButtonSize.MEDIUM]: {
    fontSize: scale(16),
  },
  [ButtonSize.SMALL]: {
    fontSize: scale(16),
  },
} as const;
// Color configurations
const COLORS = {
  BUTTON: {
    [ButtonColor.PRIMARY]: Colors.GREEN_100,
    [ButtonColor.SECONDARY]: Colors.GREEN_900,
    [ButtonColor.TERTIARY]: 'transparent',
    [ButtonColor.ATTENTION]: Colors.YELLOW_500,
    [ButtonColor.DANGER]: 'transparent',
    [ButtonColor.DISABLED]: Colors.GRAY_1000,
    [ButtonColor.ERROR]: Colors.RED_400,
    [ButtonColor.SIMPLE]: Colors.WHITE,
    [ButtonColor.FILTER]: Colors.BLUE_900,
    [ButtonColor.DISABLED2]: Colors.GRAY_700,
  },
  BUTTON_PRESSED: {
    [ButtonColor.PRIMARY]: Colors.GREEN_200,
    [ButtonColor.SECONDARY]: Colors.GREEN_1000,
    [ButtonColor.TERTIARY]: 'transparent',
    [ButtonColor.ATTENTION]: Colors.YELLOW_1100,
    [ButtonColor.DANGER]: 'transparent',
    [ButtonColor.DISABLED]: Colors.GRAY_1100,
    [ButtonColor.ERROR]: Colors.RED_500,
    [ButtonColor.SIMPLE]: Colors.WHITE,
    [ButtonColor.FILTER]: Colors.BLUE_1000,
    [ButtonColor.DISABLED2]: Colors.GRAY_800,
  },
  TEXT: {
    [ButtonColor.PRIMARY]: Colors.WHITE,
    [ButtonColor.SECONDARY]: Colors.GREEN_100,
    [ButtonColor.TERTIARY]: Colors.GREEN_100,
    [ButtonColor.ATTENTION]: Colors.GRAY_100,
    [ButtonColor.DANGER]: 'red',
    [ButtonColor.DISABLED]: Colors.GRAY_300,
    [ButtonColor.ERROR]: Colors.WHITE,
    [ButtonColor.SIMPLE]: Colors.GREEN_100,
    [ButtonColor.FILTER]: Colors.BLUE_100,
    [ButtonColor.DISABLED2]: Colors.GRAY_800,
  },
} as const;

// Button content component
const ButtonContent = React.memo<{
  buttonStyle: ViewStyle[];
  textStyle: TextStyle[];
  leftIcon?: boolean;
  rightIcon?: boolean;
  loading?: boolean;
  text: string;
  paddingLeftLeftIcon?: number;
  leftIconComponent?: React.ReactNode;
  rightIconComponent?: React.ReactNode;
  children?: React.ReactNode;
}>(
  ({
    buttonStyle,
    textStyle,
    leftIcon,
    rightIcon,
    loading,
    text,
    paddingLeftLeftIcon,
    leftIconComponent,
    rightIconComponent,
    children,
  }) => (
    <View
      style={[
        buttonStyle,
        {
          justifyContent: leftIcon ? 'flex-start' : 'center',
        },
      ]}>
      {leftIcon && (
        <View style={styles.iconContainer}>
          {paddingLeftLeftIcon ? (
            <View
              style={[
                styles.iconWrapper,
                {paddingLeft: scale(paddingLeftLeftIcon)},
              ]}>
              {leftIconComponent}
            </View>
          ) : (
            leftIconComponent
          )}
        </View>
      )}
      {loading ? (
        <ActivityIndicator
          color={Colors.GREEN_300}
          size={BUTTON_CONFIG.SIZES.INDICATOR}
          animating
        />
      ) : (
        <>
          <Text style={textStyle}>{text}</Text>
          {children}
        </>
      )}
      {rightIcon && rightIconComponent}
    </View>
  ),
);

const CustomButton: React.FC<CustomButtonProps> = React.memo(
  ({
    styleContainer,
    type = 'large-primary',
    text,
    onPress,
    buttonStyle,
    textStyle,
    disabled = false,
    toggle = false,
    leftIcon,
    rightIconComponent,
    leftIconComponent,
    paddingLeftLeftIcon,
    rightIcon,
    width,
    height,
    loading = false,
    noShadow = false,
  }) => {
    const [isPressed, setIsPressed] = useState(false);

    // Parse button type
    const [size, color] = useMemo(() => {
      const [s, c] = type.split('-');
      return [
        (s as ButtonSize) || ButtonSize.LARGE,
        (c as ButtonColor) || ButtonColor.PRIMARY,
      ];
    }, [type]);

    // Check if button should be disabled
    const isDisabled = useMemo(
      () =>
        disabled ||
        color === ButtonColor.DISABLED ||
        color === ButtonColor.TERTIARY ||
        color === ButtonColor.FILTER ||
        noShadow,
      [disabled, color, noShadow],
    );

    // Button styles
    const buttonStyleMemo = useMemo(() => {
      const baseStyles = [
        styles.button,
        {
          backgroundColor: isPressed
            ? COLORS.BUTTON_PRESSED[color]
            : COLORS.BUTTON[color],
          borderRadius: BUTTON_CONFIG.BORDER.RADIUS,
          ...(width || height
            ? {
                height: height
                  ? verticalScale(height)
                  : BUTTON_SIZES[size].height,
                width: width ? scale(width) : BUTTON_SIZES[size].width,
              }
            : BUTTON_SIZES[size]),
        } as ViewStyle,
      ];

      if (color === ButtonColor.SIMPLE) {
        baseStyles.push({
          borderColor: Colors.BLACK,
          borderWidth: BUTTON_CONFIG.BORDER.WIDTH,
        });
      }

      if (color === ButtonColor.FILTER) {
        baseStyles.push(toggle ? styles.disFilter : styles.filter);
      }

      if (buttonStyle) {
        baseStyles.push(buttonStyle as ViewStyle);
      }

      return baseStyles;
    }, [isPressed, color, width, height, size, buttonStyle, toggle]);

    // Text styles
    const textStyleMemo = useMemo(() => {
      const baseStyles = [
        {
          color: COLORS.TEXT[color],
          ...TEXT_SIZES[size],
          fontFamily:
            color === ButtonColor.SIMPLE || color === ButtonColor.FILTER
              ? fontFamily.regular
              : fontFamily.bold,
          textAlign: 'center',
        } as TextStyle,
      ];

      if (rightIcon) {
        baseStyles.push({
          paddingRight: scale(BUTTON_CONFIG.ICON.PADDING),
        });
      }

      if (paddingLeftLeftIcon) {
        baseStyles.push({
          paddingLeft: scale(paddingLeftLeftIcon),
        });
      }

      if (color === ButtonColor.FILTER) {
        baseStyles.push({
          fontSize: BUTTON_CONFIG.SIZES.FILTER_FONT,
          ...(toggle && {color: Colors.GRAY_300}),
        });
      }

      if (textStyle) {
        baseStyles.push(textStyle as TextStyle);
      }

      return baseStyles;
    }, [color, size, textStyle, paddingLeftLeftIcon, rightIcon, toggle]);

    // Handlers
    const handlePressIn = useCallback(() => setIsPressed(true), []);
    const handlePressOut = useCallback(() => setIsPressed(false), []);
    const handlePress = useCallback(() => {
      if (!disabled && !loading) {
        onPress();
      }
    }, [disabled, loading, onPress]);
    const containerStyles = useMemo(() => {
      const styles = [];
      const containerWidth = width ? scale(width) : BUTTON_SIZES[size].width;

      if (!isPressed && !isDisabled && !noShadow) {
        styles.push(Gstyles.shadowL2T1);
      }

      if (styleContainer) {
        styles.push(styleContainer);
      }

      styles.push({
        width: containerWidth,
      });

      return styles;
    }, [isPressed, isDisabled, noShadow, styleContainer, width, size]);

    return (
      <TouchableWithoutFeedback
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}>
        <View style={containerStyles}>
          <View
            style={[
              !isPressed &&
                !isDisabled &&
                !noShadow && [Gstyles.shadowL1T1, styles.borderCon],
            ]}>
            <ButtonContent
              buttonStyle={buttonStyleMemo}
              textStyle={textStyleMemo}
              leftIcon={leftIcon}
              rightIcon={rightIcon}
              loading={loading}
              text={text}
              paddingLeftLeftIcon={paddingLeftLeftIcon}
              leftIconComponent={leftIconComponent}
              rightIconComponent={rightIconComponent}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    );
  },
  (prevProps, nextProps) =>
    prevProps.text === nextProps.text &&
    prevProps.onPress === nextProps.onPress &&
    prevProps.disabled === nextProps.disabled &&
    prevProps.toggle === nextProps.toggle &&
    prevProps.leftIcon === nextProps.leftIcon &&
    prevProps.rightIconComponent === nextProps.rightIconComponent &&
    prevProps.leftIconComponent === nextProps.leftIconComponent &&
    prevProps.paddingLeftLeftIcon === nextProps.paddingLeftLeftIcon &&
    prevProps.rightIcon === nextProps.rightIcon &&
    prevProps.width === nextProps.width &&
    prevProps.height === nextProps.height &&
    prevProps.loading === nextProps.loading &&
    prevProps.noShadow === nextProps.noShadow,
);

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: 'red',
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: '30%',
    height: '100%',
  },
  iconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
  borderCon: {
    borderRadius: BUTTON_CONFIG.BORDER.RADIUS,
  },
  filter: {
    paddingHorizontal: scale(space_16),
    paddingVertical: verticalScale(space_4),
    borderWidth: BUTTON_CONFIG.BORDER.WIDTH,
    borderColor: Colors.BLUE_100,
    borderRadius: 5,
  },
  disFilter: {
    paddingHorizontal: scale(space_16),
    paddingVertical: verticalScale(space_4),
    borderRadius: 5,
    backgroundColor: Colors.GRAY_800,
  },
});

ButtonContent.displayName = 'ButtonContent';
CustomButton.displayName = 'CustomButton';

export default CustomButton;

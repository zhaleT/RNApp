import React, {memo, useMemo} from 'react';
import {View, StyleSheet, Text, ViewStyle, StyleProp} from 'react-native';
import {scale, verticalScale} from '~/utils/styles';
import {ContainerCardMain} from '~/components';
import {Gstyles} from '~/style/Gstyles';
import {space_20, space_60, space_8} from '~/constants';

// Constants
const CARD_CONSTANTS = {
  DIMENSIONS: {
    WIDTH: 168,
    HEIGHT: space_60,
  },
  LAYOUT: {
    TEXT_WIDTH_WITH_STEPS: '75%',
    TEXT_WIDTH_DEFAULT: '100%',
  },
  STEPS: {
    SUFFIX: ' Steps',
  },
} as const;

// Types
interface ShortcutCardProps {
  children?: React.ReactNode;
  onPress: () => void;
  text: string;
  text2?: string;
}

// Sub-Components
const CardContent = memo(
  ({
    children,
    text,
    text2,
  }: Pick<ShortcutCardProps, 'children' | 'text' | 'text2'>) => {
    const textContainerStyle = useMemo(
      (): StyleProp<ViewStyle> => ({
        ...styles.viewText,
        width: text2
          ? CARD_CONSTANTS.LAYOUT.TEXT_WIDTH_WITH_STEPS
          : CARD_CONSTANTS.LAYOUT.TEXT_WIDTH_DEFAULT,
      }),
      [text2],
    );

    return (
      <View style={styles.shortcutCardContent}>
        {children && <View>{children}</View>}
        <View style={textContainerStyle}>
          <Text style={Gstyles.txt_16_Gray_100}>{text}</Text>
          {text2 && (
            <Text style={Gstyles.txt_13_Gray_400}>
              {text2 + CARD_CONSTANTS.STEPS.SUFFIX}
            </Text>
          )}
        </View>
      </View>
    );
  },
);

// Main Component
const ShortcutCardComponent = ({
  children,
  onPress,
  text,
  text2,
}: ShortcutCardProps) => {
  return (
    <View style={styles.container}>
      <ContainerCardMain
        onPress={onPress}
        width={CARD_CONSTANTS.DIMENSIONS.WIDTH}
        height={verticalScale(CARD_CONSTANTS.DIMENSIONS.HEIGHT)}>
        <CardContent children={children} text={text} text2={text2} />
      </ContainerCardMain>
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    marginLeft: scale(space_20),
    marginBottom: verticalScale(space_8),
  },
  shortcutCardContent: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: '100%',
    paddingLeft: scale(space_20),
  },
  viewText: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: CARD_CONSTANTS.LAYOUT.TEXT_WIDTH_DEFAULT,
  },
});

// Props comparison function
const arePropsEqual = (
  prevProps: ShortcutCardProps,
  nextProps: ShortcutCardProps,
): boolean => {
  return (
    prevProps.text === nextProps.text &&
    prevProps.text2 === nextProps.text2 &&
    prevProps.onPress === nextProps.onPress &&
    prevProps.children === nextProps.children
  );
};

CardContent.displayName = 'CardContent';
ShortcutCardComponent.displayName = 'ShortcutCard';

export default memo(ShortcutCardComponent, arePropsEqual);

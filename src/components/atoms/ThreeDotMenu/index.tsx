import React, {memo, ReactNode, useCallback, useMemo, useRef} from 'react';
import {StyleSheet, View, Text, TouchableOpacity, Keyboard} from 'react-native';
import {
  Menu,
  MenuOption,
  MenuOptions,
  MenuTrigger,
} from 'react-native-popup-menu';
import {ThreeDotSvg} from '~/assets/icons';

import {scale, verticalScale} from '~/utils/styles';
import {
  MENU_CONSTANTSـTHRESSDOTMENU,
  space_12,
  space_4,
  space_8,
  optionsStylesThreeDotMenu,
  space_40,
} from '~/constants';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
interface ThreeDotMenuProps {
  disableItems?: number[];
  onPress?: () => void;
  selected?: boolean;
  menuActions?: string[];
  onMenuAction?: (text: string, disableEdit?: boolean) => void;
  icons?: ReactNode[];
  height?: number;
  onPressIcons?: (text: string) => void;
}

interface MenuItemProps {
  text: string;
  index: number;
  disableItems?: number[];
  onMenuAction?: (text: string, disableEdit?: boolean) => void;
  icon?: ReactNode;
  onPressIcon?: (text: string) => void;
  isFirst: boolean;
}
const MenuItem = memo(
  ({
    text,
    index,
    disableItems,
    onMenuAction,
    icon,
    onPressIcon,
    isFirst,
  }: MenuItemProps) => {
    const getTextStyle = useCallback((textS: string, isDisabled: boolean) => {
      const isDeleteAction =
        textS === MENU_CONSTANTSـTHRESSDOTMENU.ACTIONS.DELETE ||
        textS === MENU_CONSTANTSـTHRESSDOTMENU.ACTIONS.REMOVE;

      if (isDeleteAction) {
        return isDisabled ? Gstyles.txt_13_Gray_600 : Gstyles.txt_13_Red;
      }
      return isDisabled ? Gstyles.txt_13_Gray_600 : Gstyles.txt_13_Gray_200;
    }, []);
    const isDisabled = disableItems?.includes(index) ?? false;
    const textStyle = useMemo(
      () => [getTextStyle(text, isDisabled), styles.textAction],
      [text, isDisabled, getTextStyle],
    );

    const handleSelect = useCallback(() => {
      if (!isDisabled && onMenuAction) {
        onMenuAction(text, isDisabled);
      }
    }, [text, isDisabled, onMenuAction]);

    const handleIconPress = useCallback(() => {
      onPressIcon?.(text);
    }, [text, onPressIcon]);

    return (
      <View style={[styles.menuItem, !isFirst && styles.borderStyle]}>
        <MenuOption
          onSelect={handleSelect}
          customStyles={{optionWrapper: styles.menuOptionWrapper}}>
          <View style={styles.textContainer}>
            <Text style={textStyle}>{text}</Text>
          </View>
        </MenuOption>
        <TouchableOpacity
          onPress={handleIconPress}
          style={styles.menuOptionWrapper}>
          {icon}
        </TouchableOpacity>
      </View>
    );
  },
);

const ThreeDotMenu = ({
  disableItems,
  onPress,
  selected = false,
  menuActions,
  onMenuAction,
  icons,
  height,
  onPressIcons,
}: ThreeDotMenuProps) => {
  const menuRef = useRef<Menu | null>(null);

  const triggerStyle = useMemo(
    () => [
      styles.trigger,
      {
        height: verticalScale(height ?? space_40),
      },
    ],
    [height],
  );
  const handlePressIcon = useCallback(
    (text: string) => {
      if (menuRef.current) {
        menuRef.current.close();
      }
      if (onPressIcons) {
        onPressIcons(text);
      }
    },
    [onPressIcons],
  );
  return (
    <Menu ref={menuRef}>
      <MenuTrigger
        onPress={() => {
          Keyboard.dismiss();
          if (onPress) {
            onPress();
          }
        }}>
        <View style={triggerStyle}>
          <ThreeDotSvg selected={selected} />
        </View>
      </MenuTrigger>

      <MenuOptions customStyles={optionsStylesThreeDotMenu}>
        {icons &&
          menuActions?.map((text: string, index: number) => (
            <MenuItem
              key={`menu-item-${index}`}
              text={text}
              index={index}
              disableItems={disableItems}
              onMenuAction={onMenuAction}
              icon={icons[index]}
              onPressIcon={handlePressIcon}
              isFirst={index === 0}
            />
          ))}
      </MenuOptions>
    </Menu>
  );
};

const arePropsEqual = (
  prevProps: ThreeDotMenuProps,
  nextProps: ThreeDotMenuProps,
): boolean => {
  return (
    prevProps.selected === nextProps.selected &&
    prevProps.height === nextProps.height &&
    JSON.stringify(prevProps.disableItems) ===
      JSON.stringify(nextProps.disableItems) &&
    JSON.stringify(prevProps.menuActions) ===
      JSON.stringify(nextProps.menuActions) &&
    prevProps.onMenuAction === nextProps.onMenuAction &&
    prevProps.onPressIcons === nextProps.onPressIcons
  );
};

MenuItem.displayName = 'MenuItem';
ThreeDotMenu.displayName = 'ThreeDotMenu';

export default memo(ThreeDotMenu, arePropsEqual);
const styles = StyleSheet.create({
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  borderStyle: {
    borderColor: Colors.WHITE,
    borderTopColor: Colors.GRAY_800,
    borderWidth: 1,
    paddingTop: verticalScale(space_8),
  },
  menuOptionWrapper: {
    marginHorizontal: scale(space_4),
    marginVertical: verticalScale(space_4),
  },
  textAction: {
    marginRight: scale(space_12),
  },
  textContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  trigger: {
    paddingRight: scale(space_12),
    width: scale(MENU_CONSTANTSـTHRESSDOTMENU.STYLES.ICON_WIDTH),
    alignItems: 'flex-end',
  },
});

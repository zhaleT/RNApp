import React, {useCallback, useEffect, useState} from 'react';
import {StyleSheet, Text, View, TouchableWithoutFeedback} from 'react-native';
import {space_4, space_44} from '~/constants';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {fontFamily, scale, verticalScale} from '~/utils/styles';

export interface TwoOptionProps {
  nameFirst: string;
  nameSecond: string;
  FirstIcon?: React.ReactNode;
  FirstIconNoColor?: React.ReactNode;
  SecondIcon?: React.ReactNode;
  SecondIconNoColor?: React.ReactNode;
  fontFamilyIn?: string;
  fontSize?: number;
  widthOptions?: number;
  firstValue?: boolean;
  disable?: boolean;
  onPress?: (selectIn: boolean) => void;
  cancel?: boolean;
  primary?: boolean;
}
const TwoOption: React.FC<TwoOptionProps> = React.memo(
  ({
    nameFirst,
    nameSecond,
    FirstIcon,
    FirstIconNoColor,
    SecondIcon,
    SecondIconNoColor,
    fontFamilyIn,
    fontSize,
    widthOptions,
    firstValue,
    disable,
    onPress,
    cancel,
    primary = false,
  }) => {
    const [onClick, setOnClick] = useState(false);
    const [select, setSelect] = useState(firstValue);

    const changeValue = useCallback(
      (value: boolean) => {
        if (!disable) {
          setSelect(value);
          onPress && onPress(value);
        }
      },
      [disable, onPress],
    );
    useEffect(() => {
      setSelect(firstValue);
    }, [cancel, firstValue]);
    return (
      <View
        style={[
          !onClick && Gstyles.shadowL2T2,
          styles.subBottomTab,
          {
            backgroundColor: !onClick
              ? primary
                ? Colors.GRAY_1000
                : Colors.GRAY_300
              : Colors.GRAY_400,
          },
          {
            width: scale((widthOptions && widthOptions * 2) || 280),
          },
        ]}>
        <View style={[!onClick && Gstyles.shadowL1T2, {flexDirection: 'row'}]}>
          <TouchableWithoutFeedback
            onPressIn={() => setOnClick(true)}
            onPressOut={() => setOnClick(false)}
            onPress={() => changeValue(true)}>
            <View
              style={[
                styles.bottomButtons,
                {
                  width: scale((widthOptions && widthOptions - 0.5) || 139),
                  backgroundColor: !select
                    ? !onClick
                      ? primary
                        ? Colors.GRAY_1000
                        : Colors.GRAY_300
                      : Colors.GRAY_400
                    : primary
                    ? Colors.GREEN_100
                    : Colors.BLUE_900,
                },
              ]}>
              <View style={styles.center}>
                {primary && (
                  <View>{select ? FirstIcon : FirstIconNoColor}</View>
                )}
                <Text
                  style={[
                    styles.textTab,
                    {
                      fontSize: fontSize || scale(20),
                      fontFamily: fontFamilyIn || fontFamily.bold,
                      color: select
                        ? primary
                          ? Colors.WHITE
                          : Colors.GRAY_100
                        : primary
                        ? Colors.GRAY_300
                        : Colors.GRAY_600,
                    },
                  ]}>
                  {nameFirst}
                </Text>
              </View>
            </View>
          </TouchableWithoutFeedback>

          <TouchableWithoutFeedback
            onPressIn={() => setOnClick(true)}
            onPressOut={() => setOnClick(false)}
            onPress={() => changeValue(false)}>
            <View
              style={[
                styles.bottomButtons,
                {
                  width: scale((widthOptions && widthOptions - 0.5) || 139),
                  backgroundColor: select
                    ? !onClick
                      ? primary
                        ? Colors.GRAY_1000
                        : Colors.GRAY_300
                      : Colors.GRAY_400
                    : primary
                    ? Colors.GREEN_100
                    : Colors.BLUE_900,
                },
              ]}>
              <View style={styles.center}>
                {primary && (
                  <View>{!select ? SecondIcon : SecondIconNoColor}</View>
                )}
                <Text
                  style={[
                    styles.textTab,
                    {
                      fontSize: fontSize || scale(20),
                      fontFamily: fontFamily.bold || fontFamilyIn,
                      color: !select
                        ? primary
                          ? Colors.WHITE
                          : Colors.GRAY_100
                        : primary
                        ? Colors.GRAY_300
                        : Colors.GRAY_600,
                    },
                  ]}>
                  {nameSecond}
                </Text>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.nameFirst === nextProps.nameFirst &&
    prevProps.nameSecond === nextProps.nameSecond &&
    prevProps.FirstIcon === nextProps.FirstIcon &&
    prevProps.FirstIconNoColor === nextProps.FirstIconNoColor &&
    prevProps.SecondIcon === nextProps.SecondIcon &&
    prevProps.SecondIconNoColor === nextProps.SecondIconNoColor &&
    prevProps.fontFamilyIn === nextProps.fontFamilyIn &&
    prevProps.fontSize === nextProps.fontSize &&
    prevProps.widthOptions === nextProps.widthOptions &&
    prevProps.firstValue === nextProps.firstValue &&
    prevProps.disable === nextProps.disable &&
    prevProps.cancel === nextProps.cancel &&
    prevProps.primary === nextProps.primary,
);
const styles = StyleSheet.create({
  subBottomTab: {
    height: verticalScale(space_44),
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    borderRadius: 10,
  },
  bottomButtons: {
    height: verticalScale(43.5),
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textTab: {
    alignSelf: 'stretch',
    paddingLeft: scale(space_4),
  },
  center: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default TwoOption;

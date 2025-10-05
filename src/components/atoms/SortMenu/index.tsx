import React, {memo} from 'react';
import {StyleSheet, View, Text, TouchableOpacity} from 'react-native';
import {Menu, MenuOptions, MenuTrigger} from 'react-native-popup-menu';
import {RadioBtnActiveSvg, RadioBtnSvg, SortSvg} from '~/assets/icons';
import {space_12, space_8} from '~/constants';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
const optionsStyles = {
  optionsContainer: {
    padding: scale(20),
    width: 'auto',
    borderRadius: 10,
  },
  optionsWrapper: {},
  optionWrapper: {},
  optionTouchable: {},
  optionText: {},
};
interface Props {
  onPress?: () => void;
  sortBy?: number;
  direction?: number;
  onMenuAction: (index: number) => void;
}
const SortMenu: React.FC<Props> = memo(props => {
  const actionsSort = [
    'Name',
    'Calorie Density',
    'Primary Macro (Portein)',
    'A to Z',
    'Z to A',
  ];
  const RadioButtonItem = React.useCallback(
    ({text, index}: {text: string; index: number}) => {
      const goalIn = index > 2 ? false : true;
      const valueRadio = goalIn ? props.sortBy : props.direction;
      return (
        <TouchableOpacity
          style={styles.textContainer}
          onPress={() => {
            props.onMenuAction(index);
          }}>
          <View style={styles.goalContainer}>
            {valueRadio == index ? <RadioBtnActiveSvg /> : <RadioBtnSvg />}
            <Text style={[Gstyles.txt_16_Gray_100, styles.textAct]}>
              {text + ''}
            </Text>
          </View>
        </TouchableOpacity>
      );
    },
    [props],
  );
  return (
    <Menu>
      <MenuTrigger
        onPress={() => {
          // onPress;
        }}>
        <View style={styles.sort}>
          <SortSvg size={'20'} />
        </View>
      </MenuTrigger>

      <MenuOptions customStyles={optionsStyles}>
        {actionsSort?.map((text: string, index: number) => {
          return (
            <View key={Math.random() + ''}>
              {index === 0 && (
                <Text
                  style={[
                    Gstyles.header_20_Green_100,
                    styles.title,
                    {paddingTop: 0},
                  ]}>
                  Sort by
                </Text>
              )}
              {index === 3 && (
                <Text style={[Gstyles.header_20_Green_100, styles.title]}>
                  Direction
                </Text>
              )}
              <RadioButtonItem text={text} index={index} />
            </View>
          );
        })}
      </MenuOptions>
    </Menu>
  );
});
export default SortMenu;

const styles = StyleSheet.create({
  textAct: {
    textAlign: 'left',
    paddingLeft: scale(space_8),
  },
  textContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: verticalScale(space_8),
  },
  sort: {
    borderRadius: 4,
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_12),
    backgroundColor: Colors.GRAY_1000,
  },
  title: {
    paddingBottom: verticalScale(space_12),
    paddingTop: verticalScale(space_8),
  },
  goalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

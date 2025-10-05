import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {memo, useCallback, useState} from 'react';
import {CustomButton, ModalMain} from '~/components';
import {Colors} from '~/style';
import {
  daysMasocycleBrevity,
  space_12,
  space_20,
  space_24,
  space_4,
  space_8,
} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {groupBy} from '~/functions';

interface Props {
  show: boolean;
  close: () => void;
  dayItems: any;
  updateDays: any;
}

const GroupMasocycle: React.FC<Props> = memo(
  ({show, close, dayItems, updateDays}: Props) => {
    const groupDay = groupBy(dayItems, 'day');
    const arrDays = Object.keys(groupDay);
    let diff = 6 / arrDays.length;
    const otherDay = arrDays
      .filter(item => item !== arrDays[0])
      .map(item => item.slice(0, 3));
    const [selectedStartDay, setSelectedStartDay] = useState(
      arrDays[0].slice(0, 3),
    );
    const [selectedOtherDays, setSelectedOtherDays] = useState(otherDay);
    const changeStartDay = useCallback(
      (val: string) => {
        setSelectedStartDay(val);
        let dayNames: string[] = [];
        for (let index = 0; index < selectedOtherDays.length; index++) {
          const daysMasocycleItems = daysMasocycleBrevity;
          const currentDayKey: number =
            index === 0
              ? parseInt(
                  daysMasocycleItems.find(p => p.label === val)?.value ?? '0',
                  10,
                ) + diff
              : parseInt(
                  daysMasocycleItems.find(p => p.label === dayNames[index - 1])
                    ?.value ?? '0',
                  10,
                ) + diff;
          dayNames.push(
            daysMasocycleItems.find(
              p =>
                p.value ===
                `${
                  currentDayKey > 7
                    ? Math.abs(7 - currentDayKey)
                    : currentDayKey === 7 && index !== 0
                    ? 1
                    : currentDayKey
                }`,
            )?.label || '',
          );
        }
        setSelectedOtherDays(dayNames);
      },
      [selectedOtherDays.length, diff],
    );
    const days = useCallback(
      (type: string) => {
        return (
          <>
            {Array.from(Array(2).keys()).map(item => {
              return (
                <View key={Math.random() + ''} style={styles.conatiner}>
                  {daysMasocycleBrevity
                    .slice(item * 5, (item + 1) * 5)
                    .map(item => {
                      return (
                        <TouchableOpacity
                          key={Math.random() + ''}
                          disabled={type === 'recomended'}
                          onPress={() => {
                            type === 'startDay' && changeStartDay(item.label);
                          }}
                          style={[
                            styles.viewItem,
                            type === 'startDay'
                              ? selectedStartDay === item.label
                                ? {backgroundColor: Colors.BLUE_200}
                                : null
                              : selectedOtherDays?.find(p => p === item.label)
                              ? {backgroundColor: Colors.BLUE_900}
                              : null,
                          ]}>
                          <Text
                            style={[
                              Gstyles.txt_13_Gray_300,
                              styles.txt,
                              type === 'startDay' &&
                                selectedStartDay === item.label && {
                                  color: Colors.WHITE,
                                },
                            ]}>
                            {item.label}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                </View>
              );
            })}
          </>
        );
      },
      [changeStartDay, selectedOtherDays, selectedStartDay],
    );

    return (
      <ModalMain show={show} backgroundClick={() => close()}>
        <View style={styles.content}>
          <Text style={[Gstyles.txt_16_bold_Green_100, styles.txtHeader]}>
            Update start day
          </Text>
          <Text style={[Gstyles.txt_13_Gray_100, styles.txtHeader1]}>
            Update your start day to reset recommended workout days
          </Text>
          {days('startDay')}
          <Text style={[Gstyles.txt_16_bold_Green_100, styles.txtHeader]}>
            Recommended workout days
          </Text>
          {days('recomended')}
          <View style={styles.viewBtn}>
            <CustomButton
              type={'small-tertiary'}
              text="Cancel"
              onPress={close}
            />
            <View style={{width: scale(10)}}></View>
            <CustomButton
              type={'small-primary'}
              text="Save"
              onPress={() => updateDays(selectedStartDay, selectedOtherDays)}
            />
          </View>
        </View>
      </ModalMain>
    );
  },
  (props, nextProps) => {
    return (
      props.show === nextProps.show &&
      props.close === nextProps.close &&
      props.dayItems === nextProps.dayItems &&
      props.updateDays === nextProps.updateDays
    );
  },
);
export default GroupMasocycle;

const styles = StyleSheet.create({
  conatiner: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'row',
  },
  content: {
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_8),
    marginTop: verticalScale(space_8),
  },
  txt: {
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_8),
  },
  txtHeader: {
    paddingLeft: scale(space_4),
    marginVertical: verticalScale(space_12),
  },
  txtHeader1: {
    marginBottom: verticalScale(space_24),
    paddingLeft: scale(space_4),
  },
  viewItem: {
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_8),
    borderRadius: 10,
    backgroundColor: Colors.GRAY_900,
    alignItems: 'center',
    marginHorizontal: scale(space_4),
    marginVertical: verticalScale(space_4),
  },
  viewBtn: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: verticalScale(space_20),
    width: '90%',
  },
});

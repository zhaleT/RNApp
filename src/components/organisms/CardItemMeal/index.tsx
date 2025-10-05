import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {memo, useMemo, useState} from 'react';
import {useSelector} from 'react-redux';
import {DiffTime} from '~/functions';
import {RadioBtnActiveSvg, RadioBtnSvg} from '~/assets/icons';
import {Colors} from '~/style';
import {ErrorWrnSvg} from '~/assets/icons';
import {space_12, space_16, space_20, space_4, space_8} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {RootState} from '~/store';
import {CardItemMealProps} from '~/types/onBoarding';

const CardItemMeal: React.FC<CardItemMealProps> = memo(
  ({item, dayValues, changeValue}: CardItemMealProps) => {
    const {sleepTime, busyTime} = useSelector(
      (state: RootState) => state?.onboardingDiet?.value,
    );
    const [isActiveAllDay, setIsActiveAllDay] = useState(false);

    const time = useMemo(() => {
      const sleepTimeDay = JSON.parse(sleepTime || '')?.filter(p =>
        p.selectDays.includes(item.slice(0, 3)),
      );
      const busyTimeDay = JSON.parse(busyTime || '')?.filter(p =>
        p.selectDays.includes(item.slice(0, 3)),
      );
      let diffWakeup = 0;
      sleepTimeDay.forEach(element => {
        diffWakeup += DiffTime(element?.timeStart, element?.timeEnd);
      });

      let diffBusy = 0;
      busyTimeDay.forEach(element => {
        diffBusy += DiffTime(element?.timeStart, element?.timeEnd);
      });
      return 24 - (diffWakeup + diffBusy) / 60;
    }, [busyTime, item, sleepTime]);

    const RadioButtonItem = React.useCallback(
      ({
        textTitle,
        value,
        day,
        timeAwake,
      }: {
        textTitle: string;
        value: number;
        day: string;
        timeAwake: number;
      }) => {
        let isActive = false;
        switch (value) {
          case 2:
            if (timeAwake >= 4) {
              isActive = true;
            } else {
              isActive = false;
            }
            break;
          case 3:
            if (timeAwake >= 4.45) {
              isActive = true;
            } else {
              isActive = false;
            }
            break;
          case 4:
            if (timeAwake >= 7) {
              isActive = true;
            } else {
              isActive = false;
            }
            break;
          case 5:
            if (timeAwake >= 10) {
              isActive = true;
            } else {
              isActive = false;
            }
            break;
          case 6:
            if (timeAwake >= 14.45) {
              isActive = true;
            } else {
              isActive = false;
            }
            break;
          case 7:
            if (timeAwake >= 17.85) {
              isActive = true;
            } else {
              isActive = false;
            }
            break;
          case 8:
            if (timeAwake >= 21) {
              isActive = true;
            } else {
              isActive = false;
            }
            break;
          default:
            break;
        }
        // const isActive = minTimeSleep / value >= 3 && minTimeSleep / value <= 6;
        if (isActive && !isActiveAllDay) {
          setIsActiveAllDay(true);
        }
        return (
          <TouchableOpacity
            style={[styles.goalButtons]}
            onPress={() => {
              isActive && changeValue(day, value);
            }}>
            <View style={styles.goalContainer}>
              {dayValues.find(p => p.day == day)?.value == value ? (
                <RadioBtnActiveSvg color={!isActive} />
              ) : (
                <RadioBtnSvg color={!isActive} />
              )}
              <Text
                style={[
                  Gstyles.txt_13_Gray_100,
                  styles.goalButtonsText,
                  isActive
                    ? {color: Colors.GRAY_100}
                    : {
                        color: Colors.GRAY_500,
                      },
                ]}>
                {textTitle + ''}
              </Text>
            </View>
          </TouchableOpacity>
        );
      },
      [changeValue, dayValues, isActiveAllDay],
    );
    return (
      <View style={[styles.mainConatiner]}>
        <View style={styles.conatiner}>
          <Text style={[Gstyles.txt_16_Gray_200]}>{item}</Text>
        </View>
        <View
          style={{
            width: '95%',
          }}>
          {!isActiveAllDay && (
            <View style={styles.mainContent}>
              <ErrorWrnSvg size={'15'} />
              <Text style={[Gstyles.txt_11_bold_Red, styles.txt]}>
                Please allocate at least two hours in your daily schedule for
                meals.
              </Text>
            </View>
          )}
          <View style={styles.content}>
            {RadioButtonItem({
              textTitle: '2',
              value: 2,
              day: item,
              timeAwake: time,
            })}
            {RadioButtonItem({
              textTitle: '3',
              value: 3,
              day: item,
              timeAwake: time,
            })}
            {RadioButtonItem({
              textTitle: '4',
              value: 4,
              day: item,
              timeAwake: time,
            })}
            {RadioButtonItem({
              textTitle: '5',
              value: 5,
              day: item,
              timeAwake: time,
            })}
          </View>
          <View style={styles.content}>
            {RadioButtonItem({
              textTitle: '6',
              value: 6,
              day: item,
              timeAwake: time,
            })}
            {RadioButtonItem({
              textTitle: '7',
              value: 7,
              day: item,
              timeAwake: time,
            })}
            {RadioButtonItem({
              textTitle: '8',
              value: 8,
              day: item,
              timeAwake: time,
            })}
          </View>
        </View>
      </View>
    );
  },
  (prevProps, nextProps) =>
    JSON.stringify(prevProps.dayValues) ===
      JSON.stringify(nextProps.dayValues) &&
    prevProps.item === nextProps.item &&
    prevProps.changeValue === nextProps.changeValue,
);
export default CardItemMeal;
const styles = StyleSheet.create({
  mainConatiner: {width: '100%', alignItems: 'center'},
  conatiner: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: scale(space_20),
    paddingTop: verticalScale(space_8),
  },
  goalButtons: {
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_16),
  },
  goalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goalButtonsText: {
    paddingLeft: scale(space_12),
  },
  txt: {
    textAlign: 'center',
    left: scale(space_4),
    marginBottom: verticalScale(space_16),
    top: 1,
  },
  content: {
    flexDirection: 'row',
    width: '100%',
  },
  mainContent: {
    flexDirection: 'row',
    paddingHorizontal: scale(space_8),
  },
});

import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {memo, useReducer} from 'react';
import {scale, verticalScale} from '~/utils/styles';
import {Colors} from '~/style';
import {CheckMSetSvg, RadioBtnSvg, TrashSvg} from '~/assets/icons';
import {itemActivity, space_12, space_20, space_28, space_4} from '~/constants';
import WheelPicker from '@quidone/react-native-wheel-picker';
import {CustomButton} from '~/components';
import {Gstyles} from '~/style/Gstyles';
import {OnboardingDeitActivityProps} from '~/types/onBoarding';

const OnboardingDeitActivity: React.FC<OnboardingDeitActivityProps> = memo(
  ({
    submite,
    item,
    endScrol,
    error,
    deleteItem,
  }: OnboardingDeitActivityProps) => {
    const allDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const [Event, updateEvent] = useReducer(
      (
        prev: {
          id: number;
          days: any;
          value: string;
          showStep: boolean;
        },
        next: {
          id?: number;
          days?: any;
          value?: string;
          showStep?: boolean;
        },
      ) => {
        return {...prev, ...next};
      },
      {
        id: item?.id,
        days: item?.days,
        value: item?.value,
        showStep: false,
      },
    );
    const DayItem = React.useCallback(
      ({textTitle}: {textTitle: string}) => {
        const changeValue = () => {
          let selectDayWithClick;
          if (Event.days !== undefined) {
            const index = Event.days.findIndex((p: string) => p === textTitle);
            if (index > -1) {
              selectDayWithClick = Event.days.filter(
                (p: string) => p !== textTitle,
              );
            } else {
              selectDayWithClick = [...Event.days, textTitle];
            }
          } else {
            selectDayWithClick = [textTitle];
          }
          updateEvent({
            days: selectDayWithClick,
          });
          if (Event.value !== '') {
            submite(Event.value, selectDayWithClick, Event.id);
          }
        };
        return (
          <TouchableOpacity
            key={Math.random() + ''}
            style={[styles.goalButtons]}
            onPress={() => {
              changeValue();
            }}>
            <View style={styles.goalContainer}>
              <Text style={[Gstyles.txt_13_Gray_100]}>
                {textTitle.slice(0, 2)}
              </Text>

              {Event.days?.find((p: string) => p === textTitle) ? (
                <CheckMSetSvg
                  colorName={Colors.GREEN_100}
                  colorNameCheck={Colors.WHITE}
                  colorNameBorder={Colors.GREEN_100}
                  size={'18'}
                />
              ) : (
                <RadioBtnSvg />
              )}
            </View>
          </TouchableOpacity>
        );
      },
      [Event.days, Event.value, Event.id, submite],
    );
    return (
      <View style={styles.viewDate}>
        <View style={styles.main}>
          <View style={styles.viewH}>
            <Text
              style={[
                Gstyles.txt_16_bold_Green_100,
                error.id === item.id && error.error
                  ? {color: Colors.RED_700}
                  : {color: Colors.GREEN_100},
              ]}>
              {Event.days?.length > 0 ? Event.days.join(' , ') : 'Repeat Days'}
            </Text>
            <TouchableOpacity
              style={{marginTop: verticalScale(space_4)}}
              onPress={() => {
                deleteItem(item.id);
              }}>
              <TrashSvg />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.container1}>
          <TouchableOpacity
            onPress={() => {
              updateEvent({
                showStep: true,
                value: item?.value
                  ? item?.value
                  : itemActivity[0].value.split(' ')[0],
              });
              endScrol();
            }}>
            <Text style={[Gstyles.txt_16_Green_300, styles.txt2]}>
              {item.value + ' Steps'}
            </Text>
          </TouchableOpacity>
        </View>
        {Event.showStep && (
          <>
            <View style={styles.viewPicker}>
              <WheelPicker
                data={itemActivity}
                value={
                  Event.value && Event.value !== ''
                    ? Event.value + ' Steps'
                    : item.value
                }
                onValueChanged={({item: {value}}) =>
                  updateEvent({
                    value: value.split(' ')[0],
                  })
                }
                style={styles.viewPicker}
                itemTextStyle={{
                  fontSize: 18,
                }}
                enableScrollByTapOnItem={true}
              />
            </View>
            <View style={styles.viewBtn}>
              <CustomButton
                styleContainer={[styles.center]}
                type="small-tertiary"
                text={'Cancel'}
                onPress={() => {
                  updateEvent({
                    showStep: false,
                  });
                }}
                width={140}
              />
              <CustomButton
                styleContainer={[styles.center]}
                type="small-primary"
                text={'Ok'}
                onPress={() => {
                  updateEvent({
                    showStep: false,
                  });
                  submite(Event.value, Event.days, Event.id);
                }}
                width={140}
              />
            </View>
          </>
        )}

        <View style={Gstyles.flexDirectionRow}>
          {allDays.map(itemDay => {
            return DayItem({
              textTitle: itemDay,
            });
          })}
        </View>
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.item.id === nextProps.item.id &&
    prevProps.item.value === nextProps.item.value &&
    prevProps.item.days === nextProps.item.days &&
    prevProps.error.error === nextProps.error.error,
);
export default OnboardingDeitActivity;
const styles = StyleSheet.create({
  main: {
    alignItems: 'flex-start',
    width: '100%',
  },
  viewDate: {
    width: scale(345),
    backgroundColor: Colors.GRAY_1000,
    marginVertical: verticalScale(space_20),
    marginHorizontal: scale(space_20),
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
    alignItems: 'center',
  },
  txt2: {
    textDecorationLine: 'underline',
  },
  goalButtons: {
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_28),
  },
  goalContainer: {
    alignItems: 'center',
  },
  viewBtn: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: verticalScale(space_20),
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  container1: {
    flexDirection: 'row',
    marginTop: verticalScale(space_12),
  },
  viewH: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  viewPicker: {
    backgroundColor: Colors.GRAY_1000,
    width: '100%',
  },
});

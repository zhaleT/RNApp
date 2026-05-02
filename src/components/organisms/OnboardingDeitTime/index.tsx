import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { memo, useCallback, useReducer } from 'react';
import { scale, verticalScale } from '~/utils/styles';
import { Colors } from '~/style';
import { CheckMSetSvg, RadioBtnSvg, TrashSvg } from '~/assets/icons';
import Timer from './Timer';
import { Gstyles } from '~/style/Gstyles';
import { DiffTime } from '~/functions';
import { space_12, space_20, space_32, space_4 } from '~/constants';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { useDispatch } from 'react-redux';
import { OnboardingDeitTimeProps } from '~/types/onBoarding';
import { syncManager } from '~/middleware/syncMiddleware';

const OnboardingDeitTime: React.FC<OnboardingDeitTimeProps> = memo(
  ({
    submite,
    item,
    isSleep,
    error,
    deleteItem,
    isWorkout,
    showContinue,
  }: OnboardingDeitTimeProps) => {
    const dispatch = useDispatch();
    const allDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const [Event, updateEvent] = useReducer(
      (
        prev: {
          id: number;
          showTimeStart: boolean;
          showTimeEnd: boolean;
          timeStart: string;
          timeEnd: string;
          days: any;
        },
        next: {
          id?: number;
          showTimeStart?: boolean;
          showTimeEnd?: boolean;
          timeStart?: string;
          timeEnd?: string;
          days?: any;
        },
      ) => {
        return { ...prev, ...next };
      },
      {
        id: item?.id,
        showTimeStart: false,
        showTimeEnd: false,
        timeStart: item?.timeStart ? item?.timeStart : '',
        timeEnd: item?.timeEnd ? item?.timeEnd : '',
        days: item?.selectDays,
      },
    );
    const changeValue = useCallback(
      (textTitle: string) => {
        updateEvent({
          showTimeEnd: false,
          showTimeStart: false,
        });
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
        if (Event.timeStart !== '' && Event.timeEnd !== '') {
          submite(Event.timeStart, Event.timeEnd, selectDayWithClick, Event.id);
        }
      },
      [Event.days, Event.id, Event.timeEnd, Event.timeStart, submite],
    );
    React.useEffect(() => {
      if (Event.showTimeEnd || Event.showTimeStart) {
        showContinue(false);
      } else {
        showContinue(true);
      }
    }, [Event.showTimeEnd, Event.showTimeStart, showContinue]);
    const checkNetwork = useCallback(
      (message = 'No internet connection!\nPlease try again when online.') => {
        if (!syncManager.isOnline) {
          dispatch(
            setAlertMsg({
              aType: 'danger',
              txtResultSave: message,
            }),
          );
          return false; // ❌ offline
        }
        return true; // ✅ online
      },
      [dispatch],
    );
    const submiteTimer = useCallback(
      (timeValue: string) => {
        if (!checkNetwork()) return;
        let allowChange = true;
        const diff = DiffTime(Event.timeStart, timeValue);
        if (Event.timeStart !== '') {
          allowChange =
            (Event.timeStart.split(' ')[1] === 'PM' &&
              timeValue.split(' ')[1] === 'AM') ||
            (diff > 0 && (diff / 60 <= 4 || isWorkout === false));
        }
        if (allowChange) {
          updateEvent({
            showTimeEnd: false,
            timeEnd: timeValue,
          });
          if (Event.timeStart !== '' && Event.days && Event.days.length > 0) {
            submite(Event.timeStart, timeValue, Event.days, Event.id);
          }
        } else {
          if (diff <= 0 || isWorkout === false) {
            dispatch(
              setAlertMsg({
                aType: 'danger',
                txtResultSave:
                  'End time cannot be before the start time. Please adjust the times and try again.',
              }),
            );
          } else if (diff > 4 && !isSleep) {
            dispatch(
              setAlertMsg({
                aType: 'danger',
                txtResultSave: `You cannot workout more than 4 hours in a 24hr period.${
                  Event.days.length > 0
                    ? 'You have exceeded this limit on ' +
                      Event.days.join(', ') +
                      ''
                    : ''
                }`,
              }),
            );
          }
        }
      },
      [
        Event.days,
        Event.id,
        Event.timeStart,
        dispatch,
        isSleep,
        isWorkout,
        submite,
      ],
    );
    return (
      <View style={styles.viewDate}>
        <View style={styles.main}>
          <View style={styles.viewH}>
            <Text
              style={[
                Gstyles.txt_16_bold_Green_100,
                error?.id === item.id && error?.error
                  ? { color: Colors.RED_700 }
                  : { color: Colors.GREEN_100 },
              ]}
            >
              {Event.days?.length > 0 ? Event.days.join(' , ') : 'Repeat Days'}
            </Text>
            <TouchableOpacity
              style={{ marginTop: verticalScale(space_4) }}
              onPress={() => {
                deleteItem(item.id);
              }}
            >
              <TrashSvg />
            </TouchableOpacity>
          </View>
          <View style={styles.container1}>
            <TouchableOpacity
              onPress={() => {
                updateEvent({
                  showTimeStart: true,
                  showTimeEnd: false,
                });
              }}
            >
              <Text style={[Gstyles.txt_16_Green_300, styles.txt2]}>
                {Event.timeStart === ''
                  ? isSleep
                    ? 'BeadTime'
                    : 'Start Time'
                  : Event.timeStart}
              </Text>
            </TouchableOpacity>
            <Text style={[Gstyles.txt_16_bold_Green_100, styles.txt1]}>to</Text>
            <TouchableOpacity
              onPress={() => {
                updateEvent({
                  showTimeEnd: true,
                  showTimeStart: false,
                });
              }}
            >
              <Text style={[Gstyles.txt_16_Green_300, styles.txt2]}>
                {Event.timeEnd === ''
                  ? isSleep
                    ? 'Wake-up'
                    : 'End Time'
                  : Event.timeEnd}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        {Event.showTimeStart && (
          <Timer
            time={Event.timeStart}
            submite={(timeValue: string) => {
              // let allowChange = true;
              // const diff = DiffTime(timeValue, Event.timeEnd);
              // if (Event.timeEnd != '' && !isSleep) {
              //   allowChange = diff > 0 && (diff / 60 <= 4 || isWorkout == false);
              // }
              // if (allowChange) {
              updateEvent({
                showTimeStart: false,
                timeStart: timeValue,
              });
              if (Event.timeEnd !== '' && Event.days && Event.days.length > 0) {
                submite(timeValue, Event.timeEnd, Event.days, Event.id);
              }
              // } else {
              //   if (diff <= 0 || isWorkout == false)
              //     dispatch(
              //       setAlertMsg({
              //         aType: 'danger',
              //         txtResultSave:
              //           'End time cannot be before the start time. Please adjust the times and try again.',
              //       }),
              //     );
              //   else if (diff > 4)
              //     dispatch(
              //       setAlertMsg({
              //         aType: 'danger',
              //         txtResultSave: `You cannot workout more than 4 hours in a 24hr period.${
              //           Event.days.length > 0
              //             ? 'You have exceeded this limit on ' +
              //               Event.days.join(', ') +
              //               ''
              //             : ''
              //         }`,
              //       }),
              //     );
              // }
            }}
            cancel={() => {
              updateEvent({
                showTimeStart: false,
                timeStart: item?.timeStart ? item?.timeStart : 'Start Time',
              });
            }}
          />
        )}
        {Event.showTimeEnd && (
          <Timer
            time={Event.timeEnd}
            submite={submiteTimer}
            cancel={() => {
              updateEvent({
                showTimeEnd: false,
                timeEnd: item?.timeEnd ? item?.timeEnd : 'End Time',
              });
            }}
          />
        )}
        <View style={Gstyles.flexDirectionRow}>
          {allDays.map(itemDay => {
            return (
              <TouchableOpacity
                key={Math.random() + ''}
                style={[styles.goalButtons]}
                onPress={() => {
                  changeValue(itemDay);
                }}
              >
                <View style={styles.goalContainer}>
                  <Text style={[Gstyles.txt_14_Gray_100]}>
                    {itemDay.slice(0, 2)}
                  </Text>

                  {Event.days?.find((p: string) => p === itemDay) ? (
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
          })}
        </View>
      </View>
    );
  },
);
export default OnboardingDeitTime;
const styles = StyleSheet.create({
  container1: {
    flexDirection: 'row',
    marginTop: verticalScale(space_12),
  },
  viewDate: {
    width: scale(345),
    backgroundColor: Colors.GRAY_1000,
    marginHorizontal: scale(space_20),
    paddingHorizontal: scale(space_20),
    marginVertical: verticalScale(space_20),
    paddingVertical: verticalScale(space_20),
    alignItems: 'center',
  },
  main: { alignItems: 'flex-start', width: '100%' },
  txt1: {
    paddingHorizontal: scale(space_12),
  },
  txt2: {
    textDecorationLine: 'underline',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    alignItems: 'center',
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
  goalButtons: {
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_32),
  },
  goalContainer: {
    alignItems: 'center',
  },
  viewH: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
});

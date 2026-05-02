import React from 'react';
import {
  Text,
  StyleSheet,
  View,
  TouchableOpacity,
  Platform,
} from 'react-native';
import {
  TimerHeader,
  TimerInput,
  RestartSvgView,
  PlayStopSvgView,
  PauseSvgView,
  RestartColorSvgView,
  ImageBackground,
  HeaderComponent,
} from '~/components';
import { Colors } from '~/style';
import { Gstyles } from '~/style/Gstyles';
import { fontFamily, scale, verticalScale } from '~/utils/styles';
import {
  setRest,
  updateSets,
  updateWorkInterval,
  updateRestInterval,
} from '~/store/intervalTimer/intervalTimerSlice';
import hook from './hook';
import { useDispatch } from 'react-redux';
import {
  heightSize,
  space_20,
  space_32,
  space_4,
  space_52,
  space_60,
  space_72,
  space_8,
} from '~/constants';

export default function IntervalTScreen() {
  const dispatch = useDispatch();
  const {
    paused,
    startTimer,
    timeWork,
    timeRest,
    workInterval,
    sync,
    formatSecond,
    formatFirst,
    restartSet,
    formatRestInterval,
    formatWorkInterval,
    setFirstWork,
    setSecondWork,
    secondWork,
    fristWork,
    restInterval,
    setFirstRest,
    setSeconRest,
    secondRest,
    fristRest,
    playTimerWork,
    playTimerRest,
    stopTimer,
    numberOfSets,
    startSetNum,
    changeFormatTime,
    setSetsInput,
    setsInput,
    keyboardHeight,
    clearTimer,
    checkNetwork,
  } = hook();
  const Spacer = <View style={{ height: verticalScale(40) }}></View>;
  return (
    <ImageBackground>
      <HeaderComponent
        isBack={true}
        namePage={'Interval Timer'}
        sideBar={true}
      />
      <View style={styles.container}>
        {!startTimer ? (
          <View
            style={
              Platform.OS == 'ios'
                ? {
                    paddingTop: verticalScale(30),
                    paddingBottom: verticalScale(keyboardHeight),
                  }
                : {
                    paddingTop: verticalScale(30),
                    bottom: verticalScale(space_4),
                  }
            }
          >
            <TimerInput
              title="Sets"
              increase={() => {
                if (!checkNetwork()) return;
                dispatch(updateSets(parseInt(numberOfSets || '0') + 1));
              }}
              decrease={() => {
                if (!checkNetwork()) return;
                dispatch(updateSets(parseInt(numberOfSets || '0') - 1));
              }}
              updateFirst={(text: string) => {
                if (!checkNetwork()) return;
                setSetsInput({
                  text: text,
                  isSave: false,
                });
                dispatch(updateSets(changeFormatTime(parseInt(text))));
              }}
              firstValue={
                !setsInput.isSave
                  ? setsInput.text
                  : changeFormatTime(parseInt(numberOfSets))
              }
              // endEdit={() => {
              //   dispatch(updateSets(changeFormatTime(parseInt(setsInput.text))));
              //   setSetsInput({
              //     ...setsInput,
              //     isSave: true,
              //   });
              // }}
            />
            {Spacer}
            <TimerInput
              title="Work Interval"
              doubleInput={true}
              increase={() => {
                if (!checkNetwork()) return;
                dispatch(updateWorkInterval(parseInt(workInterval || '0') + 5));
              }}
              decrease={() => {
                if (!checkNetwork()) return;
                dispatch(updateWorkInterval(parseInt(workInterval || '0') - 5));
              }}
              updateFirst={(text: any) => {
                setFirstWork({
                  text: text,
                  isSave: false,
                });
                formatWorkInterval(text, false, true);
              }}
              updateSecond={(text: any) => {
                setSecondWork({
                  text: text,
                  isSave: false,
                });
                formatWorkInterval(text, false, false);
              }}
              secondValue={
                !secondWork.isSave
                  ? secondWork.text
                  : formatSecond(workInterval)
              }
              firstValue={
                !fristWork.isSave ? fristWork.text : formatFirst(workInterval)
              }
            />
            {Spacer}
            {/*REST INTERVAL*/}
            <TimerInput
              title="Rest Interval"
              doubleInput={true}
              increase={() => {
                if (!checkNetwork()) return;
                dispatch(updateRestInterval(parseInt(restInterval || '0') + 5));
              }}
              decrease={() => {
                if (!checkNetwork()) return;
                dispatch(updateRestInterval(parseInt(restInterval || '0') - 5));
              }}
              updateFirst={(text: any) => {
                setFirstRest({
                  text: text,
                  isSave: false,
                });
                formatRestInterval(text, false, true);
              }}
              updateSecond={(text: any) => {
                setSeconRest({
                  text: text,
                  isSave: false,
                });
                formatRestInterval(text, false, false);
              }}
              secondValue={
                !secondRest.isSave
                  ? secondRest.text
                  : formatSecond(restInterval)
              }
              firstValue={
                !fristRest.isSave ? fristRest.text : formatFirst(restInterval)
              }
              // endEdit={formatRestInterval
            />
            <View
              style={{
                height: scale(200),
                alignItems: 'center',
                marginTop: verticalScale(space_52),
              }}
            >
              <RestartSvgView
                disable={
                  (workInterval == '00' ||
                    restInterval == '00' ||
                    numberOfSets == '00') &&
                  !startTimer
                }
                onPress={() => {
                  playTimerWork();
                }}
              />
            </View>
          </View>
        ) : (
          <View style={styles.countingNumber}>
            <TimerHeader
              workMinutes={formatFirst(workInterval)}
              workSeconds={formatSecond(workInterval)}
              restMinutes={formatFirst(restInterval)}
              restSeconds={formatSecond(restInterval)}
              currentSet={startSetNum}
              numberOfSets={numberOfSets}
            />
            <Text
              style={[
                styles.bigNumbers,
                { color: timeRest != 0 ? Colors.RED_500 : Colors.GREEN_600 },
              ]}
            >
              {formatFirst(timeWork > 0 ? timeWork : timeRest)}:
              {formatSecond(timeWork > 0 ? timeWork : timeRest)}
            </Text>
            <PlayStopSvgView
              onPress={() => {
                paused || !sync
                  ? timeRest > 0
                    ? playTimerRest()
                    : playTimerWork()
                  : stopTimer();
              }}
              play={paused || !sync}
            />

            <View style={styles.restartHoldBtn}>
              {/* reset total button */}
              <View
                style={{
                  alignItems: 'center',
                  flex: 1,
                  marginRight: scale(70),
                }}
              >
                <PauseSvgView
                  onLongPress={() => {
                    if (!checkNetwork()) return;
                    clearTimer();
                    dispatch(setRest());
                  }}
                  paused={paused}
                  sync={sync}
                />
                <Text style={[Gstyles.txt_11_Gray_100, styles.timerText]}>
                  Hold to Reset
                </Text>
              </View>
              <View
                style={{
                  alignItems: 'center',
                  flex: 1,
                  marginLeft: scale(space_72),
                }}
              >
                <RestartColorSvgView
                  onPress={() => restartSet()}
                  paused={paused}
                  sync={sync}
                />
                <Text style={[Gstyles.txt_11_Gray_100, styles.timerText]}>
                  Restart this set
                </Text>
              </View>
            </View>
          </View>
        )}
      </View>
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginTop: heightSize,
  },
  restartHoldBtn: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  bigNumbers: {
    fontSize: scale(55),
    fontFamily: fontFamily.regular,
    paddingTop: verticalScale(space_32),
  },
  countingNumber: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: verticalScale(space_20),
    marginVertical: verticalScale(space_60),
    width: '90%',
  },
  timerText: {
    paddingTop: verticalScale(space_8),
  },
});

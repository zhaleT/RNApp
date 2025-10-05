// Timer.tsx

import React, {useCallback, useMemo} from 'react';
import {View, StyleSheet, Text} from 'react-native';
import {CountdownCircleTimer} from 'react-native-countdown-circle-timer';
import {useSelector, useDispatch} from 'react-redux';
import {Colors} from '~/style';
import {setOffTimer} from '~/store/timerSetsAndReps/timerSetsAndRepsSlice';
import {scale, verticalScale} from '~/utils/styles';
import {space_8} from '~/constants';
import {RootState} from '~/store';

// Types
interface TimerProps {
  bottom?: number;
}

interface TimerState {
  totallTime: number | null;
  start: boolean | null;
}

interface TimerType {
  onComplete: () => void;
  colors: [`#${string}`, `#${string}`, `#${string}`];
  colorsTime: [number, number, number];
}

// Utilities
const formatTimeUtil = {
  changeFormatTime: (time: number): string => {
    if (!time) return '00';
    return time < 10 ? `0${time}` : time.toString();
  },

  formatTime: (time: number): string => {
    const minutes = Math.floor(Math.abs(time) / 60);
    const seconds = Math.abs(time) % 60;
    return `${formatTimeUtil.changeFormatTime(
      minutes,
    )}:${formatTimeUtil.changeFormatTime(seconds)}`;
  },
};

// Context

// Custom Hooks
const useTimer = () => {
  const dispatch = useDispatch();
  const {totallTime = 0, start = false} = useSelector<RootState, TimerState>(
    state => state.timerSetsAndReps,
  );

  const onComplete = useCallback(() => {
    dispatch(setOffTimer());
  }, [dispatch]);

  const colors = useMemo(
    () =>
      [Colors.GREEN_300, Colors.YELLOW_400, Colors.RED_400] as [
        `#${string}`,
        `#${string}`,
        `#${string}`,
      ],
    [],
  );

  const colorsTime = useMemo(() => {
    const time = totallTime || 0;
    return [time - time / 4, time - time / 2, 0] as [number, number, number];
  }, [totallTime]);

  return {
    totallTime: totallTime || 0,
    start: Boolean(start),
    onComplete,
    colors,
    colorsTime,
  };
};

// Components
const TimerDisplay: React.FC<{
  remainingTime: number;
  color: string;
}> = React.memo(({remainingTime, color}) => (
  <Text style={{fontSize: 16, color}}>
    {formatTimeUtil.formatTime(remainingTime)}
  </Text>
));

const TimerCircle: React.FC<TimerType> = React.memo(
  ({onComplete, colors, colorsTime}) => {
    const {totallTime, start} = useTimer();

    return (
      <CountdownCircleTimer
        isPlaying={start}
        duration={totallTime}
        colors={colors}
        colorsTime={colorsTime}
        onComplete={onComplete}
        size={72}
        strokeWidth={7}>
        {({remainingTime, color}) => (
          <TimerDisplay remainingTime={remainingTime} color={color} />
        )}
      </CountdownCircleTimer>
    );
  },
);

// Main Component
const Timer: React.FC<TimerProps> = React.memo(
  ({bottom}) => {
    const {start, onComplete, colors, colorsTime} = useTimer();

    if (!start) return null;

    return (
      <View
        style={[
          styles.container,
          bottom
            ? {bottom: verticalScale(bottom)}
            : {marginBottom: verticalScale(space_8)},
        ]}>
        <TimerCircle
          onComplete={onComplete}
          colors={colors}
          colorsTime={colorsTime}
        />
      </View>
    );
  },
  (prevProps, nextProps) => prevProps.bottom === nextProps.bottom,
);

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    display: 'flex',
    position: 'absolute',
    left: scale(space_8),
    zIndex: 1,
    bottom: verticalScale(space_8),
  },
});

export default Timer;

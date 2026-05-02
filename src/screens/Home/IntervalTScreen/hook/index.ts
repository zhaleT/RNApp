import React, { useCallback, useState } from 'react';
import { AppState, Keyboard } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { syncManager } from '~/middleware/syncMiddleware';
import { setAlertMsg } from '~/store/alertToast/alertSlice';

import {
  setCountDownWork,
  setCountDownRest,
  setRestartSet,
  setTimeRest,
  setStartSetNum,
  setPaused,
  setStartWork,
  updateWorkInterval,
  updateRestInterval,
} from '~/store/intervalTimer/intervalTimerSlice';
export default function index() {
  const {
    numberOfSets,
    workInterval,
    restInterval,
    startRest,
    startWork,
    startSetNum,
    complateSet,
    paused,
    startTimer,
    timeWork,
    timeRest,
  } = useSelector(state => state.intervalTimer);
  const dispatch = useDispatch();
  const [sync, setSync] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [setsInput, setSetsInput] = useState({
    text: '',
    isSave: true,
  });
  const [fristWork, setFirstWork] = useState({
    text: '',
    isSave: true,
  });
  const [secondWork, setSecondWork] = useState({
    text: '',
    isSave: true,
  });
  const [fristRest, setFirstRest] = useState({
    text: '',
    isSave: true,
  });
  const [secondRest, setSeconRest] = useState({
    text: '',
    isSave: true,
  });
  const [timer, setTimer] = useState<
    string | number | NodeJS.Timer | undefined
  >();
  const clearTimer = () => {
    setSeconRest({
      text: '',
      isSave: true,
    });
    setFirstRest({
      text: '',
      isSave: true,
    });
    setSecondWork({
      text: '',
      isSave: true,
    });
    setFirstWork({
      text: '',
      isSave: true,
    });
  };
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

  const playTimerWork = () => {
    if (!checkNetwork()) return;
    setSync(true);
    dispatch(setStartWork(workInterval));
    clearInterval(timer);
    const timerInterval = setInterval(() => {
      dispatch(setCountDownWork());
    }, 1000);
    setTimer(timerInterval);
  };
  const playTimerRest = () => {
    if (!checkNetwork()) return;
    setSync(true);
    dispatch(setTimeRest(restInterval));
    clearInterval(timer);
    const timerInterval = setInterval(() => {
      dispatch(setCountDownRest());
    }, 1000);
    setTimer(timerInterval);
  };
  React.useEffect(() => {
    if (startRest) {
      playTimerRest();
    }
  }, [startRest, restInterval]);
  React.useEffect(() => {
    if (startWork && startSetNum <= numberOfSets) {
      playTimerWork();
    }
  }, [startWork, setStartSetNum, numberOfSets]);
  React.useEffect(() => {
    if (complateSet) {
      clearInterval(timer);
    }
  }, [complateSet]);
  React.useEffect(() => {
    function onKeyboardDidShow(e: KeyboardEvent) {
      setKeyboardHeight(e?.endCoordinates.height);
    }

    function onKeyboardDidHide() {
      setKeyboardHeight(0);
    }
    clearInterval(timer);
    const appStateListener = AppState.addEventListener(
      'change',
      nextAppState => {
        if (nextAppState === 'background') stopTimer();
      },
    );
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      onKeyboardDidShow,
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      onKeyboardDidHide,
    );
    return () => {
      appStateListener?.remove();
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);
  const stopTimer = () => {
    if (!checkNetwork()) return;
    clearInterval(timer);
    dispatch(setPaused(true));
  };

  const changeFormatTime = time => {
    if (!time || time == '') return '00';
    return time < 10 ? '0' + (time || '0').toString() : (time || '').toString();
  };
  const formatSecond = time => {
    const value = Math.abs(parseInt(time) || 0) % 60;
    return changeFormatTime(value);
  };
  const formatFirst = time => {
    const value = Math.floor(Math.abs(parseInt(time) || 0) / 60);
    return changeFormatTime(value);
  };
  const restartSet = () => {
    if (!checkNetwork()) return;
    clearInterval(timer);
    dispatch(setRestartSet());
    playTimerWork();
  };
  const formatRestInterval = (
    text: string,
    isSave: boolean,
    fisrt: boolean,
  ) => {
    if (!checkNetwork()) return;
    if (!fisrt) {
      if (!isSave) {
        dispatch(
          updateRestInterval(
            Math.floor(restInterval / 60) * 60 +
              parseInt(text != '' ? text : '0'),
          ),
        );
        setSeconRest({
          ...secondRest,
          isSave: true,
        });
      }
    } else {
      if (!isSave) {
        dispatch(
          updateRestInterval(
            (parseInt(restInterval) % 60) +
              parseInt(text != '' ? text : '0') * 60,
          ),
        );
        setFirstRest({
          ...fristRest,
          isSave: true,
        });
      }
    }
  };
  const formatWorkInterval = React.useCallback(
    (text: string, isSave: boolean, fisrt: boolean) => {
      if (!checkNetwork()) return;
      if (!fisrt) {
        if (!isSave) {
          dispatch(
            updateWorkInterval(
              Math.floor(workInterval / 60) * 60 +
                parseInt(text != '' ? text : '0'),
            ),
          );
          setSecondWork({
            ...secondWork,
            isSave: true,
          });
        }
      } else {
        if (!isSave) {
          dispatch(
            updateWorkInterval(
              (parseInt(workInterval) % 60) +
                parseInt(text != '' ? text : '0') * 60,
            ),
          );
          setFirstWork({
            ...fristWork,
            isSave: true,
          });
        }
      }
    },
    [workInterval, checkNetwork],
  );
  return {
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
    stopTimer,
    numberOfSets,
    startSetNum,
    playTimerRest,
    changeFormatTime,
    setSetsInput,
    setsInput,
    keyboardHeight,
    clearTimer,
    checkNetwork,
  };
}

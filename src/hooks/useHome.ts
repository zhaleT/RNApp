import React, { useEffect, useState, useCallback, useRef } from 'react';
import { navigate } from '~/navigation/Methods';
import { useIsFocused } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { setAllowGoogleFit, setAllowHealthKit } from '~/store/user/userSlice';
import { RootState } from '~/store';
import { itemDropdown } from '~/types/home';
import { userMesocycleModel } from '~/store/userMesocycle/userMesocycleSlice';
import { userMesocycleDayModel } from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import {
  Platform,
  NativeModules,
  Alert,
  PermissionsAndroid,
} from 'react-native';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { syncManager } from '~/middleware/syncMiddleware';

// Native Modules
const { HealthKitBridge, StepCounter } = NativeModules;

export const useHome = () => {
  const dropdownRef = useRef<any>();
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const [activeMesocycle, setActiveMesocycle] = useState<userMesocycleModel>();
  const [weekData, setWeekData] = useState<itemDropdown[]>([]);
  const [selectWeek, setSelectWeek] = useState<itemDropdown>();
  const [listWorkout, setListWorkout] = useState<userMesocycleDayModel[]>([]);
  const [showAllowGoogleFit, setShowAllowGoogleFit] = useState<boolean>(true);
  const [showUpdateWeeklychekin, setShowUpdateWeeklychekin] =
    useState<boolean>(false);
  const [googleFit, setGoogleFit] = useState<boolean>(false);
  const [stepsCount, setStepsCount] = useState<number>(0);

  const { AllowGoogleFit, AllowHealthKit } = useSelector(
    (state: RootState) => state.user.value,
  );

  const userMesocycle = useSelector(
    (state: RootState) => state.userMesocycle.value,
  );

  const userMesocycleDays = useSelector(
    (state: RootState) => state.userMesocycleDays.value,
  );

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
  const manualInput = useCallback(() => {
    if (!checkNetwork()) return;
    setShowAllowGoogleFit(false);
    dispatch(setAllowGoogleFit(false));
  }, [checkNetwork, dispatch]);

  // ==================== iOS HealthKit ====================

  const getHealthKitData = useCallback(async () => {
    if (Platform.OS !== 'ios' || !HealthKitBridge) {
      return;
    }

    try {
      const steps = await HealthKitBridge.getStepCount();
      console.log('✅ HealthKit Steps:', steps);
      setStepsCount(Math.round(steps));
    } catch (error) {
      console.error('❌ Error getting HealthKit steps:', error);
      setStepsCount(0);
    }
  }, []);

  // ==================== Android Step Counter ====================

  const getStepCounterSteps = useCallback(async () => {
    if (Platform.OS !== 'android' || !StepCounter) {
      return;
    }

    try {
      const steps = await StepCounter.getStepCount();
      console.log('✅ Step Counter Steps:', steps);
      setStepsCount(steps);
    } catch (error) {
      console.error('❌ Error getting steps from Step Counter:', error);
    }
  }, []);

  // ==================== Initialize Health APIs ====================
  const requestActivityPermission = useCallback(async () => {
    if (Platform.OS !== 'android') {
      return true;
    }

    // Android 10 (API 29) و بالاتر نیاز به runtime permission دارن
    if (Platform.Version >= 29) {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACTIVITY_RECOGNITION,
          {
            title: 'Activity Permission',
            message:
              'This app needs access to your activity data to count your steps.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('✅ Activity permission granted');
          return true;
        } else {
          console.log('⚠️ Activity permission denied');
          Alert.alert(
            'Permission Required',
            'Step counting requires activity recognition permission.',
            [{ text: 'OK' }],
          );
          return false;
        }
      } catch (err) {
        console.error('❌ Permission error:', err);
        return false;
      }
    }

    // Android 9 و پایین‌تر نیازی به runtime permission ندارن
    return true;
  }, []);

  const initializeStepCounter = useCallback(async () => {
    if (!checkNetwork()) return false;
    if (Platform.OS !== 'android' || !StepCounter) {
      console.log('⚠️ StepCounter not available');
      return false;
    }

    try {
      console.log('🚶 Initializing Step Counter...');

      // ابتدا permission بگیر
      const hasPermission = await requestActivityPermission();
      if (!hasPermission) {
        return false;
      }

      // چک کن sensor موجوده یا نه
      const isAvailable = await StepCounter.isAvailable();
      if (!isAvailable) {
        console.log('⚠️ Step Counter sensor not available');
        Alert.alert(
          'Sensor Not Available',
          'Your device does not have a step counter sensor.',
          [{ text: 'OK' }],
        );
        return false;
      }

      console.log('✅ Starting Step Counter...');
      await StepCounter.startStepCounter();

      // ✅ خودکار true کن
      dispatch(setAllowGoogleFit(true));
      return true;
    } catch (error) {
      console.error('❌ Step Counter error:', error);
      Alert.alert('Error', `Could not start step counter: ${error}`);
      return false;
    }
  }, [checkNetwork, dispatch, requestActivityPermission]);

  React.useEffect(() => {
    const initHealth = async () => {
      if (!checkNetwork()) return;
      if (!isFocused) return;

      // iOS - HealthKit
      if (Platform.OS === 'ios' && HealthKitBridge) {
        try {
          console.log('🏥 Initializing HealthKit...');

          if (AllowHealthKit === null || AllowHealthKit === undefined) {
            const granted = await HealthKitBridge.requestAuthorization();

            if (granted) {
              console.log('✅ HealthKit permission granted');
              dispatch(setAllowHealthKit(true));
              await getHealthKitData();
            } else {
              console.log('⚠️ HealthKit permission denied');
            }
          } else if (AllowHealthKit === true) {
            await getHealthKitData();
          }
        } catch (error) {
          console.error('❌ HealthKit error:', error);
        }
      }

      // Android - Step Counter
      if (Platform.OS === 'android' && StepCounter) {
        try {
          // اگه هنوز permission نگرفته، بگیر
          if (
            AllowGoogleFit === null ||
            AllowGoogleFit === undefined ||
            AllowGoogleFit === false
          ) {
            const initialized = await initializeStepCounter();
            if (initialized) {
              await getStepCounterSteps();
            }
          } else if (AllowGoogleFit === true) {
            // قبلاً permission گرفته، فقط start کن و data بگیر
            await StepCounter.startStepCounter();
            await getStepCounterSteps();
          }
        } catch (error) {
          console.error('❌ Step Counter error:', error);
        }
      }
    };

    initHealth();
  }, [
    isFocused,
    AllowHealthKit,
    AllowGoogleFit,
    dispatch,
    initializeStepCounter,
    getStepCounterSteps,
    getHealthKitData,
    checkNetwork,
  ]);

  // ==================== Auto-refresh ====================

  React.useEffect(() => {
    if (!isFocused) return;

    let interval: NodeJS.Timeout;

    // iOS auto-refresh
    if (Platform.OS === 'ios' && AllowHealthKit === true) {
      interval = setInterval(() => {
        getHealthKitData();
      }, 5 * 60 * 1000); // 5 minutes
    }

    // Android auto-refresh
    if (Platform.OS === 'android' && AllowGoogleFit === true) {
      interval = setInterval(() => {
        getStepCounterSteps();
      }, 5 * 60 * 1000); // 5 minutes
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [
    isFocused,
    AllowHealthKit,
    AllowGoogleFit,
    getHealthKitData,
    getStepCounterSteps,
  ]);

  // Show permission prompt for Android
  React.useEffect(() => {
    if (AllowGoogleFit == null && Platform.OS === 'android' && isFocused) {
      setShowAllowGoogleFit(true);
    }
  }, [AllowGoogleFit, isFocused]);

  // ==================== Mesocycle Data ====================

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      if (userMesocycle) {
        setActiveMesocycle(userMesocycle);
        const weekDataItems: itemDropdown[] = [
          ...Array(userMesocycle?.weekReload).keys(),
        ].map(item => ({
          label: `Week ${item + 1}`,
          value: (item + 1).toString(),
        }));

        if (
          weekDataItems &&
          Array.isArray(weekDataItems) &&
          weekDataItems.length > 0
        ) {
          setWeekData(weekDataItems);
        }

        const weekSelected = weekDataItems.find(
          p => p.value === userMesocycle.startWeek.toString(),
        );

        setSelectWeek({
          label: `${weekSelected?.label}`,
          value: weekSelected?.value || '',
        });
      }
    }
  }, [userMesocycle, isFocused]);

  useEffect(() => {
    isFirstRender.current = true;
  }, [userMesocycle]);

  // Preview workout
  const previewWorkoutScreen = useCallback(
    (item: userMesocycleDayModel) => {
      const name =
        item.day === 'Not Lable' || item.day === 'No Label'
          ? `${selectWeek?.label} - Day ${item?.indexInWeek + 1}`
          : `${selectWeek?.label} - Day ${item?.indexInWeek + 1} - ${item.day}`;

      if (item.start) {
        navigate('WorkoutStack', {
          screen: 'StartedWorkoutRoot',
          params: {
            screen: 'StartedWorkoutScreen',
            params: { name, item },
          },
        });
      } else {
        navigate('WorkoutStack', {
          screen: 'PreviewWorkoutRoot',
          params: {
            screen: 'PreviewWorkoutScreen',
            params: { previewWorkout: item, fromHome: true, name },
          },
        });
      }
    },
    [selectWeek],
  );

  // Workout list
  useEffect(() => {
    if (selectWeek && isFocused) {
      const playUserMesocycleDays = userMesocycleDays.filter(
        p => p.week.toString() === selectWeek.value && !p.isDelete,
      );

      let items = playUserMesocycleDays
        .filter(p => p.endTime == null)
        .sort((a, b) => a.indexInWeek - b.indexInWeek);

      items = [
        ...items,
        ...playUserMesocycleDays
          .filter(p => p.endTime)
          .sort((a, b) => a.indexInWeek - b.indexInWeek),
      ];

      setListWorkout(items);
    }
  }, [userMesocycle, userMesocycleDays, isFocused, selectWeek]);

  return {
    dropdownRef,
    activeMesocycle,
    weekData,
    selectWeek,
    setSelectWeek,
    listWorkout,
    previewWorkoutScreen,
    showAllowGoogleFit,
    AllowGoogleFit,
    stepsCount,
    setGoogleFit,
    manualInput,
    showUpdateWeeklychekin,
    setShowUpdateWeeklychekin,
  };
};

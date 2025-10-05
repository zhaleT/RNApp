import React, { useEffect, useState, useCallback, useRef } from 'react';
import { navigate } from '~/navigation/Methods';
import { useIsFocused } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import GoogleFit from 'react-native-google-fit';
import { setAllowGoogleFit, setAllowHealthKit } from '~/store/user/userSlice';
import { scopesGoogleFit } from '~/constants';
import { RootState } from '~/store';
import { itemDropdown } from '~/types/home';
import { userMesocycleModel } from '~/store/userMesocycle/userMesocycleSlice';
import { userMesocycleDayModel } from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import AppleHealthKit from 'react-native-health';
import { Platform } from 'react-native';
/* isUpdateWeeklyChekin
// import {checkInternetAndSync} from '~/functions';
// import saveData from '~/functions/saveData';
 */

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

  /*codePush
  // useEffect(() => {
  //   setSelectWeek(null);
  //   codePush.sync({
  //     installMode: codePush.InstallMode.IMMEDIATE,
  //     updateDialog: {
  //       appendReleaseDescription: false,
  //     },
  //   });
  //   const backHandler = BackHandler.addEventListener(
  //     'hardwareBackPress',
  //     () => true,
  //   );
  //   return () => backHandler.remove();
  // }, []);
  */
  React.useEffect(() => {
    if (AllowGoogleFit == null && Platform.OS === 'android' && isFocused) {
      setShowAllowGoogleFit(true);
    }
  }, [AllowGoogleFit, isFocused]);

  const manualInput = useCallback(() => {
    setShowAllowGoogleFit(false);
    dispatch(setAllowGoogleFit(false));
  }, [dispatch]);
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      if (userMesocycle) {
        setActiveMesocycle(userMesocycle);
        const weekDataItems: itemDropdown[] = [
          ...Array(userMesocycle?.weekReload).keys(),
        ].map(item => {
          return {
            label: `Week ${item + 1}`,
            value: (item + 1).toString(),
          };
        });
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
  // useEffect(() => {
  //   navigation.addListener('beforeRemove', e => {
  //     e.preventDefault();
  //   });
  // }, [navigation]);
  const getHealthKitData = useCallback(() => {
    const startDate = new Date();
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date();
    const startDateISO = startDate.toISOString();
    const endDateISO = endDate.toISOString();
    const options = {
      startDate: startDateISO,
      endDate: endDateISO,
    };
    AppleHealthKit.getStepCount(options, (err, results) => {
      if (!err) {
        setStepsCount(results?.value);
      }
    });
  }, []);
  const getActivity = useCallback(() => {
    try {
      GoogleFit.authorize(scopesGoogleFit).then(res => {
        if (res.success) {
          GoogleFit.getDailySteps().then(resGoogle => {
            const steps = resGoogle.find(
              p => p.source === 'com.google.android.gms:estimated_steps',
            )?.steps[0]?.value;
            steps !== undefined && setStepsCount(steps);
          });
        }
      });
    } catch (error) {
      console.log('getActivitySamples error catch', error);
    }
  }, []);
  React.useEffect(() => {
    if (googleFit && Platform.OS === 'android' && isFocused) {
      setShowAllowGoogleFit(false);
      GoogleFit.authorize(scopesGoogleFit).then(res => {
        if (res.success) {
          setGoogleFit(false);
          dispatch(setAllowGoogleFit(true));
          getActivity();
        }
      });
    }

    if (Platform.OS === 'ios' && isFocused) {
      // چک کردن که AppleHealthKit موجود هست
      if (
        !AppleHealthKit ||
        typeof AppleHealthKit.initHealthKit !== 'function'
      ) {
        console.log('AppleHealthKit not available');
        return;
      }

      const permissions = {
        permissions: {
          read: [AppleHealthKit.Constants.Permissions.StepCount],
          write: [],
        },
      };

      // اضافه کردن try-catch
      try {
        AppleHealthKit.initHealthKit(permissions, (error: string) => {
          if (error) {
            console.log('Error initializing HealthKit:', error);
            return;
          }

          console.log('HealthKit initialized successfully');
          dispatch(setAllowHealthKit(true));
          getHealthKitData();
        });
      } catch (err) {
        console.log('HealthKit initialization failed:', err);
      }
    }
  }, [
    googleFit,
    isFocused,
    AllowHealthKit,
    dispatch,
    getActivity,
    getHealthKitData,
  ]);

  const previewWorkoutScreen = useCallback(
    (item: userMesocycleDayModel) => {
      if (item.start) {
        navigate('WorkoutStack', {
          screen: 'StartedWorkoutRoot',
          params: {
            screen: 'StartedWorkoutScreen',
            params: {
              name:
                item.day === 'Not Lable' || item.day === 'No Label'
                  ? `${selectWeek?.label} - Day ${item?.indexInWeek + 1} `
                  : `${selectWeek?.label} - Day ${item?.indexInWeek + 1} - ${
                      item.day
                    }`,
              item: item,
            },
          },
        });
      } else {
        navigate('WorkoutStack', {
          screen: 'PreviewWorkoutRoot',
          params: {
            screen: 'PreviewWorkoutScreen',
            params: {
              previewWorkout: item,
              fromHome: true,
              name:
                item.day === 'Not Lable' || item.day === 'No Label'
                  ? `${selectWeek?.label} - Day ${item?.indexInWeek + 1} `
                  : `${selectWeek?.label} - Day ${item?.indexInWeek + 1} - ${
                      item.day
                    }`,
            },
          },
        });
      }
    },
    [selectWeek],
  );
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

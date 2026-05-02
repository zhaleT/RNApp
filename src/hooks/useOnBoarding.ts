import {
  Reducer,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import { navigate } from '~/navigation/Methods';
import {
  setEndDiet,
  setFinishOnBoardingDiet,
  setStep1,
  setStep10,
  setStep4,
  setStep5,
  setStep6,
  setStep7,
  setStep8,
} from '~/store/onboardingDiet/onboardingDietSlice';
import { useSelector, useDispatch } from 'react-redux';
import uuid from 'react-native-uuid';
import moment from 'moment';
import {
  checkForOverlap,
  convertTime12to24,
  convertTime24to12,
  currentDate,
  CustomDate,
  DiffTime,
  enumerateDaysBetweenDates,
  findItemWithMaxDuration,
  formatDate3,
  getCustomDates,
  GetDatesArray,
  GetDatesArrayPicker,
  reoundNumber,
  roundToFive,
  TimeToNumber,
} from '~/functions';
import {
  dietModel,
  remove as endDiet,
  insert as setAddValue,
} from '~/store/diet/dietSlice';
import notifee, { AndroidImportance, TriggerType } from '@notifee/react-native';
import { useNetInfo } from '@react-native-community/netinfo';
import { RootState } from '~/store';
import {
  ActivityLevelItemProps,
  DietItem,
  DietItemProps,
  DietItemWithIndex,
  DietProps,
  EventStep1,
  EventStep1Action,
  EventStep4,
  EventStep4Action,
  OnboardingDeitTimeItemProps,
  TimeAction,
  TimeStateProps,
} from '~/types/onBoarding';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import {
  itemWeightOnboardingDietKG,
  itemWeightOnboardingDietLB,
} from '~/constants';
import { setIsOnboarding } from '~/store/user/userSlice';
import { useIsFocused } from '@react-navigation/core';
import { saveEndOtherOnboardingDietDB } from '~/functions/savaDataDiet';
import { syncManager } from '~/middleware/syncMiddleware';

export const useOnBoardingStep1 = () => {
  const dispatch = useDispatch();
  const netInfo = useNetInfo();
  const onboardingDiet = useSelector(
    (state: RootState) => state?.onboardingDiet.value,
  );
  const { sex, mu, heightTall } = useSelector(
    (state: RootState) => state?.user?.value,
  );
  const { bodyFat, weight, age } = useSelector(
    (state: RootState) => state?.onboardingDiet?.value,
  );
  const diets = useSelector((state: RootState) => state?.diet?.value);
  const [Event, updateEvent] = useReducer<
    Reducer<EventStep1, EventStep1Action>
  >(
    (prev, next) => {
      return { ...prev, ...next };
    },
    {
      persentWeight: bodyFat,
      showBtn: false,
      showModal: false,
      showWeight: false,
      showAge: false,
      weight: weight
        ? mu === '1'
          ? (weight / 2.2).toFixed(1).toString()
          : weight.toString()
        : '',
      age: age?.toString() ?? null,
      ageConfirm: age?.toString() ?? null,
      errorWeight: false,
      setBlur: false,
    } as EventStep1,
  );
  const isFirstLoaded = useRef(false);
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

  useEffect(() => {
    if (!checkNetwork()) return;
    if (isFirstLoaded.current) {
      return;
    }
    dispatch(setEndDiet(onboardingDiet.id));
    dispatch(endDiet(onboardingDiet.id));
    notifee.cancelAllNotifications();
    if (netInfo.isConnected && netInfo.isInternetReachable) {
      saveEndOtherOnboardingDietDB(onboardingDiet.id, diets);
    }
    isFirstLoaded.current = true;
  }, [
    diets,
    dispatch,
    netInfo.isConnected,
    netInfo.isInternetReachable,
    onboardingDiet.id,
    checkNetwork,
  ]);
  const itemsWeight: string[] = useMemo(() => {
    if (mu === '1') {
      return Array.from(Array(170).keys()).map(item => {
        return 30 + item + ' kg';
      });
    } else {
      let newItems: string[] = [];
      Array.from(Array(170).keys()).map(item => {
        [0, 0.2, 0.4, 0.6, 0.8].forEach(item1 => {
          newItems = [...newItems, 60 + item + item1 + ' lb'];
        });
      });
      return newItems;
    }
  }, [mu]);

  const itemsAge = Array.from(Array(75).keys()).map(item => {
    const value = (15 + item).toString();
    return {
      label: value,
      value: value.toLowerCase(),
    };
  });

  const onClick = useCallback(() => {
    if (!checkNetwork()) return;
    if (Event.persentWeight != null && Event.ageConfirm != null) {
      const bmr =
        sex === '1'
          ? 10 *
              (mu === '1'
                ? parseFloat(Event.weight)
                : parseFloat(Event.weight) / 2.2) +
            6.25 *
              (mu === '1'
                ? parseFloat(heightTall || '')
                : parseFloat(heightTall || '') * 30.48) -
            5 * parseFloat(Event.ageConfirm) -
            161
          : 10 *
              (mu === '1'
                ? parseFloat(Event.weight)
                : parseFloat(Event.weight) / 2.2) +
            6.25 *
              (mu === '1'
                ? parseFloat(heightTall || '')
                : parseFloat(heightTall || '') * 30.48) -
            5 * parseFloat(Event.ageConfirm) +
            5;
      const weightC =
        mu === '1' ? parseFloat(Event.weight) * 2.2 : parseFloat(Event.weight);

      dispatch(
        setStep1({
          id: uuid.v4(),
          bodyFat: Event.persentWeight,
          weight: parseFloat(weightC.toFixed(2)),
          age: Event.ageConfirm,
          BMR: Math.round(bmr),
          created_at: moment(Date.now()).format('YYYY-MM-DD'),
          protein: roundToFive(
            sex === '1'
              ? Event.persentWeight === 0
                ? weightC * 0.95
                : Event.persentWeight === 1
                ? weightC * 0.9
                : Event.persentWeight === 2
                ? weightC * 0.8
                : weightC * 0.7
              : Event.persentWeight === 0
              ? weightC * 0.99
              : Event.persentWeight === 1
              ? weightC * 0.94
              : Event.persentWeight === 2
              ? weightC * 0.85
              : weightC * 0.75,
          ),
        }),
      );

      navigate('OnBoardingScreenStep2');
    }
  }, [
    Event.ageConfirm,
    Event.persentWeight,
    Event.weight,
    dispatch,
    heightTall,
    mu,
    sex,
    checkNetwork,
  ]);
  const checkDisabled = useMemo(() => {
    return !(
      Event.ageConfirm &&
      Event.persentWeight != null &&
      Event.weight != null &&
      Event.weight !== ''
    );
  }, [Event.ageConfirm, Event.persentWeight, Event.weight]);

  const calculateBMI = useCallback(
    (val: string) => {
      return mu === '1'
        ? parseFloat(val) /
            (((parseFloat(heightTall || '') * 30.48) / 100) *
              ((parseFloat(heightTall || '') * 30.48) / 100))
        : (parseFloat(val) * 703) /
            (parseFloat(heightTall || '') *
              12 *
              parseFloat(heightTall || '') *
              12);
    },
    [heightTall, mu],
  );

  useEffect(() => {
    setTimeout(() => {
      updateEvent({ showModal: weight == null || age == null });
    }, 100);
  }, [weight, age]);
  const onSubmitEditing = useCallback(
    (val: any) => {
      if (!checkNetwork()) return;
      const bmiValue = calculateBMI(val.nativeEvent.text);
      if (bmiValue < 17) {
        dispatch(
          setAlertMsg({
            aType: 'danger',
            txtResultSave: `Your BMI of ${bmiValue.toFixed(
              2,
            )} is below the minimum BMI of 17`,
          }),
        );
        updateEvent({
          weight: '',
          showWeight: false,
        });
      } else {
        updateEvent({
          showWeight: false,
        });
      }
    },
    [calculateBMI, checkNetwork, dispatch],
  );
  const onEndEditing = useCallback(
    (val: any) => {
      if (!checkNetwork()) return;
      const bmiValue = calculateBMI(val.nativeEvent.text);
      if (bmiValue < 17) {
        dispatch(
          setAlertMsg({
            aType: 'danger',
            txtResultSave: `Your BMI of ${bmiValue.toFixed(
              2,
            )} is below the minimum BMI of 17`,
          }),
        );
        updateEvent({
          weight: '',
          showWeight: false,
        });
      } else {
        updateEvent({
          showWeight: false,
        });
      }
    },
    [calculateBMI, checkNetwork, dispatch],
  );
  return {
    calculateBMI,
    checkDisabled,
    onClick,
    itemsAge,
    itemsWeight,
    Event,
    updateEvent,
    sex,
    mu,
    onSubmitEditing,
    onEndEditing,
  };
};
export const useOnBoardingStep4 = () => {
  const dispatch = useDispatch();
  const {
    dietStartDate,
    dietEndDate,
    targetWeight,
    weight,
    dietGoal,
    dietType,
  } = useSelector((state: RootState) => state?.onboardingDiet?.value);
  const { mu } = useSelector((state: RootState) => state?.user?.value);

  const startDates = useMemo(() => {
    return GetDatesArrayPicker(
      new Date(),
      CustomDate(8),
      'ddd MMM DD, yyyy',
      'day',
      null,
    );
  }, []);
  const itemWeight = useMemo(() => {
    let items: string[] = [];
    if (dietType === 0) {
      let arrLength = Math.round(
        (mu === '1' ? Math.round((weight || 0) / 2.2) : weight || 0) * 0.1145,
      );
      arrLength = mu === '1' ? arrLength * 2 : arrLength;
      const step = mu === '1' ? 0.5 : 1;
      const newArr = [...Array(arrLength - 1).keys()].map(
        i => i * step + (mu === '1' ? 0 : 1),
      );
      newArr.map(item => {
        if (dietType === 0) {
          items.push(
            `${
              (mu === '1' ? Math.round((weight || 0) / 2.2) : weight || 0) -
              (item + 1)
            }${mu === '1' ? ' kg' : ' lb'} (-${item + 1})`,
          );
        }
      });
    } else {
      (mu === '0'
        ? itemWeightOnboardingDietLB
        : itemWeightOnboardingDietKG
      ).map(item => {
        items.push(
          `${
            (mu === '1' ? Math.round((weight || 0) / 2.2) : weight || 0) +
            parseFloat(item.split(' ')[0])
          }${mu === '1' ? ' kg' : ' lb'} (${item})`,
        );
      });
    }
    let newItems: { value: string; label: string }[] = [];
    items.forEach(item => {
      newItems.push({
        value: item,
        label: item,
      });
    });
    return newItems;
  }, [dietType, mu, weight]);

  const targetWeightValue = useMemo(() => {
    return Number(
      !weight
        ? 0
        : dietType === 1
        ? mu === '1'
          ? ((weight || 0) / 2.2).toFixed(2)
          : (weight || 0).toFixed(2)
        : dietGoal === 0
        ? mu === '1'
          ? (
              weight -
              parseFloat(reoundNumber(Math.round((weight * 0.05) / 2.2)))
            ).toFixed(2)
          : (
              weight - parseFloat(reoundNumber(Math.round(weight * 0.05)))
            ).toFixed(2)
        : dietGoal === 1
        ? mu === ''
          ? (
              weight -
              parseFloat(reoundNumber(Math.round((weight * 0.06) / 2.2)))
            ).toFixed(2)
          : (
              weight - parseFloat(reoundNumber(Math.round(weight * 0.06)))
            ).toFixed(2)
        : targetWeight
        ? mu === '1'
          ? (parseFloat(targetWeight) / 2.2).toFixed(2)
          : parseFloat(targetWeight).toFixed(2)
        : targetWeight,
    );
  }, [dietGoal, dietType, mu, targetWeight, weight]);

  const [Event, updateEvent] = useReducer<
    Reducer<EventStep4, EventStep4Action>
  >(
    (prev, next) => {
      return { ...prev, ...next };
    },
    {
      showStartDate: false,
      showEndDate: false,
      showTargetWeight: false,
      dateStart: dietStartDate ? dietStartDate : startDates[1].value,
      dateEnd: dietEndDate,
      weight:
        dietType === 0 && dietGoal !== 2 && weight
          ? `${targetWeightValue} ${mu === '1' ? 'kg' : 'lb'} (-${
              weight - targetWeightValue
            })`
          : itemWeight[0].value, //targetWeight,
      targetWeight: targetWeightValue,
      dateStartConfirm: dietStartDate ? dietStartDate : startDates[1].value,
      dateEndConfirm: dietEndDate,
    } as EventStep4,
  );

  const [endDates, setEndDates] = useState<{ value: string; label: string }[]>(
    [],
  );
  const [showWarningEndDate, setShowWarningEndDate] = useState({
    show: false,
    txt: '',
    changeWeight: false,
  });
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

  const onClick = useCallback(() => {
    if (!checkNetwork()) return;
    dispatch(
      setStep4({
        dietStartDate: Event.dateStart,
        dietEndDate:
          dietGoal === 0
            ? GetDatesArray(
                CustomDate(55),
                CustomDate(55),
                'ddd MMM DD',
                'week',
                null,
              )[0]
            : dietGoal === 1
            ? GetDatesArray(
                CustomDate(83),
                CustomDate(83),
                'ddd MMM DD',
                'week',
                null,
              )[0]
            : Event.dateEnd,

        targetWeight: Math.round(
          mu === '1'
            ? (Event.targetWeight || 0) * 2.2
            : Event.targetWeight || 0,
        ),
        fat:
          dietType === 0
            ? roundToFive(
                mu === '1'
                  ? (Event.targetWeight || 0) * 2.2 * 0.3
                  : (Event.targetWeight || 0) * 0.3,
              )
            : roundToFive(
                mu === '1'
                  ? parseFloat(Event.weight.split(' ')[0]) * 2.2 * 0.3
                  : parseFloat(Event.weight.split(' ')[0]) * 0.3,
              ),
      }),
    );
    updateEvent({
      showStartDate: false,
      showEndDate: false,
      showTargetWeight: false,
    });
    navigate('OnBoardingScreenStep5');
  }, [
    dispatch,
    Event.dateStart,
    Event.dateEnd,
    Event.targetWeight,
    Event.weight,
    dietGoal,
    mu,
    dietType,
  ]);
  const changeEndDates = useCallback(
    (value: string, dateStart: string) => {
      let dayMaxDate = 84;
      const lastItems = Math.abs(
        parseFloat(
          itemWeight[itemWeight.length - 1].value.split('(')[1].split(')')[0],
        ),
      );
      const lastTwoItems = Math.abs(
        parseFloat(
          itemWeight[itemWeight.length - 2].value.split('(')[1].split(')')[0],
        ),
      );

      const increaseWeight = Math.abs(
        parseFloat(value.split('(')[1].split(')')[0]),
      );
      if (dietType === 1) {
        setEndDates(
          GetDatesArrayPicker(
            CustomDate(7, dateStart),
            CustomDate(188, dateStart),
            'ddd MMM DD',
            'week',
            dateStart,
          ),
        );
      } else if (dietType === 2) {
        if (lastItems === increaseWeight) {
          setEndDates(
            GetDatesArrayPicker(
              CustomDate(112, dateStart),
              CustomDate(112, dateStart),
              'ddd MMM DD',
              'week',
              dateStart,
            ),
          );
        } else {
          dayMaxDate = Math.round(
            ((mu === '1' ? increaseWeight * 2.2 : increaseWeight) * 3500) /
              250 /
              7,
          );
          dayMaxDate = dayMaxDate > 16 ? 16 : dayMaxDate;
          setEndDates(
            GetDatesArrayPicker(
              CustomDate(Math.round((increaseWeight - 1) * 7 + 1), dateStart),
              CustomDate(dayMaxDate * 7, dateStart),
              'ddd MMM DD',
              'week',
              dateStart,
            ),
          );
        }
      } else if (dietType === 0) {
        if (increaseWeight === lastItems || increaseWeight === lastTwoItems) {
          setEndDates(
            GetDatesArrayPicker(
              CustomDate(84, dateStart),
              CustomDate(84, dateStart),
              'ddd MMM DD',
              'week',
              dateStart,
            ),
          );
        } else {
          let dayMinDate = 21;
          let dayMaxDateDay = 28;
          if (increaseWeight > 2) {
            const minLossRate = 0.0004; // 0.04% of current weight per day
            const maxLossRate = 0.001429; // 0.1429% of current weight per day
            dayMinDate = Math.ceil(
              increaseWeight / ((weight || 0) * maxLossRate),
            );
            dayMaxDateDay = Math.ceil(
              increaseWeight / ((weight || 0) * minLossRate),
            );
            if (dayMaxDateDay > 84) {
              dayMaxDateDay = 84;
            }
            if (dayMinDate < 21) {
              dayMinDate = 21;
            }
          }
          const dayStart = CustomDate(dayMinDate, dateStart);
          const dayEnd = CustomDate(dayMaxDateDay, dateStart);
          setEndDates(
            GetDatesArrayPicker(
              dayStart,
              dayEnd,
              'ddd MMM DD',
              'week',
              dateStart,
            ),
          );
        }
      }
    },
    [dietType, itemWeight, mu, weight],
  );
  // React.useEffect(() => {
  //   if (dietGoal != 0 && dietGoal != 1)
  //     changeEndDates(
  //       Event.weight,
  //       Event.dateStartConfirm && formatDate3(Event.dateStartConfirm),
  //     );
  // }, [
  //   Event.weight,
  //   Event.targetWeight,
  //   dietGoal,
  //   Event.dateStartConfirm,
  //   Event.dateEndConfirm,
  // ]);
  const checkDisabled = useMemo(() => {
    if (dietType === 1) {
      return !Event.dateEnd;
    }
    if ((dietType === 0 && dietGoal === 2) || dietType === 2) {
      return !(Event.dateStart && Event.dateEnd && Event.weight);
    }
  }, [Event.dateEnd, Event.dateStart, Event.weight, dietGoal, dietType]);

  const changeItems = useCallback(() => {
    // changeEndDates(Event.weight, formatDate3(Event.dateStartConfirm));
    if (showWarningEndDate.changeWeight) {
      updateEvent({
        showStartDate: false,
        showEndDate: false,
        showTargetWeight: true,
        dateEnd: '',
      });
    } else {
      updateEvent({
        showStartDate: true,
        showEndDate: false,
        showTargetWeight: false,
        dateEnd: '',
      });
    }
    setShowWarningEndDate({
      show: false,
      txt: '',
      changeWeight: false,
    });
  }, [showWarningEndDate]);
  useEffect(() => {
    if (dietGoal !== 0 && dietGoal !== 1) {
      changeEndDates(
        Event.weight,
        Event.dateStartConfirm && formatDate3(Event.dateStartConfirm),
      );
    }
  }, [
    Event.weight,
    Event.targetWeight,
    dietGoal,
    Event.dateStartConfirm,
    changeEndDates,
  ]);
  const clickStartDate = useCallback(() => {
    if (
      Event.dateEnd !== '' &&
      Event.dateEnd !== null &&
      dietGoal !== 0 &&
      dietGoal !== 1
    ) {
      setShowWarningEndDate({
        show: true,
        txt: 'We calculate allowable diet end dates based on your diet start date. Selecting a new diet start date will reset your existing diet end date selection.',
        changeWeight: false,
      });
    } else {
      updateEvent({
        showStartDate: true,
        showEndDate: false,
        showTargetWeight: false,
      });
    }
  }, [Event.dateEnd, dietGoal]);
  const clickTargetWeight = useCallback(() => {
    if (
      Event.dateEnd !== '' &&
      Event.dateEnd != null &&
      dietGoal !== 0 &&
      dietGoal !== 1
    ) {
      setShowWarningEndDate({
        show: true,
        txt: 'We calculate your allowable diet durations based on your diet target weight. Selecting a new diet target weight will reset your existing diet end date selection.',
        changeWeight: true,
      });
    } else if (dietGoal === 2 || dietType === 2) {
      updateEvent({
        showStartDate: false,
        showEndDate: false,
        showTargetWeight: true,
      });
    }
  }, [Event.dateEnd, dietGoal, dietType]);
  const dietEndDateText = useMemo(() => {
    return dietGoal === 0
      ? GetDatesArray(
          CustomDate(
            55,
            Event.dateStartConfirm && formatDate3(Event.dateStartConfirm),
          ),
          CustomDate(
            55,
            Event.dateStartConfirm && formatDate3(Event.dateStartConfirm),
          ),
          'ddd MMM DD',
          'week',
          null,
        )
      : dietGoal === 1
      ? GetDatesArray(
          CustomDate(
            83,
            Event.dateStartConfirm && formatDate3(Event.dateStartConfirm),
          ),
          CustomDate(
            83,
            Event.dateStartConfirm && formatDate3(Event.dateStartConfirm),
          ),
          'ddd MMM DD',
          'week',
          null,
        )
      : Event.dateEnd
      ? Event.dateEnd
      : 'End date';
  }, [Event.dateEnd, Event.dateStartConfirm, dietGoal]);
  return {
    clickStartDate,
    Event,
    updateEvent,
    startDates,
    dietGoal,
    clickTargetWeight,
    dietType,
    targetWeight,
    mu,
    itemWeight,
    endDates,
    checkDisabled,
    onClick,
    showWarningEndDate,
    setShowWarningEndDate,
    changeItems,
    dietEndDateText,
  };
};
export const useOnBoardingStep5 = () => {
  const dispatch = useDispatch();
  const { sleepTime } = useSelector(
    (state: RootState) => state?.onboardingDiet?.value,
  );
  const [showModal, setShowModal] = useState(false);
  const [showModalDesc, setShowModalDesc] = useState(false);
  const [isBlur, setBlur] = useState(false);
  const [showBtnContinue, setShowBtnContinue] = useState(true);
  const [error, setError] = useState<{ id: number | null; error: boolean }>({
    id: null,
    error: false,
  });
  const [items, setItems] = useState<OnboardingDeitTimeItemProps[]>(
    sleepTime != null ? JSON.parse(sleepTime) : [],
  );
  const lastItemActive = useMemo(() => {
    const itemsActive = items.filter(p => !p.isDelete);
    return (
      itemsActive.length === 0 ||
      (itemsActive[itemsActive.length - 1]?.timeStart !== '' &&
        itemsActive[itemsActive.length - 1]?.timeEnd !== '' &&
        itemsActive[itemsActive.length - 1]?.selectDays &&
        itemsActive[itemsActive.length - 1]?.selectDays?.length > 0)
    );
  }, [items]);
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

  const onClick = useCallback(() => {
    if (!checkNetwork()) return;
    dispatch(
      setStep5({
        sleepTime: JSON.stringify(
          items.filter(
            p =>
              p.timeStart !== '' &&
              p.timeEnd !== '' &&
              p.selectDays &&
              p.selectDays.length > 0,
          ),
        ),
      }),
    );
    navigate('OnBoardingScreenStep6');
  }, [dispatch, items, checkNetwork]);

  const submite = useCallback(
    ({ timeStart, timeEnd, days, id }: OnboardingDeitTimeItemProps) => {
      if (!checkNetwork()) return;
      const indexItem = items.findIndex(p => p.id === id);
      const item = items[indexItem];
      item.timeStart = timeStart;
      item.timeEnd = timeEnd;
      item.selectDays = days;
      const errorFleg = checkForOverlap([...items]);
      if (errorFleg) {
        dispatch(
          setAlertMsg({
            aType: 'danger',
            txtResultSave: "There is an overlap on the times you've selected",
          }),
        );
      }
      if (!errorFleg) {
        setItems([...items]);
      }
      setError({ error: errorFleg, id: id });
    },
    [dispatch, items, checkNetwork],
  );
  const deleteItem = useCallback(
    (id: number) => {
      const indexItem = items.findIndex(p => p.id === id);
      const item = items[indexItem];
      item.isDelete = true;
      setItems([...items]);
      if (error.id === id) {
        setError({
          id: null,
          error: false,
        });
      }
    },
    [error.id, items],
  );
  useEffect(() => {
    setShowModal(true);
  }, []);
  return {
    items,
    submite,
    showModal,
    error,
    deleteItem,
    setShowBtnContinue,
    setBlur,
    showModalDesc,
    setShowModalDesc,
    onClick,
    lastItemActive,
    setShowModal,
    setItems,
    showBtnContinue,
    isBlur,
  };
};
export const useOnBoardingStep6 = () => {
  const dispatch = useDispatch();
  const [isBlur, setBlur] = useState(false);
  const [showBtnContinue, setShowBtnContinue] = useState(true);

  const { workoutTime } = useSelector(
    (state: RootState) => state?.onboardingDiet?.value,
  );

  const [error, setError] = useState<{
    id: number | null;
    error: boolean;
  }>({ id: null, error: false });
  const [items, setItems] = useState<OnboardingDeitTimeItemProps[]>(
    workoutTime != null ? JSON.parse(workoutTime) : [],
  );
  const lastItemActive = useMemo(() => {
    const itemsActive = items.filter(p => !p.isDelete);
    return (
      itemsActive.length === 0 ||
      (itemsActive[itemsActive.length - 1]?.timeStart !== '' &&
        itemsActive[itemsActive.length - 1]?.timeEnd !== '' &&
        itemsActive[itemsActive.length - 1]?.selectDays.length > 0)
    );
  }, [items]);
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

  const changeItem = useCallback(
    (timeStart: string, timeEnd: string, days: string[], id: number) => {
      if (!checkNetwork()) return;
      let errorFlage = false;
      const indexItem = items.findIndex(p => p.id === id);
      items
        .filter(p => p.id !== id && !p.isDelete)
        ?.forEach(element => {
          const selectDays = element?.selectDays?.filter(p => days.includes(p));
          if (selectDays && selectDays?.length > 0) {
            errorFlage = true;
            dispatch(
              setAlertMsg({
                aType: 'danger',
                txtResultSave:
                  "There is an overlap on the days you've selected",
              }),
            );
          }
        });
      if (!errorFlage) {
        const item = items[indexItem];
        item.timeStart = timeStart;
        item.timeEnd = timeEnd;
        item.selectDays = errorFlage ? [] : days;
        setItems([...items]);
      }
      setError({ error: errorFlage, id: id });
    },
    [dispatch, items, checkNetwork],
  );
  const deleteItem = useCallback(
    (id: number) => {
      const indexItem = items.findIndex(p => p.id === id);
      const item = items[indexItem];
      item.isDelete = true;
      setItems([...items]);
      if (error.id === id) {
        setError({
          id: null,
          error: false,
        });
      }
    },
    [error.id, items],
  );
  const onClick = useCallback(() => {
    if (!checkNetwork()) return;
    const itemsActive = items.filter(
      p =>
        p.timeStart !== '' &&
        p.timeEnd !== '' &&
        p.selectDays &&
        p.selectDays.length > 0 &&
        !p.isDelete,
    );
    let days: string[] = [];
    itemsActive?.forEach(element => {
      if (element.selectDays) {
        days = days.concat(element.selectDays);
      }
    });
    days = days.filter(function (item, pos) {
      return days.indexOf(item) === pos;
    });
    dispatch(
      setStep6({
        workoutTime: JSON.stringify(itemsActive),
        workoutDays: JSON.stringify(days),
      }),
    );
    navigate('OnBoardingScreenStep7');
  }, [dispatch, items, checkNetwork]);

  const checkDisableBtn = useMemo(() => {
    return items.find(
      p =>
        (p.timeStart === '' ||
          p.timeEnd === '' ||
          (p.selectDays && p.selectDays.length === 0)) &&
        !p.isDelete,
    )
      ? true
      : false;
  }, [items]);
  return {
    items,
    changeItem,
    error,
    deleteItem,
    setShowBtnContinue,
    setBlur,
    showBtnContinue,
    lastItemActive,
    onClick,
    checkDisableBtn,
    isBlur,
    setItems,
  };
};
export const useOnBoardingStep7 = () => {
  const dispatch = useDispatch();
  const [isBlur, setBlur] = useState(false);
  const [error, setError] = useState<{
    id: number | null;
    error: boolean;
  }>({ id: null, error: false });
  const { busyTime } = useSelector(
    (state: any) => state?.onboardingDiet?.value,
  );
  const [showBtnContinue, setShowBtnContinue] = useState(true);
  const [items, setItems] = useState<OnboardingDeitTimeItemProps[]>(
    busyTime != null ? JSON.parse(busyTime) : [],
  );
  const lastItemActive = useMemo(() => {
    const itemsActive = items.filter(p => !p.isDelete);
    return (
      itemsActive.length === 0 ||
      (itemsActive[itemsActive.length - 1]?.timeStart !== '' &&
        itemsActive[itemsActive.length - 1]?.timeEnd !== '' &&
        itemsActive[itemsActive.length - 1]?.selectDays.length > 0)
    );
  }, [items]);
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

  const changeItem = useCallback(
    (timeStart: string, timeEnd: string, days: string[], id: number) => {
      if (!checkNetwork()) return;
      const indexItem = items.findIndex(p => p.id == id);
      const item = items[indexItem];
      item.timeStart = timeStart;
      item.timeEnd = timeEnd;
      item.selectDays = days;
      const errorFlage = checkForOverlap([...items]);
      if (errorFlage) {
        dispatch(
          setAlertMsg({
            aType: 'danger',
            txtResultSave: "There is an overlap on the times you've selected",
          }),
        );
      }
      if (!errorFlage) {
        setItems([...items]);
      }
      setError({ error: errorFlage, id: id });
    },
    [dispatch, items, checkNetwork],
  );
  const onClick = useCallback(() => {
    if (!checkNetwork()) return;
    dispatch(
      setStep7({
        busyTime: JSON.stringify(
          items.filter(
            p =>
              p.timeStart !== '' &&
              p.timeEnd !== '' &&
              p.selectDays &&
              p.selectDays.length > 0 &&
              !p.isDelete,
          ),
        ),
      }),
    );
    navigate('OnBoardingScreenStep8');
  }, [dispatch, items, checkNetwork]);
  const deleteItem = useCallback(
    (id: number) => {
      const indexItem = items.findIndex(p => p.id === id);
      const item = items[indexItem];
      item.isDelete = true;
      setItems([...items]);
      if (error.id === id) {
        setError({
          id: null,
          error: false,
        });
      }
    },
    [error.id, items],
  );
  return {
    items,
    changeItem,
    error,
    deleteItem,
    setShowBtnContinue,
    setBlur,
    showBtnContinue,
    lastItemActive,
    onClick,
    setItems,
    isBlur,
  };
};
export const useOnBoardingStep8 = () => {
  const dispatch = useDispatch();
  const [isBlur, setBlur] = useState(false);
  const {
    activityLevel,
    BMR,
    workoutTime,
    fat,
    protein,
    dietType,
    targetWeight,
    weight,
    dietEndDate,
    dietStartDate,
  } = useSelector((state: RootState) => state?.onboardingDiet?.value);

  const [error, setError] = useState<{
    id: number | null;
    error: boolean;
  }>({ id: null, error: false });
  const [items, setItems] = useState<ActivityLevelItemProps[]>(
    activityLevel != null ? JSON.parse(activityLevel) : [],
  );
  const allDays = useMemo(() => {
    return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  }, []);

  const lastItemActive = useMemo(() => {
    const itemsActive = items.filter(p => !p.isDelete);
    return (
      itemsActive.length === 0 ||
      (itemsActive[itemsActive.length - 1]?.value !== '' &&
        itemsActive[itemsActive.length - 1]?.days.length > 0)
    );
  }, [items]);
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

  const submite = useCallback(
    ({ value, days, id }: { value: string; days: string[]; id: number }) => {
      if (!checkNetwork()) return;
      let errorFlag = false;

      const indexItem = items.findIndex(p => p.id === id);
      items
        .filter(p => p.id !== id && !p.isDelete)
        ?.forEach(element => {
          const selectDays = element.days.filter(p => days.includes(p));
          if (selectDays.length > 0) {
            errorFlag = true;
            dispatch(
              setAlertMsg({
                aType: 'danger',
                txtResultSave:
                  "There is an overlap on the days you've selected",
              }),
            );
          }
        });
      if (!errorFlag) {
        const item = items[indexItem];
        item.value = value;
        item.days = errorFlag ? [] : days;
        setItems([...items]);
      }
      setError({ error: errorFlag, id: id });
    },
    [dispatch, items, checkNetwork],
  );
  const onClick = useCallback(() => {
    if (!checkNetwork()) return;
    let itemCarbs: any = [];
    const itemsActivity = items.filter(
      p => p.value !== '' && p.days.length > 0 && !p.isDelete,
    );
    const formatStartDate = formatDate3(dietStartDate);
    const numWeeks = dietEndDate?.split('~')[1].split(' ')[0];
    const now = new Date(formatStartDate);
    const year = new Date(
      now.setDate(now.getDate() + Number(numWeeks) * 7),
    ).getFullYear();
    const formatEndDate = formatDate3(dietEndDate?.split('(')[0] + ',' + year);
    const datesDay = enumerateDaysBetweenDates(formatStartDate, formatEndDate);
    allDays?.forEach(element => {
      const valueActivity = itemsActivity.find(p =>
        p.days.includes(element),
      )?.value;

      const workoutTimeArray = workoutTime ? JSON.parse(workoutTime) : [];
      const valueWorkoutTime = workoutTimeArray.find(p =>
        p.selectDays.includes(element),
      );
      const valueItemActivity = valueActivity?.includes('K')
        ? parseFloat(valueActivity.split('K')[0]) * 1000
        : parseFloat(valueActivity || '');

      const diffTimeWorkout = valueWorkoutTime
        ? DiffTime(valueWorkoutTime.timeStart, valueWorkoutTime.timeEnd)
        : 0;
      const totalCalories =
        Number(BMR || 0) +
        0.04 * valueItemActivity +
        diffTimeWorkout * 2.5 +
        (dietType === 2
          ? Math.round(
              ((parseFloat(targetWeight || '') - (weight || 0)) * 3500) /
                datesDay.length,
            )
          : 0);
      const itemC = {
        day: element,
        carbs:
          Math.round(
            Math.round(
              (totalCalories - (Number(fat) * 9 + Number(protein) * 4)) / 4,
            ) / 5,
          ) * 5,
      };
      itemCarbs.push(itemC);
    });
    dispatch(
      setStep8({
        activityLevel: JSON.stringify(
          items.filter(p => p.value != '' && p.days.length > 0 && !p.isDelete),
        ),
        carbs: JSON.stringify(itemCarbs),
      }),
    );
    navigate('OnBoardingScreenStep9');
  }, [
    BMR,
    allDays,
    dietEndDate,
    dietStartDate,
    dietType,
    dispatch,
    fat,
    items,
    protein,
    targetWeight,
    weight,
    workoutTime,
    checkNetwork,
  ]);
  const checkOK = useCallback(() => {
    let countSelectedDay = 0;
    const itemsActive = items.filter(p => !p.isDelete);
    if (itemsActive.length > 0 && lastItemActive) {
      itemsActive
        .map(item => item.days)
        ?.forEach(days => {
          countSelectedDay = countSelectedDay + days.length;
        });
    }
    return countSelectedDay === 7 && lastItemActive && !error.error;
  }, [error.error, items, lastItemActive]);
  const deleteItem = useCallback(
    (id: number) => {
      const indexItem = items.findIndex(p => p.id === id);
      const item = items[indexItem];
      item.isDelete = true;
      setItems([...items]);
      if (error.id === id) {
        setError({
          id: null,
          error: false,
        });
      }
    },
    [error.id, items],
  );
  return {
    items,
    submite,
    error,
    deleteItem,
    setBlur,
    lastItemActive,
    onClick,
    checkOK,
    setItems,
    isBlur,
  };
};
export const useOnBoardingStep10 = () => {
  const dispatch = useDispatch();
  const { userId } = useSelector((state: RootState) => state?.user?.value);
  const { notoficationTime, dietStartDate, dietEndDate } = useSelector(
    (state: RootState) => state?.onboardingDiet?.value,
  );
  const { fat, carbs, protein, meals, workoutTime, sleepTime, busyTime, id } =
    useSelector((state: RootState) => state?.onboardingDiet?.value);
  const [Event, updateEvent] = useReducer<Reducer<TimeStateProps, TimeAction>>(
    (prev, next) => {
      return { ...prev, ...next };
    },
    {
      showTime: false,
      dayValues: [],
      time: null,
    },
  );
  const allDays = useMemo(() => {
    return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  }, []);

  const roundTime = useCallback((date: string) => {
    const minu = new Date(date).getMinutes();
    if (minu === 0 || minu === 30) {
      return date;
    }
    if (minu < 30) {
      return new Date(new Date(date).setMinutes(0));
    } else {
      return new Date(new Date(date).setMinutes(30));
    }
  }, []);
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

  const doneForAllDay = useCallback(
    (datas: DietItemProps[]) => {
      if (!checkNetwork()) return;
      let items: DietItem[] = [];
      const formatStartDate = formatDate3(dietStartDate);
      const numWeeks = dietEndDate?.split('~')[1].split(' ')[0];
      const now = new Date(formatStartDate);
      const year = new Date(
        now.setDate(now.getDate() + Number(numWeeks) * 7),
      ).getFullYear();
      const formatEndDate = formatDate3(
        dietEndDate?.split('(')[0] + ',' + year,
      );
      const datesDay = enumerateDaysBetweenDates(
        formatStartDate,
        formatEndDate,
      );
      datesDay?.forEach(date => {
        const dataDays = datas.filter(
          (p: { day: string }) => p.day === date.split(',')[0].split(' ')[0],
        );
        dataDays?.forEach((element: any) => {
          const item = {
            id: uuid.v4().toString(),
            onboardingId: element.onboardingId,
            day: date,
            proteinT: element.protein,
            carbsT: element.carbs,
            fatT: element.fat,
            time: element.time,
            userId: element.userId,
            typeDiet: element.type,
            isSaveDB: false,
            isDelete: false,
          };
          items = [...items, item];
        });
      });
      dispatch(
        setAddValue(
          items.map(
            (item: DietItem, index: number): DietItemWithIndex => ({
              ...item,
              index,
            }),
          ),
        ),
      );
      dispatch(
        setStep10({
          notoficationTime: Event.time,
          weigh_in: JSON.stringify(Event.dayValues),
        }),
      );
      setTimeout(() => {
        navigate('PreviewDiet');
      }, 1000);
    },
    [
      Event.dayValues,
      Event.time,
      dietEndDate,
      dietStartDate,
      dispatch,
      checkNetwork,
    ],
  );
  const nutritionalValue = useCallback(
    (data: DietProps[]) => {
      let itemDay: any = [];
      let datasDiet: DietItemProps[] = [];
      data?.forEach(item => {
        const mealsDayCount = item.value.length;

        const carbsDay = JSON.parse(carbs || '').find(
          (p: { day: string }) => p.day === item.day,
        ).carbs;

        let dataDiet: DietItemProps[] = [];
        let proteinItemReminder = Number(protein) || 0;
        let carbsItemReminder = carbsDay;
        let fatItemReminder = Number(fat) || 0;
        const postWorkoutItem = item.value.find(
          (p: { type: string }) => p.type === 'post-workout',
        );
        if (postWorkoutItem) {
          const carbsItem =
            mealsDayCount === 2
              ? roundToFive(carbsDay * 0.64)
              : mealsDayCount === 3
              ? roundToFive(carbsDay * 0.36)
              : mealsDayCount === 4
              ? roundToFive(carbsDay * 0.36)
              : mealsDayCount === 5
              ? roundToFive(carbsDay * 0.36)
              : roundToFive(carbsDay * 0.35);
          carbsItemReminder = carbsItemReminder - carbsItem;
          let fatItem = roundToFive(
            fatItemReminder / (mealsDayCount - dataDiet.length),
          );
          fatItem = fatItem <= 10 ? fatItem : 10;
          fatItemReminder = fatItemReminder - fatItem;
          const proteinItem = roundToFive(
            proteinItemReminder / (mealsDayCount - dataDiet.length),
          );
          proteinItemReminder = proteinItemReminder - proteinItem;
          const itemCurrentDiet = {
            onboardingId: id,
            day: item.day,
            protein: proteinItem,
            carbs: carbsItem,
            fat: fatItem,
            time: postWorkoutItem.time.toString(),
            timeNumer: postWorkoutItem.timeNumer,
            userId: userId,
            type: postWorkoutItem.type,
          };
          dataDiet.push(itemCurrentDiet);
        }
        const preWorkoutItem = item.value.find(
          (p: { type: string }) => p.type === 'pre-workout',
        );
        if (preWorkoutItem) {
          const carbsItem =
            mealsDayCount === 3
              ? roundToFive(carbsDay * 0.33)
              : roundToFive(
                  carbsItemReminder / (mealsDayCount - dataDiet.length),
                );
          carbsItemReminder = carbsItemReminder - carbsItem;
          const fatItem = roundToFive(
            fatItemReminder / (mealsDayCount - dataDiet.length),
          );
          fatItemReminder = fatItemReminder - fatItem;
          const proteinItem = roundToFive(
            proteinItemReminder / (mealsDayCount - dataDiet.length),
          );
          proteinItemReminder = proteinItemReminder - proteinItem;
          const itemCurrentDiet = {
            onboardingId: id,
            day: item.day,
            protein: proteinItem,
            carbs: carbsItem,
            fat: fatItem,
            time: preWorkoutItem.time,
            timeNumer: preWorkoutItem.timeNumer,
            userId: userId,
            type: preWorkoutItem.type,
          };
          dataDiet.push(itemCurrentDiet);
        }
        const otherItems = item.value.filter(
          p => p.type !== 'post-workout' && p.type !== 'pre-workout',
        );
        if (otherItems) {
          otherItems?.forEach(element => {
            const carbsItem = roundToFive(
              carbsItemReminder / (mealsDayCount - dataDiet.length),
            );
            carbsItemReminder = carbsItemReminder - carbsItem;
            const fatItem = roundToFive(
              fatItemReminder / (mealsDayCount - dataDiet.length),
            );
            fatItemReminder = fatItemReminder - fatItem;
            const proteinItem = roundToFive(
              proteinItemReminder / (mealsDayCount - dataDiet.length),
            );
            proteinItemReminder = proteinItemReminder - proteinItem;
            const itemCurrentDiet = {
              onboardingId: id,
              day: item.day,
              protein: proteinItem,
              carbs: carbsItem,
              fat: fatItem,
              time: element.time,
              timeNumer: element.timeNumer,
              userId: userId,
              type: element.type,
            };
            dataDiet.push(itemCurrentDiet);
          });
        }
        dataDiet = dataDiet.sort(
          (a: { timeNumer: number }, b: { timeNumer: number }) =>
            a.timeNumer < b.timeNumer ? -1 : a.timeNumer > b.timeNumer ? 1 : 0,
        );
        datasDiet = [...datasDiet, ...dataDiet];
        const itemDayCurrent = {
          day: item.day,
          diet: JSON.stringify(dataDiet),
        };
        itemDay.push(itemDayCurrent);
      });
      doneForAllDay(datasDiet);
    },
    [carbs, doneForAllDay, fat, id, protein, userId],
  );
  const onClick = useCallback(() => {
    let itemDiet: DietProps[] = [];
    allDays?.forEach(day => {
      const isBuzyTime = (currentTime: string) => {
        if (busyTimeDay.length > 0) {
          const foundElement = busyTimeDay.find(element => {
            const busyStart = new Date(
              `${currentDate()}T${convertTime12to24(element?.timeStart)}`,
            );
            const busyEnd = new Date(
              `${currentDate()}T${convertTime12to24(element?.timeEnd)}`,
            );
            const currentT = new Date(
              `${currentDate()}T${convertTime12to24(currentTime)}`,
            );
            return currentT >= busyStart && currentT <= busyEnd;
          });

          return foundElement || null;
        }
        return null;
      };
      const sleepTimeDay = JSON.parse(sleepTime || '').filter(
        (p: { selectDays: string[] }) => p.selectDays.includes(day),
      ) as OnboardingDeitTimeItemProps[];

      const itemWithMaxDuration = findItemWithMaxDuration(
        sleepTimeDay,
      ) as OnboardingDeitTimeItemProps | null;

      const workoutTimeDay = JSON.parse(workoutTime || '').find(
        (p: { selectDays: string[] }) => p.selectDays.includes(day),
      ) as OnboardingDeitTimeItemProps;
      let busyTimeDay = JSON.parse(busyTime || '').filter(
        (p: { selectDays: string[] }) => p.selectDays.includes(day),
      ) as OnboardingDeitTimeItemProps[];
      if (sleepTimeDay.length > 1) {
        busyTimeDay.push(
          ...sleepTimeDay.filter(p => p.id !== itemWithMaxDuration?.id),
        );
      }
      const mealsDay = JSON.parse(meals || '').find(
        (p: { day: string }) => p.day.slice(0, 3) === day,
      );
      const wakeUp = itemWithMaxDuration
        ? new Date(
            `${currentDate()}T${convertTime12to24(
              itemWithMaxDuration?.timeEnd,
            )}`,
          )
        : new Date().toISOString();
      const bed = itemWithMaxDuration
        ? new Date(
            `${currentDate()}T${convertTime12to24(
              itemWithMaxDuration?.timeStart,
            )}`,
          )
        : new Date().toISOString();
      const weak = itemWithMaxDuration
        ? new Date(new Date(wakeUp).getTime() + 30 * 60000)
        : new Date(new Date().setHours(0, 0, 0, 0));
      const beadTime = itemWithMaxDuration
        ? new Date(new Date(bed).getTime() - 90 * 60000)
        : new Date(new Date().setHours(23, 59, 59, 59));
      if (!workoutTimeDay) {
        let dietValue: {
          type: string;
          timeNumer: number;
          time: string;
        }[] = [];
        dietValue.push({
          type: 'wakeup',
          timeNumer: TimeToNumber(convertTime24to12(weak)),
          time: roundTime(weak.toString()).toString(),
        });
        let remainderMeal = mealsDay.value - 2;
        const diffTimeWeakAndBead = beadTime.getTime() - weak.getTime();
        let diffWeakAndBead = Math.abs(
          diffTimeWeakAndBead / (remainderMeal + 1),
        );
        while (diffWeakAndBead < 90) {
          remainderMeal = remainderMeal - 1;
          diffWeakAndBead = diffTimeWeakAndBead / (remainderMeal + 1);
        }

        for (let index = 1; index <= remainderMeal; index++) {
          const newMealTime = new Date(new Date().getTime() + diffWeakAndBead);
          dietValue.push({
            type: 'other',
            timeNumer: TimeToNumber(convertTime24to12(newMealTime)),
            time: roundTime(newMealTime.toString()).toString(),
          });
        }
        dietValue.push({
          type: 'bead',
          timeNumer: TimeToNumber(convertTime24to12(beadTime)),
          time: roundTime(beadTime.toString()).toString(),
        });
        dietValue = dietValue.map((item, index) => {
          let covTime = convertTime24to12(new Date(item.time));
          let covTimeNumer = item.timeNumer;
          const covItem = isBuzyTime(covTime);
          if (index !== 0 && covItem) {
            const busyStart = new Date(
              `${currentDate()}T${convertTime12to24(covItem?.timeStart)}`,
            );
            const busyEnd = new Date(
              `${currentDate()}T${convertTime12to24(covItem?.timeEnd)}`,
            );
            const diff1 =
              busyStart.getTime() -
              new Date(dietValue[index - 1].time).getTime();
            const diff2 =
              new Date(dietValue[index + 1].time).getTime() - busyEnd.getTime();
            if (diff1 > 90 && diff1 > diff2) {
              covTime = convertTime24to12(busyStart);
              covTimeNumer = TimeToNumber(covTime);
            } else if (diff2 > 90) {
              covTime = convertTime24to12(busyEnd);
              covTimeNumer = TimeToNumber(covTime);
            }
          }
          return {
            ...item,
            time: covTime,
            timeNumer: covTimeNumer,
          };
        });
        const item = {
          day: day,
          value: dietValue.sort((a, b) =>
            a.timeNumer < b.timeNumer ? -1 : a.timeNumer > b.timeNumer ? 1 : 0,
          ),
        };
        itemDiet.push(item);
      } else {
        let mealPlanAll: {
          type: string;
          timeNumer: number;
          time: string;
        }[] = [];
        let mealPlanMorinig = [];
        let mealPlanNight: {
          type: string;
          timeNumer: number;
          time: string;
        }[] = [];

        // Convert string times to Date objects

        const exerciseStart = new Date(
          `${currentDate()}T${convertTime12to24(workoutTimeDay.timeStart)}`,
        );
        const exerciseEnd = new Date(
          `${currentDate()}T${convertTime12to24(workoutTimeDay.timeEnd)}`,
        );

        // Calculate meal times
        const postWorkout = new Date(exerciseEnd.getTime() + 30 * 60000);
        const preWorkout = new Date(exerciseStart.getTime() - 60 * 60000);

        // Push the calculated meal times to the meal plan
        mealPlanNight.push({
          type: 'post-workout',
          timeNumer: TimeToNumber(convertTime24to12(postWorkout)),
          time: roundTime(postWorkout.toString()).toString(),
        });
        if ((postWorkout.getTime() - weak.getTime()) / 60000 > 90) {
          mealPlanMorinig.push({
            type: 'wakeup',
            timeNumer: TimeToNumber(convertTime24to12(weak)),
            time: roundTime(weak.toString()).toString(),
          });
        }
        if (
          (preWorkout.getTime() - weak.getTime()) / 60000 > 90 &&
          mealsDay.value > 2
        ) {
          mealPlanMorinig.push({
            type: 'pre-workout',
            timeNumer: TimeToNumber(convertTime24to12(preWorkout)),
            time: roundTime(preWorkout.toString()).toString(),
          });
        }
        if (
          (beadTime.getTime() - postWorkout.getTime()) / 60000 > 90 &&
          mealsDay.value > 3
        ) {
          mealPlanNight.push({
            type: 'bead',
            timeNumer: TimeToNumber(convertTime24to12(beadTime)),
            time: roundTime(beadTime.toString()).toString(),
          });
        }
        const remainderMeal =
          mealsDay.value - (mealPlanMorinig.length + mealPlanNight.length);
        // Calculate the time between wake up and exercise start and between exercise end and bed time
        let timeBetweenWakeUpAndExercise =
          (preWorkout.getTime() - weak.getTime()) /
          (remainderMeal === 1 ? 2 : remainderMeal);
        let timeBetweenExerciseAndBed =
          (beadTime.getTime() - postWorkout.getTime()) /
          (remainderMeal === 1 ? 2 : remainderMeal);
        if (timeBetweenWakeUpAndExercise / 60000 < 90 && remainderMeal > 2) {
          timeBetweenExerciseAndBed =
            (timeBetweenExerciseAndBed * remainderMeal) / (remainderMeal + 1);
        }
        if (timeBetweenExerciseAndBed / 60000 < 90 && remainderMeal > 2) {
          timeBetweenWakeUpAndExercise =
            (timeBetweenWakeUpAndExercise * remainderMeal) /
            (remainderMeal + 1);
        }
        let items: {
          type: string;
          timeNumer: number;
          time: string;
        }[] = [];
        if (remainderMeal === 1) {
          let newMealTime;
          let diff = 0;
          if (timeBetweenWakeUpAndExercise > timeBetweenExerciseAndBed) {
            newMealTime = new Date(
              weak.getTime() + timeBetweenWakeUpAndExercise,
            );
            diff = newMealTime.getTime() - weak.getTime();
            if (diff / 60000 > 90) {
              mealPlanMorinig.push({
                type: 'other',
                timeNumer: TimeToNumber(convertTime24to12(newMealTime)),
                time: roundTime(newMealTime.toString()).toString(),
              });
            }
          } else {
            newMealTime = new Date(
              postWorkout.getTime() + timeBetweenExerciseAndBed,
            );
            diff = newMealTime.getTime() - preWorkout.getTime();
            if (diff / 60000 > 90) {
              mealPlanNight.push({
                type: 'other',
                timeNumer: TimeToNumber(convertTime24to12(newMealTime)),
                time: roundTime(newMealTime.toString()).toString(),
              });
            }
          }
        }
        // Add the rest of the meal times
        else {
          if (timeBetweenWakeUpAndExercise / 60000 >= 90) {
            for (
              let index = 0;
              index <
              mealsDay.value - (mealPlanMorinig.length + mealPlanNight.length);
              index++
            ) {
              const newMealTime = new Date(
                weak.getTime() + timeBetweenWakeUpAndExercise * (index + 1),
              );
              const diff =
                newMealTime.getTime() -
                (mealPlanMorinig.length <= 2
                  ? new Date(mealPlanMorinig[0].time).getTime()
                  : new Date(
                      mealPlanMorinig[mealPlanMorinig.length - 2].time,
                    ).getTime());
              if (diff / 60000 > 90) {
                items.push({
                  type: 'other',
                  timeNumer: TimeToNumber(convertTime24to12(newMealTime)),
                  time: roundTime(newMealTime.toString()).toString(),
                });
              }

              if (
                index !==
                mealsDay.value -
                  (mealPlanMorinig.length + mealPlanNight.length + items.length)
              ) {
                const newMealTime2 = new Date(
                  postWorkout.getTime() +
                    timeBetweenExerciseAndBed * (index + 1),
                );
                const diff =
                  newMealTime2.getTime() -
                  (mealPlanNight.length <= 2
                    ? new Date(mealPlanNight[0].time).getTime()
                    : new Date(
                        mealPlanNight[mealPlanNight.length - 2].time,
                      ).getTime());
                if (diff / 60000 >= 90) {
                  items.push({
                    type: 'other',
                    timeNumer: TimeToNumber(convertTime24to12(newMealTime2)),
                    time: roundTime(newMealTime2.toString()).toString(),
                  });
                  items = [
                    ...items.sort(function (a, b) {
                      return (
                        new Date(a.time).getTime() - new Date(b.time).getTime()
                      );
                    }),
                  ];
                  index = index + 1;
                }
              }
            }
          } else {
            for (
              let index2 = 0;
              index2 <
              mealsDay.value - (mealPlanMorinig.length + mealPlanNight.length);
              index2++
            ) {
              const newMealTime = new Date(
                postWorkout.getTime() +
                  timeBetweenExerciseAndBed * (index2 + 1),
              );
              const diff =
                newMealTime.getTime() -
                (mealPlanNight.length <= 2
                  ? new Date(mealPlanNight[0].time).getTime()
                  : new Date(
                      mealPlanNight[mealPlanNight.length - 2].time,
                    ).getTime());
              if (diff / 60000 >= 90) {
                items.push({
                  type: 'other',
                  timeNumer: TimeToNumber(convertTime24to12(newMealTime)),
                  time: roundTime(newMealTime.toString()).toString(),
                });
              }

              if (
                index2 !==
                mealsDay.value -
                  (mealPlanMorinig.length + mealPlanNight.length + items.length)
              ) {
                const newMealTime2 = new Date(
                  weak.getTime() + timeBetweenWakeUpAndExercise * (index2 + 1),
                );
                const diff =
                  newMealTime2.getTime() -
                  (mealPlanMorinig.length <= 2
                    ? new Date(mealPlanMorinig[0].time).getTime()
                    : new Date(
                        mealPlanMorinig[mealPlanMorinig.length - 2].time,
                      ).getTime());
                if (diff / 60000 >= 90) {
                  items.push({
                    type: 'other',
                    timeNumer: TimeToNumber(convertTime24to12(newMealTime2)),
                    time: roundTime(newMealTime2.toString()).toString(),
                  });
                  items = [
                    ...items.sort(function (a, b) {
                      return (
                        new Date(a.time).getTime() - new Date(b.time).getTime()
                      );
                    }),
                  ];
                  index2 = index2 + 1;
                }
              }
            }
          }
        }
        const meals = [...mealPlanMorinig.concat([...mealPlanNight])];
        mealPlanAll = [
          ...meals.concat([...items]).sort(function (a, b) {
            return new Date(a.time).getTime() - new Date(b.time).getTime();
          }),
        ];
        mealPlanAll = mealPlanAll.map((item, index) => {
          let covTime = convertTime24to12(item.time);
          let covTimeNumer = item.timeNumer;
          const covItem = isBuzyTime(covTime);
          if (index !== 0 && covItem) {
            const busyStart = new Date(
              `${currentDate()}T${convertTime12to24(covItem?.timeStart)}`,
            );
            const busyEnd = new Date(
              `${currentDate()}T${convertTime12to24(covItem?.timeEnd)}`,
            );
            const diff1 =
              busyStart.getTime() -
              new Date(mealPlanAll[index - 1].time).getTime();
            const diff2 =
              new Date(mealPlanAll[index + 1].time).getTime() -
              busyEnd.getTime();
            if (diff1 > 90 && diff1 > diff2) {
              covTime = convertTime24to12(busyStart);
              covTimeNumer = TimeToNumber(covTime);
            } else if (diff2 > 90) {
              covTime = convertTime24to12(busyEnd);
              covTimeNumer = TimeToNumber(covTime);
            }
          }
          return {
            ...item,
            time: covTime,
            timeNumer: covTimeNumer,
          };
        });
        const cureentItemDiet = {
          day: day,
          value: mealPlanAll,
        };
        itemDiet.push(cureentItemDiet);
      }
    });
    nutritionalValue(itemDiet);
    // navigate('OnBoardingScreenStep1');
  }, [
    allDays,
    nutritionalValue,
    sleepTime,
    workoutTime,
    busyTime,
    meals,
    roundTime,
  ]);
  const checkDisabled = useMemo(() => {
    return !(Event.time && Event.dayValues && Event.dayValues.length > 1);
  }, [Event.dayValues, Event.time]);
  const changeValue = useCallback(
    (textTitle: string) => {
      const index = Event.dayValues.findIndex((p: string) => p === textTitle);
      if (index === -1) {
        updateEvent({ dayValues: [...Event.dayValues, textTitle] });
      } else {
        updateEvent({
          dayValues: Event.dayValues.filter((p: string) => p !== textTitle),
        });
      }
    },
    [Event.dayValues],
  );
  return {
    Event,
    updateEvent,
    onClick,
    checkDisabled,
    changeValue,
    notoficationTime,
    allDays,
  };
};
export const usePreviewDiet = () => {
  const netInfo = useNetInfo();
  const isFocused = useIsFocused();
  const dispatch = useDispatch();
  const [isScroll, setIsScroll] = useState(false);
  const handleScroll = useCallback((event: any) => {
    if (event.nativeEvent.contentOffset.y <= 0) {
      setIsScroll(false);
    } else {
      setIsScroll(true);
    }
  }, []);
  const allDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const data = useSelector((state: RootState) => state?.diet.value);
  const {
    workoutTime,
    sleepTime,
    meals,
    dietType,
    dietEndDate,
    targetWeight,
    dietStartDate,
    activityLevel,
    busyTime,
    weigh_in,
    notoficationTime,
  } = useSelector((state: RootState) => state?.onboardingDiet?.value);
  const onboardingDiet = useSelector(
    (state: RootState) => state?.onboardingDiet?.value,
  );

  const { mu, userId } = useSelector((state: RootState) => state?.user?.value);

  const [Event, updateEvent] = useReducer(
    (
      prev: {
        listData: any;
        sumFat: number;
        sumProtein: number;
        sumCarbs: number;
        daySelected: string;
        wakeUpTime: string;
        sleepTime: string;
        workoutStartTime: string;
        workoutEndTime: string;
        countMeal: number;
        activityDay: string;
        saveDBItems: boolean;
      },
      next: {
        listData?: any;
        sumFat?: number;
        sumProtein?: number;
        sumCarbs?: number;
        daySelected?: string;
        wakeUpTime?: string;
        sleepTime?: string;
        workoutStartTime?: string;
        workoutEndTime?: string;
        buzyStartTime?: string;
        buzyEndTime?: string;
        countMeal?: number;
        activityDay?: string;
        saveDBItems?: boolean;
      },
    ) => {
      return { ...prev, ...next };
    },
    {
      listData: [],
      sumFat: 0,
      sumProtein: 0,
      sumCarbs: 0,
      daySelected: 'Mon',
      wakeUpTime: '',
      sleepTime: '',
      workoutStartTime: '',
      workoutEndTime: '',
      buzyStartTime: '',
      buzyEndTime: '',
      countMeal: 0,
      activityDay: '',
      saveDBItems: false,
    },
  );
  const requestPermissions = useCallback(async () => {
    const settings = await notifee.requestPermission();

    if (settings.authorizationStatus === 1) {
      console.log('Notification permissions granted.');
    } else {
      console.log('Notification permissions denied.');
    }
  }, []);
  useEffect(() => {
    requestPermissions();
  }, []);

  const onCreateTriggerNotification = useCallback(async () => {
    await notifee.createChannel({
      id: 'onboarding',
      name: 'Default Channel',
      importance: AndroidImportance.HIGH,
    });
    const currentDate1 = new Date();
    const year = new Date(
      currentDate1.setDate(
        currentDate1.getDate() +
          Number((dietEndDate || '').split('~')[1].split(' ')[0]) * 7,
      ),
    ).getFullYear();
    const endTime = new Date(
      formatDate3((dietEndDate || '').split('(')[0] + ',' + year),
    ).toString();
    const times = getCustomDates(
      JSON.parse(weigh_in),
      notoficationTime,
      endTime,
    );
    times?.forEach(element => {
      const notification = {
        id: element.toString(),
        title: 'Time To eat!',
        body: `Your next meal is at ${notoficationTime}. Please eat within 45 minutes of your meal time.`,
        android: {
          channelId: 'default',
          importance: AndroidImportance.HIGH,
        },
      };
      notifee
        .createTriggerNotification(notification, {
          type: TriggerType.TIMESTAMP,
          timestamp: element,
        })
        .then(() => {
          console.log('Notification scheduled successfully');
        })
        .catch(error => {
          console.error('Failed to schedule notification:', error);
        });
    });
  }, [dietEndDate, weigh_in, notoficationTime]);

  const oneWeekData = useCallback(
    (items: dietModel[]) => {
      const dt = formatDate3(dietStartDate);
      const allDaysWeek = enumerateDaysBetweenDates(
        dt,
        moment(dt).add(6, 'days'),
      );
      const itemsData = items.filter(function (e) {
        return e.day && allDaysWeek.indexOf(e.day) >= 0;
      }, allDaysWeek);
      return itemsData;
    },
    [dietStartDate],
  );
  useEffect(() => {
    if (isFocused) {
      const sleepTimeDay =
        sleepTime &&
        JSON.parse(sleepTime).find((p: { selectDays: string[] }) =>
          p.selectDays.includes(Event.daySelected),
        );
      const workoutTimeDay =
        workoutTime &&
        JSON.parse(workoutTime).find((p: { selectDays: string[] }) =>
          p.selectDays.includes(Event.daySelected),
        );
      const mealDay =
        meals &&
        JSON.parse(meals).find(
          (p: { day: string }) => p.day.slice(0, 3) === Event.daySelected,
        );
      const activityLevelDay =
        activityLevel &&
        JSON.parse(activityLevel).find((p: { days: string[] }) =>
          p.days.includes(Event.daySelected),
        );
      const busyTimeDay =
        busyTime &&
        JSON.parse(busyTime).find((p: { selectDays: string[] }) =>
          p.selectDays.includes(Event.daySelected),
        );
      const itemsData = oneWeekData(data).filter(
        p => p.day?.split(',')[0].split(' ')[0] === Event.daySelected,
      );
      if (itemsData?.length > 0) {
        updateEvent({
          sumProtein: itemsData
            .map(item => item.proteinT)
            .reduce((prev, next) => prev + next),
          sumFat: itemsData
            .map(item => item.fatT)
            .reduce((prev, next) => prev + next),
          sumCarbs: itemsData
            .map(item => item.carbsT)
            .reduce((prev, next) => prev + next),
          listData: itemsData,
          wakeUpTime: sleepTimeDay?.timeEnd,
          sleepTime: sleepTimeDay?.timeStart,
          workoutStartTime: workoutTimeDay && workoutTimeDay.timeStart,
          workoutEndTime: workoutTimeDay && workoutTimeDay.timeEnd,
          buzyStartTime: busyTimeDay && busyTimeDay.timeStart,
          buzyEndTime: busyTimeDay && busyTimeDay.timeEnd,
          countMeal: mealDay.value,
          activityDay: activityLevelDay.value,
          saveDBItems: false,
        });
      }
    }
  }, [
    data,
    Event.daySelected,
    sleepTime,
    workoutTime,
    isFocused,
    meals,
    activityLevel,
    busyTime,
    oneWeekData,
  ]);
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

  const onClick = useCallback(async () => {
    if (!checkNetwork()) return;
    dispatch(setFinishOnBoardingDiet());
    dispatch(setIsOnboarding());
    onCreateTriggerNotification();
    updateEvent({
      saveDBItems: true,
    });
    setTimeout(() => {
      navigate('HomeStack', {
        screen: 'HomeRoot',
        params: {
          screen: 'HomeScreen',
        },
      });
    }, 1000);
  }, [dispatch, onCreateTriggerNotification]);
  return {
    Event,
    updateEvent,
    onClick,
    allDays,
    handleScroll,
    isScroll,
    mu,
    targetWeight,
    dietStartDate,
    dietEndDate,
    dietType,
  };
};

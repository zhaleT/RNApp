import {Keyboard} from 'react-native';
import {
  startTransition,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import {useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import {schemaSet} from '~/constants';
import {useSelector} from 'react-redux';
import {useSetsAndRepsInputsHookProps} from '~/types/setsAndReps';
import {RootState} from '~/store';

export const useSetsAndRepsInputs = ({
  disiableItem,
  item,
  bodyweight,
  updateItem,
  onMenuAction,
  setHistory,
}: useSetsAndRepsInputsHookProps) => {
  const methods = useForm({
    resolver: yupResolver(schemaSet),
    mode: 'onChange',
  });
  const {register, formState, setValue, getValues, watch} = methods;
  const userSetting = useSelector((state: RootState) => state.user.value);

  const [Event, updateEvent] = useReducer(
    (
      prev: {
        repsOffer: string | null;
        reps: string | null;
        indexInput: number;
      },
      next: {
        repsOffer?: string | null;
        reps?: string | null;
        indexInput?: number;
      },
    ) => {
      return {...prev, ...next};
    },
    {
      repsOffer: item.repsOffer,
      reps: item.reps,
      indexInput: disiableItem
        ? 2
        : bodyweight === 8
        ? 1
        : disiableItem && item.weight !== '' && item.weight != null
        ? 2
        : 0,
    },
  );

  const convertWeight = useCallback(
    (weight: string) => {
      if (userSetting.mu === '1') {
        return (Number(weight) / 2.20462).toFixed(2).toString();
      } else {
        return weight.toString();
      }
    },
    [userSetting.mu],
  );
  const repsCurrent = watch('reps');
  const weightCurrent = watch('weight');

  const activeLogSet = useMemo(() => {
    return (
      repsCurrent !== '' &&
      weightCurrent !== '' &&
      repsCurrent !== null &&
      weightCurrent !== null
    );
  }, [repsCurrent, weightCurrent]);

  useEffect(() => {
    setValue(
      'weight',
      bodyweight === 8 && userSetting?.weight
        ? Number(convertWeight(userSetting?.weight)).toString()
        : item.weight === '' || !item.weight
        ? ''
        : Number(convertWeight(item.weight)).toString(),
    );
    setValue(
      'reps',
      item.reps === '' || !item.reps
        ? ''
        : Number(item.reps?.toString()).toString(),
    );
    setValue('notes', item.notes?.toString() || '');
    setValue('injuries', item.injuries?.toString() || '');
    updateEvent({
      repsOffer: item.repsOffer,
      reps: item.reps,
    });
  }, [
    bodyweight,
    convertWeight,
    item.injuries,
    item.notes,
    item.reps,
    item.repsOffer,
    item.weight,
    setValue,
    userSetting?.weight,
  ]);

  const updateReps = useCallback(
    (text: string) => {
      if (Number(item.weight) === Number(text)) {
        setValue('reps', Number(item.reps).toString());
        updateEvent({
          repsOffer: item.repsOffer,
          reps: item.reps,
        });
      } else {
        const weightOffer =
          item.weightOffer && Number(convertWeight(item.weightOffer));
        const setPrevious = setHistory.find(p => p.index === item.index);
        if (
          setPrevious &&
          Number(convertWeight(setPrevious.weight || '')) === Number(text)
        ) {
          updateEvent({
            repsOffer: (Number(setPrevious.reps) + 1).toString(),
            reps: (Number(setPrevious.reps) + 1).toString(),
          });
        } else {
          // const textValue =
          //   exercise.equipmentId == 43
          //     ? Math.round(
          //         (exercise.week == 2
          //           ? parseFloat(text) * 0.975
          //           : exercise.week == 3
          //           ? parseFloat(parseFloat(text) * 0.975) * 0.97561
          //           : exercise.week == 4
          //           ? parseFloat(parseFloat(text) * 0.975 * 0.97561) * 0.97619
          //           : parseFloat(parseFloat(text) * 0.975 * 0.97561 * 0.97619) *
          //             0.97674) / 2.5,
          //       ) * 2.5
          //     : Math.round(
          //         (exercise.week == 2
          //           ? parseFloat(text) * 1.025
          //           : exercise.week == 3
          //           ? parseFloat(parseFloat(text) * 1.025) * 1.02439
          //           : exercise.week == 4
          //           ? parseFloat(parseFloat(text) * 1.025 * 1.02439) * 1.02381
          //           : parseFloat(parseFloat(text) * 1.025 * 1.02439 * 1.02381) *
          //             0.02326) / 2.5,
          //       ) * 2.5;
          if (
            weightOffer &&
            Math.abs(parseFloat(text) - parseFloat(weightOffer.toString())) >=
              2.5 &&
            Math.abs(
              parseInt(
                (
                  (parseFloat(text) - parseFloat(weightOffer.toString())) /
                  2.5
                ).toString(),
                10,
              ),
            ) < 5
          ) {
            const newValue =
              bodyweight === 6
                ? parseInt(item.repsOffer || '', 10) +
                  parseInt(
                    (
                      (parseFloat(text) - parseFloat(weightOffer.toString())) /
                      2.5
                    ).toString(),
                    10,
                  )
                : parseInt(item.repsOffer || '', 10) -
                  parseInt(
                    (
                      (parseFloat(text) - parseFloat(weightOffer.toString())) /
                      2.5
                    ).toString(),
                    10,
                  );
            if (
              newValue <= 0 ||
              Number(newValue) < 5 ||
              Number(newValue) > 30
            ) {
              setValue('reps', '');
              updateEvent({
                repsOffer: '',
                reps: '',
              });
            } else {
              setValue('reps', newValue.toString());
              updateEvent({
                repsOffer: newValue.toString(),
                reps: newValue.toString(),
              });
            }
          } else {
            const newValue =
              Math.abs(
                parseFloat(text) - parseFloat(weightOffer?.toString() || ''),
              ) >= 2.5
                ? ''
                : item.repsOffer;
            if (
              newValue === '' ||
              Number(newValue) < 5 ||
              Number(newValue) > 30
            ) {
              setValue('reps', '');
              updateEvent({
                repsOffer: '',
                reps: '',
              });
            } else {
              setValue('reps', newValue?.toString());
              updateEvent({
                repsOffer: newValue,
                reps: newValue,
              });
            }
          }
        }
      }
    },
    [
      bodyweight,
      convertWeight,
      item.index,
      item.reps,
      item.repsOffer,
      item.weight,
      item.weightOffer,
      setHistory,
      setValue,
    ],
  );

  const isProcessing = useRef(false);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => setIsKeyboardVisible(true),
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => setIsKeyboardVisible(false),
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const updateItemEx = useCallback(() => {
    if (isProcessing.current) {
      return;
    }
    isProcessing.current = true;

    try {
      if (isKeyboardVisible) {
        Keyboard.dismiss();
      }

      const newItem = {
        ...item,
        injuries: getValues('injuries'),
        notes: getValues('notes'),
        reps: getValues('reps'),
        weight: getValues('weight'),
        repsOffer: Event.repsOffer,
      };

      // setTimeout(() => {
      startTransition(() => {
        updateItem(newItem);
      });

      // }, 500);

      isProcessing.current = false;
    } catch (error) {
      console.error('Error in updateItemEx:', error);
      isProcessing.current = false;
    }
  }, [isKeyboardVisible, item, getValues, Event.repsOffer, updateItem]);
  const onMenuActionClick = useCallback(
    (text: string) => {
      const newItem = {
        ...item,
        injuries: getValues('injuries'),
        notes: getValues('notes'),
        reps: getValues('reps'),
        weight: getValues('weight'),
        repsOffer: Event.repsOffer,
      };
      onMenuAction(text, item, newItem);
    },
    [Event.repsOffer, getValues, item, onMenuAction],
  );
  return {
    updateItemEx,
    updateReps,
    register,
    formState,
    methods,
    userSetting,
    Event,
    updateEvent,
    convertWeight,
    onMenuActionClick,
    activeLogSet,
  };
};

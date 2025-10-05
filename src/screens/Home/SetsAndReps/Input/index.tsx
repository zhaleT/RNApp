import {StyleSheet, Text, TouchableOpacity, View, Keyboard} from 'react-native';
import React, {memo, useCallback, useEffect, useMemo, useState} from 'react';
import {CustomInputSet, ExerciseSetInfo, ThreeDotMenu} from '~/components';
import {Colors} from '~/style';
import {fontFamily, scale, verticalScale} from '~/utils/styles';
import {FormProvider, useForm} from 'react-hook-form';
import {
  schemaSet,
  space_12,
  space_16,
  space_28,
  space_4,
  space_8,
} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {PencilSvg, SkipSetsSvg, TargetSvg, TrashSvg} from '~/assets/icons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {yupResolver} from '@hookform/resolvers/yup';
import {useSelector} from 'react-redux';
import {RootState} from '~/store';
import {userSetHistoryLogsModel} from '~/store/userSetHistoryLogs/userSetHistoryLogsSlice';
import {useDebounce} from '~/functions';
// LogButton.tsx
const SetsAndRepsInputs = memo(
  ({
    item,
    bodyweight,
    week,
    clickLog,
    index,
    onPressIcons,
    onMenuAction,
    setPrevious,
    updateWeightSet,
    updateRepSet,
    updateInjuriesSet,
    updateNotesSet,
  }: {
    item: any;
    bodyweight: number | undefined;
    week: number;
    clickLog: (
      weight: string,
      reps: string,
      id: string,
      index: number,
      injuries: string,
      notes: string,
      weightOffer: string,
      repsOffer: string,
    ) => void;
    index: number;
    onPressIcons: (text: string) => void;
    onMenuAction: (text: string) => void;
    setPrevious: userSetHistoryLogsModel | undefined;
    updateWeightSet: (
      id: string,
      value: string,
      repsOffer: string,
      reps: string,
    ) => void;
    updateRepSet: (id: string, value: string) => void;
    updateInjuriesSet: (id: string, value: string) => void;
    updateNotesSet: (id: string, value: string) => void;
  }) => {
    const methods = useForm({
      resolver: yupResolver(schemaSet),
      mode: 'onChange',
    });
    const {reset, register, formState, setValue, getValues, watch} = methods;
    const [indexInput, setIndexInput] = useState(
      item.setType === 2
        ? 2
        : bodyweight === 8
        ? 1
        : item.setType === 2 && item.weight !== '' && item.weight != null
        ? 2
        : 0,
    );

    const [repsOffer, setRepsOffer] = useState(item.repsOffer);
    const userSetting = useSelector((state: RootState) => state.user.value);
    const userMesocycle = useSelector(
      (state: RootState) => state.userMesocycle?.value,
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
        repsCurrent !== null &&
        weightCurrent !== '' &&
        weightCurrent !== null
      );
    }, [repsCurrent, weightCurrent]);
    // useEffect(() => {

    // }, [bodyweight, item.id]);
    useEffect(() => {
      // dispatch(updateInfoSet(false));
      // if (!userLogSet.updateInfoSet) {
      //   return;
      // }

      reset({
        weight:
          bodyweight === 8 && userSetting?.weight
            ? Number(convertWeight(userSetting?.weight)).toString()
            : item.weight === '' || !item.weight
            ? ''
            : Number(convertWeight(item.weight)).toString(),
        reps:
          item.reps === '' || !item.reps ? '' : Number(item.reps).toString(),
        notes: item.notes?.toString() || '',
        injuries: item.injuries?.toString() || '',
      });
      setRepsOffer(item.repsOffer);
      setIndexInput(
        item.setType === 2
          ? 2
          : bodyweight === 8
          ? 1
          : item.setType === 2 && item.weight !== '' && item.weight != null
          ? 2
          : 0,
      );
    }, [item.id, bodyweight, item.setType]);

    const onPress = useCallback(() => {
      clickLog(
        getValues('weight'),
        getValues('reps'),
        item.id,
        item.index,
        getValues('injuries'),
        getValues('notes'),
        item.weightOffer,
        repsOffer,
      );
    }, [clickLog, getValues, item.id, item.index, item.weightOffer, repsOffer]);

    const menuActions = useMemo(() => {
      return ['Edit', 'Delete', 'Straight', 'Myorep', 'Myorep match'];
    }, []);
    const menuIcons = useMemo(() => {
      return [
        <PencilSvg size={'md'} color={item?.endTime == null ? true : false} />,
        <TrashSvg danger={true} size={'md'} />,
        <AntDesign name="infocirlceo" color={Colors.GRAY_200} />,
        <AntDesign name="infocirlceo" color={Colors.GRAY_200} />,
        <AntDesign name="infocirlceo" color={Colors.GRAY_200} />,
        <SkipSetsSvg />,
      ];
    }, [item?.endTime]);
    const disableItems = useMemo(() => {
      let disableItemsValue = [];
      if (item?.endTime == null) {
        disableItemsValue.push(0);
      }
      if (index === 0) {
        disableItemsValue.push(4);
      }
      if (userMesocycle?.startWeek === userMesocycle?.weekReload) {
        disableItemsValue.push(3, 4);
      }
      if (item.skip) {
        disableItemsValue.push(1);
      }
      return disableItemsValue;
    }, [
      index,
      item?.endTime,
      item.skip,
      userMesocycle?.startWeek,
      userMesocycle?.weekReload,
    ]);
    let itemsMenuActions = useMemo(() => {
      let menuActionsValue = menuActions;
      menuActionsValue = menuActionsValue = [
        ...menuActionsValue,
        item.skip ? 'UnSkip' : 'Skip',
      ];
      return menuActionsValue;
    }, [item.skip, menuActions]);
    const updateReps = useDebounce((text: string) => {
      const weightOffer = item.baseWeight;
      if (Number(weightOffer) === Number(text)) {
        setValue('reps', Number(item.baseReps).toString());
        setRepsOffer(item.baseReps);
      } else {
        if (
          setPrevious &&
          Number(convertWeight(setPrevious.weight || '')) === Number(text)
        ) {
          setValue('reps', (Number(setPrevious.reps) + 1).toString());
          setRepsOffer((Number(setPrevious.reps) + 1).toString());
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
              2.5
          ) {
            const newValue =
              bodyweight === 6
                ? parseInt(item.baseReps || '', 10) +
                  parseInt(
                    (
                      (parseFloat(text) - parseFloat(weightOffer.toString())) /
                      2.5
                    ).toString(),
                    10,
                  )
                : parseInt(item.baseReps || '', 10) -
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
              setRepsOffer('');
            } else {
              setValue('reps', newValue.toString());
              setRepsOffer(newValue.toString());
            }
          } else {
            if (weightOffer) {
              setValue('reps', item.baseReps.toString());
              setRepsOffer(item.baseReps.toString());
            }
          }
        }
      }
    }, 500);
    const updateWeight = useCallback(() => {
      const currentWeight = getValues('weight');
      const reps = getValues('reps');

      updateWeightSet(item.id, currentWeight, repsOffer, reps);
    }, [getValues, item.id, updateWeightSet, repsOffer]);
    const updateRep = useCallback(() => {
      const currentReps = getValues('reps');
      updateRepSet(item.id, currentReps);
    }, [getValues, item.id, updateRepSet]);
    const updateInjuries = useCallback(() => {
      const currentInjuries = getValues('injuries');
      updateInjuriesSet(item.id, currentInjuries);
    }, [getValues, item.id, updateInjuriesSet]);
    const updateNotes = useCallback(() => {
      const currentNotes = getValues('notes');
      updateNotesSet(item.id, currentNotes);
    }, [getValues, item.id, updateNotesSet]);
    return (
      <FormProvider {...methods}>
        <View>
          <View style={styles.spaceV}>
            <View style={[Gstyles.flexDirectionRow, styles.content]}>
              <Text style={[Gstyles.txt_13_Gray_600, styles.mainText]}>
                {' ' + (index + 1)}
              </Text>
              {bodyweight === 9 && (
                <Text style={Gstyles.txt_16_Gray_200}>+</Text>
              )}
              {item?.setType === 2 ? (
                <ExerciseSetInfo item={item} selected={true} />
              ) : (
                <>
                  {bodyweight === 8 ? (
                    <View style={styles.viewTxtBodyweight}>
                      <Text
                        style={[
                          Gstyles.txt_13_Gray_100,
                          styles.txtInputWeight,
                        ]}>
                        {userSetting && userSetting.mu === '1'
                          ? (Number(userSetting.weight) / 2.20462)
                              .toFixed(2)
                              .toString()
                          : userSetting?.weight}
                      </Text>
                    </View>
                  ) : (
                    <CustomInputSet
                      width={scale(97)}
                      {...register('weight')}
                      rightText={userSetting?.mu === '1' ? 'kg' : 'lbs'}
                      offer={
                        item && item?.weightOffer && convertWeight
                          ? convertWeight(item.weightOffer)
                          : ''
                      }
                      placeholder={
                        item && item?.weightOffer && convertWeight
                          ? Number(convertWeight(item.weightOffer)).toString()
                          : ''
                      }
                      {...{formState}}
                      FontFamily={fontFamily.semibold}
                      keyboardType="decimal-pad"
                      onSubmitEditing={() => {
                        setIndexInput(1);
                      }}
                      autoFocus={indexInput === 0}
                      disabled={
                        (item.setType === 2 &&
                          item?.weight !== '' &&
                          item?.weight != null) ||
                        indexInput === -1
                      }
                      inputStyle={styles.inputStyle}
                      setIndexInput={() => indexInput !== 0 && setIndexInput(0)}
                      onChangeTxt={text => {
                        if (
                          item?.weightOffer &&
                          item?.weightOffer !== '' &&
                          item?.repsOffer &&
                          item?.repsOffer !== '' &&
                          item?.weight !== '' &&
                          updateReps
                        ) {
                          updateReps(text);
                        }
                      }}
                      onBlur={updateWeight}
                    />
                  )}
                  <>
                    <Text style={[Gstyles.txt_13_Gray_200, styles.middle]}>
                      x
                    </Text>
                    <CustomInputSet
                      width={scale(97)}
                      {...register('reps')}
                      disabled={item.setType === 2 || indexInput === -1}
                      rightText={'reps'}
                      placeholder={
                        repsOffer ? Number(repsOffer).toString() : ''
                      }
                      FontFamily={fontFamily.semibold}
                      {...{formState}}
                      keyboardType="decimal-pad"
                      onSubmitEditing={() => setIndexInput(2)}
                      offer={item.repsOffer || ''}
                      autoFocus={indexInput === 1}
                      setIndexInput={() => indexInput !== 1 && setIndexInput(1)}
                      rightComponent={
                        <Text
                          style={[
                            Gstyles.txt_13_400_Gray_400,
                            {top: -15, right: 10},
                            item?.setType === 1 &&
                              indexInput === 1 && {
                                backgroundColor: Colors.GRAY_1000,
                              },
                          ]}>
                          {item?.setType === 1
                            ? 'M'
                            : item?.setType === 2
                            ? 'MM'
                            : ''}
                        </Text>
                      }
                      rightComponentIcon={item?.setType !== 0}
                      onBlur={updateRep}
                    />
                  </>
                </>
              )}
              {item?.setType !== 2 && (
                <View style={styles.viewIconOffer}>
                  {repsOffer != null &&
                    repsOffer !== '' &&
                    week &&
                    week > 1 && (
                      <View style={styles.viewIconOffer}>
                        {repsCurrent &&
                        Number(repsOffer) > Number(repsCurrent) ? (
                          <AntDesign name="arrowdown" color={Colors.RED_500} />
                        ) : repsCurrent &&
                          Number(repsOffer) < Number(repsCurrent) ? (
                          <AntDesign name="arrowup" color={Colors.GREEN_500} />
                        ) : repsCurrent &&
                          Number(repsOffer) === Number(repsCurrent) ? (
                          <TargetSvg color={Colors.GRAY_300} />
                        ) : null}
                      </View>
                    )}
                </View>
              )}
            </View>
            <View style={styles.viewBtn}>
              <TouchableOpacity
                style={[
                  styles.viewLog,
                  {
                    backgroundColor: activeLogSet
                      ? Colors.GREEN_100
                      : Colors.GRAY_800,
                  },
                ]}
                disabled={!activeLogSet}
                onPressIn={Keyboard.dismiss}
                onPressOut={onPress}>
                <Text
                  style={[
                    styles.txtLog,
                    {
                      color: activeLogSet ? Colors.WHITE : Colors.GRAY_100,
                    },
                  ]}>
                  Log
                </Text>
              </TouchableOpacity>
              <View>
                <ThreeDotMenu
                  disableItems={disableItems}
                  onPress={() => {
                    setTimeout(() => Keyboard.dismiss(), 0);
                    updateRep();
                  }}
                  menuActions={itemsMenuActions}
                  onMenuAction={text => onMenuAction(text)}
                  height={10}
                  icons={menuIcons}
                  onPressIcons={onPressIcons}
                />
              </View>
            </View>
          </View>
          <View style={{paddingBottom: verticalScale(space_8)}}>
            <CustomInputSet
              width={'100%'}
              {...register('notes')}
              placeholder={'set notes'}
              {...{formState}}
              onSubmitEditing={() => setIndexInput(3)}
              autoFocus={indexInput === 2}
              setIndexInput={() => {
                indexInput !== 2 && setIndexInput(2);
              }}
              FontFamily={fontFamily.regular}
              maxtextArea={true}
              disabled={indexInput === -1}
              onBlur={updateNotes}
            />
          </View>
          <CustomInputSet
            width={'100%'}
            {...register('injuries')}
            placeholder={'comments about injury / pain'}
            {...{formState}}
            onSubmitEditing={() => setIndexInput(0)}
            autoFocus={indexInput === 3}
            setIndexInput={() => {
              indexInput !== 3 && setIndexInput(3);
            }}
            FontFamily={fontFamily.regular}
            color={Colors.RED_500}
            multiline={true}
            disabled={indexInput === -1}
            onBlur={updateInjuries}
          />
        </View>
      </FormProvider>
    );
  },
);
export default SetsAndRepsInputs;
const styles = StyleSheet.create({
  mainText: {
    paddingLeft: scale(space_12),
    paddingRight: scale(space_8),
  },
  spaceV: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: verticalScale(space_8),
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewBtn: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  viewIconOffer: {
    zIndex: 99,
    width: verticalScale(space_16),
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  txtLog: {
    ...Gstyles.txt_14_Gray_100,
    paddingHorizontal: scale(space_16),
    paddingVertical: verticalScale(space_4),
  },
  viewLog: {
    borderRadius: 3,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputStyle: {
    flex: 1,
    fontFamily: fontFamily.regular,
    height: verticalScale(space_28),
  },
  txtInputWeight: {
    fontWeight: '700',
  },
  viewTxtBodyweight: {
    width: scale(40),
    alignItems: 'center',
  },
  middle: {
    fontFamily: fontFamily.bold,
    marginHorizontal: scale(space_8),
  },
});

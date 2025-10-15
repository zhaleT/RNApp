import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
} from 'react-native';
import { FormProvider, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import { Colors } from '~/style';
import {
  CardioClockSvg,
  NightSvg,
  PostWSvg,
  RadioBtnActiveSvg,
  RadioBtnSvg,
  SunRiseSvg,
  TimeClock,
} from '~/assets/icons';
import {
  CustomInput,
  CustomButton,
  CardioEquip,
  SkeletonCardioEquip,
} from '~/components';
import { useNetInfo } from '@react-native-community/netinfo';
import uuid from 'react-native-uuid';
import {
  heightSize,
  scopesGoogleFit,
  space_12,
  space_16,
  space_20,
  space_8,
  space_80,
  timeSelectMonk,
} from '~/constants';
import GoogleFit from 'react-native-google-fit';
import { Gstyles } from '~/style/Gstyles';
import { scale, verticalScale } from '~/utils/styles';
// import AppleHealthKit from 'react-native-health';
import { RootState } from '~/store';
import { Exercise } from '~/types/setsAndReps';
import {
  saveDataCardioHistoryLogDB,
  syncUserCardioHistory,
} from '~/functions/saveDataOther';
import {
  addCardioHistory,
  userCardioHistoryModel,
} from '~/store/userCardioHistoryLogs/userCardioHistoryLogsSlice';
import { setAlertMsg } from '~/store/alertToast/alertSlice';

const schema = yup.object().shape({
  cardioMinute: yup
    .string()
    .matches(/^[0-9]+$/, 'Must be only digits')
    .min(1)
    .required()
    .nullable(),
});
interface CardioListingLogProps {
  loaded: boolean;
}

const CardioListingLog: React.FC<CardioListingLogProps> = React.memo(
  ({ loaded }) => {
    const netInfo = useNetInfo();
    const dispatch = useDispatch();
    const [selected, setSelected] = useState<Exercise | null>(null);
    const [selectTime, setSelectTime] = useState(0);
    const [getTime, setGetTime] = useState(false);
    const [btnLoading, setBtnLoading] = useState(false);
    const [stepsCount, setStepsCount] = useState(0);

    const { userId, AllowGoogleFit, AllowHealthKit } = useSelector(
      (state: RootState) => state?.user?.value,
    );
    const userCardioHistoryLogs = useSelector(
      (state: RootState) => state.userCardioHistoryLogs?.value,
    );
    const userMesocycle = useSelector(
      (state: RootState) => state.userMesocycle.value,
    );
    const getActivity = useCallback(() => {
      try {
        GoogleFit.authorize(scopesGoogleFit).then(res => {
          if (res.success) {
            GoogleFit.getDailySteps().then(res => {
              const steps = res.find(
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
      // AppleHealthKit.getStepCount(options, (err, results) => {
      //   if (!err) {
      //     setStepsCount(results?.value || 0);
      //   }
      // });
    }, []);
    useEffect(() => {
      if (Platform.OS === 'android' && AllowGoogleFit) {
        getActivity();
      }
      if (Platform.OS === 'ios' && AllowHealthKit) {
        getHealthKitData();
      }
    }, [AllowGoogleFit, AllowHealthKit, getActivity, getHealthKitData]);
    const methods = useForm({
      resolver: yupResolver(schema),
      mode: 'onChange',
    });
    const { handleSubmit, register, formState, setValue, watch } = methods;

    useEffect(() => {
      watch(values => {
        if (values?.cardioMinute?.length > 0) {
          setGetTime(true);
        } else {
          setGetTime(false);
        }
      });
    }, [watch]);
    const clear = useCallback(() => {
      setSelectTime(0);
      setValue('cardioMinute', '');
      setSelected(null);
    }, [setValue]);
    const saveCardio = useCallback(
      async (formData: { cardioMinute?: string }) => {
        setBtnLoading(true);
        const isoString = new Date().toISOString();
        const id = await uuid.v4();
        const CardioItem = {
          id: id.toString(),
          created_at: isoString,
          name: selected?.name || '',
          speed: '',
          minutes: formData?.cardioMinute,
          endTime: new Date().getTime(),
          timeSelect: selectTime,
          isSaveDB: false,
          userId: userId,
          level: '',
          userMesocycleId: userMesocycle?.id || null,
        };
        dispatch(addCardioHistory(CardioItem));
        dispatch(
          setAlertMsg({
            aType: 'success',
            txtResultSave: 'Successfully Saved.',
          }),
        );
        if (netInfo.isConnected && netInfo.isInternetReachable) {
          syncUserCardioHistory(CardioItem as userCardioHistoryModel);
          if (userCardioHistoryLogs?.find(p => !p.isSaveDB && p?.userId)) {
            saveDataCardioHistoryLogDB([
              ...userCardioHistoryLogs,
              CardioItem,
            ] as userCardioHistoryModel[]);
          }
        }
        clear();
        setBtnLoading(false);
      },
      [
        clear,
        dispatch,
        netInfo.isConnected,
        netInfo.isInternetReachable,
        selectTime,
        selected?.name,
        userCardioHistoryLogs,
        userId,
        userMesocycle?.id,
      ],
    );

    const TimeCItem = useCallback(
      ({
        selectVal,
        title,
        children,
      }: {
        selectVal: number;
        title: string;
        children?: React.ReactNode;
      }) => {
        return (
          <TouchableOpacity
            onPress={() => setSelectTime(selectVal)}
            style={[styles.timeButtons]}
          >
            {selectTime === selectVal ? <RadioBtnActiveSvg /> : <RadioBtnSvg />}
            <View style={styles.iconStyle}>{children}</View>
            <Text style={[Gstyles.txt_11_Gray_100]}>{title}</Text>
          </TouchableOpacity>
        );
      },
      [selectTime],
    );

    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <KeyboardAvoidingView behavior={'position'}>
          <View style={{ paddingBottom: verticalScale(heightSize), flex: 1 }}>
            <FormProvider {...methods}>
              <View style={{ paddingVertical: verticalScale(space_8) }}>
                {!loaded ? (
                  <SkeletonCardioEquip />
                ) : (
                  <CardioEquip
                    onPress={item => setSelected(item)}
                    selected={selected}
                  />
                )}

                <View style={styles.durContainer}>
                  <CustomInput
                    {...register('cardioMinute')}
                    placeholder="Duration"
                    placeholder2="Duration"
                    {...{ formState }}
                    keyboardType="decimal-pad"
                    rightText={'Min'}
                    leftIcon={true}
                  >
                    <CardioClockSvg />
                  </CustomInput>
                </View>
                <View style={styles.viewTimer}>
                  {stepsCount ? (
                    <Text
                      style={Gstyles.txt_16_Gray_100}
                    >{`${stepsCount.toFixed(0)} Steps`}</Text>
                  ) : null}
                </View>
                <View style={styles.viewTime}>
                  <Text style={Gstyles.txt_16_Gray_100}>
                    Time of completion
                    <Text
                      style={[
                        Gstyles.txt_16_Gray_100,
                        { color: Colors.RED_500 },
                      ]}
                    >
                      <Text style={{ color: Colors.GRAY_100 }}>:</Text>*
                    </Text>
                  </Text>
                  <View style={Gstyles.flexDirectionRow}>
                    <View style={{ width: '60%' }}>
                      <TimeCItem
                        title={timeSelectMonk[1]}
                        selectVal={1}
                        children={<SunRiseSvg />}
                      />
                      <TimeCItem
                        title={timeSelectMonk[2]}
                        selectVal={2}
                        children={<PostWSvg />}
                      />
                    </View>
                    <View style={{ width: '40%' }}>
                      <TimeCItem
                        title={timeSelectMonk[3]}
                        selectVal={3}
                        children={<NightSvg />}
                      />
                      <TimeCItem
                        title={timeSelectMonk[4]}
                        selectVal={4}
                        children={<TimeClock />}
                      />
                    </View>
                  </View>
                </View>

                <View style={styles.center}>
                  <CustomButton
                    type={
                      selected && getTime && selectTime !== 0
                        ? 'small-primary'
                        : 'small-disabled'
                    }
                    disabled={!(selected && getTime && selectTime !== 0)}
                    text="Log Cardio"
                    onPress={handleSubmit(saveCardio)}
                    loading={btnLoading}
                  />
                </View>
              </View>
            </FormProvider>
          </View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    );
  },
);

const styles = StyleSheet.create({
  durContainer: {
    paddingHorizontal: scale(space_80),
    paddingVertical: verticalScale(space_12),
  },
  timeButtons: {
    paddingTop: verticalScale(space_12),
    paddingBottom: verticalScale(space_20),
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconStyle: {
    paddingHorizontal: scale(space_8),
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewTimer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: verticalScale(space_12),
  },
  viewTime: {
    paddingVertical: verticalScale(space_16),
    paddingHorizontal: scale(space_16),
  },
});

export default CardioListingLog;

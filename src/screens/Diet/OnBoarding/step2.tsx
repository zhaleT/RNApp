import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { memo, useCallback, useState } from 'react';
import { RadioBtnActiveSvg, RadioBtnSvg } from '~/assets/icons';
import { CustomButton, HeaderComponent, ImageBackground } from '~/components';
import { navigate } from '~/navigation/Methods';
import { setStep2 } from '~/store/onboardingDiet/onboardingDietSlice';
import { useSelector, useDispatch } from 'react-redux';
import { Gstyles } from '~/style/Gstyles';
import {
  headerSize,
  space_12,
  space_16,
  space_20,
  space_4,
  space_40,
  space_8,
} from '~/constants';
import { scale, verticalScale } from '~/utils/styles';
import { RootState } from '~/store';
import { syncManager } from '~/middleware/syncMiddleware';
import { setAlertMsg } from '~/store/alertToast/alertSlice';

const RadioButtonItem = memo(
  ({
    textTitle,
    value,
    txt,
    setType,
    type,
  }: {
    textTitle: string;
    value: number;
    txt: string;
    setType: (val: number) => void;
    type: number | null;
  }) => {
    const changeValue = () => {
      setType(value);
    };
    return (
      <TouchableOpacity
        style={[styles.goalButtons]}
        onPress={() => {
          changeValue();
        }}
      >
        <View style={styles.goalContainer}>
          {type === value ? <RadioBtnActiveSvg /> : <RadioBtnSvg />}
          <Text style={[styles.goalButtonsText, Gstyles.txt_14_Gray_100]}>
            {textTitle + ''}
          </Text>
        </View>
        <Text style={[Gstyles.txt_10_Gray_100, styles.txt]}>{txt}</Text>
      </TouchableOpacity>
    );
  },
);
const Step2: React.FC<{}> = memo(() => {
  const dispatch = useDispatch();
  const { dietType } = useSelector(
    (state: RootState) => state?.onboardingDiet?.value,
  );
  const [type, setType] = useState(dietType);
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
      setStep2({
        dietType: type,
      }),
    );

    if (type === 0) {
      navigate('OnBoardingScreenStep3');
    } else {
      navigate('OnBoardingScreenStep4');
    }
  }, [dispatch, type, checkNetwork]);
  return (
    <ImageBackground>
      <HeaderComponent
        isBack={true}
        namePage={'Onboarding questions'}
        sideBar={false}
      />
      <View style={styles.main}>
        <View style={styles.container}>
          <Text style={Gstyles.header_20_Green_100}>Your diet type</Text>
          <RadioButtonItem
            textTitle="Fat Loss"
            value={0}
            txt={'Lose fat while losing weight and preserving muscle.'}
            setType={setType}
            type={type}
          />
          <RadioButtonItem
            textTitle="Maintenance"
            value={1}
            txt={
              'Power your workouts and enhance your recovery while staying at your current weight.'
            }
            setType={setType}
            type={type}
          />
          <RadioButtonItem
            textTitle="Muscle Gain"
            value={2}
            txt={'Gain muscle while gaining a bit of weight.'}
            setType={setType}
            type={type}
          />
        </View>
        <View style={styles.viewBtn}>
          <CustomButton
            styleContainer={[styles.center]}
            type={type == null ? 'medium-disabled' : 'medium-primary'}
            disabled={type == null}
            text={'continue'}
            onPress={onClick}
          />
        </View>
      </View>
    </ImageBackground>
  );
});
export default Step2;
const styles = StyleSheet.create({
  main: {
    width: '100%',
    flex: 1,
    marginTop: verticalScale(headerSize + space_12),
  },
  txt: {
    marginTop: verticalScale(space_4),
  },
  goalButtonsText: {
    paddingLeft: scale(space_8),
  },
  goalButtons: {
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_16),
  },
  goalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewBtn: {
    position: 'absolute',
    bottom: verticalScale(space_40),
    right: scale(space_20),
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    alignItems: 'flex-start',
    paddingHorizontal: scale(space_20),
  },
});

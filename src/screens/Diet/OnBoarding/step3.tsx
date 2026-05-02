import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { memo, useCallback, useState } from 'react';
import { RadioBtnActiveSvg, RadioBtnSvg } from '~/assets/icons';
import { CustomButton, HeaderComponent, ImageBackground } from '~/components';
import { navigate } from '~/navigation/Methods';
import { Gstyles } from '~/style/Gstyles';
import { setStep3 } from '~/store/onboardingDiet/onboardingDietSlice';
import { useSelector, useDispatch } from 'react-redux';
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
import { reoundNumber } from '~/functions';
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
          <Text style={[Gstyles.txt_14_Gray_100, styles.goalButtonsText]}>
            {textTitle + ''}
          </Text>
        </View>
        <Text style={[Gstyles.txt_10_Gray_100, styles.txt]}>{txt}</Text>
      </TouchableOpacity>
    );
  },
);
const Step3: React.FC<{}> = memo(() => {
  const dispatch = useDispatch();
  const { dietGoal, weight } = useSelector(
    (state: RootState) => state?.onboardingDiet?.value,
  );
  const { mu } = useSelector((state: RootState) => state?.user?.value);
  const [type, setType] = useState(dietGoal);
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

  const onClick = React.useCallback(() => {
    if (!checkNetwork()) return;
    dispatch(
      setStep3({
        dietGoal: type,
      }),
    );
    navigate('OnBoardingScreenStep4');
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
          <Text style={Gstyles.header_20_Green_100}>Choose a diet goal</Text>
          <Text style={[Gstyles.txt_10_Gray_100, styles.txtDesc]}>
            Pick a goal likely to bring you success. Many choose the 'highest
            success' option, but if you thrive at a slower pace, consider that
            instead. Don't rush. Custom goals are an option but avoid overly
            ambitious ones to sidestep burnout. Strive for a steady,
            personalized goal. Ultimately, commit to what suits you best.
          </Text>
          <RadioButtonItem
            textTitle={
              mu === '1'
                ? `Highest success (lose ${reoundNumber(
                    Math.round(((weight || 0) * 0.05) / 2.2),
                  )} kg in 8 weeks)`
                : `Highest success (lose ${reoundNumber(
                    Math.round((weight || 0) * 0.05),
                  )} lb in 8 weeks)`
            }
            value={0}
            txt={
              'Choose this option to maximize chances of success on established diet theory and our own research.'
            }
            setType={setType}
            type={type}
          />
          <RadioButtonItem
            textTitle={
              mu === '1'
                ? `Slow and steady (Lose ${reoundNumber(
                    Math.round(((weight || 0) * 0.06) / 2.2),
                  )} kg in 12 weeks)`
                : `Slow and Steady (lose ${reoundNumber(
                    Math.round((weight || 0) * 0.06),
                  )} lb in 12 weeks)`
            }
            value={1}
            txt={
              "Many people can increase their chances of cuccess with a less rapid schedule. If you've struggled with rapid diets in the past, try this option."
            }
            setType={setType}
            type={type}
          />
          <RadioButtonItem
            textTitle="Custom goal"
            value={2}
            txt={
              'Choose your own diet duration and rate of fat loss. shorter less aggressive diets give you the best chances of success.'
            }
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
export default Step3;
const styles = StyleSheet.create({
  main: {
    width: '100%',
    flex: 1,
    marginTop: verticalScale(headerSize + space_12),
  },
  txtDesc: {
    textAlign: 'justify',
    marginTop: verticalScale(space_4),
    marginBottom: verticalScale(space_16),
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

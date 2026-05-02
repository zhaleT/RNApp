import { StyleSheet, Text, View } from 'react-native';
import React, { memo, useCallback, useMemo, useState } from 'react';
import { scale, verticalScale } from '~/utils/styles';
import { navigate } from '~/navigation/Methods';
import {
  CustomButton,
  ScrollViewBlur,
  HeaderComponent,
  CardItemMeal,
  BlurViewHeader,
  ImageBackground,
} from '~/components';
import { setStep9 } from '~/store/onboardingDiet/onboardingDietSlice';
import { useSelector, useDispatch } from 'react-redux';
import { Gstyles } from '~/style/Gstyles';
import { space_16, space_20, space_4, space_40 } from '~/constants';
import { syncManager } from '~/middleware/syncMiddleware';
import { setAlertMsg } from '~/store/alertToast/alertSlice';

const Step9: React.FC<{}> = memo(() => {
  const dispatch = useDispatch();
  const [isBlur, setBlur] = useState(false);
  const Days = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ];
  const { meals } = useSelector((state: any) => state?.onboardingDiet?.value);
  const [dayValues, setDayValues] = useState<{ day: string; value: number }[]>(
    meals != null ? JSON.parse(meals) : [],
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

  const onClick = React.useCallback(() => {
    if (!checkNetwork()) return;
    dispatch(
      setStep9({
        meals: JSON.stringify(dayValues),
      }),
    );
    navigate('OnBoardingScreenStep10');
  }, [dayValues, dispatch, checkNetwork]);

  const checkDisabled = useMemo(() => {
    return !(dayValues && dayValues.length >= 7);
  }, [dayValues]);
  const changeValue = useCallback(
    (day: string, value: number) => {
      const index = dayValues.findIndex((p: { day: string }) => p.day === day);
      if (index === -1) {
        setDayValues([...dayValues, { day: day, value: value }]);
      } else {
        const dayValuesTemp = [...dayValues];
        dayValuesTemp[index].value = value;
        setDayValues(dayValuesTemp);
      }
    },
    [dayValues],
  );
  return (
    <ImageBackground>
      <HeaderComponent
        isBack={true}
        namePage={'Onboarding questions'}
        sideBar={false}
      />
      <ScrollViewBlur setBlur={setBlur} paddinBottom={180}>
        <View style={styles.viewHeader}>
          <Text style={Gstyles.header_20_Green_100}>{'How many meals?'}</Text>
          <Text style={[Gstyles.txt_10_bold_Gray_100, styles.txtDescH]}>
            Meal Frequency
          </Text>
          <Text style={[Gstyles.txt_10_Gray_100, styles.txtDesc]}>
            Being active daily helps burn more fat. Try to stay active unless
            very tired, aiming for at least 7k steps. You might feel slow and
            want to rest, but keeping active during your diet helps you lose
            more fat!
          </Text>
        </View>
        {Days.map(item => {
          return (
            <CardItemMeal
              key={Math.random() + ''}
              item={item}
              dayValues={dayValues}
              changeValue={changeValue}
            />
          );
        })}
      </ScrollViewBlur>
      <View style={styles.viewBtn}>
        <CustomButton
          styleContainer={[styles.center]}
          type={checkDisabled ? 'medium-disabled' : 'medium-primary'}
          disabled={checkDisabled}
          text={'continue'}
          onPress={onClick}
        />
      </View>
      {isBlur && <BlurViewHeader />}
    </ImageBackground>
  );
});
export default Step9;

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewBtn: {
    position: 'absolute',
    bottom: verticalScale(space_40),
    right: scale(space_20),
  },
  txtDesc: {
    marginTop: verticalScale(space_4),
    marginBottom: verticalScale(space_16),
    textAlign: 'justify',
  },
  txtDescH: {
    textAlign: 'justify',
    marginTop: verticalScale(space_4),
  },
  viewHeader: {
    alignItems: 'flex-start',
    paddingHorizontal: scale(space_20),
  },
});

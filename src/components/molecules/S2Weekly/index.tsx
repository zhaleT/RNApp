import React, {memo, useEffect, useRef} from 'react';
import {
  Text,
  StyleSheet,
  View,
  Platform,
  Animated,
  LayoutAnimation,
} from 'react-native';
import CustomButton from '~/components/atoms/CustomButton';
import {scale, verticalScale} from '~/utils/styles';
import {FormProvider} from 'react-hook-form';
import {
  CheckinSvg,
  NoDrinkingSvg,
  NoEatingSvg,
  NoShowerSvg,
  SunRiseSvg,
  ToiletSvg,
} from '~/assets/icons';
import CustomInput from '~/components/atoms/CustomInput';
import {Gstyles} from '~/style/Gstyles';
import {space_12, space_32, space_36, space_68} from '~/constants';
import {S2WeeklyProps} from '~/types/weeklyCh';
import {useS2Weekly} from '~/hooks/useWeeklyCh';

const ShowAvoiding = memo(
  ({textIn, children}: {textIn: string; children?: React.ReactNode}) => {
    return (
      <View style={styles.avoiding}>
        {children}
        <Text style={[Gstyles.txt_13_Gray_100]}>{textIn}</Text>
      </View>
    );
  },
  (props, nextProps) => {
    return (
      props.textIn === nextProps.textIn && props.children === nextProps.children
    );
  },
);
const S2Weekly: React.FC<S2WeeklyProps> = memo(
  ({weight, onPress, onBack, onlyBodyWeight}: S2WeeklyProps) => {
    const {
      methods,
      handleSubmit,
      register,
      formState,
      confirmStep,
      logWigth,
      keyboardHeight,
      userSetting,
    } = useS2Weekly({weight, onPress, onBack, onlyBodyWeight});
    const spacing = useRef(new Animated.Value(space_32)).current;
    const footerPosition = useRef(new Animated.Value(space_32)).current;

    useEffect(() => {
      const animateSpacing = (toValue: number) => {
        Animated.timing(spacing, {
          toValue,
          duration: 300,
          useNativeDriver: false,
        }).start();
        Animated.timing(footerPosition, {
          toValue:
            keyboardHeight > 0
              ? Platform.OS === 'ios'
                ? keyboardHeight
                : 0
              : space_32,
          duration: 300,
          useNativeDriver: false,
        }).start();
      };

      LayoutAnimation.configureNext({
        duration: 300,
        create: {
          type: LayoutAnimation.Types.easeInEaseOut,
          property: LayoutAnimation.Properties.opacity,
        },
        update: {
          type: LayoutAnimation.Types.easeInEaseOut,
        },
      });

      if (keyboardHeight > 0) {
        animateSpacing(-10);
      } else {
        animateSpacing(space_68);
      }
    }, [footerPosition, keyboardHeight, spacing]);
    const AnimatedView = Animated.View;

    return (
      <View style={styles.container}>
        <FormProvider {...methods}>
          <View style={styles.subdetailContainer}>
            {/* Morning and Bathroom boxes */}
            <AnimatedView style={{marginTop: spacing}}>
              <View style={styles.weightBox}>
                <SunRiseSvg />
                <Text style={[Gstyles.txt_13_Gray_100, styles.weightBoxText]}>
                  First thing in the morning
                </Text>
              </View>
              <View style={styles.weightBox}>
                <ToiletSvg />
                <Text style={[Gstyles.txt_13_Gray_100, styles.weightBoxText]}>
                  After using the bathroom
                </Text>
              </View>
            </AnimatedView>

            {/* Avoiding section with animated spacing */}
            <AnimatedView style={[styles.avoidingWork, {marginTop: spacing}]}>
              <ShowAvoiding textIn="No Shower">
                <NoShowerSvg />
              </ShowAvoiding>
              <ShowAvoiding textIn="No Drinking">
                <NoDrinkingSvg />
              </ShowAvoiding>
              <ShowAvoiding textIn="No Eating">
                <NoEatingSvg />
              </ShowAvoiding>
            </AnimatedView>

            {/* Input section with animated spacing */}
            <AnimatedView style={[styles.bottomSh, {marginTop: spacing}]}>
              <CustomInput
                height={50}
                {...register('weight')}
                placeholder2={'lbs'}
                placeholder={userSetting?.mu === '1' ? 'kg' : 'lbs'}
                {...{formState}}
                keyboardType="decimal-pad"
                leftIcon={true}>
                <CheckinSvg size={'md'} />
              </CustomInput>
            </AnimatedView>
          </View>

          {/* Footer buttons with animated position */}
          <AnimatedView
            style={[
              styles.footerStyle,
              {
                bottom: footerPosition,
              },
            ]}>
            <CustomButton
              type={'small-tertiary'}
              text={'Log weight'}
              onPress={logWigth}
            />
            <CustomButton
              type={'small-primary'}
              text="Log weight & add pices"
              onPress={handleSubmit(confirmStep)}
              textStyle={{fontSize: 14}}
            />
          </AnimatedView>
        </FormProvider>
      </View>
    );
  },
  (props, nextProps) => {
    return (
      props.weight === nextProps.weight &&
      props.onPress === nextProps.onPress &&
      props.onBack === nextProps.onBack &&
      props.onlyBodyWeight === nextProps.onlyBodyWeight
    );
  },
);
export default S2Weekly;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: scale(350),
    alignItems: 'center',
    justifyContent: 'center',
  },
  subdetailContainer: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    flex: 1,
    paddingTop: verticalScale(space_68),
  },
  weightBoxText: {
    paddingLeft: scale(space_12),
  },
  avoidingWork: {
    width: '80%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: verticalScale(space_32),
  },
  weightBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomSh: {
    flexDirection: 'row',
    alignContent: 'center',
    width: '50%',
    paddingTop: verticalScale(space_32),
  },
  footerStyle: {
    position: 'absolute',
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    bottom: verticalScale(space_32),
  },
  avoiding: {
    alignItems: 'center',
  },
});

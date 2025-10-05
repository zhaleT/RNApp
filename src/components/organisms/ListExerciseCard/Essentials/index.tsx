import {StyleSheet, Text, View} from 'react-native';
import React, {memo} from 'react';
import {ShortcutCard} from '~/components';
import {navigate} from '~/navigation/Methods';
import {CheckinSvg, HeartIcon, TimerSvg, BowlSvg} from '~/assets/icons';
import {useSelector} from 'react-redux';
import {Gstyles} from '~/style/Gstyles';
import {space_16, space_20} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';
import {RootState} from '~/store';

interface Props {
  stepsCount: number;
}

const EssentialsContent = memo(
  ({stepsCount}: Props) => {
    const onboardingDiet = useSelector(
      (state: RootState) => state?.onboardingDiet.value,
    );
    const userSetting = useSelector((state: RootState) => state?.user?.value);
    const dataDiet = useSelector((state: RootState) => state?.diet.value);
    let isAfterToday = true;
    // if (Array.isArray(dataDiet) && dataDiet.length > 0) {
    //   isAfterToday = compareTodayDate(dataDiet.slice()[0].day);
    // }

    return (
      <View>
        <Text style={[Gstyles.txt_20_bold_Gray_100, styles.headerTitle]}>
          Essentials:
        </Text>
        <View style={Gstyles.flexDirectionRow}>
          <View>
            <ShortcutCard
              onPress={() =>
                navigate('IntervalTimerStack', {
                  screen: 'IntervalTRoot',
                  params: {
                    screen: 'IntervalTScreen',
                  },
                })
              }
              text={'  Interval Timer'}>
              <TimerSvg />
            </ShortcutCard>
            <ShortcutCard
              onPress={() =>
                navigate('CardioStack', {
                  screen: 'CardioRoot',
                  params: {
                    screen: 'CardioStack',
                  },
                })
              }
              text={'  Cardio'}
              text2={
                stepsCount === 0 ||
                (userSetting.coacheId && userSetting.coacheId !== '')
                  ? ''
                  : stepsCount.toFixed(0).toString()
              }>
              <HeartIcon />
            </ShortcutCard>
          </View>
          <View>
            <ShortcutCard
              onPress={() => {
                navigate('WeeklyCheckinStack', {
                  screen: 'WeeklyChRoot',
                  params: {
                    screen: 'WeeklyChScreen',
                    params: {
                      onlyBodyWeight: false,
                    },
                  },
                });
              }}
              text={'  Weekly Check-in'}>
              <CheckinSvg size={'md'} />
            </ShortcutCard>
            <ShortcutCard
              onPress={() => {
                onboardingDiet.id &&
                dataDiet.length > 0 &&
                onboardingDiet.step === 'FinishOnBoardingDiet' &&
                isAfterToday
                  ? navigate('FoodStack', {
                      screen: 'DietRoot',
                      params: {
                        screen: 'DietScreen',
                      },
                    })
                  : navigate('DietStack', {
                      screen: 'OnBoardingScreenStep1',
                      params: {
                        showBack: true,
                      },
                    });
              }}
              text={'  Diet'}>
              <BowlSvg />
            </ShortcutCard>
          </View>
        </View>
      </View>
    );
  },
  (prevProps, nextProps) => {
    return prevProps.stepsCount === nextProps.stepsCount;
  },
);
export default EssentialsContent;

const styles = StyleSheet.create({
  headerTitle: {
    paddingTop: verticalScale(space_20),
    paddingLeft: scale(space_20),
    paddingBottom: verticalScale(space_16),
  },
});

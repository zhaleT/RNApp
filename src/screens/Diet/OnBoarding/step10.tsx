import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {memo} from 'react';
import {Colors} from '~/style';
import {
  CustomButton,
  HeaderComponent,
  ImageBackground,
  Timer,
} from '~/components';
import {CheckBoxSvg, CheckBoxNoSvg} from '~/assets/icons';
import {Gstyles} from '~/style/Gstyles';
import {
  headerSize,
  space_12,
  space_16,
  space_20,
  space_4,
  space_40,
  space_8,
} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';
import {useOnBoardingStep10} from '~/hooks/useOnBoarding';

const CardItem = memo(
  ({
    textTitle,
    changeValue,
    dayValues,
  }: {
    textTitle: string;
    changeValue: () => void;
    dayValues: string[];
  }) => {
    //   const valueRadio = goalIn == 1 ? goal : goalIn == 2 ? muUnit : sexIn;
    //   const disable = edit && goalIn == 1;

    return (
      <TouchableOpacity style={[styles.goalButtons]} onPress={changeValue}>
        <View style={styles.goalContainer}>
          {dayValues.find(p => p == textTitle) ? (
            <CheckBoxSvg />
          ) : (
            <CheckBoxNoSvg />
          )}
          <Text style={[Gstyles.txt_13_Gray_100, styles.goalButtonsText]}>
            {textTitle + ''}
          </Text>
        </View>
      </TouchableOpacity>
    );
  },
);

const Step10: React.FC<{}> = memo(() => {
  const {
    Event,
    updateEvent,
    onClick,
    checkDisabled,
    changeValue,
    notoficationTime,
    allDays,
  } = useOnBoardingStep10();
  return (
    <ImageBackground>
      <HeaderComponent
        isBack={true}
        namePage={'Onboarding questions'}
        sideBar={false}
      />
      <View style={styles.main}>
        <View style={styles.viewHeader}>
          <Text style={Gstyles.header_20_Green_100}>
            {'Choose times to weigh-in'}
          </Text>
          <Text style={[Gstyles.txt_10_Gray_100, styles.txt]}>
            To create your plan and make adjustments as you progress,
            <Text style={[Gstyles.txt_10_bold_Gray_100]}>
              we need two non-consecutive weigh-ins per week.
            </Text>
            You can weigh-in as often as you'd like but choose at least 2
            non-consecutive days below. Consistency is key! Weighting in after
            you have woken up and use the restroom is the best. Please set a
            notification time and we'll remind you.
          </Text>
        </View>
        <View style={styles.viewDays}>
          <View style={styles.viewContentDay}>
            {allDays.slice(0, 4).map((item: string, index: number) => {
              return (
                <CardItem
                  key={index}
                  textTitle={item}
                  changeValue={() => changeValue(item)}
                  dayValues={Event.dayValues}
                />
              );
            })}
          </View>
          <View style={styles.viewContentDay}>
            {allDays.slice(4, 7).map((item: string, index: number) => {
              return (
                <CardItem
                  key={index}
                  textTitle={item}
                  changeValue={() => changeValue(item)}
                  dayValues={Event.dayValues}
                />
              );
            })}
          </View>
        </View>
        <View style={[styles.viewContainer]}>
          <Text style={[Gstyles.txt_16_Gray_200]}>Set a notification</Text>
          <TouchableOpacity
            onPress={() =>
              updateEvent({
                showTime: true,
              })
            }>
            <Text style={[Gstyles.txt_16_Blue_600]}>
              {Event.time ? Event.time : 'Start Time'}
            </Text>
          </TouchableOpacity>
        </View>
        {Event.showTime ? (
          <View style={{width: '80%'}}>
            <Timer
              color={Colors.WHITE}
              time={Event.time}
              submite={(timeValue: string) => {
                updateEvent({
                  showTime: false,
                  time: timeValue,
                });
              }}
              cancel={() => {
                updateEvent({
                  showTime: false,
                  time: notoficationTime ? notoficationTime : 'Start Time',
                });
              }}
              isNotife={true}
            />
          </View>
        ) : (
          <View style={styles.viewBtn}>
            <CustomButton
              styleContainer={[styles.center]}
              type={checkDisabled ? 'medium-disabled' : 'medium-primary'}
              disabled={checkDisabled}
              text={'continue'}
              onPress={onClick}
            />
          </View>
        )}
      </View>
    </ImageBackground>
  );
});
export default Step10;
const styles = StyleSheet.create({
  main: {
    flex: 1,
    marginTop: verticalScale(headerSize),
    alignItems: 'center',
    width: '100%',
  },
  mainConatiner: {width: '100%', alignItems: 'center'},
  viewContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: verticalScale(space_8),
    paddingHorizontal: scale(space_16),
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewBtn: {
    position: 'absolute',
    bottom: verticalScale(space_40),
    right: scale(space_20),
  },
  goalButtonsText: {
    paddingLeft: scale(space_12),
  },
  goalButtons: {
    paddingHorizontal: scale(space_16),
    paddingVertical: verticalScale(space_16),
  },
  goalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  txt: {
    textAlign: 'justify',
    marginTop: verticalScale(space_4),
  },
  viewHeader: {
    alignItems: 'flex-start',
    paddingHorizontal: scale(space_20),
  },
  viewDays: {
    width: '100%',
    paddingHorizontal: scale(space_20),
    marginTop: verticalScale(space_16),
  },
  viewContentDay: {
    flexDirection: 'row',
    width: '100%',
  },
});

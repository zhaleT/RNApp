import {StyleSheet, Text, View, FlatList, TouchableOpacity} from 'react-native';
import React, {memo} from 'react';
import {
  GenericCard,
  CustomButton,
  AllPortion,
  DietCard,
  BlurViewHeader,
  HeaderComponent,
  ImageBackground,
} from '~/components';
import {scale, verticalScale} from '~/utils/styles';
import {Colors} from '~/style';
import {TimeToNumber} from '~/functions';
import {
  TimerSvg,
  FitnessWeightSvg,
  SleepSvg,
  BowlSvg,
  WalkSvg,
  PencilSvg,
} from '~/assets/icons';
import {navigate} from '~/navigation/Methods';
import {Gstyles} from '~/style/Gstyles';
import {
  headerSize,
  space_12,
  space_20,
  space_4,
  space_40,
  space_8,
} from '~/constants';
import {usePreviewDiet} from '~/hooks/useOnBoarding';

const ItemTotal = memo(
  ({textTitle, value}: {textTitle: string; value: string}) => {
    return (
      <View style={styles.alignItems}>
        <Text style={Gstyles.txt_13_Gray_500}>{textTitle}</Text>
        <Text style={Gstyles.txt_13_Gray_300}>{value}</Text>
      </View>
    );
  },
);
const ItemStepAndMeal = memo(
  ({
    onPress,
    title,
    isStep,
  }: {
    onPress: () => void;
    title: string;
    isStep: boolean;
  }) => {
    return (
      <TouchableOpacity onPress={onPress} style={styles.view}>
        <View style={Gstyles.flexDirectionRow}>
          {isStep ? <WalkSvg /> : <BowlSvg />}
          <View style={styles.viewTxt}>
            <Text
              style={[
                Gstyles.txt_13_bold_Green_100,
                !isStep && styles.headerTitleStep,
              ]}>
              {title}
            </Text>
          </View>
        </View>
        <PencilSvg />
      </TouchableOpacity>
    );
  },
);
const PreviewDie: React.FC<{}> = memo(() => {
  const {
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
  } = usePreviewDiet();
  const dataTotal = [
    {
      textTitle: 'Target',
      value:
        mu === '1'
          ? Math.round(parseFloat(targetWeight || '') / 2.2) + ' kg'
          : targetWeight + ' lb',
    },
    {
      textTitle: 'Start Date',
      value: `${dietStartDate?.split(',')[0]} ${dietStartDate?.split(',')[1]}`,
    },
    {
      textTitle: 'Duration',
      value: dietEndDate?.split('~')[1].split(')')[0] || '',
    },
    {
      textTitle: 'Diet Type',
      value:
        dietType === 0
          ? 'Fat Loss'
          : dietType === 1
          ? 'Maintenance'
          : 'Muscle Gain',
    },
  ];
  return (
    <ImageBackground>
      <View style={styles.header}>
        <HeaderComponent
          isBack={true}
          namePage={'Diet preview'}
          sideBar={false}
        />
        <View style={styles.mainHeader}>
          <View style={[styles.containerHeader]}>
            {dataTotal.map((item, index) => (
              <ItemTotal
                key={index}
                textTitle={item.textTitle}
                value={item.value}
              />
            ))}
          </View>
          <View style={styles.total}>
            <View style={styles.viewProtaion}>
              <AllPortion
                tP={Event.sumProtein}
                tF={Event.sumFat}
                tC={Event.sumCarbs}
                showValue={false}
                showCal={true}
              />
            </View>
            <FlatList
              data={allDays}
              horizontal
              contentContainerStyle={{
                marginVertical: verticalScale(space_20),
              }}
              renderItem={({item}: {item: any}) => {
                return (
                  <TouchableOpacity
                    key={Math.random() + ''}
                    onPress={() =>
                      updateEvent({
                        daySelected: item,
                      })
                    }
                    style={[
                      styles.itemDay,
                      {
                        backgroundColor:
                          Event.daySelected === item
                            ? Colors.GREEN_100
                            : Colors.GRAY_900,
                      },
                    ]}>
                    <Text
                      style={[
                        Gstyles.txt_16_Green_100,
                        {
                          color:
                            Event.daySelected === item
                              ? Colors.GRAY_1000
                              : Colors.GREEN_100,
                        },
                      ]}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
            <View style={styles.container}>
              <ItemStepAndMeal
                onPress={() => navigate('OnBoardingScreenStep7')}
                title={`${Event.activityDay} Steps`}
                isStep={true}
              />
              <ItemStepAndMeal
                onPress={() => navigate('OnBoardingScreenStep9')}
                title={`${Event.countMeal} Meals`}
                isStep={false}
              />
            </View>
          </View>
        </View>
      </View>
      <View style={{zIndex: 1}}>
        <FlatList
          onScroll={handleScroll}
          data={Event.listData}
          contentContainerStyle={styles.containerCard}
          renderItem={({item, index}: {item: any; index: number}) => {
            return (
              <>
                {index === 0 && (
                  <DietCard
                    key={Math.random() + ''}
                    title={'Wake up'}
                    svg={<TimerSvg />}
                    text={Event.wakeUpTime}
                  />
                )}
                <GenericCard
                  key={Math.random() + ''}
                  tP={item.proteinT}
                  tF={item.fatT}
                  tC={item.carbsT}
                  txt={item.time}
                  header={'Meal ' + (index + 1)}
                  onPress={() => {}}
                  showValue={false}
                  showInfo={true}
                  showCal={true}
                />
                {Event.workoutStartTime &&
                  TimeToNumber(Event.workoutStartTime) >=
                    TimeToNumber(item.time) &&
                  TimeToNumber(Event.workoutEndTime) <=
                    TimeToNumber(Event.listData[index + 1].time) && (
                    <View style={{marginTop: verticalScale(space_12)}}>
                      <DietCard
                        title={'Weight training'}
                        svg={<FitnessWeightSvg />}
                        text={
                          Event.workoutStartTime + ' - ' + Event.workoutEndTime
                        }
                      />
                    </View>
                  )}
                {Event.buzyStartTime &&
                  TimeToNumber(Event.buzyStartTime) >=
                    TimeToNumber(item.time) &&
                  TimeToNumber(Event.buzyEndTime) <=
                    TimeToNumber(Event.listData[index + 1].time) && (
                    <View style={{marginTop: verticalScale(space_12)}}>
                      <DietCard
                        title={'Busy'}
                        svg={<TimerSvg size="20" />}
                        text={Event.buzyStartTime + ' - ' + Event.buzyEndTime}
                      />
                    </View>
                  )}
                {index === Event.listData.length - 1 && (
                  <View style={{marginTop: verticalScale(space_12)}}>
                    <DietCard
                      title={'Sleep'}
                      svg={<SleepSvg />}
                      text={Event.sleepTime}
                    />
                  </View>
                )}
              </>
            );
          }}
        />
      </View>
      <View style={styles.viewBtn}>
        <CustomButton
          styleContainer={[styles.center]}
          type={'medium-primary'}
          text={'Start diet'}
          onPress={onClick}
        />
      </View>
      {isScroll && <BlurViewHeader height={330} />}
    </ImageBackground>
  );
});
export default PreviewDie;
const styles = StyleSheet.create({
  mainHeader: {
    marginTop: verticalScale(headerSize),
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleStep: {
    marginLeft: scale(space_8),
  },
  itemDay: {
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_8),
    marginHorizontal: scale(space_4),
    marginVertical: verticalScale(space_4),
    borderRadius: 7,
  },
  total: {
    width: '100%',
    marginTop: verticalScale(space_12),
    flexDirection: 'column',
    paddingHorizontal: scale(space_20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerCard: {
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
    paddingBottom: verticalScale(420),
    width: '100%',
    marginTop: verticalScale(320),
  },
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  containerHeader: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  view: {
    width: '48%',
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: Colors.GREEN_100,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(space_4),
    paddingHorizontal: scale(space_12),
    marginVertical: verticalScale(space_8),
  },
  viewTxt: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    top: verticalScale(2),
  },
  viewBtn: {
    position: 'absolute',
    bottom: verticalScale(space_40),
    right: scale(space_20),
    zIndex: 2,
  },
  header: {
    zIndex: 5,
    width: '100%',
    position: 'absolute',
    top: 0,
    height: verticalScale(300),
  },
  viewProtaion: {
    justifyContent: 'space-around',
    width: '100%',
  },
  alignItems: {
    alignItems: 'center',
  },
});

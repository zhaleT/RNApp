import {FlatList, Platform, StyleSheet, View} from 'react-native';
import React, {memo} from 'react';
import {scale, verticalScale} from '~/utils/styles';
import {navigate} from '~/navigation/Methods';
import {space_12, space_20} from '~/constants';
import {dietModel} from '~/store/diet/dietSlice';
import DietCard from '../DietCard';
import {FitnessWeightSvg, SleepSvg, TimerSvg} from '~/assets/icons';
import GenericCard from '~/components/atoms/GenericCard';
import {TimeToNumber} from '~/functions';

const RenderItem = memo(
  ({
    item,
    index,
    data,
    wakeUpTime,
    workoutStartTime,
    workoutEndTime,
    listData,
    sleepTime,
    busyStartTime,
    busyEndTime,
    mealPress,
  }: {
    item: any;
    index: number;
    data: dietModel[];
    wakeUpTime: string;
    workoutStartTime: string;
    workoutEndTime: string;
    listData: dietModel[];
    sleepTime: string;
    busyStartTime: string;
    busyEndTime: string;
    mealPress: (item: any, index: number) => void;
  }) => {
    const clickWarning = () => {
      const namePage = item.day?.split(',')[0];
      navigate('MoveMacroRoot', {
        screen: 'MoveMacroScreen',
        params: {
          items: data.filter(p => p.day === item.day && !p.isDelete),
          selectedMeal: item,
          name: namePage,
          isGoBack: true,
        },
      });
    };
    return (
      <>
        {index === 0 && (
          <DietCard title={'Wake up'} svg={<TimerSvg />} text={wakeUpTime} />
        )}
        <GenericCard
          vP={item?.protein || 0}
          tP={item?.proteinT}
          vF={item?.fat || 0}
          tF={item?.fatT}
          vC={item?.carbs || 0}
          tC={item?.carbsT}
          food={item?.food}
          header={`Meal ${index + 1}`}
          onPress={() => {
            // if (isUpdateWeeklyChekin()) {
            //   setShowUpdateWeeklychekin(true);
            // } else {
            //   mealPress(item, index);
            // }
            mealPress(item, index);
          }}
          txt={item.time}
          showWarning={true}
          clickWarning={clickWarning}
          /// disable for check hossien
          // disable={moment().format('ddd MMM DD, yyyy') != item.day}
          showFood={true}
          longPress={item?.food && item?.food.length > 1}
          showCal={true}
        />
        {workoutStartTime &&
          TimeToNumber(workoutStartTime) >= TimeToNumber(item.time) &&
          TimeToNumber(workoutEndTime) <=
            TimeToNumber(listData[index + 1].time) && (
            <View style={{marginTop: verticalScale(space_12)}}>
              <DietCard
                title={'Weight training'}
                svg={<FitnessWeightSvg />}
                text={workoutStartTime + ' - ' + workoutEndTime}
              />
            </View>
          )}
        {busyStartTime &&
          TimeToNumber(busyStartTime) >= TimeToNumber(item.time) &&
          TimeToNumber(busyEndTime) <=
            TimeToNumber(listData[index + 1].time) && (
            <View style={{marginTop: verticalScale(space_12)}}>
              <DietCard
                title={'Busy'}
                svg={<TimerSvg size="20" />}
                text={busyStartTime + ' - ' + busyEndTime}
              />
            </View>
          )}
        {index === listData.length - 1 && (
          <View style={{marginTop: verticalScale(space_12)}}>
            <DietCard title={'Sleep'} svg={<SleepSvg />} text={sleepTime} />
          </View>
        )}
      </>
    );
  },
);
interface Props {
  handleScroll: (event: any) => void;
  listData: dietModel[];
  wakeUpTime: string;
  workoutStartTime: string;
  workoutEndTime: string;
  sleepTime: string;
  busyStartTime: string;
  busyEndTime: string;
  showEditDiet: boolean;
  showAddCombo: boolean;
  data: dietModel[];
  mealPress: (item: any, index: number) => void;
}

const DietDayCard: React.FC<Props> = memo(props => {
  return (
    <FlatList
      onScroll={props.handleScroll}
      onScrollEndDrag={props.handleScroll}
      style={{flex: 1}}
      data={props.listData}
      contentContainerStyle={[
        styles.flatListView,
        !props.showEditDiet &&
          !props.showAddCombo && {
            marginTop:
              Platform.OS === 'android'
                ? verticalScale(150)
                : verticalScale(130),
          },
      ]}
      renderItem={({item, index}: {item: any; index: number}) => {
        return (
          <RenderItem
            item={item}
            index={index}
            data={props.data}
            wakeUpTime={props.wakeUpTime}
            workoutStartTime={props.workoutStartTime}
            workoutEndTime={props.workoutEndTime}
            listData={props.listData}
            sleepTime={props.sleepTime}
            busyStartTime={props.busyStartTime}
            busyEndTime={props.busyEndTime}
            mealPress={props.mealPress}
          />
        );
      }}
    />
  );
});
export default DietDayCard;
const styles = StyleSheet.create({
  flatListView: {
    paddingHorizontal: scale(space_20),
    paddingBottom: verticalScale(220),
    flexGrow: 1,
  },
});

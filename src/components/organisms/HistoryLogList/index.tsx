import {StyleSheet, Text, View, Platform} from 'react-native';
import React, {memo, useCallback} from 'react';
import {
  HistoryItemWorkout,
  ContainerCardMain,
  HistoryItemCardio,
  HeaderCard,
} from '~/components';
import {
  space_12,
  space_16,
  space_20,
  space_8,
  timeSelectMonk,
} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import FastImage from 'react-native-fast-image';
import {Colors} from '~/style';
import {
  HistoryLogListProps,
  ViewWorkoutInWeekProps,
  ViewWorkoutProps,
} from '~/types/workoutHistory';
import {getDatadb} from '~/services/sqllite/db';
import {table} from '~/services/supabase/tableName';
var RNFS = require('react-native-fs');

const ViewWorkout = memo(
  ({item, showDetails}: ViewWorkoutProps) => {
    return (
      <>
        {item.workout.map((itemWeek, index) => {
          return (
            <View
              key={`workout-${itemWeek.week}-${index}`}
              style={styles.contentWorkout}>
              <View style={styles.titleStyle}>
                {item.userMesocycleName && (
                  <Text style={[Gstyles.txt_13_bold_Green_100]}>
                    {index === 0
                      ? item.userMesocycleName?.length > 43
                        ? item.userMesocycleName?.substring(0, 43) + '...'
                        : item.userMesocycleName
                      : ''}
                  </Text>
                )}
                <Text style={[Gstyles.txt_13_Gray_400]}>
                  Week {itemWeek.week}
                </Text>
              </View>
              <ViewWorkoutInWeek
                items={itemWeek.userMesocycleDay}
                showDetails={showDetails}
              />
            </View>
          );
        })}
      </>
    );
  },
  (prevProps, nextProps) => {
    return prevProps.item === nextProps.item;
  },
);
const ViewWorkoutInWeek = memo(
  ({items, showDetails}: ViewWorkoutInWeekProps) => {
    const getImage = useCallback(async (name: string) => {
      const data = await getDatadb(
        `${table.equipments}`,
        `WHERE "name" = "${name}"`,
      );
      return {
        uri:
          (Platform.OS === 'ios' ? '' : 'file:') +
          `${RNFS.DocumentDirectoryPath}/sculp/${data[0].id}.webp`,
      };
    }, []);
    return (
      <>
        {items.map((itemKey, index) => {
          return (
            <View
              key={Math.random() + ''}
              style={index === 0 ? {} : {marginTop: verticalScale(space_12)}}>
              <ContainerCardMain onPress={() => showDetails(itemKey)}>
                <View style={Gstyles.contentCard}>
                  <HeaderCard
                    name={itemKey.userMesocycleDayName.split('/')[0]}
                    name1={`/ ${itemKey.userMesocycleDayName.split('/')[1]}`}
                    time={itemKey.date}
                  />
                  {itemKey.workouts &&
                    itemKey.workouts.map(itemW => {
                      return (
                        <View style={styles.main}>
                          <View key={Math.random()} style={styles.container}>
                            <Text
                              style={[
                                Gstyles.txt_13_Green_100,
                                styles.textAlignLeft,
                              ]}
                              key={Math.random() + ''}>
                              {itemW?.exerciseName}
                            </Text>
                            <Text
                              style={[
                                Gstyles.txt_16_Gray_100,
                                styles.textAlignRight,
                              ]}>
                              {itemW?.sets + ' sets'}
                            </Text>
                          </View>
                        </View>
                      );
                    })}
                  {itemKey.cardios && itemKey.cardios.length > 0 && (
                    <View style={styles.viewWorkout}>
                      {itemKey.cardios.map(i => {
                        return (
                          <View key={Math.random()} style={styles.cardioText}>
                            <View style={styles.viewImage}>
                              <FastImage
                                style={styles.imageStyle}
                                resizeMode="contain"
                                source={getImage(i.name || '')}
                              />
                              <View>
                                <Text
                                  style={[
                                    Gstyles.txt_16_Gray_200,
                                    styles.cardioDetailStyle,
                                  ]}>
                                  {i.name}
                                </Text>
                                <Text
                                  style={[
                                    Gstyles.txt_13_Gray_300,
                                    styles.timeSelect,
                                  ]}>
                                  {timeSelectMonk[i.timeSelect]}
                                </Text>
                              </View>
                            </View>
                            <View style={styles.cardioRender}>
                              <Text style={[Gstyles.txt_16_Green_100]}>
                                {i.minutes}
                              </Text>
                              <Text
                                style={[
                                  Gstyles.txt_16_Green_100,
                                  {marginLeft: scale(2)},
                                ]}>
                                {'Min'}
                              </Text>
                            </View>
                          </View>
                        );
                      })}
                    </View>
                  )}
                </View>
              </ContainerCardMain>
            </View>
          );
        })}
      </>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.items === nextProps.items &&
      prevProps.showDetails === nextProps.showDetails
    );
  },
);
const HistoryLogList: React.FC<HistoryLogListProps> = memo(
  ({item, showDetails}: HistoryLogListProps) => {
    return (
      <View key={Math.random() + ''}>
        <View style={[styles.mainCard]}>
          {item.workout !== undefined && item.workout.length > 0 && (
            <ViewWorkout item={item} showDetails={showDetails} />
          )}
          {/* {item.cardios !== undefined && item.cardios.length > 0 && (
            <View style={{marginTop: verticalScale(space_16)}}>
              {item.userMesocycleName && (
                <View key={Math.random() + ''} style={styles.content}>
                  <View style={styles.titleStyle}>
                    <Text style={[Gstyles.txt_13_bold_Green_100]}>
                      {item.userMesocycleName?.length > 43
                        ? item.userMesocycleName?.substring(0, 43) + '...'
                        : item.userMesocycleName}
                    </Text>
                  </View>
                </View>
              )}
              <HistoryItemCardio cardios={item.cardios} />
            </View>
          )} */}
        </View>
      </View>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.item === nextProps.item &&
      prevProps.showDetails === nextProps.showDetails
    );
  },
);
export default HistoryLogList;
const styles = StyleSheet.create({
  titleStyle: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginTop: verticalScale(space_12),
    height: verticalScale(space_20),
    marginBottom: verticalScale(space_8),
  },
  mainCard: {
    paddingHorizontal: scale(space_20),
  },
  cardioText: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: verticalScale(space_20),
  },
  imageStyle: {
    height: scale(50),
    width: scale(40),
  },
  cardioDetailStyle: {
    marginRight: scale(space_20),
    marginLeft: scale(space_8),
  },
  timeSelect: {
    marginRight: scale(space_20),
    marginLeft: scale(space_8),
    marginTop: verticalScale(3.5),
  },
  cardioRender: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  contentWorkout: {
    width: '100%',
    alignItems: 'flex-end',
    marginTop: verticalScale(space_20),
  },
  content: {
    width: '100%',
    alignItems: 'flex-end',
  },
  viewWorkout: {
    borderTopColor: Colors.GRAY_300,
    borderTopWidth: 0.5,
    paddingVertical: verticalScale(space_12),
    top: verticalScale(space_12),
  },
  viewImage: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  main: {
    width: '100%',
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: verticalScale(20),
  },
  textAlignLeft: {
    textAlign: 'left',
  },
  textAlignRight: {
    textAlign: 'right',
  },
});

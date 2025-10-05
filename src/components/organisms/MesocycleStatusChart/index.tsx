import {ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {Gstyles} from '~/style/Gstyles';
import {useSelector} from 'react-redux';
import {space_20, space_4, space_60} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';
import {Colors} from '~/style';
import {groupBy} from '~/functions';
import {getDatadb} from '~/services/sqllite/db';
import {table} from '~/services/supabase/tableName';

interface Props {
  activeUserMesocycle: any;
  activeUserMesocycleExercises: any;
}

export default function MesocycleStatusChart(props: Props) {
  const [dataGroup, setDataGroup] = useState([]);
  const [maxValueGroup, setMaxValueGroup] = useState(0);
  const [maxWeekData, setMaxWeekData] = useState(0);

  const userSetHistoryLogs = useSelector(
    (state: any) => state.userSetHistoryLogs.value,
  );
  const userMesocycle = useSelector((state: any) => state.userMesocycle.value);

  const getSets = async () => {
    const exercisesId = props.activeUserMesocycleExercises
      .filter(p => p.endTime)
      .map(p => p.id);
    let stes = [];
    if (userMesocycle.id == props.activeUserMesocycle.id) {
      stes = userSetHistoryLogs.filter(
        p =>
          exercisesId.includes(p.userMesocycleExercisesId) &&
          !p.isDelete &&
          p.endTime &&
          !p.skip,
      );
    } else {
      stes = await getDatadb(
        table.userSetHistoryLogs,
        `WHERE userMesocycleId = '${props.activeUserMesocycle.id}' AND isDelete = 0 AND endTime AND endTime!='' AND skip = 0`,
      );
    }
    if (stes.length == 0) return;
    let itemsSets = [];
    const getActiveUserMesocycleExercises =
      props.activeUserMesocycleExercises.filter(
        p => p.endTime != '' && p.endTime != null,
      );
    const getMaxWeek = Math.max.apply(
      Math,
      getActiveUserMesocycleExercises.map(function (o) {
        return o.week;
      }),
    );
    setMaxWeekData(getMaxWeek);
    const groupItems = groupBy(props.activeUserMesocycleExercises, 'group');
    const groupKeys = Object.keys(groupItems);
    groupKeys?.forEach(item => {
      const items = groupItems[item];
      const values = [...Array(getMaxWeek).keys()].map(item => {
        return {
          y: stes.filter(p =>
            items
              .filter(p => p.week == item + 1)
              .map(({id}) => {
                return id;
              })
              .includes(p.userMesocycleExercisesId),
          ).length,
        };
      });
      itemsSets = [
        ...itemsSets,
        {
          group: item,
          data: values,
        },
      ];
    });
    const maxVaye = getMaxY(itemsSets);
    const minVaye = getMinY(itemsSets);
    setMaxValueGroup(maxVaye);
    const finiallItemSets = itemsSets.map(item => {
      return {
        ...item,
        colors: item.data.map(itemY =>
          getColorForValue(itemY.y, minVaye, maxVaye),
        ),
      };
    });
    setDataGroup(finiallItemSets);
  };
  React.useEffect(() => {
    getSets();
  }, [props]);
  const getMaxY = dataArray => {
    let max = 0;
    dataArray?.forEach(group => {
      group.data?.forEach(item => {
        if (item.y > max) {
          max = item.y;
        }
      });
    });
    return max;
  };
  const getMinY = dataArray => {
    let min = 0;
    dataArray?.forEach(group => {
      group.data?.forEach(item => {
        if (item.y < min) {
          min = item.y;
        }
      });
    });
    return min;
  };
  const getColorForValue = (value, axisMinimum, axisMaximum) => {
    const ratio = (value - axisMinimum) / (axisMaximum - axisMinimum);
    const alpha = Math.min(Math.max(ratio, 0.2), 1.0); // Ensure alpha is between 0.2 and 1.0
    return `rgba(130, 130, 130, ${alpha})`;
  };
  const calculateHeight = multiplier => {
    const maxMultiplier = maxValueGroup; // Maximum multiplier that translates to 100%
    const cappedMultiplier = Math.min(multiplier, maxMultiplier);
    return `${(cappedMultiplier / maxMultiplier) * 100}%`;
  };
  if (
    dataGroup.length > 0 &&
    props.activeUserMesocycleExercises &&
    props.activeUserMesocycleExercises.length > 0 &&
    props.activeUserMesocycle &&
    maxWeekData > 0
  ) {
    return (
      <>
        <View style={styles.viewWeek}>
          <Text style={Gstyles.txt_13_Gray_400}> avg sets</Text>

          <View style={styles.viewChart}>
            {[...Array(maxWeekData).keys()].map(item => {
              const titile =
                item == parseInt(props.activeUserMesocycle.weekReload)
                  ? 'DL'
                  : 'Wk ' + (item + 1);

              return (
                <View
                  key={Math.random() + ''}
                  style={[
                    styles.content,
                    {
                      width: `${75 / maxWeekData}%`,
                    },
                  ]}>
                  <Text style={[Gstyles.txt_14_Gray_100]}>{titile}</Text>
                </View>
              );
            })}
          </View>
        </View>
        <View style={styles.main}>
          <ScrollView
            scrollEnabled
            showsVerticalScrollIndicator={true}
            persistentScrollbar={true}>
            {dataGroup.map((item, index) => {
              return (
                <View
                  key={Math.random() + ''}
                  style={[
                    styles.viewMainChart,
                    item == dataGroup[dataGroup.length - 1]
                      ? {borderBottomWidth: 0}
                      : {},
                  ]}>
                  <View style={styles.viewAVG}>
                    <Text style={Gstyles.txt_16_Gray_100}>{item.group}</Text>
                    <View style={styles.textAvg}>
                      <Text style={Gstyles.txt_14_Gray_100}>
                        {item.data.find(p => p.y != 0)
                          ? (
                              item.data
                                .map(p => {
                                  return p.y;
                                })
                                .reduce((partialSum, a) => partialSum + a, 0) /
                              item.data.filter(p => p.y != 0).length
                            ).toFixed(2)
                          : 0}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.viewChart}>
                    {[...Array(maxWeekData).keys()].map(itemGroup => {
                      return (
                        <View
                          key={Math.random() + ''}
                          style={[
                            styles.content,
                            {
                              width: `${75 / maxWeekData}%`,

                              backgroundColor:
                                item.data[itemGroup].y > 0
                                  ? item.colors[itemGroup]
                                  : Colors.GRAY_1100,
                            },
                            item.data[itemGroup].y > 0
                              ? {
                                  height: calculateHeight(
                                    item.data[itemGroup].y,
                                  ),
                                }
                              : {
                                  height: `${100 / 2}%`,
                                },
                          ]}>
                          {item.data[itemGroup].y != 0 ? (
                            <Text
                              style={[
                                Gstyles.txt_13_Gray_100,
                                {position: 'absolute'},
                              ]}>
                              {item.data[itemGroup].y}
                            </Text>
                          ) : null}
                        </View>
                      );
                    })}
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </View>
      </>
    );
  } else {
    return (
      <>
        <View style={styles.viewWeek}>
          <View style={styles.viewChart}>
            {[
              ...Array(parseInt(props.activeUserMesocycle.weekReload)).keys(),
            ].map(item => {
              const titile =
                item == parseInt(props.activeUserMesocycle.weekReload) - 1
                  ? 'DL'
                  : 'Wk ' + (item + 1);

              return (
                <View
                  key={Math.random() + ''}
                  style={[
                    styles.content,
                    {
                      width: `${
                        75 / parseInt(props.activeUserMesocycle.weekReload)
                      }%`,
                    },
                  ]}>
                  <Text style={Gstyles.txt_14_Gray_100}>{titile}</Text>
                </View>
              );
            })}
          </View>
        </View>
        <View style={{marginTop: verticalScale(space_20)}}>
          <Text style={Gstyles.txt_14_Gray_100}>No workouts finished</Text>
          <Text
            style={[
              Gstyles.txt_14_Gray_100,
              {marginTop: verticalScale(space_4)},
            ]}>
            when you finish a workout, muscle group stats will appear hear
          </Text>
        </View>
      </>
    );
  }
}
const styles = StyleSheet.create({
  main: {
    width: '100%',
    maxHeight: 500,
  },
  viewChart: {
    width: '70%',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  viewMainChart: {
    width: '100%',
    flexDirection: 'row',
    height: verticalScale(space_60),
    alignItems: 'flex-end',
    borderBottomColor: Colors.GRAY_500,
    borderBottomWidth: 0.2,
    paddingBottom: verticalScale(space_4),
    marginVertical: verticalScale(space_4),
    justifyContent: 'flex-end',
  },
  viewAVG: {
    width: '30%',
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: scale(space_4),
    maxWidth: '20%',
  },
  textAvg: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    marginTop: verticalScale(space_4),
  },
  viewWeek: {
    width: '100%',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    borderBottomColor: Colors.GRAY_500,
    borderBottomWidth: 0.2,
    paddingBottom: verticalScale(space_4),
    marginBottom: verticalScale(space_4),
    flexDirection: 'row',
  },
});

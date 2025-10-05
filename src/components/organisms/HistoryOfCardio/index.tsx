import React, {useCallback, useEffect, useState} from 'react';
import {View, StyleSheet, Platform, Text} from 'react-native';
import {useSelector} from 'react-redux';
import moment from 'moment';
import {scale, verticalScale} from '~/utils/styles';
import {HistoryLog} from '~/components';
import FastImage from 'react-native-fast-image';
import {
  cardioEmp,
  heightSize,
  space_20,
  space_24,
  space_32,
  space_4,
  space_60,
  space_80,
} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {Image} from 'react-native';
import {HeartIcon} from '~/assets/icons';
import {getDatadb} from '~/services/sqllite/db';
import {table} from '~/services/supabase/tableName';
import {RootState} from '~/store';
import {Exercise} from '~/types/setsAndReps';
var RNFS = require('react-native-fs');

const HistoryOfCardio: React.FC<{}> = React.memo(() => {
  const [filteredData, setFilteredData] = useState<Exercise[]>([]);
  const cardioLogs = useSelector(
    (state: RootState) => state?.userCardioHistoryLogs?.value,
  );
  const reversedList = cardioLogs ? [...cardioLogs]?.reverse() : cardioLogs;
  const handleData = useCallback(async () => {
    const data = await getDatadb(
      `${table.Exercises_All}`,
      'WHERE "targetMuscleGroup" = "Cardio"',
    );
    if (Array.isArray(data)) {
      setFilteredData(data);
    }
  }, []);
  useEffect(() => {
    if (filteredData?.length > 0) {
      return;
    }
    handleData();
  }, [filteredData?.length, handleData]);
  const getImage = useCallback(
    (nameIn: string) => {
      const cardioItem = filteredData?.find(p => p.name === nameIn);
      return {
        uri:
          (Platform.OS === 'ios' ? '' : 'file:') +
          `${RNFS.DocumentDirectoryPath}/sculp/${cardioItem?.equipmentId}.webp`,
      };
    },
    [filteredData],
  );
  return (
    <View style={styles.container}>
      {reversedList.length === 0 ? (
        <View style={styles.center}>
          <FastImage
            style={styles.imageStyle}
            resizeMode={FastImage.resizeMode.contain}
            source={cardioEmp}
          />
          <Text style={[Gstyles.txt_20_bold_Gray_100, styles.titleEmp]}>
            No Cardio Logged
          </Text>
          <Text
            style={[Gstyles.txt_20_Gray_100, styles.subTitleEmp]}
            numberOfLines={2}>
            When you log a cardio session it will show up here.
          </Text>
        </View>
      ) : (
        <>
          {reversedList?.map(cardio => {
            const TimeForm = moment(cardio.endTime).format('MMM/DD/’YY');

            return (
              <View
                key={Math.random() + '-'}
                style={{
                  paddingHorizontal: scale(space_24),
                }}>
                <HistoryLog
                  timeMin={cardio?.minutes}
                  name={cardio?.name}
                  iconSource={
                    cardio?.name === 'Steps' ? (
                      <View style={styles.imageStyle1}>
                        <HeartIcon width={'40'} height={'38'} />
                      </View>
                    ) : (
                      <Image
                        style={styles.imageStyle1}
                        resizeMode="contain"
                        source={getImage(cardio.name || '')}
                      />
                    )
                  }
                  time={TimeForm}
                  timeSelect={cardio?.timeSelect}
                />
              </View>
            );
          })}
        </>
      )}
    </View>
  );
});
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
    paddingBottom: verticalScale(heightSize + space_80),
    paddingTop: verticalScale(space_32),
  },
  center: {
    alignItems: 'center',
  },
  imageStyle: {
    height: scale(301),
    width: scale(301),
    alignItems: 'center',
    borderRadius: 40,
  },
  titleEmp: {
    paddingTop: verticalScale(space_60),
    textAlign: 'center',
  },
  subTitleEmp: {
    paddingHorizontal: scale(space_60),
    textAlign: 'center',
    paddingTop: verticalScale(space_20),
  },
  imageStyle1: {
    height: verticalScale(108),
    width: scale(space_80),
    borderRadius: 10,
    paddingHorizontal: scale(space_4),
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default HistoryOfCardio;

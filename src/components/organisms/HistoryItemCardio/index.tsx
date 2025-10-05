import {StyleSheet, Text, View, Platform} from 'react-native';
import React, {memo, useCallback} from 'react';
import {ContainerCardMain, HeaderCard} from '~/components';
import FastImage from 'react-native-fast-image';
import {space_20, space_8, timeSelectMonk} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';
import {Gstyles} from '~/style/Gstyles';
import {FlatList} from 'react-native';
import {Cardio} from '~/types/workoutHistory';

var RNFS = require('react-native-fs');

const HistoryItemCardio: React.FC<{cardios: Cardio[]}> = memo(
  ({cardios}) => {
    const getImage = useCallback((equipmentId: number) => {
      return {
        uri:
          (Platform.OS === 'ios' ? '' : 'file:') +
          `${RNFS.DocumentDirectoryPath}/sculp/${equipmentId}.webp`,
      };
    }, []);
    return (
      <FlatList
        data={cardios}
        contentContainerStyle={{}}
        renderItem={({item}) => {
          return (
            <View>
              <ContainerCardMain disable={true}>
                <View style={[Gstyles.contentCard]}>
                  <HeaderCard name={'Cardio'} time={item?.date} />
                  {item.data.map((i, index) => {
                    return (
                      <View
                        key={Math.random()}
                        style={[
                          styles.cardioText,
                          index !== 0 && {paddingTop: verticalScale(space_20)},
                        ]}>
                        <View style={styles.viewImage}>
                          <FastImage
                            style={styles.imageStyle}
                            resizeMode={FastImage.resizeMode.contain}
                            source={getImage(i.equipmentId)}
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
              </ContainerCardMain>
            </View>
          );
        }}
      />
    );
  },
  (prevProps, nextProps) => {
    return prevProps === nextProps;
  },
);
export default HistoryItemCardio;
const styles = StyleSheet.create({
  subContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardioRender: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-end',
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
  cardioText: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  imageStyle: {
    height: scale(50),
    width: scale(40),
  },
  viewImage: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

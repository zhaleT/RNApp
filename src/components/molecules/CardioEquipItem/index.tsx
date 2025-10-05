import React, {useCallback} from 'react';
import {
  View,
  StyleSheet,
  Text,
  Platform,
  TouchableWithoutFeedback,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import {Colors} from '~/style';
import {BackgrandCardioSvg} from '~/assets/icons';
import {scale, verticalScale} from '~/utils/styles';
import {Gstyles} from '~/style/Gstyles';
import {space_20, space_4, space_68, space_8} from '~/constants';
import {Exercise} from '~/types/setsAndReps';

var RNFS = require('react-native-fs');

export interface CardioEquipItemProps {
  item: Exercise;
  selected?: Exercise | null;
  onPress: (item: Exercise | null) => void;
}
const CardioEquipItem: React.FC<CardioEquipItemProps> = React.memo(
  ({item, selected, onPress}: CardioEquipItemProps) => {
    const getImage = useCallback((equipmentId: number) => {
      return {
        uri:
          (Platform.OS === 'ios' ? '' : 'file:') +
          `${RNFS.DocumentDirectoryPath}/sculp/${equipmentId}.webp`,
      };
    }, []);
    return (
      <TouchableWithoutFeedback
        key={Math.random() + ''}
        onPress={() => {
          if (selected?.id === item.id) {
            onPress(null);
          } else {
            onPress(item);
          }
        }}>
        <View
          style={[
            styles.center,
            selected?.id === item.id
              ? {paddingTop: 0}
              : {paddingTop: verticalScale(space_20)},
          ]}>
          <FastImage
            resizeMode={FastImage.resizeMode.contain}
            style={[styles.imageStyle]}
            source={getImage(item.equipmentId)}
          />
          <View
            style={
              selected?.id === item.id
                ? styles.backgrandCardioSvg
                : {display: 'none'}
            }>
            <BackgrandCardioSvg />
          </View>

          <Text
            style={[
              Gstyles.txt_16_bold_Gray_100,
              styles.equipText,
              selected?.id === item?.id
                ? {color: Colors.PURPLE_100}
                : {color: Colors.GRAY_400},
            ]}>
            {item.name}
          </Text>
        </View>
      </TouchableWithoutFeedback>
    );
  },
  (prevProps, nextProps) =>
    prevProps.selected === nextProps.selected &&
    prevProps.onPress === nextProps.onPress &&
    prevProps.item === nextProps.item,
);

export default CardioEquipItem;

const styles = StyleSheet.create({
  equipText: {
    marginVertical: verticalScale(space_20),
  },
  imageStyle: {
    height: verticalScale(117),
    width: scale(120),
    justifyContent: 'center',
    alignContent: 'center',
    borderRadius: 10,
    zIndex: 5,
  },
  backgrandCardioSvg: {
    position: 'absolute',
    left: scale(space_8),
    right: 0,
    borderRadius: 100,
    width: scale(150),
    height: verticalScale(300),
    top: verticalScale(space_68),
    zIndex: 1,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: scale(space_4),
    marginVertical: verticalScale(space_4),
  },
});

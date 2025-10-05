import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import {MinusSvg, SumSvg, WarningSvg} from '~/assets/icons';
import {space_28, space_36, space_4, space_48} from '~/constants';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';

function MealPortion({
  type = 'proteins',
  value = 0,
  total = 1,
  singleValue = false,
  editable = false,
  onPClick = () => {},
  onMClick = () => {},
  totalOff = false,
  showValue = true,
  singleV = false,
  showWarning = false,
  emptyView = false,
  clickWarning = () => {},
  showCal = false,
}: {
  type?: string;
  value?: number;
  total?: number;
  singleValue?: boolean;
  editable?: boolean;
  onPClick?: () => void;
  onMClick?: () => void;
  totalOff?: boolean;
  showValue?: boolean;
  singleV?: boolean;
  showWarning?: boolean;
  emptyView?: boolean;
  clickWarning?: () => void;
  showCal?: boolean;
}) {
  const totalT = totalOff ? value : total;

  const percent = singleValue ? 100 : (value / totalT) * 100 || 0;
  const letter =
    showCal && type == 'caleris'
      ? 'K'
      : type == 'proteins'
      ? 'P'
      : type == 'carbs'
      ? 'C'
      : 'F';
  const showV = showValue
    ? editable || totalOff || singleV
      ? value
      : (value ? value : 0) + ' / ' + totalT + ''
    : totalT;
  return (
    <View
      style={[
        {
          width: showCal ? '23%' : '30%',
          marginHorizontal: scale(space_4),
        },
      ]}>
      <View style={[styles.abs]}>
        <Text style={[Gstyles.txt_12_Blue_100]}>{letter}</Text>
        <Text style={[Gstyles.txt_10_Blue_100]}>
          {singleValue ? value || '0' : showV}
        </Text>
        <View>
          {showWarning &&
            (!showValue ||
              (percent > 100 && (
                <TouchableOpacity onPress={clickWarning}>
                  <WarningSvg size={15} />
                </TouchableOpacity>
              )))}
        </View>
      </View>
      <View style={[styles.main]}>
        {(percent != 0 || !showValue) && (
          <>
            <View
              style={[
                percent >= 100 || !showValue ? {} : styles.portion,
                {
                  width: !showValue || percent >= 100 ? '100%' : `${percent}%`,
                },
              ]}>
              <View
                style={[
                  styles.cont,
                  !emptyView && {
                    backgroundColor:
                      type == 'caleris'
                        ? Colors.YELLOW_400
                        : type == 'proteins'
                        ? Colors.BLUE_800
                        : type == 'fats'
                        ? Colors.PURPLE_800
                        : Colors.RED_700,
                  },
                  percent == 100 || !showValue ? styles.all : {},
                ]}></View>
            </View>
          </>
        )}
      </View>
      {editable && (
        <View
          style={{
            flexDirection: 'row',
            // width: '100%',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Pressable
            style={({pressed}) => [
              {
                height: verticalScale(space_28),
                width: scale(space_48),
                alignItems: 'flex-start',
                justifyContent: 'flex-end',
                opacity: pressed ? 0.7 : 1, // افکت فشردن
              },
            ]}
            onPress={onMClick}>
            <MinusSvg type={type} />
          </Pressable>
          <Pressable
            style={({pressed}) => [
              {
                height: verticalScale(space_28),
                width: scale(space_48),
                alignItems: 'flex-end',
                justifyContent: 'flex-end',
                opacity: pressed ? 0.7 : 1, // افکت فشردن
              },
            ]}
            onPress={onPClick}>
            <SumSvg type={type} />
          </Pressable>
        </View>
      )}
    </View>
  );
}

export default React.memo(MealPortion);

const styles = StyleSheet.create({
  main: {
    borderRadius: 5,
    backgroundColor: Colors.GRAY_800,
    height: verticalScale(6),
  },
  abs: {
    paddingVertical: verticalScale(space_4),
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  absItem: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'red',
  },
  portion: {
    height: '100%',
  },
  cont: {
    height: '100%',
    borderRadius: 5,
  },
  all: {
    height: '100%',
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
    borderRightWidth: 0,
  },
  minS: {
    height: verticalScale(space_36),
    width: scale(space_48),
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
    // backgroundColor: 'red',
  },
  sumS: {
    height: verticalScale(space_36),
    width: scale(space_48),
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    // backgroundColor: 'blue',
  },
  viewWarning: {},
});

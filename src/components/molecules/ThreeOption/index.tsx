import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React from 'react';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {space_40, space_8} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';

interface Props {
  plan: number;
  setPlan: any;
  items: any;
  width?: string;
  height?: string;
  marginTop?: number;
}
export default function ThreeOption(props: Props) {
  return (
    <View
      style={[
        styles.container,
        props.marginTop && {marginTop: props.marginTop},
      ]}>
      {props.items.map((item, index) => {
        return (
          <TouchableOpacity
            key={Math.random() + ''}
            onPress={() => props.setPlan(index)}
            style={
              props.plan == index
                ? [
                    styles.viewPlansSelected,
                    props.width && {width: props.width},
                    props.height && {height: props.height},
                  ]
                : [styles.viewPlansItem, props.width && {width: props.width}]
            }>
            <Text
              style={[
                Gstyles.txt_13_Green_100,
                styles.txtPlansItem,
                props.plan == index && {color: Colors.GRAY_1000},
              ]}>
              {item}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.GRAY_900,
    borderRadius: 4,
    flexDirection: 'row',
    marginTop: verticalScale(space_40),
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  viewPlansSelected: {
    backgroundColor: Colors.GREEN_100,
    borderRadius: 7,
    marginHorizontal: scale(space_8),
    marginVertical: verticalScale(space_8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewPlansItem: {
    marginHorizontal: scale(space_8),
    marginVertical: verticalScale(space_8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  txtPlansItem: {
    paddingVertical: verticalScale(space_8),
    paddingHorizontal: scale(space_8),
  },
});

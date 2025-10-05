import React, {useState, useRef} from 'react';
import {View, TouchableOpacity, Animated, StyleSheet, Text} from 'react-native';
import {PlusSvg} from '~/assets/icons';
import {Gstyles} from '~/style/Gstyles';
import {Colors} from '~/style';
import {scale, verticalScale} from '~/utils/styles';
import {space_20, space_56} from '~/constants';

export default function PlusFab({
  onPress,
  bott = false,
}: {
  onPress: () => void;
  bott?: boolean;
}) {
  const scaleValue = useRef(new Animated.Value(0)).current;
  const onButtonClicked = () => {
    setTimeout(() => {
      onPress();
    }, 100);
    Animated.timing(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
      duration: 300,
    }).start(() => {});
  };
  const scaleValueInterpolation = scaleValue.interpolate({
    inputRange: [0, 0.25, 1],
    outputRange: [1, 20, 30],
  });

  return (
    <>
      <View style={Gstyles.shadowL2T1}>
        <View style={Gstyles.shadowL1T1}>
          <Animated.View
            style={[
              styles.container,
              {
                transform: [{scale: scaleValueInterpolation}],
              },
              {
                bottom: verticalScale(bott ? 97 : 20),
              },
            ]}
          />
          <TouchableOpacity
            style={[
              styles.container,
              {
                bottom: verticalScale(bott ? 97 : 20),
              },
            ]}
            onPress={onButtonClicked}>
            <PlusSvg />
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.GREEN_100,
    width: scale(space_56),
    height: scale(space_56),
    borderRadius: 100,
    position: 'absolute',
    right: scale(space_20),
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    zIndex: 1,
    elevation: 1,
  },
});

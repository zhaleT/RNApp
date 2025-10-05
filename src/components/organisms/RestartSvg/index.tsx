import {StyleSheet, TouchableWithoutFeedback, View} from 'react-native';
import React, {useState} from 'react';
import {Gstyles} from '~/style/Gstyles';
import {PlaySvg} from '~/assets/icons';
import {Colors} from '~/style';

export default function index({
  disable,
  onPress,
}: {
  disable: boolean;
  onPress: () => void;
}) {
  const [onClick, setOnClick] = useState(false);
  return (
    <View
      style={[
        !onClick && !disable && [Gstyles.shadowL2T1, styles.countDownCounter],
      ]}>
      <TouchableWithoutFeedback
        onPressIn={() => setOnClick(true)}
        onPressOut={() => setOnClick(false)}
        onPress={() => !disable && onPress()}>
        <View
          style={[
            !onClick &&
              !disable && [Gstyles.shadowL1T1, styles.countDownCounter],
          ]}>
          <PlaySvg
            color={
              disable
                ? Colors.GRAY_500
                : !onClick
                ? Colors.GREEN_500
                : Colors.GREEN_600
            }
          />
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
}

const styles = StyleSheet.create({
  countDownCounter: {
    borderRadius: 100,
  },
});

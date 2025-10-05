import {StyleSheet, TouchableWithoutFeedback, View} from 'react-native';
import React, {useState} from 'react';
import {Gstyles} from '~/style/Gstyles';
import {PlaySvg, StopSvg} from '~/assets/icons';
import {Colors} from '~/style';

export default function index({
  onPress,
  play,
}: {
  onPress: () => void;
  play: boolean;
}) {
  const [onClick, setOnClick] = useState(false);
  return (
    <View style={[!onClick && [Gstyles.shadowL2T1, styles.countDownCounter]]}>
      <TouchableWithoutFeedback
        onPressIn={() => setOnClick(true)}
        onPressOut={() => setOnClick(false)}
        onPress={onPress}>
        <View
          style={[!onClick && [Gstyles.shadowL1T1, styles.countDownCounter]]}>
          {play ? (
            <PlaySvg color={!onClick ? Colors.GREEN_500 : Colors.GREEN_600} />
          ) : (
            <StopSvg color={!onClick ? Colors.RED_700 : Colors.RED_800} />
          )}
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

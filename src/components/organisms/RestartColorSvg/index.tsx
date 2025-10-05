import {StyleSheet, TouchableWithoutFeedback, View} from 'react-native';
import React, {useState} from 'react';
import {Gstyles} from '~/style/Gstyles';
import {RestartColorSvg, RestartSvg} from '~/assets/icons';
import {Colors} from '~/style';

export default function index({
  onPress,
  paused,
  sync,
}: {
  onPress: () => void;
  paused: boolean;
  sync: boolean;
}) {
  const [onClick, setOnClick] = useState(false);
  return (
    <View style={[!onClick && [Gstyles.shadowL2T1, styles.countDownCounter]]}>
      <TouchableWithoutFeedback
        disabled={!paused && sync}
        onPressIn={() => setOnClick(true)}
        onPressOut={() => setOnClick(false)}
        onPress={onPress}>
        <View
          style={[!onClick && [Gstyles.shadowL1T1, styles.countDownCounter]]}>
          {paused || !sync ? (
            <RestartColorSvg
              color={onClick ? Colors.YELLOW_1000 : Colors.YELLOW_900}
            />
          ) : (
            <RestartSvg color={onClick ? Colors.GRAY_900 : Colors.GRAY_800} />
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

import {StyleSheet, TouchableWithoutFeedback, View} from 'react-native';
import React, {useState} from 'react';
import {Gstyles} from '~/style/Gstyles';
import {PauseSvg} from '~/assets/icons';
import {Colors} from '~/style';

export default function index({
  onLongPress,
  paused,
  sync,
}: {
  onLongPress: () => void;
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
        onLongPress={onLongPress}>
        <View
          style={[!onClick && [Gstyles.shadowL1T1, styles.countDownCounter]]}>
          <PauseSvg
            color={
              paused || !sync
                ? onClick
                  ? Colors.RED_1000
                  : Colors.RED_900
                : onClick
                ? Colors.GRAY_900
                : Colors.GRAY_800
            }
            colorContent={paused || !sync ? Colors.RED_500 : Colors.GRAY_500}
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

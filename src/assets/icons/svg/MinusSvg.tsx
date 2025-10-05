import * as React from 'react';
import Svg, {Path, Circle} from 'react-native-svg';
import {Colors} from '~/style';

export default function MinusSvg({type = 'carbs'}: {type?: string}) {
  const colorF =
    type == 'proteins'
      ? Colors.BLUE_800
      : type == 'fats'
      ? Colors.PURPLE_800
      : Colors.RED_700;
  return (
    <Svg width="17" height="17" viewBox="0 0 17 17" fill="none">
      <Circle cx="8.5" cy="8" r="8" fill={colorF} />
      <Path
        d="M11.3447 7.27146L11.347 8.16845L5.15905 8.18452L5.15672 7.28752L11.3447 7.27146Z"
        fill="white"
      />
    </Svg>
  );
}

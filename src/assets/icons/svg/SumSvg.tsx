import * as React from 'react';
import Svg, {Path, Circle} from 'react-native-svg';
import {Colors} from '~/style';

export default function SumSvg({type = 'carbs'}: {type?: string}) {
  const colorF =
    type == 'proteins'
      ? Colors.BLUE_800
      : type == 'fats'
      ? Colors.PURPLE_800
      : Colors.RED_700;
  return (
    <Svg width="17" height="17" viewBox="0 0 17 17" fill="none">
      <Circle cx="8.5" cy="9" r="8" fill={colorF} />
      <Path
        d="M8.269 11.713V9.256H5.942V8.164H8.269V5.707H9.4V8.164H11.727V9.256H9.4V11.713H8.269Z"
        fill="white"
      />
    </Svg>
  );
}

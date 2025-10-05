import * as React from 'react';
import Svg, {Rect} from 'react-native-svg';
import {Colors} from '~/style';

export default function RadioBtnSvg({
  color,
  size,
}: {
  color?: boolean;
  size?: string;
}) {
  return (
    <Svg
      x="0px"
      y="0px"
      viewBox="0 0 19 18"
      fill="none"
      width={'19'}
      height={'18'}>
      <Rect
        x="1"
        y="0.5"
        width={size ?? '17'}
        height={size ?? '17'}
        rx="8.5"
        stroke={color ? Colors.GRAY_500 : '#848C94'}
      />
    </Svg>
  );
}

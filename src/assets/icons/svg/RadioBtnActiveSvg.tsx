import * as React from 'react';
import Svg, {Circle, Rect} from 'react-native-svg';

export default function RadioBtnActiveSvg({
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
        rx={'8.5'}
        stroke={color ? '#9DB5B5' : '#004040'}
      />
      <Circle
        cx={size ? (Number(size) / 2 + 1).toString() : '9.5'}
        cy={
          size
            ? Number((Number(size) / 2 + 1).toString().split('.')[0]).toString()
            : '9'
        }
        r={'5'}
        fill={color ? '#9DB5B5' : '#004040'}
      />
    </Svg>
  );
}

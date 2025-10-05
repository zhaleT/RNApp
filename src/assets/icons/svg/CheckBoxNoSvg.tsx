import * as React from 'react';
import Svg, {Rect} from 'react-native-svg';

export default function CheckBoxNoSvg({
  size,
  color,
  colorBorder,
}: {
  size?: string;
  color?: string;
  colorBorder?: string;
}) {
  return (
    <Svg
      width={size ? size : '24'}
      height={size ? size : '24'}
      viewBox="0 0 24 24"
      fill="none">
      <Rect
        x="0.5"
        y="0.5"
        width="23"
        height="23"
        rx="3.5"
        fill={color ? color : 'white'}
      />
      <Rect
        x="0.5"
        y="0.5"
        width="23"
        height="23"
        rx="3.5"
        stroke={colorBorder ? colorBorder : '#CCD1D7'}
      />
    </Svg>
  );
}


import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
import {Colors} from '~/style';

export default function RemoveSvg({
  colorWhite,
  size,
  color,
}: {
  colorWhite?: boolean;
  size?: string;
  color?: boolean;
}) {
  const scale = size || '24';
  return (
    <Svg width={scale} height={scale} viewBox="0 0 24 24" fill="none">
      <Path
        d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z"
        fill={colorWhite ? 'white' : color ? Colors.RED_500 : '#484F56'}
      />
    </Svg>
  );
}

import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

export default function ReloadSvg({
  size,
  color,
}: {
  size?: string;
  color?: string;
}) {
  const colorFill = color ? color : 'black';
  return (
    <Svg
      width={size ? size : '16'}
      height={size ? size : '16'}
      viewBox="0 0 16 16"
      fill="none">
      <Path
        d="M10.6946 9.27393L9.40726 10.5612C8.59125 11.3773 8.59133 12.7003 9.40745 13.5162L10.6946 14.803"
        stroke={colorFill}
        stroke-width="1.04467"
      />
      <Path
        d="M5.30859 6.72637L6.59592 5.43904C7.41193 4.62303 7.41185 3.29999 6.59573 2.48408L5.30859 1.19727"
        stroke={colorFill}
        stroke-width="1.04467"
      />
      <Path
        d="M8 12.0388H12.9114C14.0653 12.0388 15.0007 11.1034 15.0007 9.94949V6.05077C15.0007 4.89686 14.0653 3.96143 12.9114 3.96143H11.2315"
        stroke={colorFill}
        stroke-width="1.04467"
      />
      <Path
        d="M7.9993 3.96143H3.08935C1.93543 3.96143 1 4.89686 1 6.05077V9.95018C1 11.1041 1.93543 12.0395 3.08934 12.0395H4.76918"
        stroke={colorFill}
        stroke-width="1.04467"
      />
    </Svg>
  );
}

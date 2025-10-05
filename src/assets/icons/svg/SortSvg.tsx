import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

export default function SortSvg({size}: {size?: string}) {
  return (
    <Svg
      fill="none"
      viewBox={'0 0 ' + size + ' ' + size}
      width={size}
      height={size}>
      <Path
        stroke="#000000"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-miterlimit="10"
        d="M0.75 18.8999H8.05"
      />
      <Path
        stroke="#000000"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-miterlimit="10"
        d="M0.75 12H15.55"
      />
      <Path
        stroke="#000000"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-miterlimit="10"
        d="M0.75 5.1001H23.25"
      />
    </Svg>
  );
}

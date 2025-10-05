import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
import {Colors} from '~/style';

export default function CustomFoodSvg({}: {}) {
  return (
    <Svg viewBox="0 0 24 24" height="49" width="49">
      <Path
        d="M16.5 16L16.5 19"
        fill="none"
        stroke={Colors.GRAY_300}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M13.5 16L13.5 19"
        fill="none"
        stroke={Colors.GRAY_300}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M10.5 16L10.5 19"
        fill="none"
        stroke={Colors.GRAY_300}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M7.5 16L7.5 19"
        fill="none"
        stroke={Colors.GRAY_300}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M19.5,14A6.1,6.1,0,0,0,23,8.5C23,6,21,3,16.5,3A7.89,7.89,0,0,0,12,4.957"
        fill="none"
        stroke={Colors.GRAY_300}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M4.5,14A6.1,6.1,0,0,1,1,8.5C1,6,3,3,7.5,3,11.09,3,14,7.5,17,8"
        fill="none"
        stroke={Colors.GRAY_300}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M4.5,14h15a0,0,0,0,1,0,0v6a1,1,0,0,1-1,1H5.5a1,1,0,0,1-1-1V14A0,0,0,0,1,4.5,14Z"
        fill="none"
        stroke={Colors.GRAY_300}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}
